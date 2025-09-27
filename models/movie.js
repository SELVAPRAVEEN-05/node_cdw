const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    name: { type: String, required: true },
    genre: { type: String, required: true },
    favourite: { type: Boolean, default: false },
    posterLink: { type: String },
    plot: { type: String },
});

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;