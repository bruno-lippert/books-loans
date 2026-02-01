const HttpError = require("../errors/HttpError");
const booksModel = require("../models/books-model");
const loansModels = require("../models/loans-models.");

module.exports = {
  // GET /api/loans
  index: (_, res) => {
    const loans = loansModels.getAllLoans();
    return res.json(loans);
  },
  // GET /api/loans/:id
  show: (req, res) => {
    const { id } = req.params;
    const loan = loansModels.getLoanById(id);

    if (!loan) {
      throw new HttpError(404, "Loan not found");
    }

    return res.json(loan);
  },
  // POST /api/loans
  save: (req, res) => {
    const user = req.user;
    const { bookId } = req.body;

    if (typeof bookId !== "string") {
      throw new HttpError(400, "Invalid book id");
    }

    const book = booksModel.getBookById(bookId);
    if (!book) {
      throw new HttpError(404, "Book not found");
    }

    const newLoan = loansModels.createLoan(user, book);
    return res.status(201).json(newLoan);
  },
  // PUT /api/loans/:id/return
  return: (req, res) => {
    const { id } = req.params;
    const loan = loansModels.returnLoan(id);
    return res.json(loan);
  },
};
