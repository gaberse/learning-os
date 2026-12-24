import {canonical, checksum, decodeTransport, guard, unique, validate} from './contract.mjs';

const sourceKey = ({alias, version}) => `${alias}:${version}`;
const referenceKey = ({source, version}) => sourceKey({alias: source, version});
export const sourceResource = source => `source:${sourceKey(source)}`;
const unitResource = unit => `unit:${unit}`;
const initialVersion = '1.0.0';
const hasText = text => text.trim().length > 0;
const riskyText = /(?:\/(?:Users|home|private)\/|\b(?:[A-Z]:\\(?:Users|Documents)\\|file:\/\/)|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bSYNTHETIC-SECRET-)/i;
const nonAcademicOps = ['workspace', 'permissions', 'approval', 'publish', 'progress'];
const validateTexts = strings => guard(!strings.some(text => riskyText.test(text)), 'SENSITIVE_CONTEXT', 'authorization');
const idList = items => items.map(item => item.id);
const collectStrings = value => typeof value === 'string' ? [value]
  : value !== null && typeof value === 'object' ? Object.values(value).flatMap(collectStrings) : [];
const affectsClaims = claim => claim.kind !== 'pedagogical-example'
  || ['official-material', 'teacher-statement'].includes(claim.provenance);

export class ProcessingLab {
  constructor({store, policy, workspace, actor, unit, context, request, selection}) {
    guard(store.snapshot().workspace === workspace, 'WORKSPACE_DENIED', 'authorization');
    this.store = store;
    this.policy = policy;
    this.workspace = workspace;
    this.actor = actor;
    this.unit = unit;
    this.context = structuredClone(context);
    this.request = structuredClone(request);
    this.selection = structuredClone(selection);
    validate('authorized-context', this.context);
    validate('processing-request', this.request);
    guard(request.contextId === context.contextId, 'CORRELATION_INVALID', 'domain');
    unique(context.sources.map(sourceKey));
    unique(selection.map(sourceKey));
  }
  check(resource, purpose) { this.policy.check(this.actor, this.workspace, resource, purpose); }

