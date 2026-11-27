// Section 1: proteins that caffeine interacts with

async function showQuery1() {
  const query = await loadQuery('queries/query1.rq');
  document.getElementById('query1-code').textContent = query;
  document.getElementById('query1-link').href = 'https://query.wikidata.org/#' + encodeURIComponent(query);

  const rows = await runQuery(query);
  document.getElementById('query1-count').textContent = rows.length;

  // table
  const table = document.getElementById('query1-results');
  table.innerHTML = '';
  for (const row of rows) {
    const tr = document.createElement('tr');
    tr.appendChild(linkCell(row.protein.value, row.proteinLabel.value));
    const idCell = document.createElement('td');
    idCell.textContent = row.protein.value.split('/').pop();
    tr.appendChild(idCell);
    table.appendChild(tr);
  }

  // chart: how many proteins in each group
  const counts = {};
  for (const row of rows) {
    const group = proteinGroup(row.proteinLabel.value);
    counts[group] = (counts[group] || 0) + 1;
  }
  barChart('#query1-chart', counts, 'proteins');
}

// sort a protein into a group using its name
function proteinGroup(name) {
  if (name.includes('Adenosine')) return 'Adenosine receptors';
  if (name.includes('Ryanodine')) return 'Ryanodine receptors';
  if (name.includes('Inositol')) return 'IP3 receptor';
  return 'Taste receptor';
}

showQuery1().catch(error => {
  document.getElementById('query1-count').textContent = '(error: ' + error.message + ')';
});
