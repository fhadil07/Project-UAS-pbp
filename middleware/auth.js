module.exports = (req, res, next) => {
  const token = req.headers['token'] || req.headers['authorization'];

  if (token !== 'admin123') {
    console.log(`[AUTH GAGAL] ${req.method} ${req.originalUrl} - token tidak valid`);
    return res.status(403).json({
      success: false,
      message: 'Token tidak valid'
    });
  }

  console.log(`[AUTH OK] ${req.method} ${req.originalUrl}`);
  next();
};