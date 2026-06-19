const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


// GET ALL BOOKS WITH SEARCH & PAGINATION
router.get("/", async (req, res) => {
  try {
    const { author, genre, page = 1, limit = 5 } = req.query;

    const filter = {};

    if (author) filter.author = author;
    if (genre) filter.genre = genre;

    const books = await Book.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Book.countDocuments(filter);

    res.status(200).json({
      total,
      page: Number(page),
      books
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET SINGLE BOOK
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(book);

  } catch (error) {
    res.status(400).json({
      message: "Invalid ID"
    });
  }
});


// CREATE BOOK
router.post("/", async (req, res) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author || !price) {
      return res.status(400).json({
        message: "Title, Author and Price are required"
      });
    }

    const book = await Book.create(req.body);

    res.status(201).json(book);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// UPDATE BOOK
router.put("/:id", async (req, res) => {
  try {

    const { title, author, price } = req.body;

    if (!title || !author || !price) {
      return res.status(400).json({
        message: "Title, Author and Price are required"
      });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(book);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// DELETE BOOK
router.delete("/:id", async (req, res) => {
  try {

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;