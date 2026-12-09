#!/usr/bin/env python3
"""Validate/enrich the complete atlas with Wikidata. Python 3.10+, standard library only.

  python fetch_wikidata.py --input public/data.json --output public/data.json
  python fetch_wikidata.py --input public/data.json --validate-only
  python fetch_wikidata.py --input public/data.json --dry-run --limit 12

P184 means doctoral supervision; P737 means influence; P800 means notable work.
Missing claims are not evidence against a curated relation. Historical exceptions
already reviewed in the seed are preserved rather than silently relabelled.
"""
from __future__ import annotations

import argparse
import copy
import datetime as dt
import hashlib
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter, defaultdict

ENDPOINT = "https://query.wikidata.org/sparql"
PREFIXES = """PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX p: <http://www.wikidata.org/prop/>
PREFIX ps: <http://www.wikidata.org/prop/statement/>
PREFIX pr: <http://www.wikidata.org/prop/reference/>
PREFIX wikibase: <http://wikiba.se/ontology#>
PREFIX prov: <http://www.w3.org/ns/prov#>
PREFIX schema: <http://schema.org/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
"""
QID = re.compile(r"^Q[1-9]\d*$")


def chunks(values, n):
    for start in range(0, len(values), n):
        yield values[start:start + n]


def atomic_json(path, value):
    path = pathlib.Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


def validate(data):
    nodes, links = data.get("nodes", []), data.get("links", [])
    errors = []
    ids = [n.get("id") for n in nodes]
    if len(ids) != len(set(ids)) or None in ids:
        errors.append("Node IDs must be unique nonempty strings.")
    counts = Counter(n.get("kind") for n in nodes)
    if counts["person"] < 300 or counts["theory"] < 100:
        errors.append(f"Incomplete atlas: {dict(counts)} (required >=300 people, >=100 theories).")
    ids = set(ids)
    degree = Counter()
    seen = set()
    children = defaultdict(list)
    for edge in links:
        a, b, kind = edge.get("source"), edge.get("target"), edge.get("type")
        if a not in ids or b not in ids:
            errors.append(f"Dangling edge: {a} -> {b}")
        if a == b:
            errors.append(f"Self edge: {a}")
        key = (a, kind, b)
        if key in seen:
            errors.append(f"Duplicate edge: {key}")
        seen.add(key)
        degree[a] += 1
        degree[b] += 1
        if kind == "advisor":
            children[a].append(b)
        if not str(edge.get("sourceUrl", "")).startswith("https://"):
            errors.append(f"Missing source URL: {key}")
    isolated = sorted(i for i in ids if not degree[i])
    if isolated:
        errors.append(f"Isolated nodes: {isolated}")
    visiting, done = set(), set()

    def visit(node):
        if node in visiting:
            raise ValueError(f"Cycle in doctoral-advisor graph at {node}")
        if node in done:
            return
        visiting.add(node)
        for child in children[node]:
            visit(child)
        visiting.remove(node)
        done.add(node)

    try:
        for node in ids:
            visit(node)
    except ValueError as exc:
        errors.append(str(exc))
    if errors:
        raise ValueError("\n".join(errors))
    return {**dict(counts), "links": len(links), "isolated": 0}


