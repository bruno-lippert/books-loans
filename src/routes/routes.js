const express = require("express");
const router = express.Router();
const authRouter = require("./auth-routes");
const booksRouter = require("./books-routes");
const errorMiddleware = require("../middlewares/errorMiddleware.");
const loansRouter = require("./loans-routes");

router.use("/auth", authRouter);
router.use("/api", booksRouter);
router.use("/api", loansRouter);

router.use(errorMiddleware);

module.exports = router;