  prepare() {
    this.check(unitResource(this.unit), 'read');
    const sources = this.selection.map(selected => {
      const source = this.context.sources.find(item => sourceKey(item) === sourceKey(selected));
      guard(source, 'REFERENCE_SCOPE', 'reference');
      this.check(sourceResource(source), 'read');
      unique(idList(source.excerpts));
      unique(selected.excerpts);
      guard(source.status !== 'missing' || !source.excerpts.length, 'SOURCE_STATE', 'domain');
      const excerpts = selected.excerpts.map(id => {
        const excerpt = source.excerpts.find(item => item.id === id);
        guard(excerpt, 'REFERENCE_SCOPE', 'reference');
        return excerpt;
      });
      return {...source, excerpts};
    });
    const context = {...this.context, sources};
    validateTexts([context.session.scope, ...sources.flatMap(source => source.excerpts.flatMap(excerpt => [excerpt.text, ...Object.values(excerpt.locator ?? {}).map(String), ...(excerpt.extraction?.limitations ?? [])]))]);
    return {context, request: structuredClone(this.request)};
  }
  transfer() {
    const projection = this.prepare();
    this.check(unitResource(this.unit), 'transfer');
    for (const source of projection.context.sources) this.check(sourceResource(source), 'transfer');
    return this.store.atomic(draft => {
      const prior = draft.sent[this.request.requestId];
      guard(!prior || canonical(prior) === canonical(projection), 'CORRELATION_INVALID', 'domain');
      draft.sent[this.request.requestId] = projection;
      draft.attempts.push({id: `attempt-${draft.attempts.length + 1}`, requestId: this.request.requestId});
      return projection;
    });
  }
  dependencies(value, context) {
    const candidates = new Map(context.sources.map(source => [sourceKey(source), source]));
    const references = [...value.claims, ...value.objectives].flatMap(item => item.references);
    const coverage = value.coverage.map(referenceKey);
    unique(coverage);
    guard(coverage.length === candidates.size && coverage.every(key => candidates.has(key)), 'COVERAGE_INVALID', 'domain');
    const used = new Set();
    let missingLocator = false;
    for (const ref of references) {
      const source = candidates.get(referenceKey(ref));
      const excerpt = source?.excerpts.find(item => item.id === ref.excerpt);
      guard(excerpt && source.status === 'available', 'REFERENCE_SCOPE', 'reference');
      guard(value.coverage.find(item => referenceKey(item) === referenceKey(ref))?.status === 'used', 'COVERAGE_INVALID', 'domain');
      if (excerpt.locator?.kind === 'time' && excerpt.locator.endMs !== undefined) {
        guard(excerpt.locator.endMs >= excerpt.locator.startMs, 'LOCATOR_INVALID', 'reference');
      }
      missingLocator ||= !excerpt.locator;
      used.add(sourceResource(source));
    }
    if (missingLocator) guard(value.gaps.some(item => item.kind === 'missing-locator'), 'LOCATOR_GAP_REQUIRED', 'domain');
    for (const item of value.coverage) {
      const source = candidates.get(referenceKey(item));
      if (item.status === 'used') {
        guard(source.status === 'available' && source.excerpts.length > 0, 'COVERAGE_INVALID', 'domain');
        // A source declared used remains a dependency even if it has no individual claim citation.
        used.add(sourceResource(source));
      }
    }
    for (const objective of value.objectives.filter(item => item.origin === 'official')) {
      guard(objective.references.some(ref => candidates.get(referenceKey(ref))?.provenance === 'official-material'), 'OFFICIAL_OBJECTIVE_SOURCE_REQUIRED', 'domain');
    }
    for (const gap of value.gaps) {
      if (!gap.source) continue;
      const sources = context.sources.filter(source => source.alias === gap.source);
      guard(sources.length, 'REFERENCE_SCOPE', 'reference');
      for (const source of sources) used.add(sourceResource(source));
    }
    for (const item of value.coverage) {
      // Retained alias/version metadata is itself a dependency subject to separate permission.
      used.add(sourceResource(candidates.get(referenceKey(item))));
      if (item.status === 'missing') {
        guard(value.gaps.some(gap => gap.kind === 'missing-source' && gap.source === item.source)
          || value.gaps.some(gap => gap.kind === 'insufficient'), 'MISSING_GAP_REQUIRED', 'domain');
      }
    }
    return [...used].sort();
  }
  assertDomain(value) {
    unique([...value.objectives, ...value.cornell, ...value.concepts, ...value.recall,
      ...value.exercises, ...value.claims, ...value.extras].map(item => item.id));
    guard([...value.recall, ...value.exercises].every(item => value.objectives.some(objective => objective.id === item.objectiveId)), 'OBJECTIVE_REFERENCE', 'domain');
    guard([...value.cornell, ...value.extras].every(item => (item.claimIds ?? []).every(id => value.claims.some(claim => claim.id === id))), 'CLAIM_REFERENCE', 'domain');
    for (const claim of value.claims) unique(claim.references.map(canonical));
    for (const objective of value.objectives) {
      if (objective.origin === 'official') guard(objective.references.length, 'OFFICIAL_OBJECTIVE_SOURCE_REQUIRED', 'domain');
    }
  }
  #record(original, transport, channel, status, draft, retainOriginal, revisionId) {
    const record = {kind: 'import-record', contractVersion: initialVersion, requestId: this.request.requestId,
      transport, channel, status, revisionId, diagnostics: []};
    if (retainOriginal) {
      const id = `original-${checksum(original)}`;
      draft.originals[id] = original;
      record.originalId = id;
    }
    validate('import-record', record);
    draft.imports.push(record);
  }
  import(original, {channel = 'manual', ...options} = {}) {
    const target = unitResource(this.unit);
    const resource = `response:${this.request.requestId}`;
    this.check(target, 'import');
    this.check(resource, 'import');
    const {value, transport} = decodeTransport(original);
    guard(!nonAcademicOps.some(field => Object.hasOwn(value, field)), 'EXTERNAL_AUTHORITY', 'authorization');
    validate('candidate-learning-unit', value);
    validateTexts(collectStrings(value));
    const sent = this.store.snapshot().sent[this.request.requestId];
    guard(sent && value.requestId === this.request.requestId && value.contextId === this.context.contextId
      && canonical(value.skill) === canonical(this.request.skill), 'CORRELATION_INVALID', 'domain');
    this.assertDomain(value);
    const dependencies = this.dependencies(value, sent.context);
    const revalidate = () => {
      this.check(target, 'import');
      this.check(resource, 'import');
      for (const dependency of dependencies) this.check(dependency, 'retain-derived');
    };
    revalidate();
    let retainOriginal = false;
    try { this.check(resource, 'retain-original'); retainOriginal = true; }
    catch (error) {
      if (!['AUTH_DENIED', 'AUTH_INDETERMINATE'].includes(error.message)) throw error;
    }
    const equivalence = checksum(canonical(value));
    const exact = retainOriginal ? checksum(original) : undefined;
    return this.store.atomic(draft => {
      const prior = Object.values(draft.revisions).find(row => row.equivalence === equivalence && row.requestId === this.request.requestId);
      if (prior) {
        this.#record(original, transport, channel, 'duplicate', draft, retainOriginal, prior.id);
        return {revisionId: prior.id, outcome: exact && prior.originalDigest === exact ? 'exact' : 'equivalent'};
      }
      const revisionId = `revision-${draft.nextRevision++}`;
      draft.revisions[revisionId] = {id: revisionId, unit: this.unit, requestId: value.requestId,
        value, dependencies, equivalence, originalDigest: exact};
      this.#record(original, transport, channel, 'received', draft, retainOriginal, revisionId);
      draft.notifications.push({unit: this.unit, revisionId});
      return {revisionId, outcome: 'new'};
    }, {...options, revalidate: () => {
      revalidate();
      if (retainOriginal) this.check(resource, 'retain-original');
    }});
  }
  readOriginal(originalId) {
    const state = this.store.snapshot();
    const record = state.imports.find(item => item.originalId === originalId);
    guard(record, 'ORIGINAL_UNAVAILABLE', 'authorization');
    this.revision(record.revisionId, 'read', state);
    this.check(`response:${record.requestId}`, 'retain-original');
    return state.originals[originalId];
  }
  revision(id, purpose, state = this.store.snapshot()) {
    this.check(unitResource(this.unit), purpose);
    const revision = state.revisions[id];
    guard(revision?.unit === this.unit, 'REVISION_SCOPE', 'authorization');
    for (const resource of revision.dependencies) this.check(resource, 'retain-derived');
    return revision;
  }
  review(revisionId, {sufficient, support}) {
    const revision = this.revision(revisionId, 'review');
    const value = revision.value;
    const semanticStates = ['verified-sufficient', 'resolvable-insufficient', 'conflict-or-refuted', 'not-verifiable'];
    guard(Object.keys(support).length === value.claims.length, 'REVIEW_INCOMPLETE', 'semantics');
    const claims = value.claims.map(claim => {
      const state = support[claim.id];
      guard(semanticStates.includes(state), 'REVIEW_INCOMPLETE', 'semantics');
      if (state !== 'not-verifiable') guard(claim.references.length, 'SUPPORT_NEEDS_REFERENCE', 'semantics');
      if (state === 'verified-sufficient' && claim.kind === 'teacher-attribution') {
        const context = this.store.snapshot().sent[revision.requestId].context;
        guard(claim.references.some(ref => context.sources.some(source => sourceKey(source) === referenceKey(ref)
          && source.provenance === 'teacher-statement')), 'TEACHER_SOURCE_REQUIRED', 'semantics');
      }
      return {claimId: claim.id, support: state};
    });
    const minimum = hasText(value.scope) && hasText(value.summary)
      && value.objectives.some(item => hasText(item.text))
      && value.cornell.some(item => hasText(item.cue) && hasText(item.notes))
      && value.concepts.some(item => hasText(item.label) && hasText(item.description))
      && value.recall.some(item => hasText(item.question) && hasText(item.modelAnswer));
    const unresolved = claims.some(({claimId, support: state}) => state !== 'verified-sufficient'
      && affectsClaims(value.claims.find(claim => claim.id === claimId)));
    const eligibility = sufficient !== true || !minimum ? 'draft' : value.gaps.length || unresolved ? 'partial' : 'complete';
    const diagnostics = value.gaps.map(() => ({code: 'DECLARED_GAP', phase: 'semantics', severity: 'omission', pointer: '/gaps'}));
    for (const [index, claim] of claims.entries()) {
      if (claim.support !== 'verified-sufficient') diagnostics.push({code: 'SUPPORT_UNVERIFIED', phase: 'semantics', severity: 'unverified', pointer: `/claims/${index}`});
    }
    if (!minimum || sufficient !== true) diagnostics.push({code: 'MINIMUM_INSUFFICIENT', phase: 'review', severity: 'blocking', pointer: ''});
    const report = validate('validation-report', {kind: 'validation-report', contractVersion: initialVersion,
      revisionId, diagnostics, claims, eligibility});
    return this.store.atomic(draft => {
      draft.reviews[revisionId] = report;
      delete draft.approvals[revisionId];
      return report;
    });
  }
  approve(revisionId, modality) {
    this.revision(revisionId, 'approve');
    const report = this.store.snapshot().reviews[revisionId];
    guard(report?.eligibility === modality && ['partial', 'complete'].includes(modality), 'NOT_PUBLISHABLE', 'review');
    return this.store.atomic(draft => {
      draft.approvals[revisionId] = {actor: this.actor, revisionId, modality};
    });
  }
  publish(revisionId, options = {}) {
    const check = (state = this.store.snapshot()) => {
      this.revision(revisionId, 'publish', state);
      const approval = state.approvals[revisionId];
      const report = state.reviews[revisionId];
      guard(approval?.actor === this.actor && approval.modality === report?.eligibility, 'APPROVAL_REQUIRED', 'publish');
      return report;
    };
    const report = check();
    return this.store.atomic(draft => {
      draft.current = {revisionId, modality: report.eligibility};
      return draft.current;
    }, {...options, revalidate: () => check()});
  }
  study() {
    const state = this.store.snapshot();
    const revision = this.revision(state.current.revisionId, 'read', state);
    return {scope: revision.value.scope, notes: revision.value.cornell.map(item => ({id: item.id, cue: item.cue, text: item.notes})),
      extras: revision.value.extras.map(item => ({id: item.id, text: item.text})),
      recall: revision.value.recall.map(({id, question}) => ({id, question})),
      gaps: revision.value.gaps, claims: state.reviews[revision.id].claims};
  }
  incorporate(blockId) {
    const state = this.store.snapshot();
    const revision = this.revision(state.current.revisionId, 'edit-notebook', state);
    const block = revision.value.cornell.find(item => item.id === blockId);
    guard(block, 'BLOCK_NOT_FOUND', 'domain');
    this.store.atomic(draft => {
      if (!draft.notebook.incorporated.some(item => item.revisionId === revision.id && item.blockId === block.id)) {
        draft.notebook.incorporated.push({revisionId: revision.id, blockId: block.id, text: block.notes});
      }
    });
  }
  annotations() {
    const state = this.store.snapshot();
    this.revision(state.current.revisionId, 'read', state);
    return state.notebook.annotations.map(item => ({...item,
      anchorState: state.notebook.incorporated.some(block => block.blockId === item.anchor && block.revisionId === item.anchorRevision) ? 'valid' : 'needs-reanchor'}));
  }
  reanchor(annotationId, revisionId, blockId) {
    this.revision(revisionId, 'edit-notebook');
    this.store.atomic(draft => {
      const annotation = draft.notebook.annotations.find(item => item.id === annotationId);
      guard(annotation && draft.notebook.incorporated.some(item => item.blockId === blockId && item.revisionId === revisionId), 'ANCHOR_INVALID', 'domain');
      annotation.anchor = blockId;
      annotation.anchorRevision = revisionId;
    });
  }
  practice(recallId, answer) {
    const state = this.store.snapshot();
    const revision = this.revision(state.current.revisionId, 'practice', state);
    guard(revision.value.recall.some(item => item.id === recallId) && typeof answer === 'string' && hasText(answer), 'EVIDENCE_INVALID', 'domain');
    return this.store.atomic(draft => {
      const id = `evidence-${draft.evidence.length + 1}`;
      draft.evidence.push({id, actor: this.actor, revisionId: revision.id, recallId, answer});
      return id;
    });
  }
  evaluate(evidenceId, result) {
    this.check(unitResource(this.unit), 'evaluate');
    this.store.atomic(draft => {
      guard(draft.evidence.some(item => item.id === evidenceId), 'EVIDENCE_NOT_FOUND', 'domain');
      draft.evaluations.push({evidenceId, result, actor: this.actor, method: 'human'});
    });
  }
}
