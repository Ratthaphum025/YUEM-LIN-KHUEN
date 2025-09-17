const express = require('express');
const router = express.Router();
const User = require('../models/user');

// เพิ่มผู้ใช้
router.post('/', async (req, res) => {
  try {
    const newUser = new User(req.body);
    const saved = await newUser.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ดึงผู้ใช้ทั้งหมด
router.get('/', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;
