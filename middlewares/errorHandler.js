function errorHandler(err, req, res, next) {
  res.status(500);
  res.json({
    error: err.message,
    internalMessage: "si si sono io",
  });
}

module.exports = errorHandler;
