import shopdata from '../model/connect.js';
import {books, insertBooks, selectBooks} from '../model/books.models.js';

const books_inventory = shopdata.run(books, (err) => {
    if (err) {
        console.error('could not input book', err);
    } else {
        console.log('book has been registered');
    }
});

const registerNewBook = (req, res) => {
    const {title, description, cover_image_url, price, is_free} = req.body;

    shopdata.run(insertBooks, [title, description, cover_image_url, price, is_free], (err) => {
        if (err) {
            console.error('Could not register book', err);
            res.status(500).send('Error creating user');
        } else {
            console.log('Book registered successfully');
            res.send('Book registration done');
        }
    });
}

const getAllBooks = (req, res) => {
    shopdata.all(selectBooks, [], (err, rows) => {
        if (err) {
            console.error('Could not fetchout book', err);
            res.status(500).send('Error fetching out book');
        } else {
            res.json(rows);
        }
    });
}

const getById = (req, res) => {
    const {bookId} = req.params;
    shopdata.get(selectById, [bookId], (err, rows) => {
        if (err) {
            console.error('Could not fetchout book', err);
            res.status(500).send('Error fetching out book');
        } else {
            res.json(rows                               );
        }
    });
}

const deleteBookById = (req, res) => {
    const {bookId} = req.params;
    shopdata.run(deletebook, [bookId], function (err) {
        if (err) {
            console.error("Error", err.message);
            res.status(500).send("Error deletin book");
        } else {
            console.log(`A book has been deleted with the ID ${this.lastID}`);
            res.send(`Book has been deleted successfully`);
        }
    }); 
}



export {deleteBookById, getById, getAllBooks, registerNewBook, books_inventory};