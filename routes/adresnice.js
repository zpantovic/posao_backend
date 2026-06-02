const express = require('express');
const router = express.Router({ mergeParams: true });
const Adresnica = require('../models/Adresnica');

router.get('/', async (req, res) => {
  try {
    const adresnice = await Adresnica.find({ country: req.params.country }).sort({ createdAt: -1 });
    res.json(adresnice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const adresnica = new Adresnica({ ...req.body, country: req.params.country });
    await adresnica.save();
    res.status(201).json(adresnica);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const adresnica = await Adresnica.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!adresnica) return res.status(404).json({ error: 'Not found' });
    res.json(adresnica);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Adresnica.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
