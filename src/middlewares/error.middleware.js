const { HttpError } = require("../utils/http-error");

function errorMiddleware(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      ok: false,
      error: err.message,
      details: err.details || null
    });
  }

  return res.status(500).json({
    ok: false,
    error: "Internal server error"
  });
}

module.exports = { errorMiddleware };
