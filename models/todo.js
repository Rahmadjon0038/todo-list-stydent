const db = require("../config/db");

// USER jadvali yaratish
const createTable = () => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            age INTEGER,
            email TEXT 
        )
    `);
};

// CRUD funksiyalar
const userModel = {
    create: (user, callback) => {
        const sql = `INSERT INTO users (name, age, email) VALUES (?, ?, ?)`;
        db.run(sql, [user.name, user.age, user.email], function (err) {
            if (err) return callback(err);
            callback(null, { id: this.lastID, ...user });
        });
    },

    findAll: (callback) => {
        const sql = `SELECT * FROM users`;
        db.all(sql, [], (err, rows) => {
            if (err) return callback(err);
            callback(null, rows);
        });
    },

    findById: (id, callback) => {
        const sql = `SELECT * FROM users WHERE id = ?`;
        db.get(sql, [id], (err, row) => {
            if (err) return callback(err);
            callback(null, row);
        });
    },

    update: (id, user, callback) => {
        const sql = `UPDATE users SET name = ?, age = ?, email = ? WHERE id = ?`;
        db.run(sql, [user.name, user.age, user.email, id], function (err) {
            if (err) return callback(err);
            callback(null, { changes: this.changes });
        });
    },

    remove: (id, callback) => {
        const sql = `DELETE FROM users WHERE id = ?`;
        db.run(sql, [id], function (err) {
            if (err) return callback(err);
            callback(null, { changes: this.changes });
        });
    }
};

module.exports = { createTable, userModel };
