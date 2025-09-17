const Borrow = require('../models/borrow');

exports.createBorrow = async (req, res) => {
  try {
    const borrow = await Borrow.create(req.body);
    res.status(201).json(borrow);
  } catch(err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getBorrows = async (req, res) => {
  const borrows = await Borrow.find();
  res.json(borrows);
};

exports.getBorrowByNumber = async (req, res) => {
  const borrow = await Borrow.findOne({ borrowingNumber: req.params.borrowingNumber });
  if(!borrow) return res.status(404).json({ message: 'Borrow record not found' });
  res.json(borrow);
};

exports.updateBorrow = async (req, res) => {
  const borrow = await Borrow.findOneAndUpdate({ borrowingNumber: req.params.borrowingNumber }, req.body, { new: true });
  if(!borrow) return res.status(404).json({ message: 'Borrow record not found' });
  res.json(borrow);
};

exports.deleteBorrow = async (req, res) => {
  const borrow = await Borrow.findOneAndDelete({ borrowingNumber: req.params.borrowingNumber });
  if(!borrow) return res.status(404).json({ message: 'Borrow record not found' });
  res.json({ message: 'Borrow record deleted' });
};
