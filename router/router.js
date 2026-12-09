const express = require('express');
const router = express.Router();
const ctrl = require('../controller/appcontroller');

// Users
router.get('/api/users', ctrl.getAllUsers);
router.get('/api/users/:id', ctrl.getUserById);
router.post('/api/users', ctrl.createUser);
router.put('/api/users/:id', ctrl.updateUser);
router.delete('/api/users/:id', ctrl.deleteUser);

// Wallets
router.get('/api/wallets', ctrl.getAllWallets);
router.get('/api/wallets/:id', ctrl.getWalletById);
router.get('/api/users/:user_id/wallets', ctrl.getWalletsByUser);
router.post('/api/wallets', ctrl.createWallet);
router.put('/api/wallets/:id', ctrl.updateWallet);
router.delete('/api/wallets/:id', ctrl.deleteWallet);

// Kategori
router.get('/api/kategori', ctrl.getAllKategori);
router.get('/api/kategori/:id', ctrl.getKategoriById);
router.get('/api/users/:user_id/kategori', ctrl.getKategoriByUser);
router.post('/api/kategori', ctrl.createKategori);
router.put('/api/kategori/:id', ctrl.updateKategori);
router.delete('/api/kategori/:id', ctrl.deleteKategori);

// Transaksi
router.get('/api/transaksi', ctrl.getAllTransaksi);
router.get('/api/transaksi/:id', ctrl.getTransaksiById);
router.get('/api/users/:user_id/transaksi', ctrl.getTransaksiByUser);
router.post('/api/transaksi', ctrl.createTransaksi);
router.put('/api/transaksi/:id', ctrl.updateTransaksi);
router.delete('/api/transaksi/:id', ctrl.deleteTransaksi);

// Budget & Realisasi
router.get('/api/budget', ctrl.getAllBudget);
router.get('/api/budget/:id', ctrl.getBudgetById);
router.get('/api/users/:user_id/budget', ctrl.getBudgetByUser);
router.get('/api/budget/:id/realisasi', ctrl.getRealisasiBudget);
router.post('/api/budget', ctrl.createBudget);
router.put('/api/budget/:id', ctrl.updateBudget);
router.delete('/api/budget/:id', ctrl.deleteBudget);

// Dashboard
router.get('/api/dashboard', ctrl.getDashboard);

module.exports = router;