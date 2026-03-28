// ============================================================
// ÉTAPE 2 — Routes d'authentification
// ============================================================
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN, REFRESH_EXPIRES_IN } = require('../config');
const users = require('../data/users');

const router = express.Router();

// ----- INSCRIPTION -----
// TODO ÉTAPE 2a : hasher le mot de passe avec bcrypt avant de stocker
// TODO ÉTAPE 2b : vérifier que l'email n'existe pas déjà
router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'email et password requis' });
  }

  // TODO : implémenter la logique d'inscription
  res.status(501).json({ message: 'À implémenter — ÉTAPE 2a/2b' });
});

// ----- CONNEXION -----
// TODO ÉTAPE 3a : vérifier email + password
// TODO ÉTAPE 3b : générer un access token JWT (courte durée)
// TODO ÉTAPE 3c : générer un refresh token (longue durée, stocké en cookie httpOnly)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'email et password requis' });
  }

  // TODO : implémenter la logique de connexion
  res.status(501).json({ message: 'À implémenter — ÉTAPE 3a/3b/3c' });
});

// ----- REFRESH -----
// TODO ÉTAPE 5 : lire le refresh token depuis le cookie,
//               le vérifier, et émettre un nouvel access token
router.post('/refresh', (req, res) => {
  // TODO : implémenter le renouvellement du token
  res.status(501).json({ message: 'À implémenter — ÉTAPE 5' });
});

// ----- DÉCONNEXION -----
// TODO ÉTAPE 6 : supprimer le cookie de refresh token
router.post('/logout', (req, res) => {
  // TODO : implémenter la déconnexion
  res.status(501).json({ message: 'À implémenter — ÉTAPE 6' });
});

module.exports = router;
