export default function init(el) {
  const row = el.querySelector(':scope > div');
  if (!row) return;
  row.className = 'event-hero-inner';
  for (const cell of row.children) {
    const isMedia = cell.querySelector('picture') && !cell.querySelector('h1, h2, h3, p:not(:has(picture))');
    cell.className = isMedia ? 'event-hero-media' : 'event-hero-text';
  }
}
