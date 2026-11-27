// switch between the tabs on the right

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

function showTab(id) {
  tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.tab === id));
  panels.forEach(panel => panel.classList.toggle('active', panel.id === id));
  window.scrollTo(0, 0);
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => showTab(tab.dataset.tab));
});
