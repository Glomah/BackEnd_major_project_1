export const orders = `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    bookId INTEGER,
    amount_paid DECIMAL (10, 2),
    payment_reference TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(userId),
    FOREIGN KEY (bookId) REFERENCES books(bookId)
)`;

export const insertOrders = `INSERT INTO orders (userId, bookId, amount_paid, payment_reference) VALUES (?, ?, ?, ?)`;
export const selectOrders_Choices = `SELECT * FROM orders`;
