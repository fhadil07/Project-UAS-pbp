const express = require('express');
const router = express.Router();
const ctrl = require('../controller/appcontroller');
const { cekLogin, cekRole } = require('../middleware/auth');
const {
  validasiUser,
  validasiTransaksi,
  validasiBudget
} = require('../middleware/validasi');

// Auth & Publik
router.post('/api/login', ctrl.login);
router.post('/api/logout', cekLogin, ctrl.logout);
router.post('/api/users', validasiUser, ctrl.createUser);

// Users (khusus admin untuk list & hapus)
router.get('/api/users', cekLogin, cekRole('admin'), ctrl.getAllUsers);
router.get('/api/users/:id', cekLogin, ctrl.getUserById);
router.put('/api/users/:id', cekLogin, ctrl.updateUser);
router.delete('/api/users/:id', cekLogin, cekRole('admin'), ctrl.deleteUser);

// Wallets
router.get('/api/wallets', cekLogin, ctrl.getAllWallets);
router.get('/api/wallets/:id', cekLogin, ctrl.getWalletById);
router.get('/api/users/:user_id/wallets', cekLogin, ctrl.getWalletsByUser);
router.post('/api/wallets', cekLogin, ctrl.createWallet);
router.put('/api/wallets/:id', cekLogin, ctrl.updateWallet);
router.delete('/api/wallets/:id', cekLogin, ctrl.deleteWallet);

// Kategori
router.get('/api/kategori', cekLogin, ctrl.getAllKategori);
router.get('/api/kategori/:id', cekLogin, ctrl.getKategoriById);
router.get('/api/users/:user_id/kategori', cekLogin, ctrl.getKategoriByUser);
router.post('/api/kategori', cekLogin, ctrl.createKategori);
router.put('/api/kategori/:id', cekLogin, ctrl.updateKategori);
router.delete('/api/kategori/:id', cekLogin, ctrl.deleteKategori);

// Transaksi
router.get('/api/transaksi', cekLogin, ctrl.getAllTransaksi);
router.get('/api/transaksi/:id', cekLogin, ctrl.getTransaksiById);
router.get('/api/users/:user_id/transaksi', cekLogin, ctrl.getTransaksiByUser);
router.get('/api/transaksi/user/:user_id', cekLogin, ctrl.getTransaksiByUser);
router.post('/api/transaksi', cekLogin, validasiTransaksi, ctrl.createTransaksi);
router.put('/api/transaksi/:id', cekLogin, ctrl.updateTransaksi);
router.delete('/api/transaksi/:id', cekLogin, cekRole('admin'), ctrl.deleteTransaksi);

// Budget
router.get('/api/budget', cekLogin, ctrl.getAllBudget);
router.get('/api/budget/:id', cekLogin, ctrl.getBudgetById);
router.get('/api/users/:user_id/budget', cekLogin, ctrl.getBudgetByUser);
router.get('/api/budget/:id/realisasi', cekLogin, ctrl.getRealisasiBudget);
router.post('/api/budget', cekLogin, validasiBudget, ctrl.createBudget);
router.put('/api/budget/:id', cekLogin, ctrl.updateBudget);
router.delete('/api/budget/:id', cekLogin, cekRole('admin'), ctrl.deleteBudget);

// Dashboard
router.get('/api/dashboard', cekLogin, ctrl.getDashboard);

module.exports = router;