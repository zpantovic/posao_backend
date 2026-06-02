require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB povezan'))
  .catch(err => {
    console.error('MongoDB greška:', err.message);
    process.exit(1);
  });

app.use('/api/adresnice/:country', require('./routes/adresnice'));

app.get('/', (req, res) => res.send('Backend radi!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server radi na portu ${PORT}`));
