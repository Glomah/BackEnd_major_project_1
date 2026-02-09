export const chapters = `CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bookId INTEGER,
    title TEXT UNIQUE,
    content TEXT,
    order_number TEXT,
    FOREIGN KEY bookId REFERENCES books
)`;

export const insertChapters = `INSERT INTO books (Id, title, content, order_number) VALUES (?, ?, ?, ?)`;

export const selectChapter = `SELECT * FROM chapters`;
