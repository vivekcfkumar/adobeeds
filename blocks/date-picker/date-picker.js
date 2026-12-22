// SAP UDEX date picker (built from tools/udex into scripts/vendor/udex/v<version>/).
// The weekly UDEX workflow bumps this version when it opens an update PR.
const UDEX_VERSION = '2.63.1';
const UDEX_URL = new URL(`../../scripts/vendor/udex/v${UDEX_VERSION}/udex-date-picker.js`, import.meta.url);

const DEFAULTS = { label: 'Date', selection: 'single', min: '', max: '' };

// Reads the authored key | value rows (Label, Selection, Min, Max).
function readConfig(el) {
  const config = { ...DEFAULTS };
  for (const row of el.querySelectorAll(':scope > div')) {
    const [key, value] = row.children;
    const name = key?.textContent.trim().toLowerCase();
    if (name && name in config) config[name] = value?.textContent.trim() ?? '';
  }
  return config;
}

// UDEX reports values in the picker's value format (yyyy-MM-dd); fall back to UTC timestamps.
function toIsoDates(detail) {
  const values = (detail?.selectedValues ?? []).flatMap((v) => String(v).split(/\s+[-–]\s+/))
    .map((v) => v.trim()).filter((v) => /^\d{4}-\d{2}-\d{2}$/.test(v));
  if (values.length) return values;
  return (detail?.selectedDates ?? []).filter(Boolean)
    .map((ts) => new Date(ts * 1000).toISOString().slice(0, 10));
}

function whenNear(el) {
  return new Promise((resolve) => {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      resolve();
    }, { rootMargin: '300px' });
    io.observe(el);
  });
}

let count = 0;

export default function init(el) {
  const config = readConfig(el);
  const range = config.selection.toLowerCase() === 'range';

  count += 1;
  // Own visible label so it follows the page's colors; UDEX's built-in label is light-theme only.
  const label = document.createElement('span');
  label.className = 'date-picker-label';
  label.id = `date-picker-label-${count}`;
  label.textContent = config.label;

  const picker = document.createElement('udex-date-picker');
  picker.className = 'date-picker-field';
  picker.setAttribute('accessible-name-ref', label.id);
  picker.setAttribute('value-format', 'yyyy-MM-dd');
  picker.setAttribute('display-format', 'medium');
  if (range) picker.setAttribute('selection-mode', 'Range');
  if (config.min) picker.setAttribute('min-date', config.min);
  if (config.max) picker.setAttribute('max-date', config.max);

  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'date-picker-clear';
  clear.textContent = range ? 'Clear dates' : 'Clear date';
  clear.hidden = true;

  const emit = (dates) => {
    const [from = null, to = from] = dates;
    clear.hidden = !from;
    el.dataset.from = from ?? '';
    el.dataset.to = to ?? '';
    el.dispatchEvent(new CustomEvent('date-picker-change', { bubbles: true, detail: { from, to } }));
  };

  picker.addEventListener('selection-change', (e) => emit(picker.value ? toIsoDates(e.detail) : []));
  // Typing the field empty doesn't fire selection-change.
  picker.addEventListener('change', () => { if (!picker.value) emit([]); });
  clear.addEventListener('click', () => {
    picker.value = '';
    emit([]);
    picker.focus();
  });

  const field = document.createElement('div');
  field.className = 'date-picker-control';
  field.append(label, picker, clear);
  el.replaceChildren(field);

  // Load the 1 MB UDEX bundle in the background once the block nears the viewport. Not awaited:
  // the section stays hidden until its blocks finish init, so waiting here would never resolve.
  whenNear(el)
    .then(() => import(UDEX_URL.href))
    .then(() => el.classList.add('is-ready'))
    .catch((error) => {
      // eslint-disable-next-line no-console
      console.error('UDEX date picker failed to load', error);
      el.classList.add('is-failed');
    });
}
