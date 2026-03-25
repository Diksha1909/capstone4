const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const postController = require("../controllers/postController");

router.get("/", postController.getPublicPosts);

router.get("/dashboard", auth, postController.getDashboard);

router.get("/create", auth, (req, res) => res.render("createPost"));
router.post("/create", auth, postController.createPost);

router.get("/edit/:id", auth, postController.editPage);
router.post("/edit/:id", auth, postController.updatePost);

router.post("/delete/:id", auth, postController.deletePost);

module.exports = router;