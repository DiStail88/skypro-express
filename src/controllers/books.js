const Book = require("../models/book");

const getBooks = (request, response) => {
  return Book.find({})
    .then((data) => {
      response.status(200).send(data);
    })
    .catch((error) => {
      response.status(500).send({ error: error.message });
    });
};

const getBook = (request, response) => {
  const { book_id } = request.params;
  return Book.findById(book_id)
    .then((book) => {
      if (!book) {
        return response.status(404).send({ message: "Book not found" });
      }
      response.status(200).send(book);
    })
    .catch((error) => {
      response.status(500).send({ error: error.message });
    });
};

const createBook = (request, response) => {
  return Book.create({ ...request.body })
    .then((book) => {
      response.status(201).send(book);
    })
    .catch((error) => {
      response.status(400).send({ error: error.message });
    });
};

const updateBook = (request, response) => {
  const { book_id } = request.params;

  return Book.findByIdAndUpdate(
    book_id,
    { ...request.body },
    { new: true, runValidators: true }
  )
    .then((book) => {
      if (!book) {
        return response.status(404).send({ message: "Book not found" });
      }
      response.status(200).send(book);
    })
    .catch((error) => {
      response.status(500).send({ error: error.message });
    });
};

const deleteBook = (request, response) => {
  const { book_id } = request.params;

  return Book.findByIdAndDelete(book_id)
    .then((book) => {
      if (!book) {
        return response.status(404).send({ message: "Book not found" });
      }
      response.status(200).send({ message: "Book deleted successfully" });
    })
    .catch((error) => {
      response.status(500).send({ error: error.message });
    });
};

module.exports = {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
};
