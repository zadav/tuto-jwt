// ============================================================
// ÉTAPE 4 — Middleware de protection des routes
// ============================================================
// Ce middleware vérifie que la requête contient un JWT valide
// dans le header Authorization: Bearer <token>

const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

function authenticate(req, res, next) {
  // TODO ÉTAPE 4a : extraire le token du header Authorization
  // TODO ÉTAPE 4b : vérifier la signature avec jwt.verify()
  // TODO ÉTAPE 4c : attacher le payload décodé à req.user
  // TODO ÉTAPE 4d : appeler next() si tout est OK, sinon 401

  res.status(501).json({ message: 'Middleware à implémenter — ÉTAPE 4' });
}

module.exports = authenticate;
