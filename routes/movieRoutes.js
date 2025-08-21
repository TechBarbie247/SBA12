const express = require("express");
const {searchMovies, getMovieDetails } = require("../controller/movieController");

const router = express.Router();
 router.get ("/search", searchMovies);

 router.get("/movies/:id", getMovieDetails);

 module.exports = router; 