const sql = require('sqlite3');

const db = new sql.Database('./database.db', sql.OPEN_READWRITE, (err) => {
    if (err) return console.log('bazaga ulanib bolmadi')
    console.log('baza ulanish mofaqqiyatli')
})

module.exports = db