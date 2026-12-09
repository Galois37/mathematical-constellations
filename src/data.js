import { people } from './data/people.js';
import { theories } from './data/theories.js';
import { relations } from './data/relations.js';
export { people, theories, relations };
export const data = {
  metadata: {
    title: '数学群星 · Mathematical Constellations',
    version: '1.0.0',
    assembled: '2026-12-08',
    sparqlValidation: { checkedAt: '2026-12-08', checkedPeople: 300, batches: 15, properties: ['P184','P737','P800'], historicalOverridesPreserved: 10, mode: 'complete-roster' },
    description: '中文学术导览；博士师承、学术影响、合作与成果关联分别建模。',
    sizeMetric: '当前收录网络中的关系数、博士后代数与成果数的对数映射，不代表客观学术排名。',
    sources: ['https://www.wikidata.org/', 'https://en.wikipedia.org/', 'https://mathgenealogy.org/'],
    dataLicense: 'Wikidata structured facts: CC0; original summaries and code: MIT. See DATA_SOURCES.md.'
  },
  nodes: [...people, ...theories],
  links: relations
};
export default data;
