const fs = require("fs");
const Movie = require("../models/movie");

const getAllMovies = async () => {
    return await Movie.find();
};

const getMovieById = async (id) => {
    return await Movie.findById(id);
};

const addMovie = async (movie) => {
    await Movie.insertOne(movie);
};

const deleteMovie = async (id) => {
    await Movie.findByIdAndDelete(id);
}

const updateMovie = async (id, movie) => {
    await Movie.findByIdAndUpdate(id, movie);
}


module.exports = { getAllMovies, getMovieById, addMovie, deleteMovie, updateMovie };