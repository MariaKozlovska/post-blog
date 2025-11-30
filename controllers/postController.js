const Post = require("../models/postModel");

// GET / - список постів + форма створення
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.render("index", { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while loading posts.");
  }
};

// POST /posts - створити новий пост
exports.createPost = async (req, res) => {
  try {
    const { title, description, author } = req.body;

    await Post.create({
      title,
      description,
      author,
    });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while creating the post.");
  }
};

// GET /posts/:id/edit - форма редагування
exports.getEditPostForm = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).send("Post not found.");
    }

    res.render("edit", { post });
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while loading the edit form.");
  }
};

// POST /posts/:id/edit - оновлення поста
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, author } = req.body;

    await Post.findByIdAndUpdate(id, { title, description, author });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while updating the post.");
  }
};

// POST /posts/:id/delete - видалення поста
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while deleting the post.");
  }
};
