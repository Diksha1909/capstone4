const Post = require("../models/Post");

exports.getPublicPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author");
    res.render("publicPosts", { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user._id });
    res.render("dashboard", { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    await Post.create({
      title,
      content,
      author: req.user._id,
    });

    const posts = await Post.find({ author: req.user._id });

    res.render("dashboard", { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.editPage = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post || post.author.toString() !== req.user._id.toString()) {
      const posts = await Post.find({ author: req.user._id });
      return res.render("dashboard", { posts });
    }

    res.render("editPost", { post });
  } catch (err) {
    console.error(err);

    const posts = await Post.find({ author: req.user._id });
    res.render("dashboard", { posts });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { title, content } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post || post.author.toString() !== req.user._id.toString()) {
      const posts = await Post.find({ author: req.user._id });
      return res.render("dashboard", { posts });
    }

    post.title = title;
    post.content = content;

    await post.save();

    const posts = await Post.find({ author: req.user._id });

    res.render("dashboard", { posts });
  } catch (err) {
    console.error(err);

    const posts = await Post.find({ author: req.user._id });
    res.render("dashboard", { posts });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post || post.author.toString() !== req.user._id.toString()) {
      const posts = await Post.find({ author: req.user._id });
      return res.render("dashboard", { posts });
    }

   await Post.findByIdAndDelete(req.params.id);

    const posts = await Post.find({ author: req.user._id });

    res.render("dashboard", { posts });
  } catch (err) {
    console.error(err);

    const posts = await Post.find({ author: req.user._id });
    res.render("dashboard", { posts });
  }
};