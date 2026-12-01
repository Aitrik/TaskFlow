const express = require("express");

const router = express.Router();

const healthRoutes = require("../modules/health/health.routes");
const taskRoutes = require("../modules/tasks/task.routes");

router.use("/health", healthRoutes);

router.use("/tasks", taskRoutes);

module.exports = router;