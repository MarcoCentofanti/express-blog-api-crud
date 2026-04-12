function notFound(req, res, next) {
  res.status(404);
  res.json({
    error: "Not Found",
    message: "pagina non trovataaaaaa",
  });
}

module.exports = notFound;
