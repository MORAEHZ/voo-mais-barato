const fetch = require('node-fetch');
const cheerio = require('cheerio');

async function fetchLatam({ from, to, outDate, returnDate }){
  return { topDeals: [], calendar: [] };
}

module.exports = { search: fetchLatam };
