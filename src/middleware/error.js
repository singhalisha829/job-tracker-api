export function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "Email already registered" });
  }
  console.log(err);
  const status = err.status || 500;
  res
    .status(status)
    .json({
      success: false,
      message: status < 500 ? err.message : "Server error",
    });
}
