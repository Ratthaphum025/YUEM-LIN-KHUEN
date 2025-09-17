const Return = require('../models/return');

exports.createReturn = async (req, res) => {
  try {
    const ret = await Return.create(req.body);
    res.status(201).json(ret);
  } catch(err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getReturns = async (req, res) => {
  const returns = await Return.find();
  res.json(returns);
};

exports.getReturnByNumber = async (req, res) => {
  const ret = await Return.findOne({ returnNumber: req.params.returnNumber });
  if(!ret) return res.status(404).json({ message: 'Return record not found' });
  res.json(ret);
};

exports.updateReturn = async (req, res) => {
  const ret = await Return.findOneAndUpdate({ returnNumber: req.params.returnNumber }, req.body, { new: true });
  if(!ret) return res.status(404).json({ message: 'Return record not found' });
  res.json(ret);
};

exports.deleteReturn = async (req, res) => {
  const ret = await Return.findOneAndDelete({ returnNumber: req.params.returnNumber });
  if(!ret) return res.status(404).json({ message: 'Return record not found' });
  res.json({ message: 'Return record deleted' });
};
