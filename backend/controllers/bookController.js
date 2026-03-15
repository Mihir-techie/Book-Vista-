const Book = require('../models/Book');
const axios = require('axios');

const FLASK_API_URL = 'http://127.0.0.1:5001/api';

// @desc    Fetch all books
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single book
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search books
// @route   GET /api/books/search?q=query
// @access  Public
const searchBooks = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.json([]);
    }
    
    // Call Flask microservice search
    const response = await axios.get(`${FLASK_API_URL}/search?q=${encodeURIComponent(query)}`);
    
    if (response.data.success) {
      res.json(response.data.data);
    } else {
      res.status(404).json({ message: response.data.message });
    }
  } catch (error) {
    console.error('Flask API Error on Search:', error.message);
    res.status(500).json({ message: 'Error fetching search results from ML service' });
  }
};

// @desc    Get ML Recommendations
// @route   POST /api/books/recommend
// @access  Public
const getRecommendations = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
       return res.status(400).json({ message: 'Book title is required for recommendations' });
    }
    
    // Call Flask microservice
    const response = await axios.post(`${FLASK_API_URL}/recommend`, { book_title: title });
    
    if (response.data.success) {
      res.json(response.data.data);
    } else {
      res.status(404).json({ message: response.data.message });
    }
  } catch (error) {
    console.error('Flask API Error:', error.message);
    res.status(500).json({ message: 'Error fetching recommendations from ML service' });
  }
};

// @desc    Get Popular Books from ML Model
// @route   GET /api/books/popular
// @access  Public
const getPopular = async (req, res) => {
  try {
    const response = await axios.get(`${FLASK_API_URL}/popular`);
    if (response.data.success) {
      res.json(response.data.data);
    } else {
      res.status(404).json({ message: response.data.message });
    }
  } catch (error) {
     console.error('Flask API Error:', error.message);
     res.status(500).json({ message: 'Error fetching popular books from ML service' });
  }
};

module.exports = { getBooks, getBookById, searchBooks, getRecommendations, getPopular };
