const CALENDAR = '<svg class="event-grid-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august',
  'september', 'october', 'november', 'december'];
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

// "June 14, 2027", "August 17–18, 2027" or "September 2027" → [start, end] as yyyy-mm-dd.
export function parseEventDates(text) {
  const match = text.replace(/\s+/g, ' ').trim()
    .match(/^([a-z]+)\.? (?:(\d{1,2})(?: ?[–-] ?(\d{1,2}))?,? )?(\d{4})$/i);
  if (!match) return null;
  const [, monthName, first, last, yearText] = match;
  const month = MONTHS.findIndex((m) => m.startsWith(monthName.toLowerCase().slice(0, 3)));
  if (month < 0) return null;
  const year = Number(yearText);
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  // A month without days ("September 2027") spans the whole month.
  if (!first) return [iso(year, month, 1), iso(year, month, lastDay)];
  return [iso(year, month, Number(first)), iso(year, month, Number(last || first))];
}

// Shows the cards that match the region tab and overlap the chosen dates (both optional).
export function filterGrid(el, filter) {
  const { region, from, to } = typeof filter === 'string' ? { region: filter } : filter;
  if (region !== undefined) el.dataset.filter = region;
  if (from !== undefined) el.dataset.from = from ?? '';
  if (to !== undefined) el.dataset.to = to ?? '';
  const active = el.dataset.filter || 'all';
  const start = el.dataset.from;
  const end = el.dataset.to || start;
  let shown = 0;
  for (const card of el.querySelectorAll('.event-grid-card')) {
    const inRegion = active === 'all' || card.dataset.region?.split(' ').includes(active);
    // Cards without a readable date stay visible rather than vanish under a date filter.
    const inDates = !start || !card.dataset.start
      || (card.dataset.end >= start && card.dataset.start <= end);
    card.hidden = !(inRegion && inDates);
    if (!card.hidden) shown += 1;
  }
  const empty = el.querySelector('.event-grid-empty');
  if (empty) empty.hidden = shown > 0;
}

export default function init(el) {
  const list = document.createElement('ul');
  list.className = 'event-grid-list';
  for (const row of el.querySelectorAll(':scope > div')) {
    const [media, body, region] = row.children;
    const card = document.createElement('li');
    card.className = 'event-grid-card';
    const regions = region?.textContent.toLowerCase().split(',').map((r) => r.trim()).filter(Boolean);
    if (regions?.length) card.dataset.region = regions.join(' ');
    if (media?.querySelector('picture')) {
      media.className = 'event-grid-image';
      card.append(media);
    }
    if (body) {
      body.className = 'event-grid-body';
      const date = body.querySelector(':is(h2, h3, h4) ~ p:not(:has(a, picture))')
        ?? body.querySelector('p:not(:has(a, picture))');
      date?.classList.add('event-grid-date');
      const dates = date && parseEventDates(date.textContent);
      if (dates) [card.dataset.start, card.dataset.end] = dates;
      date?.insertAdjacentHTML('afterbegin', CALENDAR);
      for (const a of body.querySelectorAll('a')) {
        a.closest('p')?.classList.add('event-grid-cta');
        if (!a.classList.contains('btn')) a.classList.add('event-grid-link');
      }
      card.append(body);
    }
    list.append(card);
  }
  const empty = document.createElement('p');
  empty.className = 'event-grid-empty';
  empty.textContent = 'No events match your selection.';
  empty.role = 'status';
  empty.hidden = true;
  el.replaceChildren(list, empty);
  if (el.dataset.filter || el.dataset.from) filterGrid(el, {});

  // A date-picker block in the same section filters this grid by date.
  el.closest('.section')?.addEventListener('date-picker-change', (e) => {
    filterGrid(el, { from: e.detail.from, to: e.detail.to });
  });
}
