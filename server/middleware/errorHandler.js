export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 600
    ? error.status
    : 502;
  console.error("Request failed:", error.message);
  return res.status(status).json({
    success: false,
    error: status === 503
      ? error.message
      : "Nexa AI could not generate a response right now. Please try again.",
  });
}
