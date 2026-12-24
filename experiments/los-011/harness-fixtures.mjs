import {readFileSync} from 'node:fs';
import {MemoryStore, Policy} from './policy.mjs';
import {ProcessingLab, sourceResource} from './lab.mjs';

export const load = (name, raw = false) => {
  const content = readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
  return raw ? content : JSON.parse(content);
};
export const workspace = 'workspace-a';
export const actor = 'learner-a';
export const unit = 'unit-q';
const unitPurposes = ['read', 'transfer', 'import', 'review', 'approve', 'publish', 'edit-notebook', 'practice', 'evaluate'];
export function setup({context = load('context.json'), request = load('request.json'), as = actor, previous = false} = {}) {
  const policy = new Policy();
  policy.addWorkspace(workspace, actor);
  policy.addWorkspace('workspace-b', 'learner-b');
  const grant = (resource, purpose, status = 'allow') => policy.set(actor, workspace, resource, purpose, status);
  for (const purpose of unitPurposes) grant(`unit:${unit}`, purpose);
  for (const source of context.sources) {
    for (const purpose of ['read', 'transfer', 'retain-derived']) grant(sourceResource(source), purpose);
  }
  grant(`response:${request.requestId}`, 'import');
  grant(`response:${request.requestId}`, 'retain-original');
  const store = new MemoryStore({workspace, current: {revisionId: 'prior', modality: 'complete'}, nextRevision: 1,
    sent: {}, attempts: [], revisions: {}, originals: {}, imports: [], approvals: {}, reviews: {}, notifications: [],
    notebook: {id: 'notebook-q', note: 'Mi ejemplo propio sobre colas.', incorporated: [],
      annotations: [{id: 'annotation-a', anchor: 'previous-block', anchorRevision: 'prior', text: 'Conservar esta anotación.'}]},
    evidence: [], evaluations: []});
  if (previous) {
    store.atomic(draft => {
      draft.revisions.prior = {id: 'prior', unit, value: load('complete.json'), dependencies: []};
      draft.reviews.prior = {claims: []};
    });
  }
  const selection = context.sources.filter(source => !source.alias.startsWith('excluded-')).map(({alias, version, excerpts}) => ({alias, version, excerpts: excerpts.map(excerpt => excerpt.id)}));
  const lab = new ProcessingLab({store, policy, workspace, actor: as, unit, context, request, selection});
  return {lab, store, policy, grant};
}
