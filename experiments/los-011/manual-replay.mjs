import {readFileSync} from 'node:fs';
import {setup} from './harness-fixtures.mjs';
import {manualScenario} from './manual-scenarios.mjs';

const [scenario, path] = process.argv.slice(2);
const {lab, store} = setup(manualScenario(scenario));
const original = readFileSync(path, 'utf8');
lab.transfer();
try {
  const {revisionId} = lab.import(original);
  const snapshot = store.snapshot();
  const value = snapshot.revisions[revisionId].value;
  console.log(JSON.stringify({scenario, transport: snapshot.imports[0].transport, contractAndScope: 'PASS',
    counts: {objectives: value.objectives.length, cornell: value.cornell.length, concepts: value.concepts.length,
      recall: value.recall.length, gaps: value.gaps.length, claims: value.claims.length},
    semanticReview: 'NOT VERIFIED'}, null, 2));
} catch (error) {
  if (!error.diagnostic) throw error;
  console.log(JSON.stringify({scenario, contractAndScope: 'FAIL', diagnostic: error.diagnostic}, null, 2));
  process.exitCode = 1;
}
