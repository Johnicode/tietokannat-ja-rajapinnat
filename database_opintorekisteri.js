const mysql = require('mysql2');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'johannes',
  password: 'johnilyl',
  database: 'arviointitietokanta',
  allowPublicKeyRetrieval: true
});

module.exports = connection;