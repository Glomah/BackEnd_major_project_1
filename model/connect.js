import sqlite3 from 'sqlite3';

const SQL3 = sqlite3.verbose();

const shopdata = new SQL3.Database('./model/data.db', sqlite3.OPEN_READWRITE, (err) => {
    if (err) {
        console.error('Could not connect to database', err);
    } else {
        console.log('Connected to shopdata SQLite database');
    }
});


export default shopdata;
