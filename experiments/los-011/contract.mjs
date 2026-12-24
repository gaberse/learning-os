import Ajv2020 from 'ajv/dist/2020.js';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

export class ContractError extends Error {
  constructor(code, phase, pointer = '') {
    super(code);
    this.diagnostic = {code, phase, severity: 'blocking', pointer};
  }
}
export function guard(condition, code, phase, pointer = '') {
  if (!condition) throw new ContractError(code, phase, pointer);
}

const ids = ['common', 'authorized-context', 'processing-request', 'candidate-learning-unit',
  'skill-manifest', 'import-record', 'validation-report', 'backup-manifest'];
const ajv = new Ajv2020({strict: true});
const schemas = new Map(ids.map(id => {
  const schema = JSON.parse(readFileSync(new URL(`../../docs/contracts/learning-processing/schemas/${id}.json`, import.meta.url), 'utf8'));
  ajv.addSchema(schema);
  return [id, schema.$id];
}));
for (const id of schemas.values()) ajv.getSchema(id);
export function validate(kind, value) {
  guard(value?.contractVersion === '1.0.0', 'CONTRACT_VERSION', 'contract', '/contractVersion');
  const check = ajv.getSchema(schemas.get(kind));
  guard(check?.(value), 'SCHEMA_INVALID', 'contract', check?.errors?.[0]?.instancePath ?? '');
  return value;
}

export const maxBytes = 128 * 1024;
const maxDepth = 24;
const maxTokens = 24000;
export function decodeTransport(original) {
  guard(typeof original === 'string', 'INVALID_TRANSPORT', 'transport');
  guard(Buffer.byteLength(original) <= maxBytes, 'BYTE_LIMIT', 'transport');
  // A browser paste is a JS string. Reject ill-formed UTF-16 instead of changing pasted values.
  guard(!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/u.test(original), 'INVALID_UNICODE', 'transport');
  let text = original.trim();
  let transport = 'raw-json';
  if (text.startsWith('```')) {
    const match = /^```(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n```$/i.exec(text);
    guard(match && !/^```/m.test(match[1]), 'TRANSPORT_AMBIGUOUS', 'transport');
    text = match[1];
    transport = 'json-fence';
  } else if (text.startsWith('{') && text.includes('&#x20;')) {
    const lines = text.split(/\r?\n/);
    const wrapped = lines.length > 2 && lines.slice(0, -1).every(line => /(?<!\\)\\$/.test(line))
      && !lines.at(-1).endsWith('\\');
    if (wrapped) {
      const unwrapped = lines.map((line, i) => {
        const unwrappedLine = i === lines.length - 1 ? line : line.slice(0, -1);
        return unwrappedLine.replace(/^(?:&#x20;)+/, prefix => ' '.repeat(prefix.length / 6));
      }).join('\n');
      guard(!/\\|&(?:#\w+|[a-z]+);/i.test(unwrapped), 'TRANSPORT_AMBIGUOUS', 'transport');
      text = unwrapped;
      transport = 'markdown-line-wrap';
    }
  }
  guard(text.trimStart().startsWith('{'), 'INVALID_TRANSPORT', 'transport');
  inspectTokens(text);
  let value;
  try { value = JSON.parse(text); }
  catch { throw new ContractError('INVALID_JSON', 'syntax'); }
  return {value, transport, original};
}

function inspectTokens(text) {
  const stack = [];
  let tokens = 0;
  const pattern = /"(?:[^"\\\u0000-\u001f]|\\[\s\S])*"|[{}\[\]]/g;
  for (const match of text.matchAll(pattern)) {
    guard(++tokens <= maxTokens, 'TOKEN_LIMIT', 'syntax');
    const token = match[0];
    if (token === '{' || token === '[') {
      stack.push(token === '{' ? new Set() : null);
      guard(stack.length <= maxDepth, 'DEPTH_LIMIT', 'syntax');
    } else if (token === '}' || token === ']') {
      stack.pop();
    } else if (stack.at(-1) && /^\s*:/.test(text.slice(match.index + token.length))) {
      let key;
      try { key = JSON.parse(token); }
      catch { throw new ContractError('INVALID_JSON', 'syntax'); }
      const keys = stack.at(-1);
      guard(!keys.has(key), 'DUPLICATE_KEY', 'syntax');
      keys.add(key);
    }
  }
}

export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value !== null && typeof value === 'object') {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}
export function checksum(value) {
  return createHash('sha256').update(value).digest('hex');
}
export function unique(values, phase = 'domain') {
  guard(values.length === new Set(values).size, 'DUPLICATE_ID', phase);
}
