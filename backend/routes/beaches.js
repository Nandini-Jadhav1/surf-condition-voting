const router = require('express').Router();
const Beach = require('../models/Beach');

router.get('/', async (req, res) => {
  try {
    const beaches = await Beach.find();
    res.json(beaches);
  } catch (err) {
    console.log('Beaches error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;