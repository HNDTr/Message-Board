const { Pool } = require('pg');
require('dotenv').config();

const pe = process.env;

module.exports = new Pool({
    connectionString: `postgresql://${pe.DB_ROLE_NAME}:${pe.DB_ROLE_PASSWORD}@${pe.DB_HOST}/${pe.DB}?sslmode=require&channel_binding=require`
})