class Client:
    def __init__(self, args):
        self.args = args
        self.cache = pathlib.Path(args.cache)
        self.cache.mkdir(parents=True, exist_ok=True)
        self.last_request = 0.0

    def get(self, endpoint, params, accept="application/json"):
        url = endpoint + "?" + urllib.parse.urlencode(params)
        key = hashlib.sha256(url.encode()).hexdigest()
        cache_file = self.cache / (key + ".json")
        if cache_file.exists():
            cached = json.loads(cache_file.read_text(encoding="utf-8"))
            age = time.time() - cached["saved"]
            if self.args.offline or age < self.args.cache_days * 86400:
                return cached["response"]
        if self.args.offline:
            raise RuntimeError(f"Offline cache miss: {key}. Run online once first.")
        for attempt in range(self.args.retries + 1):
            time.sleep(max(0, self.args.delay - (time.monotonic() - self.last_request)))
            self.last_request = time.monotonic()
            request = urllib.request.Request(url, headers={"User-Agent": self.args.user_agent, "Accept": accept})
            try:
                with urllib.request.urlopen(request, timeout=self.args.timeout) as response:
                    result = json.load(response)
                if "error" in result:
                    raise RuntimeError(f"API error: {result['error']}")
                atomic_json(cache_file, {"saved": time.time(), "response": result})
                return result
            except urllib.error.HTTPError as exc:
                if exc.code not in (429, 500, 502, 503, 504) or attempt == self.args.retries:
                    raise
                retry_after = exc.headers.get("Retry-After", "")
                wait = float(retry_after) if retry_after.isdigit() else min(30, 2 ** (attempt + 1))
                print(f"HTTP {exc.code}; retrying in {wait:.0f}s", file=sys.stderr)
                time.sleep(wait)
            except (urllib.error.URLError, TimeoutError, OSError):
                if attempt == self.args.retries:
                    raise
                time.sleep(min(30, 2 ** (attempt + 1)))
        raise RuntimeError("Request exhausted retries")

    def sparql(self, body):
        response = self.get(self.args.endpoint, {"query": PREFIXES + body, "format": "json"}, "application/sparql-results+json")
        return response["results"]["bindings"]


def val(row, field):
    return row.get(field, {}).get("value")


def resolve_missing_ids(client, nodes, report):
    pending = [n for n in nodes if not (n.get("qid") or n.get("wikidataId")) and n.get("wikiLinkScope") != "representative-example"]
    for batch in chunks(pending, 25):
        response = client.get("https://en.wikipedia.org/w/api.php", {
            "action": "query", "titles": "|".join(n["wikiTitle"] for n in batch), "redirects": 1,
            "prop": "pageprops", "ppprop": "wikibase_item|disambiguation", "format": "json", "formatversion": 2,
        })
        query = response["query"]
        names = {x["from"]: x["to"] for x in query.get("normalized", []) + query.get("redirects", [])}
        pages = {x["title"]: x for x in query["pages"]}
        for node in batch:
            title, walked = node["wikiTitle"], set()
            while title in names and title not in walked:
                walked.add(title)
                title = names[title]
            page = pages.get(title, {})
            props = page.get("pageprops", {})
            if "disambiguation" in props or not props.get("wikibase_item"):
                report["warnings"].append(f"Unresolved or ambiguous Wikipedia title: {node['id']} / {title}")
                continue
            node["wikidataId"] = props["wikibase_item"]
            node["wikiTitle"] = title


def fetch_batch(client, qids):
    values = " ".join("wd:" + q for q in qids)
    facts = client.sparql("""SELECT ?item ?born ?died ?instance ?country ?countryLabel ?article WHERE {
      VALUES ?item { """ + values + """ }
      OPTIONAL { ?item wdt:P569 ?born. }
      OPTIONAL { ?item wdt:P570 ?died. }
      OPTIONAL { ?item wdt:P31 ?instance. }
      OPTIONAL { ?item wdt:P27 ?country. OPTIONAL { ?country rdfs:label ?countryLabel. FILTER(LANG(?countryLabel)="en") } }
      OPTIONAL { ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/>. }
    }""")
    statements = []
    # Paginate the finite VALUES query; never silently truncate a prolific person's statements.
    offset = 0
    while True:
        page = client.sparql("""SELECT DISTINCT ?item ?property ?value ?statement ?referenceUrl ?mgpId WHERE {
          VALUES ?item { """ + values + """ }
          VALUES (?property ?p ?ps) { ("P184" p:P184 ps:P184) ("P737" p:P737 ps:P737) ("P800" p:P800 ps:P800) }
          ?item ?p ?statement. ?statement ?ps ?value; wikibase:rank ?rank.
          FILTER(?rank != wikibase:DeprecatedRank)
          OPTIONAL { ?statement prov:wasDerivedFrom ?ref.
            OPTIONAL { ?ref pr:P854 ?referenceUrl. } OPTIONAL { ?ref pr:P549 ?mgpId. }
          }
        } ORDER BY ?item ?property ?value ?statement ?referenceUrl ?mgpId LIMIT 2000 OFFSET """ + str(offset))
        statements.extend(page)
        if len(page) < 2000:
            break
        offset += 2000
    return facts, statements


