import { loadFragment } from '../fragment/fragment.js';

const ICON = 'M7 10v11M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.5 21H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3l4-8a3 3 0 0 1 4 3.9Z';
const VOTES = [['down', 'No, this page was not helpful'], ['up', 'Yes, this page was helpful']];

export default function init(el) {
  const [question, response] = el.querySelectorAll(':scope > div');
  question.className = 'page-feedback-question';
  response?.classList.add('page-feedback-response');
  const actions = document.createElement('div');
  actions.className = 'page-feedback-actions';
  actions.role = 'group';
  actions.ariaLabel = question.textContent.trim();
  actions.innerHTML = VOTES.map(([vote, label]) => `<button type="button" class="page-feedback-${vote}" data-vote="${vote}" aria-label="${label}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON}"/></svg></button>`).join('');
  question.after(actions);

  actions.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const { vote } = btn.dataset;
    actions.querySelectorAll('button').forEach((b) => {
      b.disabled = true;
      b.ariaPressed = b === btn;
    });
    el.dataset.vote = vote;
    el.dispatchEvent(new CustomEvent('page-feedback', { bubbles: true, detail: { vote } }));
    const link = response?.querySelector('a[href*="/fragments/"]');
    if (link) (link.closest('p') || link).replaceWith(await loadFragment(new URL(link.href).pathname));
    if (response) response.ariaLive = 'polite';
  });
}
