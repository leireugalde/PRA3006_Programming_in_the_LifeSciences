// Section 1: proteins that caffeine interacts with
// Javascript:  Uses loadQuery (+show), runQuery, linkCell (fill table) and barChart (count and draw) from wikidata.js

// everything in section 1 in order
async function showQuery1() {
  const query = await loadQuery('queries/query1.rq'); //load sparql from own file
  document.getElementById('query1-code').textContent = query; //show query in code box
  document.getElementById('query1-link').href = 'https://query.wikidata.org/#' + encodeURIComponent(query); //wikidata link
    //finds elements through html id

  const rows = await runQuery(query); //run query on wikidata and wait for results
  document.getElementById('query1-count').textContent = rows.length; //add count

  // table. the <tbody> of the Section 1 table
  const table = document.getElementById('query1-results');
  table.innerHTML = ''; //remove loading message
  for (const row of rows) { //repeat for every result row (protein)
    const tr = document.createElement('tr'); //new table row made
    tr.appendChild(linkCell(row.protein.value, row.proteinLabel.value));
      //protein name linked to wikidata. same names as query1.rq
    const idCell = document.createElement('td');
    idCell.textContent = row.protein.value.split('/').pop(); //add number id from wikidata and link
    tr.appendChild(idCell);
    table.appendChild(tr); //final row table
  }

  // chart: how many proteins in each group
  const counts = {}; //open empty object
  for (const row of rows) {
    const group = proteinGroup(row.proteinLabel.value); //adding one count when something of group x is present
    counts[group] = (counts[group] || 0) + 1;
  }
  barChart('#query1-chart', counts, 'proteins'); //d3 made
}

// sort a protein into a group using its name with if statements 
function proteinGroup(name) {
  if (name.includes('Adenosine')) return 'Adenosine receptors';
  if (name.includes('Ryanodine')) return 'Ryanodine receptors';
  if (name.includes('Inositol')) return 'IP3 receptor';
  return 'Other/Unclassified'; 
}

showQuery1().catch(error => {
  document.getElementById('query1-count').textContent = '(error: ' + error.message + ')';
});

// START: run the function.catch runs ONLY IF something goes wrong, error instead of loading