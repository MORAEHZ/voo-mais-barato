module.exports = {
  async search({from,to,outDate,returnDate}){
    return {
      topDeals:[{id:'sk1',from:from||'GRU',to:to||'POA',price:179,airline:'Azul',datesFlexible:false}],
      calendar: []
    }
  }
}
