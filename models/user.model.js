const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: [true, "userId required"],
    maxlength: [15, "max 15 characters"]
  },
  firstname: {
    type: String,
    trim: true,
    required: [true, "firstname required"],
    maxlength: [30, "max 30 characters"]
  },
  lastname: {
    type: String,
    trim: true,
    required: [true, "lastname required"],
    maxlength: [30, "max 30 characters"]
  },
  tell: {
    type: String,
    required: [true, "tell required"],
    maxlength: [10, "max 10 characters"]
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("User", userSchema);
