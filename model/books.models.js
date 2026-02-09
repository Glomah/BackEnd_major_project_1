export const books = `CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT UNIQUE,
    cover_image_url TEXT,
    price REAL DEFAULT 0,
    is_free BOOLEAN DEFAULT 0,
    Created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`;

export const insertBooks = `INSERT INTO books (title, description, cover_image_url, price, is_free) VALUES (?, ?, ?, ?, ?)`;

export const selectBooks = `SELECT * FROM books`;