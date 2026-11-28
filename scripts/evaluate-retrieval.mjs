import { readFileSync } from 'node:fs';
import { createIndex, retrieve } from '../public/retrieval.mjs';

const docs = JSON.parse(readFileSync(new URL('../public/data/sources.json', import.meta.url), 'utf8'));
const cases = JSON.parse(readFileSync(new URL('../data/eval_queries.json', import.meta.url), 'utf8'));
const index = createIndex(docs);
let topThree = 0;
let topFive = 0;
for (const sample of cases) {
  const hits = retrieve(index, sample.query, { limit: 5 });
  const rank = hits.findIndex(hit => sample.expected_ids.some(id => hit.document.id.startsWith(id)));
  topThree += Number(rank >= 0 && rank < 3);
  topFive += Number(rank >= 0);
  console.log(`${rank < 0 ? 'FAIL@5' : rank < 3 ? 'PASS@3' : 'MISS@3'} ${sample.query}`);
  if (rank < 0 || rank >= 3) console.log(`  ranks 1–5: ${hits.map(x => x.document.id).join(', ') || '(none)'}`);
}
console.log(`Retrieval recall@3: ${topThree}/${cases.length}`);
console.log(`Retrieval recall@5: ${topFive}/${cases.length}`);
if (topFive !== cases.length) process.exit(1);
