const mysql = require('mysql2');

const connection = mysql.createPool({
    host: 'localhost',
    user: 'johannes',
    password: 'johnilyl',
    database: 'library',
    allowPublicKeyRetrieval: true
});

module.exports = connection;