const movieServices = require("../services/movies");

const getMovies = async (req, res) => {
    try {
        const movies = await movieServices.getAllMovies();
        res.status(200).send(movies);
    } catch (error) {
        console.error("Error fetching movies:", error);
        res.status(500).send({ message: "Failed to fetch movies", error: error.message });
    }
};

const getMovie = async (req, res) => {
    try {
        const id = req.params.id;
        const movie = await movieServices.getMovieById(id);
        movie 
            ? res.status(200).send(movie)
            : res.status(404).send({ message: "Movie not found" });
    } catch (error) {
        console.error("Error fetching movie:", error);
        res.status(500).send({ message: "Failed to fetch movie", error: error.message });
    }
};

const postMovie = async (req, res) => {
    try {
        await movieServices.addMovie(req.body);
        res.status(200).send({ message: "Movie added successfully" });
    } catch (error) {
        console.error("Error adding movie:", error);
        res.status(500).send({ message: "Failed to add movie", error: error.message });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const id = req.params.id;
        await movieServices.deleteMovie(id);
        res.status(200).send({ message: "Movie deleted successfully" });
    } catch (error) {
        console.error("Error deleting movie:", error);
        res.status(500).send({ message: "Failed to delete movie", error: error.message });
    }
};

const putMovie = async (req, res) => {
    try {
        const id = req.params.id;
        await movieServices.updateMovie(id, req.body);
        res.status(200).send({ message: "Movie updated successfully" });
    } catch (error) {
        console.error("Error updating movie:", error);
        res.status(500).send({ message: "Failed to update movie", error: error.message });
    }
};

module.exports = { getMovies, getMovie, postMovie, deleteMovie, putMovie };
