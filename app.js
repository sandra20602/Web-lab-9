const express = require('express');
const mongoose = require('mongoose');
const Book = require('./Book');
const app = express();

const databaseConnect = async () => {
    try {
        await mongoose.connect('mongodb+srv://sw266914_db_user:x4fFqS0XR8uREqJw@cluster1.preenuf.mongodb.net/');
        console.log("Successfull connection to MongoDB");
    } catch (error) {
        console.error(error);
    }
};
const addBooks = async () => {
    const existingBooks = await Book.find();

    if (existingBooks.length === 0) {
        await Book.create([
            {
                id: 1,
                title: "Book1",
                author: "author1",
                year: 2000,
                available: true
            },
            {
                id: 2,
                title: "Book2",
                author: "author2",
                year: 2001,
                available: true
            },
            {
                id: 3,
                title: "Book3",
                author: "author3",
                year: 2002,
                available: false
            }
        ]);

        console.log("Books added successfully");
    } else {
        console.log("Books already exist");
    }
};

app.get('/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
});
databaseConnect().then(() => {
    addBooks();
});

app.get('/books/:id', async (req, res) => {
    const id = Number(req.params.id);

    const book = await Book.findOne({ id: id });

    if (book) {
        res.json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});