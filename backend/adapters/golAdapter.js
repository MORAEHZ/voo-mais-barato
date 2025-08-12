const puppeteer = require('puppeteer');
const pRetry = require('p-retry');

async function fetchGol({ from, to, outDate, returnDate }){
  return { topDeals: [], calendar: [] };
}

module.exports = { search: fetchGol };
