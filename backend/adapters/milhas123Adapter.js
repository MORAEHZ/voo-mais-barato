const fetch = require('node-fetch');
const cheerio = require('cheerio');

async function fetch123({ from, to, outDate, returnDate }){
  return { topDeals: [], calendar: [] };
}
module.exports = { search: fetch123 };
