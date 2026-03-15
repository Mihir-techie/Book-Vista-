const express = require('express');
const router = express.Router();
const { getBooks, getBookById, searchBooks, getRecommendations, getPopular } = require('../controllers/bookController');

router.post('/recommend', getRecommendations);
router.get('/popular', getPopular);
router.get('/search', searchBooks);
router.get('/', getBooks);
router.get('/:id', getBookById);

module.exports = router;
