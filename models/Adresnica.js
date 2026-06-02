const mongoose = require('mongoose');

const adresnicaSchema = new mongoose.Schema({
  country: { type: String, required: true, enum: ['bih', 'cg'] },
  imePrezime: { type: String, required: true },
  adresa: { type: String, required: true },
  telefon: { type: String, required: true },
  otkup: { type: String, default: '0.00' },
  napomena: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Adresnica', adresnicaSchema);
