const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const book_url = "http://localhost:5000/books";


public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (isValid(username)) {
            users.push({ "username": username, "password": password });
            return res.status(201).json({ message: "User successfully registered." })
        } else {
            return res.status(409).json({ message: "User already exists" });
        }
    }

    return res.status(400).json({ message: "Invalid username or password" });
});

public_users.get('/books', function (req, res) {
    return res.status(200).json(books);
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
    try {
        const response = await axios.get(book_url);
        return res.status(200).send(JSON.stringify(response.data, null, 4))
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving book list" });
    }
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    const ISBN = req.params.isbn;

    try {
        const response = await axios.get(book_url);

        if (response.data[ISBN]) {
            const bookDetailsByISBN = response.data[ISBN];
            res.send(JSON.stringify(bookDetailsByISBN))
        } else {
            return res.status(400).json({ message: "Invalid ISBN" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving book list" });
    }

});

// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    const author = req.params.author.trim();

    try {
        const response = await axios.get(book_url);

        if (author) {
            let bookValues = Object.values(response.data);

            let bookDetailsByAuthor = bookValues.filter((book) => {
                return book.author === author;
            })

            if (bookDetailsByAuthor.length > 0) {
                res.send(bookDetailsByAuthor)
            } else {
                return res.status(400).json({ message: "Enter a valid author" });
            }
        } else {
            return res.status(400).json({ message: "Invalid author" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving book list" });

    }


});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
    const title = req.params.title.trim();

    try {
        const response = await axios.get(book_url);

        if (title) {
            let bookValues = Object.values(response.data);

            let bookDetailsByTitle = bookValues.filter((book) => {
                return book.title === title;
            })

            if (bookDetailsByTitle.length > 0) {
                res.send(bookDetailsByTitle)
            } else {
                return res.status(404).json({ message: "Book with this title cannnot be found" });
            }
        } else {
            return res.status(400).json({ message: "Invalid title" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving book list" });
    }   
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const ISBN = req.params.isbn;

    if (books[ISBN]) {
        let reviews = books[ISBN].reviews;

        res.send(JSON.stringify(reviews))
    } else {
        return res.status(400).json({ message: "Invalid ISBN" });
    }
});

module.exports.general = public_users;