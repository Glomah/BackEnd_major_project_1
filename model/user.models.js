export const AddUser = `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password_hash TEXT,
    role TEXT DEFAULT 'users',
    Creatted_at TEXT
)`;

export const insertUser = `INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`;

export const selectUsers = `SELECT * FROM users`;