const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    //Write your code here
    return res.status(300).json({ message: "Yet to be implemented" });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const ISBN = req.params.isbn;
    if (ISBN) {
        const bookDetailsByISBN = books[ISBN];
        res.send(JSON.stringify(bookDetailsByISBN))
    } else {
        return res.status(400).json({ message: "Invalid ISBN" });
    }
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author.trim();

    if (author) {
        let bookValues = Object.values(books);

        let bookDetailsByAuthor = bookValues.find((book) => {
            return book.author === author;
        })

        res.send(bookDetailsByAuthor)
    } else {
        return res.status(400).json({ message: "Invalid author" });
    }
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title.trim();

    if (title) {
        let bookValues = Object.values(books);

        let bookDetailsByTitle = bookValues.find((book) => {
            return book.title === title;
        })

        res.send(bookDetailsByTitle)
    } else {
        return res.status(400).json({ message: "Invalid title" });
    }});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    //Write your code here
    return res.status(300).json({ message: "Yet to be implemented" });
});

module.exports.general = public_users;
