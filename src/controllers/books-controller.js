const booksModel = require("../models/books-model");

module.exports = {
  // GET /api/books
  books: (req, res) => {
    return res.json(booksModel.getAllBooks());
  },
  // GET /api/books/:id
  show: (req, res) => {
    const { id } = req.params;
    const book = booksModel.getBookById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.json(book);
  },

  // POST /api/books
  save: (req, res) => {
    const { title, author, quantityAvailable } = req.body;
    if (
      typeof title !== "string" ||
      typeof author !== "string" ||
      typeof quantityAvailable !== "number"
    ) {
      return res.status(400).json({ message: "Invalid fields" });
    }

    const book = booksModel.createBook(title, author, quantityAvailable);
    return res.status(201).json(book);
  },

  // PUT /api/books/:id
  update: (req, res) => {
    const { id } = req.params;
    const { title, author, quantityAvailable } = req.body;

    const fieldsToUpdate = {};
    if (title) fieldsToUpdate.title = title;
    if (author) fieldsToUpdate.author = author;
    if (quantityAvailable) fieldsToUpdate.quantityAvailable = quantityAvailable;

    const updatedBook = booksModel.updateBook(id, fieldsToUpdate);
    return res.status(200).json(updatedBook);
  },

  // DELETE /api/books/:id
  delete: (req, res) => {
    const { id } = req.params;
    const deletedBook = booksModel.deleteBook(id);
    return res.status(200).json(deletedBook);
  },
};
