const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  description: String,
  username: String
});

module.exports = mongoose.model('Movie', movieSchema);
