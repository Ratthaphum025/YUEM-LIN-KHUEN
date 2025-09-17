const Equipment = require('../models/sportsEquipment');

exports.createEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create(req.body);
    res.status(201).json(equipment);
  } catch(err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getEquipments = async (req, res) => {
  const equipments = await Equipment.find();
  res.json(equipments);
};

exports.getEquipmentByNumber = async (req, res) => {
  const equipment = await Equipment.findOne({ equipmentNumber: req.params.equipmentNumber });
  if(!equipment) return res.status(404).json({ message: 'Equipment not found' });
  res.json(equipment);
};

exports.updateEquipment = async (req, res) => {
  const equipment = await Equipment.findOneAndUpdate({ equipmentNumber: req.params.equipmentNumber }, req.body, { new: true });
  if(!equipment) return res.status(404).json({ message: 'Equipment not found' });
  res.json(equipment);
};

exports.deleteEquipment = async (req, res) => {
  const equipment = await Equipment.findOneAndDelete({ equipmentNumber: req.params.equipmentNumber });
  if(!equipment) return res.status(404).json({ message: 'Equipment not found' });
  res.json({ message: 'Equipment deleted' });
};
