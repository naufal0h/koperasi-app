const express = require("express");
const db = require("./database");
const router = express.Router();

// GET semua barang
router.get("/barang", (req, res) => {
  db.all("SELECT * FROM barang", (err, rows) => {
    res.json(rows);
  });
});

// POST barang
router.post("/barang", (req, res) => {
  const { nama, kategori, stok, harga } = req.body;
  db.run(
    "INSERT INTO barang (nama, kategori, stok, harga) VALUES (?,?,?,?)",
    [nama, kategori, stok, harga],
    () => res.json({ message: "Barang berhasil ditambahkan" })
  );
});

// INSTOCK
router.post("/instock", (req, res) => {
  const { barang_id, jumlah } = req.body;
  const tanggal = new Date().toISOString();

  db.serialize(() => {
    db.run(
      "UPDATE barang SET stok = stok + ? WHERE id = ?",
      [jumlah, barang_id]
    );

    db.run(
      "INSERT INTO transaksi (barang_id, jenis, jumlah, tanggal) VALUES (?,?,?,?)",
      [barang_id, "IN", jumlah, tanggal]
    );
  });

  res.json({ message: "Instock berhasil" });
});

// OUTSTOCK
router.post("/outstock", (req, res) => {
  const { barang_id, jumlah } = req.body;
  const tanggal = new Date().toISOString();

  db.get(
    "SELECT stok FROM barang WHERE id = ?",
    [barang_id],
    (err, row) => {
      if (!row || row.stok < jumlah) {
        return res.status(400).json({ message: "Stok tidak mencukupi" });
      }

      db.serialize(() => {
        db.run(
          "UPDATE barang SET stok = stok - ? WHERE id = ?",
          [jumlah, barang_id]
        );

        db.run(
          "INSERT INTO transaksi (barang_id, jenis, jumlah, tanggal) VALUES (?,?,?,?)",
          [barang_id, "OUT", jumlah, tanggal]
        );
      });

      res.json({ message: "Outstock berhasil" });
    }
  );
});

// UPDATE barang
router.put("/barang/:id", (req, res) => {
  const { nama, kategori, stok, harga } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE barang SET nama = ?, kategori = ?, stok = ?, harga = ? WHERE id = ?",
    [nama, kategori, stok, harga, id],
    () => res.json({ message: "Barang berhasil diupdate" })
  );
});

// DELETE barang
router.delete("/barang/:id", (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM barang WHERE id = ?",
    [id],
    () => res.json({ message: "Barang berhasil dihapus" })
  );
});

router.post("/transaksi", (req, res) => {
  const { barang_id, jenis, jumlah } = req.body;

  db.get(
    "SELECT stok FROM barang WHERE id = ?",
    [barang_id],
    (err, row) => {
      if (err || !row) {
        return res.status(400).json({ message: "Barang tidak ditemukan" });
      }

      // VALIDASI OUTSTOCK
      if (jenis === "OUT" && jumlah > row.stok) {
        return res.status(400).json({
          message: "Stok tidak mencukupi",
        });
      }

      const stokBaru =
        jenis === "IN"
          ? row.stok + Number(jumlah)
          : row.stok - Number(jumlah);

      db.run(
        "UPDATE barang SET stok = ? WHERE id = ?",
        [stokBaru, barang_id]
      );

      db.run(
        "INSERT INTO transaksi (barang_id, jenis, jumlah, tanggal) VALUES (?, ?, ?, datetime('now'))",
        [barang_id, jenis, jumlah],
        () => {
          res.json({ message: "Transaksi berhasil" });
        }
      );
    }
  );
});

// GET riwayat transaksi
router.get("/transaksi", (req, res) => {
  const query = `
    SELECT 
      transaksi.id,
      barang.nama AS nama_barang,
      transaksi.jenis,
      transaksi.jumlah,
      transaksi.tanggal
    FROM transaksi
    JOIN barang ON barang.id = transaksi.barang_id
    ORDER BY transaksi.tanggal DESC
  `;

  db.all(query, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Gagal mengambil data transaksi" });
    }
    res.json(rows);
  });
});

// DASHBOARD STATISTIK
router.get("/dashboard", (req, res) => {
  const data = {};

  db.get("SELECT COUNT(*) as totalBarang FROM barang", (err, row) => {
    data.totalBarang = row.totalBarang;

    db.get("SELECT SUM(stok) as totalStok FROM barang", (err, row) => {
      data.totalStok = row.totalStok || 0;

      db.get(
        "SELECT SUM(jumlah) as totalIn FROM transaksi WHERE jenis = 'IN'",
        (err, row) => {
          data.totalIn = row.totalIn || 0;

          db.get(
            "SELECT SUM(jumlah) as totalOut FROM transaksi WHERE jenis = 'OUT'",
            (err, row) => {
              data.totalOut = row.totalOut || 0;
              res.json(data);
            }
          );
        }
      );
    });
  });
});

module.exports = router;
