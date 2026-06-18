const pool = require('./pool');

async function getAllMessages() {
    const { rows } = await pool.query('SELECT * FROM messages');
    return rows
}

async function insertMessage(name, message){
    const SQL = `
    INSERT INTO messages (users, messages) VALUES ($1, $2)
    `
    
    await pool.query(SQL, [name, message])
}

async function getMessage(id) {
    const SQL = `
    SELECT * FROM messages
    WHERE id=${id}
    `
    const { rows } = await pool.query(SQL)
    return rows[0]
}


module.exports = {
    getAllMessages,
    insertMessage,
    getMessage
}