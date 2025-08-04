const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// Show movies for logged-in user
router.get('/movies', async (req, res) => {
  if (!req.session.username) return res.redirect('/login');
  const movies = await Movie.find({ username: req.session.username });
  res.render('movies', { movies, username: req.session.username, searchQuery: '' });
});

// Add a movie
router.post('/movies/add', async (req, res) => {
  if (!req.session.username) return res.redirect('/login');
  const { title, year, description } = req.body;
  const movie = new Movie({ title, year, description, username: req.session.username });
  await movie.save();
  res.redirect('/movies');
});

// Delete a movie
router.post('/movies/delete/:id', async (req, res) => {
  if (!req.session.username) return res.redirect('/login');
  await Movie.deleteOne({ _id: req.params.id, username: req.session.username });
  res.redirect('/movies');
});

// Search movies by title
router.get('/movies/search', async (req, res) => {
  if (!req.session.username) return res.redirect('/login');
  const query = req.query.title || '';
  const regex = new RegExp(query, 'i');
  const movies = await Movie.find({ username: req.session.username, title: { $regex: regex } });
  res.render('movies', { movies, username: req.session.username, searchQuery: query });
});

// View all users' movies
router.get('/movies/all', async (req, res) => {
  if (!req.session.username) return res.redirect('/login');
  const allMovies = await Movie.find({});
  res.render('allMovies', { movies: allMovies });
});

module.exports = router;
