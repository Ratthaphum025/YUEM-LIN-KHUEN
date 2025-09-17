const express = require('express');
const router = express.Router();
const Borrow = require('../models/borrow');

// ยืมอุปกรณ์
router.post('/', async (req, res) => {
  try {
    const newBorrow = new Borrow(req.body);
    const saved = await newBorrow.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ดูการยืมทั้งหมด
router.get('/', async (req, res) => {
  const records = await Borrow.find();
  res.json(records);
});

module.exports = router;
