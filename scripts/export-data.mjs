import fs from 'node:fs/promises';
import { data } from '../src/data.js';
const output = new URL('../public/data.json', import.meta.url);
if(process.argv.includes('--if-missing')) {
  try { await fs.access(output); console.log('Keeping existing public/data.json (including Wikidata updates).'); process.exit(0); } catch {}
}
await fs.mkdir(new URL('../public/', import.meta.url), {recursive:true});
await fs.writeFile(new URL('../public/data.json', import.meta.url), JSON.stringify(data, null, 2) + '\n');
console.log(`Exported ${data.nodes.filter(n=>n.kind==='person').length} people, ${data.nodes.filter(n=>n.kind==='theory').length} theories, ${data.links.length} relations.`);
