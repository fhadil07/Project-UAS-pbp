const db = require('../config/connection');
const crypto = require('crypto');
const sessions = new Map();

// Helper query promise sederhana
const queryAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });

// ================= USERS =================
exports.getAllUsers = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT id, nama, email, created_at FROM users');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const rows = await queryAsync(
      'SELECT id, nama, email, created_at FROM users WHERE id = ?',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) {
      return res.status(400).json({ success: false, message: 'nama, email, dan password wajib diisi' });
    }
    const result = await queryAsync(
      'INSERT INTO users (nama, email, password_hash) VALUES (?, ?, ?)',
      [nama, email, password]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'User berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { nama, email } = req.body;
    const result = await queryAsync(
      'UPDATE users SET nama = COALESCE(?, nama), email = COALESCE(?, email) WHERE id = ?',
      [nama, email, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    res.json({ success: true, message: 'User berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const result = await queryAsync('DELETE FROM users WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    res.json({ success: true, message: 'User berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= WALLETS =================
exports.getAllWallets = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM wallets');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getWalletById = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM wallets WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Wallet tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getWalletsByUser = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM wallets WHERE user_id = ?', [req.params.user_id]);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createWallet = async (req, res) => {
  try {
    const { user_id, nama_dompet, saldo_awal = 0 } = req.body;
    const result = await queryAsync(
      'INSERT INTO wallets (user_id, nama_dompet, saldo_awal) VALUES (?, ?, ?)',
      [user_id, nama_dompet, saldo_awal]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Wallet berhasil dibuat' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateWallet = async (req, res) => {
  try {
    const { nama_dompet, saldo_awal } = req.body;
    const result = await queryAsync(
      'UPDATE wallets SET nama_dompet = COALESCE(?, nama_dompet), saldo_awal = COALESCE(?, saldo_awal) WHERE id = ?',
      [nama_dompet, saldo_awal, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Wallet tidak ditemukan' });
    res.json({ success: true, message: 'Wallet berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteWallet = async (req, res) => {
  try {
    const result = await queryAsync('DELETE FROM wallets WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Wallet tidak ditemukan' });
    res.json({ success: true, message: 'Wallet berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= KATEGORI =================
exports.getAllKategori = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM categories');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getKategoriById = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getKategoriByUser = async (req, res) => {
  try {
    const rows = await queryAsync(
      'SELECT * FROM categories WHERE user_id = ? OR user_id IS NULL',
      [req.params.user_id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createKategori = async (req, res) => {
  try {
    const { user_id = null, nama_kategori, tipe } = req.body;
    const result = await queryAsync(
      'INSERT INTO categories (user_id, nama_kategori, tipe) VALUES (?, ?, ?)',
      [user_id, nama_kategori, tipe]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Kategori berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateKategori = async (req, res) => {
  try {
    const { nama_kategori, tipe } = req.body;
    const result = await queryAsync(
      'UPDATE categories SET nama_kategori = COALESCE(?, nama_kategori), tipe = COALESCE(?, tipe) WHERE id = ?',
      [nama_kategori, tipe, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
    res.json({ success: true, message: 'Kategori berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteKategori = async (req, res) => {
  try {
    const result = await queryAsync('DELETE FROM categories WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
    res.json({ success: true, message: 'Kategori berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= TRANSAKSI =================
exports.getAllTransaksi = async (req, res) => {
  try {
    const rows = await queryAsync(`
      SELECT t.*, w.nama_dompet, c.nama_kategori, c.tipe
      FROM transactions t
      JOIN wallets w ON t.wallet_id = w.id
      JOIN categories c ON t.category_id = c.id
      ORDER BY t.tanggal_transaksi DESC, t.id DESC
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTransaksiById = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM transactions WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTransaksiByUser = async (req, res) => {
  try {
    const rows = await queryAsync(
      `SELECT t.*, w.nama_dompet, c.nama_kategori, c.tipe
       FROM transactions t
       JOIN wallets w ON t.wallet_id = w.id
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = ?
       ORDER BY t.tanggal_transaksi DESC`,
      [req.params.user_id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createTransaksi = async (req, res) => {
  try {
    const { user_id, wallet_id, category_id, nominal, deskripsi, tanggal_transaksi } = req.body;
    const result = await queryAsync(
      `INSERT INTO transactions (user_id, wallet_id, category_id, nominal, deskripsi, tanggal_transaksi)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, wallet_id, category_id, nominal, deskripsi || '', tanggal_transaksi]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Transaksi berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateTransaksi = async (req, res) => {
  try {
    const { wallet_id, category_id, nominal, deskripsi, tanggal_transaksi } = req.body;
    const result = await queryAsync(
      `UPDATE transactions
       SET wallet_id = COALESCE(?, wallet_id),
           category_id = COALESCE(?, category_id),
           nominal = COALESCE(?, nominal),
           deskripsi = COALESCE(?, deskripsi),
           tanggal_transaksi = COALESCE(?, tanggal_transaksi)
       WHERE id = ?`,
      [wallet_id, category_id, nominal, deskripsi, tanggal_transaksi, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    res.json({ success: true, message: 'Transaksi berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteTransaksi = async (req, res) => {
  try {
    const result = await queryAsync('DELETE FROM transactions WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    res.json({ success: true, message: 'Transaksi berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= BUDGET & REALISASI =================
exports.getAllBudget = async (req, res) => {
  try {
    const rows = await queryAsync(`
      SELECT b.*, c.nama_kategori
      FROM budgets b
      JOIN categories c ON b.category_id = c.id
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBudgetById = async (req, res) => {
  try {
    const rows = await queryAsync('SELECT * FROM budgets WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Budget tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBudgetByUser = async (req, res) => {
  try {
    const rows = await queryAsync(
      `SELECT b.*, c.nama_kategori
       FROM budgets b
       JOIN categories c ON b.category_id = c.id
       WHERE b.user_id = ?`,
      [req.params.user_id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createBudget = async (req, res) => {
  try {
    const { user_id, category_id, batas_nominal, bulan, tahun } = req.body;
    const result = await queryAsync(
      `INSERT INTO budgets (user_id, category_id, batas_nominal, bulan, tahun)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, category_id, batas_nominal, bulan, tahun]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Budget berhasil dibuat' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateBudget = async (req, res) => {
  try {
    const { batas_nominal, bulan, tahun } = req.body;
    const result = await queryAsync(
      `UPDATE budgets
       SET batas_nominal = COALESCE(?, batas_nominal),
           bulan = COALESCE(?, bulan),
           tahun = COALESCE(?, tahun)
       WHERE id = ?`,
      [batas_nominal, bulan, tahun, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Budget tidak ditemukan' });
    res.json({ success: true, message: 'Budget berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const result = await queryAsync('DELETE FROM budgets WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Budget tidak ditemukan' });
    res.json({ success: true, message: 'Budget berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRealisasiBudget = async (req, res) => {
  try {
    const budgets = await queryAsync('SELECT * FROM budgets WHERE id = ?', [req.params.id]);
    if (!budgets.length) return res.status(404).json({ success: false, message: 'Budget tidak ditemukan' });

    const budget = budgets[0];
    const realisasiRows = await queryAsync(
      `SELECT COALESCE(SUM(t.nominal), 0) AS terpakai
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = ?
         AND t.category_id = ?
         AND c.tipe = 'pengeluaran'
         AND MONTH(t.tanggal_transaksi) = ?
         AND YEAR(t.tanggal_transaksi) = ?`,
      [budget.user_id, budget.category_id, budget.bulan, budget.tahun]
    );

    const terpakai = Number(realisasiRows[0].terpakai);
    const batas = Number(budget.batas_nominal);
    res.json({
      success: true,
      data: {
        budget_id: budget.id,
        batas_nominal: batas,
        terpakai,
        sisa_budget: batas - terpakai
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= DASHBOARD =================
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.query.user_id;
    const whereClause = userId ? 'WHERE t.user_id = ?' : '';
    const params = userId ? [userId] : [];

    const totals = await queryAsync(
      `SELECT
         COALESCE(SUM(CASE WHEN c.tipe = 'pemasukan' THEN t.nominal ELSE 0 END), 0) AS total_pemasukan,
         COALESCE(SUM(CASE WHEN c.tipe = 'pengeluaran' THEN t.nominal ELSE 0 END), 0) AS total_pengeluaran
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       ${whereClause}`,
      params
    );

    const walletSaldo = await queryAsync(
      `SELECT COALESCE(SUM(saldo_awal), 0) AS total_saldo_awal FROM wallets ${userId ? 'WHERE user_id = ?' : ''}`,
      params
    );

    const pemasukan = Number(totals[0].total_pemasukan);
    const pengeluaran = Number(totals[0].total_pengeluaran);
    const saldo = Number(walletSaldo[0].total_saldo_awal) + pemasukan - pengeluaran;

    res.json({
      success: true,
      data: { saldo, total_pemasukan: pemasukan, total_pengeluaran: pengeluaran }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= AUTH =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email dan password wajib diisi' });
    }

    const rows = await queryAsync(
      'SELECT id, nama, email, password_hash, role FROM users WHERE email = ?',
      [email]
    );

    if (!rows.length || rows[0].password_hash !== password) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }

    const user = rows[0];
    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, { id: user.id, email: user.email, role: user.role });

    res.json({
      success: true,
      message: 'Login berhasil',
      token,
      user: { id: user.id, nama: user.nama, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.sessions = sessions;

// ================= LOGOUT =================
exports.logout = async (req, res) => {
  const token = req.token;
  if (!token || !sessions.has(token)) {
    return res.status(400).json({ success: false, message: 'Token tidak ditemukan atau sudah tidak aktif' });
  }
  sessions.delete(token);
  res.json({ success: true, message: 'Logout berhasil' });
};