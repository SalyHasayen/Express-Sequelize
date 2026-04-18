const express = require("express");
const router = express.Router();
const { User } = require("../models");

// CREATE
router.post("/", async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
});

// READ ALL
router.get("/", async (req, res) => {
    const users = await User.findAll();
    res.json(users);
});

// UPDATE
router.put("/:id", async (req, res) => {
    await User.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "updated" });
});

// DELETE
router.delete("/:id", async (req, res) => {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: "deleted" });
});

module.exports = router;