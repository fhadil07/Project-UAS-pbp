const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'manajemen_keuangan_pribadi'
});

db.connect((err) => {
  if (err) {
    console.error('Koneksi database gagal:', err);
  } else {
    console.log('Terhubung ke MySQL: manajemen_keuangan_pribadi');
  }
});

module.exports = db;