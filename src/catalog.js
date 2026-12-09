export const branches = [
  { id: 'number', name: '数论', nameEn: 'Number Theory', color: '#D2B780', subtitle: '整数深处的秩序' },
  { id: 'algebra', name: '代数', nameEn: 'Algebra', color: '#AE9CD0', subtitle: '对称与结构的语言' },
  { id: 'analysis', name: '分析', nameEn: 'Analysis', color: '#83AECF', subtitle: '无限与连续的边界' },
  { id: 'geometry', name: '几何', nameEn: 'Geometry', color: '#7EBBAA', subtitle: '空间的内在形状' },
  { id: 'topology', name: '拓扑', nameEn: 'Topology', color: '#C58E9D', subtitle: '连续变形中的不变量' },
  { id: 'probability', name: '概率与动力系统', nameEn: 'Probability & Dynamics', color: '#B7BD89', subtitle: '偶然、演化与长时规律' },
  { id: 'logic', name: '逻辑与基础', nameEn: 'Logic & Foundations', color: '#CCA180', subtitle: '证明与可知的限度' },
  { id: 'applied', name: '应用与离散数学', nameEn: 'Applied & Discrete', color: '#82B5C0', subtitle: '从抽象结构到真实世界' }
];
export const branchById = new Map(branches.map(b => [b.id, b]));
export const relationNames = { advisor: '博士师承', influence: '学术影响', collaborator: '学术合作', contribution: '成果关联', 'theory-link': '理论关联' };
export const modes = {
  concept: { title: '思想的星座', english: 'THE CONSTELLATION OF IDEAS', description: '数学家与理论相连，追溯一个思想如何生长。' },
  genealogy: { title: '知识的传承', english: 'ACADEMIC LINEAGES', description: '光点由导师流向学生；影响与合作单独标注。' },
  timeline: { title: '三个世纪的回声', english: 'THREE CENTURIES, IN CONTINUUM', description: '沿横轴浏览出生年份与理论形成的年代。' }
};
export function normalizeText(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\s·\-–—_'’().,:]/g, '');
}
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j-1]+1, prev[j]+1, prev[j-1]+(a[i-1] === b[j-1] ? 0 : 1));
    prev = next;
  }
  return prev[b.length];
}
export function searchNodes(nodes, query, limit = 10) {
  const q = normalizeText(query);
  if (!q) return [];
  return nodes.map(node => {
    const names = [node.name, node.nameEn, ...(node.aliases || [])].map(normalizeText);
    const words = [node.nameEn, ...(node.aliases || [])].join(' ').split(/[\s-]+/).map(normalizeText);
    let score = 0;
    for (const name of names) {
      if (name === q) score = Math.max(score, 100);
      else if (name.startsWith(q)) score = Math.max(score, 80);
      else if (name.includes(q)) score = Math.max(score, 60);
    }
    if (!score && /^[a-z]{4,}$/.test(q)) for (const word of words) {
      const d = editDistance(q, word);
      if (d <= (q.length > 6 ? 2 : 1)) score = Math.max(score, 40 - d * 5);
    }
    if (!score && normalizeText(node.summary).includes(q)) score = 15;
    return { node, score };
  }).filter(item => item.score > 0).sort((a,b) => b.score-a.score || (a.node.born ?? a.node.year ?? 0)-(b.node.born ?? b.node.year ?? 0)).slice(0, limit).map(item => item.node);
}
export function nodeYear(node) { return node.kind === 'person' ? node.born : node.year; }
export function endpointId(endpoint) { return typeof endpoint === 'object' ? endpoint.id : endpoint; }
export function filterGraph(data, mode, filters) {
  const nodes = data.nodes.filter(n => filters.branches.has(n.branch) && (nodeYear(n) ?? 0) >= filters.from && (nodeYear(n) ?? 0) <= filters.to && (mode !== 'genealogy' || n.kind === 'person'));
  const ids = new Set(nodes.map(n => n.id));
  const links = data.links.filter(l => ids.has(endpointId(l.source)) && ids.has(endpointId(l.target)) && (mode === 'concept' ? ['contribution','theory-link'].includes(l.type) : mode === 'genealogy' ? l.type === 'advisor' || (filters.influences && l.type === 'influence') || (filters.collaborators && l.type === 'collaborator') : true));
  return { nodes, links };
}
export function graphMetrics(data) {
  const degree = new Map(data.nodes.map(n => [n.id, 0]));
  const children = new Map(data.nodes.map(n => [n.id, []]));
  const works = new Map(data.nodes.map(n => [n.id, 0]));
  for (const edge of data.links) {
    degree.set(edge.source, (degree.get(edge.source) || 0) + 1);
    degree.set(edge.target, (degree.get(edge.target) || 0) + 1);
    if (edge.type === 'advisor') children.get(edge.source)?.push(edge.target);
    if (edge.type === 'contribution') works.set(edge.source, (works.get(edge.source) || 0) + 1);
  }
  const descendants = new Map();
  for (const n of data.nodes) {
    const seen = new Set([n.id]), queue = [...(children.get(n.id) || [])];
    while (queue.length) { const id = queue.pop(); if (!seen.has(id)) { seen.add(id); queue.push(...(children.get(id) || [])); } }
    descendants.set(n.id, seen.size - 1);
  }
  return { degree, descendants, works };
}
