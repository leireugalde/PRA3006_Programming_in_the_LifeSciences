// helper functions used by query1.js and query2.js
// Javascript, also uses d3 external connection. functions written once, queries share them 

// read a .rq file from the queries folder (steps done slowly)
async function loadQuery(file) {  
  const response = await fetch(file); // loads file
  return await response.text(); //turn reposnse into plain text 
}

// send the query to Wikidata and get the results back
async function runQuery(query) {
  const url = 'https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(query);
      // wikidata sparql endpoint with query itself (JSON format) + safe reading 
  const response = await fetch(url);
  const data = await response.json();
  return data.results.bindings;
    // send, wait, read as json, list of result rows
}

// make a table (td) cell with a link in it (a). both queries 
function linkCell(url, text) {
  const td = document.createElement('td'); // new empty table cell
  const a = document.createElement('a'); // new empty link
  a.href = url; //where link goes
  a.target = '_blank'; //open in new browser tab
  a.textContent = text;
  td.appendChild(a); //link inside cell, later link table into html
  return td; 
}

// function opening d3 bar chart (barplot with tooltip). D3 graph gallery
// counts looks like { "dantrolene": 7, "procaine": 1, ... }
function barChart(divId, counts, unit) { // divID changes, numbers (amounts) to draw, word tooltip
  const data = Object.entries(counts);   // ["dantrolene" 7, "procaine", 1] ...]
  const width = 450; // length longest bar 
  const height = data.length * 35;

  const svg = d3.select(divId) // find d3
    .append('svg') //browser lang for d3 shapes
    .attr('viewBox', [0, 0, width + 160, height + 30])
    .append('g') //group holding all together
    .attr('transform', 'translate(150, 0)');


  // pixel positions (x=bar length, y = every name own row, datamap loops)
  const x = d3.scaleLinear().domain([0, d3.max(data, d => d[1])]).range([0, width]);
  const y = d3.scaleBand().domain(data.map(d => d[0])).range([0, height]).padding(0.2);

  // names on axis (numbers bottom)
  svg.append('g').call(d3.axisLeft(y));
  svg.append('g').attr('transform', 'translate(0,' + height + ')').call(d3.axisBottom(x).ticks(5));

  // small box that shows the value when you hover over a bar from style css
  const tooltip = d3.select('body').append('div').attr('class', 'tooltip');

  // bars d3 databinding. one rect for each item in data
  svg.selectAll('rect')
    .data(data)
    .join('rect')
    .attr('y', d => y(d[0]))
    .attr('width', d => x(d[1]))
    .attr('height', y.bandwidth())
    .attr('fill', '#b0572a')
      // events: code that runs when the mouse does something on a bar
    .on('mouseover', function (event, d) {
      tooltip.style('opacity', 1).text(d[0] + ': ' + d[1] + ' ' + unit);
    })
    .on('mousemove', function (event) {
      tooltip.style('left', (event.pageX + 12) + 'px').style('top', (event.pageY - 30) + 'px');
    })
    .on('mouseout', function () {
      tooltip.style('opacity', 0);
    });
}