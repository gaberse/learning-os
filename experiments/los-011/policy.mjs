import {guard} from './contract.mjs';

export class Policy {
  #grants = new Map();
  #owners = new Map();
  addWorkspace(workspace, learner) { this.#owners.set(workspace, learner); }
  set(actor, workspace, resource, purpose, status) {
    this.#grants.set(JSON.stringify([actor, workspace, resource, purpose]), status);
  }
  owner(actor, workspace) {
    guard(this.#owners.get(workspace) === actor, 'WORKSPACE_DENIED', 'authorization');
  }
  check(actor, workspace, resource, purpose) {
    this.owner(actor, workspace);
    const status = this.#grants.get(JSON.stringify([actor, workspace, resource, purpose]));
    guard(status && status !== 'indeterminate', 'AUTH_INDETERMINATE', 'authorization');
    guard(status === 'allow', 'AUTH_DENIED', 'authorization');
  }
}

export class MemoryStore {
  #generation = 0;
  #data;
  constructor(initial) { this.#data = structuredClone(initial); }
  get generation() { return this.#generation; }
  snapshot() { return structuredClone(this.#data); }
  atomic(effect, {beforeCommit, expected = this.#generation, revalidate} = {}) {
    guard(expected === this.#generation, 'STALE_STATE', 'domain');
    const next = this.snapshot();
    const result = effect(next);
    beforeCommit?.();
    guard(expected === this.#generation, 'STALE_STATE', 'domain');
    revalidate?.();
    this.#data = next;
    this.#generation++;
    return structuredClone(result);
  }
}
