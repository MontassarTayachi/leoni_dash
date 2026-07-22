const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Vérifie que l'utilisateur est authentifié (token JWT valide)
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // On récupère l'utilisateur (sans le mot de passe) et on le colle sur req
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'Utilisateur introuvable, token invalide' });
      }

      if (!req.user.isActive) {
        return res.status(403).json({ message: 'Compte désactivé' });
      }

      return next();
    } catch (error) {
      return res.status(401).json({ message: 'Non autorisé, token invalide ou expiré' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }
};

// Vérifie que l'utilisateur possède l'un des rôles autorisés
// Usage : authorize('admin') ou authorize('admin', 'user')
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Non autorisé' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Accès refusé : rôle '${req.user.role}' non autorisé pour cette action`,
      });
    }

    next();
  };
};

module.exports = { protect, authorize };