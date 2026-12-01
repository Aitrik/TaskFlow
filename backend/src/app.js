const express = require("express");

const app = express();

const apiRoutes = require("./routes");

// Global middleware
app.use(express.json());

// API version prefix
const API_PREFIX = "/api/v1";

// Register all API routes
app.use(API_PREFIX, apiRoutes);

module.exports = app;