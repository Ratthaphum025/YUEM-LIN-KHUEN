const mongoose = require('mongoose');

const borrowSchema = new mongoose.Schema({
  borrowingNumber: {
    type: Number,
    required: true,
    unique: true
  },
  studentId: {
    type: Number,
    required: true
  },
  borrowTime: {
    type: Date,
    default: Date.now
  },
  returnTime: {
    type: Date
  },
  borrowingStatus: {
    type: String,
    default: 'borrowed' // เช่น borrowed, returned, overdue
  }
}, { timestamps: true });

module.exports = mongoose.model('Borrow', borrowSchema);
