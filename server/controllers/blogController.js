const { BlogPost } = require('../models');

exports.getPosts = async (req, res) => {
  const posts = await BlogPost.findAll();
  res.json(posts);
};

exports.getPost = async (req, res) => {
  const post = await BlogPost.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Blog post not found' });
  }
  res.json(post);
};

exports.createPost = async (req, res) => {
  const { title, content, author, published } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }
  const post = await BlogPost.create({ title, content, author, published });
  res.status(201).json(post);
};

exports.updatePost = async (req, res) => {
  const { title, content, author, published } = req.body;
  const post = await BlogPost.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Blog post not found' });
  }
  await post.update({ title, content, author, published });
  res.json(post);
};

exports.deletePost = async (req, res) => {
  const post = await BlogPost.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Blog post not found' });
  }
  await post.destroy();
  res.status(204).send();
};
