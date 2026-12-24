const plain = value => value.replace(/[&<>"']/g, symbol => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[symbol]);

// An inert study preview, with no URI or markup supplied by an external response.
export function renderStudy(view) {
  const items = [...view.notes.map(it => [it.cue, it.text]), ...view.extras.map(it => [it.text]),
    ...view.recall.map(it => [it.question])];
  return `<section><h1>${plain(view.scope)}</h1>${items.map(lines => lines.map(text => `<p>${plain(text)}</p>`).join('')).join('')}</section>`;
}
