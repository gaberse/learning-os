import {canonical, checksum, guard, maxBytes, unique, validate} from './contract.mjs';

const ordered = items => [...items].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const normalize = manifest => ({...manifest, records: ordered(manifest.records), attachments: ordered(manifest.attachments)});

export function authorizeBackupSelection({actor, workspace, policy, authorizedInventory}) {
  const inventory = validate('backup-manifest', authorizedInventory);
  guard(inventory.workspace === workspace, 'WORKSPACE_DENIED', 'authorization');
  policy.check(actor, workspace, 'backup:workspace', 'backup');
  for (const record of inventory.records) policy.check(actor, workspace, `record:${record.id}`, 'backup');
  for (const attachment of inventory.attachments) policy.check(actor, workspace, `attachment:${attachment.id}`, 'backup');
  return structuredClone(inventory);
}

export function restoreProbe({actor, workspace, policy, store, authorizedInventory, packet, options = {}}) {
  const manifest = validate('backup-manifest', packet.manifest);
  const expected = validate('backup-manifest', authorizedInventory);
  guard(manifest.workspace === workspace && expected.workspace === workspace, 'WORKSPACE_DENIED', 'authorization');
  guard(store.snapshot().workspace === workspace, 'WORKSPACE_DENIED', 'authorization');
  guard(Array.isArray(packet.records) && Array.isArray(packet.attachments)
    && packet.records.length <= 1000 && packet.attachments.length <= 1000, 'BACKUP_RESOURCE_LIMIT', 'restore');
  const revalidate = () => {
    policy.check(actor, workspace, 'backup:workspace', 'restore');
    for (const record of expected.records) policy.check(actor, workspace, `record:${record.id}`, 'restore');
    for (const attachment of expected.attachments) policy.check(actor, workspace, `attachment:${attachment.id}`, 'restore');
  };
  revalidate();
  unique(manifest.records.map(record => record.id), 'restore');
  unique(manifest.attachments.map(item => item.id), 'restore');
  unique(packet.records.map(record => record.id), 'restore');
  unique(packet.attachments.map(item => item.id), 'restore');
  guard(canonical(normalize(manifest)) === canonical(normalize(expected)), 'BACKUP_INVENTORY', 'restore');
  const records = ordered(packet.records);
  const attachments = ordered(packet.attachments);
  const index = new Set(records.map(record => record.id));
  const sourceVersions = new Set(records.filter(record => record.type === 'source-version').map(record => record.id));
  guard(records.length === expected.records.length && attachments.length === expected.attachments.length, 'BACKUP_INVENTORY', 'restore');
  let bytes = 0;
  const actualRecords = records.map(record => {
    guard(Object.keys(record).length === 5 && ['id', 'version', 'type', 'references', 'data'].every(key => Object.hasOwn(record, key)), 'BACKUP_RECORD', 'restore');
    guard(record.data && Object.keys(record.data).length === 1 && typeof record.data.title === 'string', 'BACKUP_RECORD', 'restore');
    guard(Array.isArray(record.references) && record.references.length <= 100 && record.references.every(ref => index.has(ref)), 'BACKUP_RELATION', 'restore');
    unique(record.references, 'restore');
    const encoded = canonical(record);
    bytes += Buffer.byteLength(encoded);
    const {id, version, type, references} = record;
    return {id, version, type, references, digest: checksum(encoded)};
  });
  const actualAttachments = attachments.map(item => {
    guard(Object.keys(item).length === 3 && sourceVersions.has(item.sourceVersion)
      && item.bytes instanceof Uint8Array, 'BACKUP_ATTACHMENT', 'restore');
    bytes += item.bytes.length;
    guard(bytes <= maxBytes, 'BACKUP_RESOURCE_LIMIT', 'restore');
    return {id: item.id, sourceVersion: item.sourceVersion, digest: checksum(item.bytes), size: item.bytes.length};
  });
  guard(bytes <= maxBytes, 'BACKUP_RESOURCE_LIMIT', 'restore');
  guard(canonical(actualRecords) === canonical(ordered(expected.records))
    && canonical(actualAttachments) === canonical(ordered(expected.attachments)), 'BACKUP_INTEGRITY', 'restore');
  // This oracle is a replacement snapshot. Source of destination permission and the expected
  // inventory are local inputs, independent of the manifest contained in the packet.
  const repeat = store.snapshot().restored;
  if (repeat && canonical(repeat) === canonical({records, attachments})) {
    guard(options.expected === undefined || options.expected === store.generation, 'STALE_STATE', 'restore');
    return repeat;
  }
  return store.atomic(draft => {
    guard(!draft.restored || canonical(draft.restored) === canonical({records, attachments}), 'DESTINATION_CHANGED', 'restore');
    draft.restored = {records, attachments};
    return draft.restored;
  }, {...options, revalidate});
}
