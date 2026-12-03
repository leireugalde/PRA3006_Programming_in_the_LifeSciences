// Section 2: other drugs that act on caffeine's receptors, and what they treat
// Language: JavaScript. Uses loadQuery, runQuery, linkCell and barChart from wikidata.js
//same pattern as query1

async function showQuery2() {
  const query = await loadQuery('queries/query2.rq'); //load sparql query from queries/query2.rq.
    //show  query in the code box and the run on wikidata link.
  document.getElementById('query2-code').textContent = query;
  document.getElementById('query2-link').href = 'https://query.wikidata.org/#' + encodeURIComponent(query);

  const rows = await runQuery(query); //run on wikidata, write number results above
  document.getElementById('query2-count').textContent = rows.length;

  // table
  const table = document.getElementById('query2-results'); //fill table inside the fold-out 
  table.innerHTML = ''; //remove loading part
  for (const row of rows) { //for loop one table row for every drug-condition pair.
    const tr = document.createElement('tr');
      //Two linked cells: the drug and the condition it treats.
      //ex. row.drug, row.drugLabel match variables query2
    tr.appendChild(linkCell(row.drug.value, row.drugLabel.value));
    tr.appendChild(linkCell(row.condition.value, row.conditionLabel.value));
    table.appendChild(tr);
  }

  // chart: how many conditions each drug treats
  const counts = {};
  for (const row of rows) { // every row is one condition for one drug, so count the rows per drug
    const drug = row.drugLabel.value;
    counts[drug] = (counts[drug] || 0) + 1; //count so far and its sum 
  }
  barChart('#query2-chart', counts, 'conditions'); //draw d3
}

showQuery2().catch(error => {
  document.getElementById('query2-count').textContent = '(error: ' + error.message + ')';
});
// error message in case of issues when running the function