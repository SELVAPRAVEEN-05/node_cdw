const express = require('express');
const router = express.Router();

const { getMovies, getMovie, postMovie, deleteMovie, putMovie } = require('../controllers/movies');

router.get('/', getMovies);
router.get('/:id', getMovie);
router.post('/', postMovie);
router.delete('/:id', deleteMovie);
router.put('/:id', putMovie);

module.exports = router;