const { Package } = require('../models');

exports.getPackages = async (req, res) => {
  const packages = await Package.findAll();
  res.json(packages);
};

exports.getPackage = async (req, res) => {
  const pricePackage = await Package.findByPk(req.params.id);
  if (!pricePackage) {
    return res.status(404).json({ message: 'Package not found' });
  }
  res.json(pricePackage);
};

exports.createPackage = async (req, res) => {
  const { name, price, discountPercent, active } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  const pricePackage = await Package.create({ name, price, discountPercent, active });
  res.status(201).json(pricePackage);
};

exports.updatePackage = async (req, res) => {
  const { name, price, discountPercent, active } = req.body;
  const pricePackage = await Package.findByPk(req.params.id);
  if (!pricePackage) {
    return res.status(404).json({ message: 'Package not found' });
  }
  await pricePackage.update({ name, price, discountPercent, active });
  res.json(pricePackage);
};

exports.deletePackage = async (req, res) => {
  const pricePackage = await Package.findByPk(req.params.id);
  if (!pricePackage) {
    return res.status(404).json({ message: 'Package not found' });
  }
  await pricePackage.destroy();
  res.status(204).send();
};
