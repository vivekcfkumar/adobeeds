export default function init(el) {
  const list = document.createElement('ul');
  list.className = 'event-cards-list';
  for (const row of el.querySelectorAll(':scope > div')) {
    const card = document.createElement('li');
    card.className = 'event-cards-card';
    for (const cell of [...row.children]) {
      const isMedia = cell.querySelector('picture') && !cell.textContent.trim();
      cell.className = isMedia ? 'event-cards-image' : 'event-cards-body';
      if (isMedia) card.prepend(cell); else card.append(cell);
    }
    list.append(card);
  }
  el.replaceChildren(list);
}
