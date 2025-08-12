require('dotenv').config();
const express = require('express');
const cors = require('cors');
const searchRouter = require('./routes/search');
const promosRouter = require('./routes/promos');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/search', searchRouter);
app.use('/api/promos', promosRouter);
app.use('/api/random', (req,res)=>{
  res.json([{id:'rnd1',from:'GRU',to:'MVD',price:199,note:'Só RG'}])
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Backend running on', PORT));
