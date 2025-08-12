const express = require('express');
const router = express.Router();

router.get('/', async (req,res)=>{
  res.json([
    {id:1,route:'GRU ↔︎ JF',price:129,note:'Promo interior SP'},
    {id:2,route:'POA ↔︎ EZE',price:199,note:'Argentina - só RG'},
    {id:3,route:'SSA ↔︎ MON',price:149,note:'Uruguai - só RG'}
  ])
})

module.exports = router;
