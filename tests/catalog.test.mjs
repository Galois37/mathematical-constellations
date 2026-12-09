import test from 'node:test';
import assert from 'node:assert/strict';
import { searchNodes, filterGraph, graphMetrics } from '../src/catalog.js';
import data from '../src/data.js';
const all={branches:new Set(['number','algebra','analysis','geometry','topology','probability','logic','applied']),from:1600,to:2100,influences:true,collaborators:true};
test('search finds Chinese, accent-free English, and a misspelled surname',()=>{
  assert.equal(searchNodes(data.nodes,'黎曼')[0].id,'riemann');
  assert.equal(searchNodes(data.nodes,'Galois')[0].id,'galois');
  assert.equal(searchNodes(data.nodes,'黎曼几何')[0].id,'theory-riemannian');
  assert.equal(searchNodes(data.nodes,'Godel')[0].id,'godel');
  assert.ok(searchNodes(data.nodes,'Grothendiek').some(n=>n.id==='grothendieck'));
  assert.equal(searchNodes(data.nodes,'no-result-xyz-123').length,0);
});
test('date and branch filtering keeps graph endpoints valid',()=>{
  const result=filterGraph(data,'concept',{...all,branches:new Set(['number']),from:1800,to:1900});
  const ids=new Set(result.nodes.map(n=>n.id));
  assert.ok(result.nodes.length>0);
  assert.ok(result.nodes.every(n=>n.branch==='number'&&(n.born??n.year)>=1800&&(n.born??n.year)<=1900));
  assert.ok(result.links.every(e=>ids.has(e.source)&&ids.has(e.target)));
  assert.equal(filterGraph(data,'concept',{...all,branches:new Set()}).nodes.length,0);
});
test('strict genealogy never includes influence, cooperation or theory edges',()=>{
  const result=filterGraph(data,'genealogy',{...all,influences:false,collaborators:false});
  assert.ok(result.links.length>0);
  assert.ok(result.links.every(e=>e.type==='advisor'));
  assert.ok(result.nodes.every(n=>n.kind==='person'));
  assert.ok(!result.links.some(e=>e.source==='hardy'&&e.target==='ramanujan'));
});
test('descendant counting handles branching, duplicate paths and cycles safely',()=>{
  const metrics=graphMetrics({nodes:['a','b','c','d'].map(id=>({id})),links:[['a','b'],['a','c'],['b','d'],['c','d'],['d','a']].map(([source,target])=>({source,target,type:'advisor'}))});
  assert.equal(metrics.descendants.get('a'),3);
  assert.equal(metrics.descendants.get('d'),3);
});
