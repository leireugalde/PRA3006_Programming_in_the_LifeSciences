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

// horizontal bar chart with D3 (based on the "barplot with tooltip" example from the D3 Graph Gallery)
// counts looks like { "dantrolene": 7, "procaine": 1, ... }
// unit is the word shown in the tooltip, e.g. "conditions"
function barChart(divId, counts, unit) {
  const data = Object.entries(counts);   // [["dantrolene", 7], ["procaine", 1], ...]
  const width = 450;
  const height = data.length * 35;

  const svg = d3.select(divId)
    .append('svg')
    .attr('viewBox', [0, 0, width + 160, height + 30])
    .append('g')
    .attr('transform', 'translate(150, 0)');

  const x = d3.scaleLinear().domain([0, d3.max(data, d => d[1])]).range([0, width]);
  const y = d3.scaleBand().domain(data.map(d => d[0])).range([0, height]).padding(0.2);

  svg.append('g').call(d3.axisLeft(y));
  svg.append('g').attr('transform', 'translate(0,' + height + ')').call(d3.axisBottom(x).ticks(5));

  // small box that shows the value when you hover over a bar
  const tooltip = d3.select('body').append('div').attr('class', 'tooltip');

  svg.selectAll('rect')
    .data(data)
    .join('rect')
    .attr('y', d => y(d[0]))
    .attr('width', d => x(d[1]))
    .attr('height', y.bandwidth())
    .attr('fill', '#b0572a')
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