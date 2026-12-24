import {test} from 'node:test';
import assert from 'node:assert/strict';
import {load, actor, workspace} from './harness-fixtures.mjs';
import {MemoryStore, Policy} from './policy.mjs';
import {authorizeBackupSelection, restoreProbe} from './backup.mjs';

function setup() {
  const store = new MemoryStore({workspace, restored: null, previous: 'contenido anterior válido'});
  const policy = new Policy();
  policy.addWorkspace(workspace, actor);
  for (const resource of ['backup:workspace', 'record:source-v1', 'record:notebook-1', 'attachment:attachment-1']) {
    policy.set(actor, workspace, resource, 'restore', 'allow');
  }
  const packet = load('backup-packet.json');
  for (const attachment of packet.attachments) attachment.bytes = Uint8Array.from(attachment.bytes);
  const authorizedInventory = load('backup-expected.json');
  return {store, policy, actor, workspace, authorizedInventory, packet};
}

test('E4 / C9 — restaura inventario exacto e idempotente', () => {
  const args = setup();
  const previous = args.store.snapshot().previous;
  const first = restoreProbe(args);
  assert.deepEqual(first.records.map(record => record.id), ['notebook-1', 'source-v1']);
  assert.deepEqual(first.attachments[0].bytes, new TextEncoder().encode('LOS-011 fixture\n'));
  assert.deepEqual(restoreProbe(args), first);
  assert.equal(args.store.snapshot().previous, previous);
});

test('E4 / C9 — un manifiesto coherente con un extra no autoriza ese extra', () => {
  const args = setup();
  const {packet, store} = args;
  const prior = store.snapshot();
  packet.records.push({...packet.records[0], id: 'unexpected'});
  packet.manifest.records.push({...packet.manifest.records[0], id: 'unexpected'});
  assert.throws(() => restoreProbe(args), {message: 'BACKUP_INVENTORY'});
  assert.deepEqual(store.snapshot(), prior);
});

test('E4 / C9 — entradas inválidas: duplicados, bytes alterados, extras, relaciones, versiones y recursos', () => {
  const scenarios = [
    ['DUPLICATE_ID', p => p.records.push(p.records[0])],
    ['BACKUP_RELATION', p => { p.records[1].references = ['absent']; }],
    ['BACKUP_INTEGRITY', p => { p.attachments[0].bytes[0] ^= 1; }],
    ['BACKUP_INTEGRITY', p => { p.records[1].data.title = 'otra nota'; }],
    ['BACKUP_INVENTORY', p => p.attachments.pop()],
    ['CONTRACT_VERSION', p => { p.manifest.contractVersion = '99.0.0'; }],
    ['BACKUP_RECORD', p => { p.records[1].data.permission = 'all'; }],
    ['BACKUP_RESOURCE_LIMIT', p => { p.attachments[0].bytes = new Uint8Array(128 * 1024 + 1); }],
  ];
  for (const [code, modify] of scenarios) {
    const args = setup();
    const prior = args.store.snapshot();
    modify(args.packet);
    assert.throws(() => restoreProbe(args), {message: code});
    assert.deepEqual(args.store.snapshot(), prior);
  }
});

test('E4 / C9 — aborto, escritura concurrente y revocación conservan el estado válido', () => {
  const args = setup();
  const prior = args.store.snapshot();
  assert.throws(() => restoreProbe({...args, options: {beforeCommit: () => { throw new Error('INTERRUPTED'); }}}), {message: 'INTERRUPTED'});
  assert.deepEqual(args.store.snapshot(), prior);
  assert.throws(() => restoreProbe({...args, options: {beforeCommit: () => args.store.atomic(draft => { draft.previous = 'edición concurrente'; })}}), {message: 'STALE_STATE'});
  assert.deepEqual(args.store.snapshot(), {...prior, previous: 'edición concurrente'});
  assert.throws(() => restoreProbe({...args, options: {beforeCommit: () => args.policy.set(actor, workspace, 'attachment:attachment-1', 'restore', 'revoke')}}), {message: 'AUTH_DENIED'});
  assert.equal(args.store.snapshot().restored, null);
});

test('E5 / C9 — permiso de respaldo independiente de restauración y revocable', () => {
  const args = setup();
  assert.throws(() => authorizeBackupSelection(args), {message: 'AUTH_INDETERMINATE'});
  for (const resource of ['backup:workspace', 'record:source-v1', 'record:notebook-1', 'attachment:attachment-1']) {
    args.policy.set(actor, workspace, resource, 'backup', 'allow');
  }
  assert.deepEqual(authorizeBackupSelection(args), load('backup-expected.json'));
  args.policy.set(actor, workspace, 'attachment:attachment-1', 'backup', 'revoke');
  assert.throws(() => authorizeBackupSelection(args), {message: 'AUTH_DENIED'});
  assert.equal(restoreProbe(args).attachments.length, 1);
});
