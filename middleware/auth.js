const { sessions } = require('../controller/appcontroller');

function cekLogin(req, res, next) {
  const rawHeader = req.headers['token'] || req.headers['authorization'];
  const token = rawHeader && rawHeader.startsWith('Bearer ') ? rawHeader.slice(7) : rawHeader;

  if (!token || !sessions.has(token)) {
    console.log(`[AUTH GAGAL] ${req.method} ${req.originalUrl} - token tidak valid`);
    return res.status(401).json({ success: false, message: 'Token tidak valid atau belum login' });
  }

  req.token = token;
  req.user = sessions.get(token);
  console.log(`[AUTH OK] ${req.method} ${req.originalUrl} - role: ${req.user.role}`);
  next();
}

function cekRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      console.log(`[ROLE DITOLAK] ${req.method} ${req.originalUrl} - butuh ${allowedRoles.join('/')}`);
      return res.status(403).json({ success: false, message: 'Akses ditolak. Khusus role tertentu.' });
    }
    next();
  };
}

module.exports = { cekLogin, cekRole };