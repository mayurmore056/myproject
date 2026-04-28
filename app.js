const express = require("express");
const morgan = require("morgan");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use(morgan("dev"));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Application Deployed Successfully");
});

app.get("/status", (req, res) => {
  res.json({
    status: "running",
    environment: process.env.NODE_ENV || "development",
  });
});

app.get("/info", (req, res) => {
  res.json({
    name: "Express Deployment App",
    version: "1.0.0",
    author: "Mayur More",
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/`);
});
