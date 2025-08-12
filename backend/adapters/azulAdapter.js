const puppeteer = require('puppeteer');

async function fetchAzul({ from, to, outDate, returnDate }){
  return { topDeals: [], calendar: [] };
}

module.exports = { search: fetchAzul };
