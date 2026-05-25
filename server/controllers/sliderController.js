const { Slider } = require('../models');

exports.getSliders = async (req, res) => {
  const sliders = await Slider.findAll();
  res.json(sliders);
};

exports.getSlider = async (req, res) => {
  const slider = await Slider.findByPk(req.params.id);
  if (!slider) {
    return res.status(404).json({ message: 'Slider not found' });
  }
  res.json(slider);
};

exports.createSlider = async (req, res) => {
  const { title, imageUrl, link, active } = req.body;
  if (!title || !imageUrl) {
    return res.status(400).json({ message: 'Title and imageUrl are required' });
  }
  const slider = await Slider.create({ title, imageUrl, link, active });
  res.status(201).json(slider);
};

exports.updateSlider = async (req, res) => {
  const { title, imageUrl, link, active } = req.body;
  const slider = await Slider.findByPk(req.params.id);
  if (!slider) {
    return res.status(404).json({ message: 'Slider not found' });
  }
  await slider.update({ title, imageUrl, link, active });
  res.json(slider);
};

exports.deleteSlider = async (req, res) => {
  const slider = await Slider.findByPk(req.params.id);
  if (!slider) {
    return res.status(404).json({ message: 'Slider not found' });
  }
  await slider.destroy();
  res.status(204).send();
};
