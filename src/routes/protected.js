// ============================================================
// Routes protégées — accessibles uniquement avec un JWT valide
// ============================================================
const express = require('express');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

// Toutes les routes ci-dessous passent par le middleware authenticate
router.use(authenticate);

// Exemple : profil de l'utilisateur connecté
router.get('/profile', (req, res) => {
  // req.user est rempli par le middleware authenticate
  res.json({
    message: 'Accès autorisé !',
    user: req.user,
  });
});

// Exemple : données sensibles
router.get('/secret', (req, res) => {
  res.json({
    message: 'Données confidentielles',
    data: '42 est la réponse à tout.',
  });
});

module.exports = router;
