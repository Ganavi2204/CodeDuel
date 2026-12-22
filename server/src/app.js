
const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorHandler");

const { CLIENT_ORIGIN } = require("./config/env");

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: CLIENT_ORIGIN,
  })
);

// Routes
app.use(healthRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "CodeDuel backend is working!",
  });
});

// Temporary route to test 500 error
app.get("/error", (req, res, next) => {
  const error = new Error("Internal Server Error");
  error.statusCode = 500;
  next(error);
});

// Error handling middleware (must be last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
