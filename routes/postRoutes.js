const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// список постів + форма створення
router.get("/", postController.getAllPosts);

// створити новий пост
router.post("/posts", postController.createPost);

// форма редагування конкретного поста
router.get("/posts/:id/edit", postController.getEditPostForm);

// оновити конкретний пост
router.post("/posts/:id/edit", postController.updatePost);

// видалити конкретний пост
router.post("/posts/:id/delete", postController.deletePost);

module.exports = router;
