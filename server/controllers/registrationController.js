const { Registration, User, Course } = require('../models');

exports.getRegistrations = async (req, res) => {
  const registrations = await Registration.findAll({ include: ['student', 'course'] });
  res.json(registrations);
};

exports.getRegistration = async (req, res) => {
  const registration = await Registration.findByPk(req.params.id, { include: ['student', 'course'] });
  if (!registration) {
    return res.status(404).json({ message: 'Registration not found' });
  }
  res.json(registration);
};

exports.createRegistration = async (req, res) => {
  const { userId, courseId, paymentAmount, notes } = req.body;
  if (!userId || !courseId) {
    return res.status(400).json({ message: 'UserId and courseId are required' });
  }
  const registration = await Registration.create({ userId, courseId, paymentAmount, notes });
  res.status(201).json(registration);
};

exports.updateRegistration = async (req, res) => {
  const { status, paymentAmount, notes } = req.body;
  const registration = await Registration.findByPk(req.params.id);
  if (!registration) {
    return res.status(404).json({ message: 'Registration not found' });
  }
  await registration.update({ status, paymentAmount, notes });
  res.json(registration);
};

exports.deleteRegistration = async (req, res) => {
  const registration = await Registration.findByPk(req.params.id);
  if (!registration) {
    return res.status(404).json({ message: 'Registration not found' });
  }
  await registration.destroy();
  res.status(204).send();
};
