const express = require("express");
const router = express.Router();
const { Post } = require("../models");

//1.CREATE 2.REA ALL 3.UPDATE 4.DELETE
router.post("/", async (req, res) => {
    const post = await Post.create(req.body);
    res.json(post);
});

router.get("/", async (req, res) => {
    const posts = await Post.findAll();
    res.json(posts);
});

router.put("/:id", async (req, res) => {
    await Post.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "updated" });
});

router.delete("/:id", async (req, res) => {
    await Post.destroy({ where: { id: req.params.id } });
    res.json({ message: "deleted" });
});

module.exports = router;