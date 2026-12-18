// Validasi saat tambah user (POST /api/users)
exports.validasiUser = (req, res, next) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password) {
    console.log('[VALIDASI GAGAL] POST /api/users - data belum lengkap');
    return res.status(400).json({
      message: 'Nama, email, dan password wajib diisi'
    });
  }
  console.log('[VALIDASI OK] POST /api/users - data valid');
  next();
};

// Validasi saat tambah transaksi (POST /api/transaksi)
exports.validasiTransaksi = (req, res, next) => {
  const { user_id, wallet_id, category_id, nominal, tanggal_transaksi } = req.body;
  const isMissing =
    !user_id ||
    !wallet_id ||
    !category_id ||
    nominal === undefined ||
    nominal === null ||
    nominal === '' ||
    !tanggal_transaksi;

  if (isMissing) {
    console.log('[VALIDASI GAGAL] POST /api/transaksi - data belum lengkap');
    return res.status(400).json({
      message: 'user_id, wallet_id, category_id, nominal, dan tanggal_transaksi wajib diisi'
    });
  }

  if (Number.isNaN(Number(nominal)) || Number(nominal) <= 0) {
    console.log('[VALIDASI GAGAL] POST /api/transaksi - nominal harus > 0');
    return res.status(400).json({
      message: 'Nominal transaksi harus lebih dari 0'
    });
  }

  console.log('[VALIDASI OK] POST /api/transaksi - data valid');
  next();
};

// Validasi saat tambah budget (POST /api/budget)
exports.validasiBudget = (req, res, next) => {
  const { user_id, category_id, batas_nominal, bulan, tahun } = req.body;
  const isMissing =
    !user_id ||
    !category_id ||
    batas_nominal === undefined ||
    batas_nominal === null ||
    batas_nominal === '' ||
    !bulan ||
    !tahun;

  if (isMissing) {
    console.log('[VALIDASI GAGAL] POST /api/budget - data belum lengkap');
    return res.status(400).json({
      message: 'user_id, category_id, batas_nominal, bulan, dan tahun wajib diisi'
    });
  }

  if (Number.isNaN(Number(batas_nominal)) || Number(batas_nominal) <= 0) {
    console.log('[VALIDASI GAGAL] POST /api/budget - batas nominal harus > 0');
    return res.status(400).json({
      message: 'Batas nominal budget harus lebih dari 0'
    });
  }

  console.log('[VALIDASI OK] POST /api/budget - data valid');
  next();
};