const pool = require('./pool');

async function getAllMessages() {
    const { rows } = await pool.query('SELECT * FROM messages');
    return rows
}

async function insertMessage(name, message){
    const SQL = `
    INSERT INTO messages (users, messages) 
    VALUES ('${name}', '${message}');
    `
    await pool.query(SQL)
}

async function getMessage(id) {
    const SQL = `
    SELECT * FROM messages
    WHERE id=${id}
    `
    const { rows } = await pool.query(SQL)
    return rows
}


module.exports = {
    getAllMessages,
    insertMessage,
}