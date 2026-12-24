import {readFileSync} from 'node:fs';
import {manualScenario} from './manual-scenarios.mjs';

const scenario = process.argv[2];
if (!['complete', 'partial', 'insufficient'].includes(scenario)) {
  console.error('Usage: node manual-prompt.mjs complete|partial|insufficient');
  process.exit(1);
}
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const {context, request} = manualScenario(scenario);
const skill = read('../../skills/lecture-processing/SKILL.md').trim();
const rubric = read('../../skills/lecture-processing/RUBRIC.md').trim();
const path = '../../docs/contracts/learning-processing/schemas/';
console.log(`Prueba sintética de Learning OS. Usa la skill y la rúbrica incluidas abajo. Trabaja solo con el texto de este mensaje y no abras enlaces ni uses herramientas, conectores o archivos externos.\n\nSkill portable\n${skill}\n\nRúbrica\n${rubric}\n\nEstas son las únicas fuentes disponibles. Entrega exclusivamente un bloque JSON. Usa el esquema y las definiciones transcritas abajo.\n\nContexto\n${JSON.stringify(context, null, 2)}\n\nSolicitud\n${JSON.stringify(request, null, 2)}\n\nEsquema de salida\n${read(path + 'candidate-learning-unit.json')}\n\nDefiniciones compartidas\n${read(path + 'common.json')}`);
