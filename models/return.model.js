const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema({
  returnNumber: {
    type: Number,
    required: true,
    unique: true
  },
  borrowingNumber: {
    type: Number,
    required: true,
    ref: 'Borrow'
  },
  returnTime: {
    type: Date,
    default: Date.now
  },
  returnStatus: {
    type: String,
    default: 'returned' // เช่น returned, lost
  }
}, { timestamps: true });

module.exports = mongoose.model('Return', returnSchema);
