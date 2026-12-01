const express = require("express");

const router = express.Router();

// Task routes will be added here

const {getTasks} = require("./task.controller");

router.get("/list", getTasks);

module.exports = router;