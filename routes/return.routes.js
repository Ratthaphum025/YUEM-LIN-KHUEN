const express = require('express');
const router = express.Router();
const Return = require('../models/return');

// บันทึกการคืน
router.post('/', async (req, res) => {
  try {
    const newReturn = new Return(req.body);
    const saved = await newReturn.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ดูการคืนทั้งหมด
router.get('/', async (req, res) => {
  const returns = await Return.find();
  res.json(returns);
});

module.exports = router;
