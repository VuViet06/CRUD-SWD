const { Course, User, Package } = require('../models');

exports.getCourses = async (req, res) => {
  const courses = await Course.findAll({ include: ['expert', 'package'] });
  res.json(courses);
};

exports.getCourse = async (req, res) => {
  const course = await Course.findByPk(req.params.id, { include: ['expert', 'package'] });
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json(course);
};

exports.createCourse = async (req, res) => {
  const { title, description, price, status, expertId, packageId } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required' });
  }
  const course = await Course.create({ title, description, price, status, expertId, packageId });
  res.status(201).json(course);
};

exports.updateCourse = async (req, res) => {
  const { title, description, price, status, expertId, packageId } = req.body;
  const course = await Course.findByPk(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  await course.update({ title, description, price, status, expertId, packageId });
  res.json(course);
};

exports.deleteCourse = async (req, res) => {
  const course = await Course.findByPk(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  await course.destroy();
  res.status(204).send();
};
