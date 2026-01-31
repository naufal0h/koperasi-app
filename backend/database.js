const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("koperasi.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS barang (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama TEXT,
      kategori TEXT,
      stok INTEGER,
      harga INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS transaksi (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      barang_id INTEGER,
      jenis TEXT,
      jumlah INTEGER,
      tanggal TEXT
    )
  `);
});

module.exports = db;
