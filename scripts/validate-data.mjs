import { data as preset } from '../src/data.js';
import katex from 'katex';
import fs from 'node:fs/promises';
const data=process.argv[2]?JSON.parse(await fs.readFile(process.argv[2],'utf8')):preset;
const errors=[],warnings=[];
const ids=new Set();
const branches=new Set(['number','algebra','analysis','geometry','topology','probability','logic','applied']);
for(const node of data.nodes){
  if(ids.has(node.id))errors.push(`Duplicate node: ${node.id}`);ids.add(node.id);
  for(const key of ['id','kind','name','nameEn','branch','summary','wikiTitle'])if(!node[key])errors.push(`${node.id}: missing ${key}`);
  if(!branches.has(node.branch))errors.push(`${node.id}: unknown branch`);
  if(!node.sources?.every(s=>/^https:\/\//.test(s)))errors.push(`${node.id}: invalid sources`);
  if(node.kind==='person'&&(!Number.isInteger(node.born)||node.died&&node.died<node.born))errors.push(`${node.id}: invalid life dates`);
  if(node.kind==='theory'&&!Number.isInteger(node.year))errors.push(`${node.id}: invalid theory year`);
  if(node.formula)try{katex.renderToString(node.formula,{throwOnError:true,trust:false,strict:'error'});}catch(e){errors.push(`${node.id}: ${e.message}`);}
}
const edgeKeys=new Set(),degree=new Map(data.nodes.map(n=>[n.id,0])),adj=new Map(data.nodes.map(n=>[n.id,[]]));
const conceptAdj=new Map(data.nodes.map(n=>[n.id,[]]));
const advisorChildren=new Map(data.nodes.map(n=>[n.id,[]]));
for(const edge of data.links){
  if(!ids.has(edge.source)||!ids.has(edge.target))errors.push(`Dangling edge: ${edge.source} -> ${edge.target}`);
  if(edge.source===edge.target)errors.push(`Self-edge: ${edge.source}`);
  const key=`${edge.source}|${edge.type}|${edge.target}`;
  if(edgeKeys.has(key))errors.push(`Duplicate edge: ${key}`);edgeKeys.add(key);
  if(!['advisor','influence','collaborator','contribution','theory-link'].includes(edge.type))errors.push(`Unknown relation: ${key}`);
  if(!edge.sourceUrl||!/^https:\/\//.test(edge.sourceUrl))errors.push(`Missing source: ${key}`);
  degree.set(edge.source,(degree.get(edge.source)||0)+1);degree.set(edge.target,(degree.get(edge.target)||0)+1);
  adj.get(edge.source)?.push(edge.target);adj.get(edge.target)?.push(edge.source);
  if(['contribution','theory-link'].includes(edge.type)){conceptAdj.get(edge.source)?.push(edge.target);conceptAdj.get(edge.target)?.push(edge.source);}
  if(edge.type==='advisor')advisorChildren.get(edge.source)?.push(edge.target);
}
const countComponents=(adjacency)=>{const unseen=new Set(ids),sizes=[];while(unseen.size){const start=unseen.values().next().value,queue=[start];unseen.delete(start);let size=0;while(queue.length){size++;const id=queue.pop();for(const next of adjacency.get(id)||[])if(unseen.delete(next))queue.push(next);}sizes.push(size);}return sizes.sort((a,b)=>b-a);};
const seen=new Set(),path=new Set();
function walk(id){if(path.has(id)){errors.push(`Cycle in doctorate relations near ${id}`);return;}if(seen.has(id))return;path.add(id);for(const child of advisorChildren.get(id)||[])walk(child);path.delete(id);seen.add(id);}
for(const id of ids)walk(id);
const people=data.nodes.filter(n=>n.kind==='person'),theories=data.nodes.filter(n=>n.kind==='theory');
if(people.length!==300)errors.push(`Expected 300 people; found ${people.length}`);
if(theories.length<100)errors.push(`Expected at least 100 theories; found ${theories.length}`);
const isolates=[...degree].filter(([,d])=>d===0).map(([id])=>id);if(isolates.length)errors.push(`Isolated nodes: ${isolates.join(', ')}`);
const conceptComponents=countComponents(conceptAdj);if(conceptComponents.length>1)warnings.push(`Conceptual network has ${conceptComponents.length} components: ${conceptComponents.join(', ')}`);
for(const person of people)if(!data.links.some(e=>e.source===person.id&&e.type==='contribution'))errors.push(`${person.id}: missing contribution`);
const report={generatedAt:new Date().toISOString(),people:people.length,theories:theories.length,links:data.links.length,relationsByType:Object.fromEntries(['advisor','influence','collaborator','contribution','theory-link'].map(t=>[t,data.links.filter(e=>e.type===t).length])),wikidataPeople:people.filter(n=>n.qid).length,verifiedWikidataEdges:data.links.filter(e=>e.verification==='wikidata').length,components:countComponents(adj),conceptualComponents:conceptComponents,isolates,formulas:theories.filter(n=>n.formula).length,errors,warnings};
console.log(JSON.stringify(report,null,2));
await fs.mkdir(new URL('../docs/',import.meta.url),{recursive:true});
await fs.writeFile(new URL(process.argv[2]?'../docs/runtime-data-validation.json':'../docs/validation-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
if(errors.length)process.exitCode=1;
