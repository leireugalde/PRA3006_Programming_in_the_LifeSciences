// functions used by query1.js and query2.js

// read a .rq file from the queries folder
async function loadQuery(file) {
  const response = await fetch(file);
  return await response.text();
}

// send the query to Wikidata and get the results back
async function runQuery(query) {
  const url = 'https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query);
  const response = await fetch(url);
  const data = await response.json();
  return data.results.bindings;
}

// make a table cell with a link in it
function linkCell(url, text) {
  const td = document.createElement('td');
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.textContent = text;
  td.appendChild(a);
  return td;
}
