const { Client } = require('pg');
require('dotenv').config();

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    users VARCHAR (255),
    messages VARCHAR,
    message_date DATE DEFAULT CURRENT_DATE
);

INSERT INTO messages (users, messages)
VALUES
    ('Bryan', 'Hi, this is Bryan speaking'),
    ('Odin', 'The unwise man is awake all night, and ponders everything over; when morning comes he is weary in mind, and all is a burden as ever.'),
    ('Damon', 'Sometimes all you need is twenty seconds of insane courage. Just literally twenty seconds of just embarrassing bravery. And I promise you, something great will come of it.');
`

const pe = process.env;

async function main() {
    console.log("seeding...");

    if (!pe.DB_ROLE_NAME || !pe.DB_ROLE_PASSWORD || !pe.DB_HOST || !pe.DB) {
        throw new Error('Missing required database environment variables. Check .env for DB_ROLE_NAME, DB_ROLE_PASSWORD, DB_HOST, and DB.');
    }

    const client = new Client({
        connectionString: `postgresql://${pe.DB_ROLE_NAME}:${pe.DB_ROLE_PASSWORD}@${pe.DB_HOST}/${pe.DB}?sslmode=require&channel_binding=require`
    });
    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log('done');
}

main();