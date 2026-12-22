
const notFound = (req, res, next) => {
  res.status(404).json({
    error: "Not Found",
  });
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: err.message || "Internal Server Error",
  });
};

module.exports = {
  notFound,
  errorHandler,
};
