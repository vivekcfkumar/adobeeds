import { filterGrid } from '../event-grid/event-grid.js';

let count = 0;

export default function init(el) {
  count += 1;
  const grid = [...el.closest('.section').querySelectorAll('.event-grid')]
    .find((g) => el.compareDocumentPosition(g) === Node.DOCUMENT_POSITION_FOLLOWING);
  if (grid) {
    grid.id ||= `event-grid-${count}`;
    grid.role = 'tabpanel';
  }
  const buttons = [...el.querySelectorAll(':scope > div')].map((row, i) => {
    const [label, key] = row.children;
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `event-tab-${count}-${i}`;
    tab.className = 'event-tabs-tab';
    tab.textContent = label.textContent.trim();
    tab.dataset.region = key?.textContent.trim().toLowerCase() || 'all';
    if (grid) tab.setAttribute('aria-controls', grid.id);
    return tab;
  });
  const select = (tab, focus) => {
    for (const t of buttons) {
      t.ariaSelected = t === tab;
      t.tabIndex = t === tab ? 0 : -1;
    }
    if (focus) tab.focus();
    if (!grid) return;
    grid.setAttribute('aria-labelledby', tab.id);
    filterGrid(grid, tab.dataset.region);
  };
  const list = document.createElement('div');
  list.className = 'event-tabs-list';
  list.role = 'tablist';
  list.append(...buttons);
  list.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) select(tab);
  });
  list.addEventListener('keydown', (e) => {
    const i = buttons.indexOf(e.target);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: -1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(buttons.at(next % buttons.length), true);
  });
  el.replaceChildren(list);
  if (buttons.length) select(buttons[0]);
}
