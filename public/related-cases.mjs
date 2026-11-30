/** Curated public MDI examples for sufficiently described use cases. */
import { nextQuestion } from './engine.mjs';
const CASES = Object.freeze({
  synthetic: {
    sourceId: 'mdi-nswers-report-utility',
    name: 'Nebraska NSWERS',
    summary: 'NSWERS and the Urban Institute began with separate synthetic datasets for high-school graduation and time to employment. Early single-variable checks looked promising; the report says preserving outcome-predictor relationships mattered more.'
  },
  exactLinkage: {
    sourceId: 'mdi-dc-report-triangulation',
    name: 'D.C. ETEP',
    summary: 'ETEP used mock data and two exact private-set-intersection joins to test cross-agency education-to-workforce linkage.'
  },
  approximateLinkage: {
    sourceId: 'mdi-ar-report-probabilistic-gap',
    name: 'Arkansas ARData',
    summary: 'Arkansas tested Linkja on synthetic records. Its report warns that rule-based typo handling is not full probabilistic linkage.'
  },
  cleanRoom: {
    sourceId: 'mdi-nysed-report-workflow',
    name: 'NYSED',
    summary: 'NYSED tested a Snowflake clean room with fake education, labor, and DMV data. Agencies approved one linkage template; the pilot exported tokens and match metadata, not PII.'
  }
});

export function relatedMdiCase(assessment, message = '') {
  if (!assessment || !['explore', 'review'].includes(assessment.status) || nextQuestion(assessment)) return null;
  const profile = assessment.profile || {};
  if (profile.goal === 'test' && assessment.primary.some(item => item.code === 'synthetic')) {
    return CASES.synthetic;
  }
  if (profile.goal !== 'link' || !['two', 'many'].includes(profile.holders)) return null;
  if (profile.rawMove === 'no' && /\b(?:clean\s*room|nysed)\b/i.test(message)) return CASES.cleanRoom;
  if (profile.match === 'fuzzy') return CASES.approximateLinkage;
  if (profile.match === 'exact' && profile.rawMove === 'no') return CASES.exactLinkage;
  return null;
}
