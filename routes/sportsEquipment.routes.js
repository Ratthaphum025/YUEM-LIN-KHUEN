const express = require('express');
const router = express.Router();
const Equipment = require('../models/sportsEquipment');

// เพิ่มอุปกรณ์กีฬา
router.post('/', async (req, res) => {
  try {
    const newItem = new Equipment(req.body);
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ดึงอุปกรณ์ทั้งหมด
router.get('/', async (req, res) => {
  const items = await Equipment.find();
  res.json(items);
});

module.exports = router;
