const express = require('express');
const router = express.Router();
const amadeus = require('../adapters/amadeusAdapter');
const skyscanner = require('../adapters/skyscannerAdapter');
const gol = require('../adapters/golAdapter');
const latam = require('../adapters/latamAdapter');
const azul = require('../adapters/azulAdapter');
const decolar = require('../adapters/decolarAdapter');
const m123 = require('../adapters/milhas123Adapter');

const providers = [amadeus, skyscanner, gol, latam, azul, decolar, m123];

router.get('/', async (req,res)=>{
  const {from,to,outDate,returnDate} = req.query;
  try{
    const results = await Promise.all(providers.map(p => p.search({from,to,outDate,returnDate}).catch(()=>({topDeals:[],calendar:[]}))));
    const topDeals = results.flatMap(r => r.topDeals || []).slice(0,50);
    const calendar = results.find(r=>r.calendar && r.calendar.length>0)?.calendar || [];
    res.json({ topDeals, calendar, meta:{sources:providers.length} });
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Erro ao buscar provedores'})
  }
})

module.exports = router;
