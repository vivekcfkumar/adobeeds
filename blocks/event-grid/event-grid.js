const CALENDAR = '<svg class="event-grid-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

export function filterGrid(el, region) {
  el.dataset.filter = region;
  for (const card of el.querySelectorAll('.event-grid-card')) {
    card.hidden = region !== 'all' && !card.dataset.region?.split(' ').includes(region);
  }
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
      date?.insertAdjacentHTML('afterbegin', CALENDAR);
      for (const a of body.querySelectorAll('a')) {
        a.closest('p')?.classList.add('event-grid-cta');
        if (!a.classList.contains('btn')) a.classList.add('event-grid-link');
      }
      card.append(body);
    }
    list.append(card);
  }
  el.replaceChildren(list);
  if (el.dataset.filter) filterGrid(el, el.dataset.filter);
}
