const express = require("express");
const booksController = require("../controllers/books-controller");
const booksRouter = express.Router();

booksRouter.get("/books", booksController.books);
booksRouter.get("/books/:id", booksController.show);
booksRouter.post("/books", booksController.save);
booksRouter.put("/books/:id", booksController.update);
booksRouter.delete("/books/:id", booksController.delete);

module.exports = booksRouter;
