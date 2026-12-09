const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    id: Number,
    title: String,
    author: String,
    year: Number,
    available: Boolean
});

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;