const express = require("express");
const router = express.Router();

const { getHealth } = require("./health.controller");

router.get("/status", getHealth);

module.exports = router;