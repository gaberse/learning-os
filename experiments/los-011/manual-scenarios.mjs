import {load} from './harness-fixtures.mjs';

export function manualScenario(scenario) {
  if (!['complete', 'partial', 'insufficient'].includes(scenario)) throw new Error('E6_SCENARIO');
  const context = load('context.json');
  const request = load('request.json');
  context.contextId = `context-${scenario}`;
  request.contextId = context.contextId;
  request.requestId = `request-${scenario}`;
  if (scenario === 'complete') {
    context.session.scope = 'Orden de una cola FIFO';
    context.sources = context.sources.filter(source => source.alias !== 'src-c');
    for (const source of context.sources) source.excerpts = source.excerpts.filter(excerpt => ['a1', 'b2'].includes(excerpt.id));
  } else if (scenario === 'insufficient') {
    context.session.scope = 'Colas FIFO. Todavía faltan las fuentes de esta sesión.';
    for (const source of context.sources) {
      source.status = 'missing';
      source.excerpts = [];
    }
  }
  return {context, request};
}
