const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.card[data-kind]')];
const status = document.querySelector('#filter-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const card of cards) {
    card.hidden = selected.dataset.filter !== 'all' && card.dataset.kind !== selected.dataset.filter;
  }
  const count = cards.filter((card) => !card.hidden).length;
  status.textContent = count === 1 ? '1 project shown' : `${count} projects shown`;
});
