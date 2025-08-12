module.exports = {
  async search({from,to,outDate,returnDate}){
    return {
      topDeals:[{id:'am1',from:from||'GRU',to:to||'MVD',price:199,airline:'LATAM',datesFlexible:true}],
      calendar: Array.from({length:30},(_,i)=>({day:i+1,price:Math.floor(100+Math.random()*700)}))
    }
  }
}
