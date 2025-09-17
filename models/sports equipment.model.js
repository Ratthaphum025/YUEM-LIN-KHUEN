const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
  equipmentNumber: {
    type: Number,
    required: true,
    unique: true
  },
  sportEquipment: {
    type: String,
    required: true
  },
  categoryEquipment: {
    type: String,
    required: true
  },
  allEquipment: {
    type: String,
    required: true
  },
  availableEquipment: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Equipment', equipmentSchema);
