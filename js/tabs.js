// tabs.js switch between the tabs on the right
// JavaScript is used 

// Finds all ".tab" buttons in the html file and call the list "tabs". follows css style 
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

// function opening section with id and highlighting/brown the tab (active)
function showTab(id) {
  tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.tab === id)); // loop go through every tab button
  // Does toggle -> if active, condition is true. not active = false = removes (like if else)
  panels.forEach(panel => panel.classList.toggle('active', panel.id === id));
  // Only matching section keeps active
  window.scrollTo(0, 0); 
}

// even listener for each tab (wait for click and then run code)
tabs.forEach(tab => { 
  tab.addEventListener('click', () => showTab(tab.dataset.tab)); // click which allows opening button (from html)
});