def enrich(data, args, report):
    client = Client(args)
    nodes = data["nodes"]
    resolve_missing_ids(client, nodes, report)
    by_qid = {}
    for node in nodes:
        q = node.get("wikidataId") or node.get("qid")
        if node.get("wikiLinkScope") == "representative-example":
            continue
        if q and QID.fullmatch(q):
            by_qid.setdefault(q, []).append(node)
    people = [n for n in nodes if n["kind"] == "person"]
    if args.limit:
        people = people[:args.limit]
    qids = sorted(q for q in {n.get("wikidataId") or n.get("qid") for n in people} if q and QID.fullmatch(q))
    existing = {(e["source"], e["type"], e["target"]): e for e in data["links"]}
    overrides = {(e["source"], e["target"]): e for e in data["links"] if e.get("originalProperty") == "P184" or (e.get("property") == "P184" and e.get("interpretationNote"))}
    observed = set()
    stamp = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    for batch_index, batch in enumerate(chunks(qids, args.batch_size), start=1):
        facts, rows = fetch_batch(client, batch)
        grouped = defaultdict(list)
        for row in facts:
            grouped[val(row, "item").rsplit("/", 1)[-1]].append(row)
        for q, records in grouped.items():
            for node in by_qid[q]:
                if node["kind"] != "person":
                    continue
                if not any(val(r, "instance") == "http://www.wikidata.org/entity/Q5" for r in records):
                    raise ValueError(f"Resolved entity is not a human: {node['id']} / {q}")
                node["wikidataId"] = q
                for field, key in [("born", "born"), ("died", "died")]:
                    dates = sorted({val(r, key) for r in records if val(r, key)})
                    if len(dates) > 1:
                        report["warnings"].append(f"Multiple {field} dates for {node['id']}: {dates}")
                        continue
                    if dates:
                        year = int(dates[0].lstrip("+").split("-", 1)[0])
                        if node.get(field) != year:
                            report["discrepancies"].append({"node": node["id"], "field": field, "curated": node.get(field), "wikidata": year})
                            reviewed = node.get("dateOverrides", {}).get(field)
                            if reviewed:
                                report["warnings"].append(f"Preserved reviewed date for {node['id']}.{field}: {reviewed.get('reason', 'curated source override')}")
                            elif args.apply_dates:
                                node[field] = year
                node["sourceChecked"] = stamp[:10]
                node["wikidataCheckedAt"] = stamp
                node["sources"] = list(dict.fromkeys(node.get("sources", []) + [f"https://www.wikidata.org/wiki/{q}"]))
        for row in rows:
            q = val(row, "item").rsplit("/", 1)[-1]
            target_q = val(row, "value").rsplit("/", 1)[-1]
            prop = val(row, "property")
            subject = next((n for n in by_qid[q] if n["kind"] == "person"), None)
            candidates = [n for n in by_qid.get(target_q, []) if n["kind"] == ("theory" if prop == "P800" else "person")]
            if not subject:
                continue
            if not candidates:
                report["outsideRoster"].append({"person": subject["id"], "property": prop, "qid": target_q})
                continue
            for obj in candidates:
                if prop == "P800":
                    a, b, typ, role = subject["id"], obj["id"], "contribution", "代表性工作（P800）"
                else:
                    a, b, typ = obj["id"], subject["id"], "advisor" if prop == "P184" else "influence"
                    role = "博士导师" if prop == "P184" else "学术影响"
                if a == b:
                    report["warnings"].append(f"Discarded self-reference: {a}/{prop}")
                    continue
                if prop == "P184" and (a, b) in overrides:
                    report["preservedHistoricalOverrides"].append({"source": a, "target": b, "note": overrides[(a, b)]["interpretationNote"]})
                    continue
                key = (a, typ, b)
                observed.add(key)
                edge = existing.get(key)
                if not edge:
                    edge = {"source": a, "target": b, "type": typ, "role": role}
                    existing[key] = edge
                    data["links"].append(edge)
                source_url = val(row, "referenceUrl")
                if not source_url and val(row, "mgpId"):
                    source_url = "https://genealogy.ams.org/id.php?id=" + val(row, "mgpId")
                source_url = source_url if source_url and source_url.startswith("https://") else f"https://www.wikidata.org/wiki/{q}#{prop}"
                edge.update(verification="wikidata", property=prop, statementId=val(row, "statement"), checkedAt=stamp[:10], wikidataSource=f"https://www.wikidata.org/wiki/{q}#{prop}")
                edge.setdefault("sourceUrl", source_url)
                edge["referenceUrls"] = list(dict.fromkeys(edge.get("referenceUrls", []) + [source_url]))
        print(f"Validated Wikidata batch {batch_index}: {len(batch)} people", file=sys.stderr)
    checked_ids = {n["id"] for n in people if (n.get("wikidataId") or n.get("qid")) in qids}
    for edge in data["links"]:
        key = (edge["source"], edge["type"], edge["target"])
        if edge["type"] == "advisor" and edge["target"] in checked_ids and key not in observed:
            report["missingClaims"].append({"source": edge["source"], "target": edge["target"], "note": "No matching current P184 statement. Preserved pending review; absence does not imply falsehood."})
    report["outsideRoster"] = list({json.dumps(x, sort_keys=True): x for x in report["outsideRoster"]}.values())
    report["preservedHistoricalOverrides"] = list({json.dumps(x, sort_keys=True): x for x in report["preservedHistoricalOverrides"]}.values())
    report["checkedPeople"] = len(qids)
    data.setdefault("metadata", {})["wikidataValidation"] = {"checkedAt": stamp, "endpoint": args.endpoint, "checkedPeople": len(qids), "properties": ["P184", "P737", "P800"], "mode": "partial" if args.limit else "complete-roster", "historicalOverridesPreserved": len(report["preservedHistoricalOverrides"])}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--input", default="public/data.json")
    parser.add_argument("--output", default="public/data.json")
    parser.add_argument("--report", default="wikidata-report.json")
    parser.add_argument("--endpoint", default=ENDPOINT)
    parser.add_argument("--cache", default=".cache/wikidata")
    parser.add_argument("--cache-days", type=float, default=7)
    parser.add_argument("--batch-size", type=int, default=20)
    parser.add_argument("--delay", type=float, default=1.0)
    parser.add_argument("--timeout", type=float, default=55)
    parser.add_argument("--retries", type=int, default=3)
    parser.add_argument("--limit", type=int, help="Validate only the first N people, preserving the complete seed.")
    parser.add_argument("--user-agent", default="MathematicalConstellations/1.0 (https://github.com/Galois37)")
    parser.add_argument("--apply-dates", action="store_true", help="Apply unambiguous Wikidata date differences; always report them.")
    parser.add_argument("--dry-run", action="store_true", help="Write audit report but leave the output data file unchanged.")
    parser.add_argument("--offline", action="store_true", help="Use the exact cached API responses, with no network.")
    parser.add_argument("--validate-only", action="store_true", help="Check graph integrity without network or output mutations.")
    args = parser.parse_args()
    if not 1 <= args.batch_size <= 50 or (args.limit is not None and args.limit < 1):
        parser.error("--batch-size must be 1..50 and --limit must be positive.")
    try:
        data = json.loads(pathlib.Path(args.input).read_text(encoding="utf-8"))
        before = validate(data)
        if args.validate_only:
            print(json.dumps(before, ensure_ascii=False))
            return 0
        report = {"inputCounts": before, "discrepancies": [], "warnings": [], "outsideRoster": [], "missingClaims": [], "preservedHistoricalOverrides": []}
        candidate = copy.deepcopy(data)
        enrich(candidate, args, report)
        report["outputCounts"] = validate(candidate)
        atomic_json(args.report, report)
        if not args.dry_run:
            atomic_json(args.output, candidate)
        print(json.dumps({"counts": report["outputCounts"], "checkedPeople": report["checkedPeople"], "report": args.report, "dataWritten": not args.dry_run}, ensure_ascii=False))
        return 0
    except (OSError, ValueError, RuntimeError, KeyError) as exc:
        print(f"Validation failed; output dataset not replaced: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
