const HttpError = require("../errors/HttpError");

module.exports = (error, _, res, next) => {
  if (error) {
    if (error instanceof HttpError) {
      res.status(error.status).json({ message: error.message });
    } else {
      res
        .status(400)
        .json({ message: error.message || "Internal server error" });
    }
  } else {
    next();
  }
};
