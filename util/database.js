const path = require('node:path');
const fs = require('node:fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mysql = require('mysql2');

const options = {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'pawmatch',
    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 100,
    connectTimeout: 10000,
    // Local development compatibility with the college server setup.
    allowPublicKeyRetrieval: process.env.DB_HOST === '127.0.0.1'
};
if (process.env.DB_SSL_CA) {
    options.ssl = { ca: fs.readFileSync(process.env.DB_SSL_CA), rejectUnauthorized: true };
}

module.exports = mysql.createPool(options).promise();
