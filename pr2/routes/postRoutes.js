const express = require("express");
const router = express.Router();
const { Post } = require("../models");

// CREATE
router.post("/", async (req, res) => {
    const post = await Post.create(req.body);
    res.json(post);
});

// READ ALL
router.get("/", async (req, res) => {
    const posts = await Post.findAll();
    res.json(posts);
});

// UPDATE
router.put("/:id", async (req, res) => {
    await Post.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "updated" });
});

// DELETE
router.delete("/:id", async (req, res) => {
    await Post.destroy({ where: { id: req.params.id } });
    res.json({ message: "deleted" });
});

module.exports = router;