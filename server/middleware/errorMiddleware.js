export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Not Found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  const status =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const payload = {
    message: err.message || "Server Error",
  };
  if (process.env.NODE_ENV !== "production" && err.stack) {
    payload.stack = err.stack;
  }
  res.status(status).json(payload);
};
