const express = require("express");
const loansController = require("../controllers/loans-controller");
const { ensureAuth } = require("../middlewares/authMiddleware");
const loansRouter = express.Router();

loansRouter.get("/loans", loansController.index);
loansRouter.get("/loans/:id", loansController.show);
loansRouter.post("/loans", ensureAuth, loansController.save);
loansRouter.put("/loans/:id/return", loansController.return);

module.exports = loansRouter;
