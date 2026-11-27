// Section 2: other drugs that act on caffeine's receptors, and what they treat

async function showQuery2() {
  const query = await loadQuery('queries/query2.rq');
  document.getElementById('query2-code').textContent = query;
  document.getElementById('query2-link').href = 'https://query.wikidata.org/#' + encodeURIComponent(query);

  const rows = await runQuery(query);
  document.getElementById('query2-count').textContent = rows.length;

  const table = document.getElementById('query2-results');
  table.innerHTML = '';

  for (const row of rows) {
    const tr = document.createElement('tr');
    tr.appendChild(linkCell(row.drug.value, row.drugLabel.value));
    tr.appendChild(linkCell(row.condition.value, row.conditionLabel.value));
    table.appendChild(tr);
  }

  drawChart(rows);   // after the table, so the table still shows if the chart fails
}

// bar chart: how many conditions each drug treats
function drawChart(rows) {
  const counts = {};
  for (const row of rows) {
    const drug = row.drugLabel.value;
    counts[drug] = (counts[drug] || 0) + 1;
  }

  new Chart(document.getElementById('query2-chart'), {
    type: 'bar',
    data: {
      labels: Object.keys(counts),
      datasets: [{ data: Object.values(counts), backgroundColor: '#e8743b' }]
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } }
    }
  });
}

showQuery2().catch(error => {
  document.getElementById('query2-count').textContent = '(error: ' + error.message + ')';
});
