const requireAuth = (roles = []) => (req, res, next) => {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: "No autenticado" });
  }
  if (roles.length > 0 && !roles.includes(req.session.user.rol)) {
    return res.status(403).json({ error: "Sin permiso para esta acción" });
  }
  next();
};

module.exports = { requireAuth };
