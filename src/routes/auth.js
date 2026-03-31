// ============================================================
// ÉTAPE 2 — Routes d'authentification
// ============================================================
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN, REFRESH_EXPIRES_IN } = require("../config");
const users = require("../data/users");

const router = express.Router();

// ----- INSCRIPTION -----
// ÉTAPE 2a : hasher le mot de passe avec bcrypt avant de stocker
// ÉTAPE 2b : vérifier que l'email n'existe pas déjà
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "email et password requis" });
  }

  // 2b: Verify unicity
  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ error: "Email déjà utilisé" });
  }

  // 2a: Hash password
  const hash = await bcrypt.hash(password, 10);

  const user = { id: Date.now(), email, password: hash };
  users.push(user);

  return res.status(201).json({
    message: "Utilisateur créé",
    user: { id: user.id, email: user.email },
  });
});

// ----- CONNEXION -----
// ÉTAPE 3a : vérifier email + password
// ÉTAPE 3b : générer un access token JWT (courte durée)
// ÉTAPE 3c : générer un refresh token (longue durée, stocké en cookie httpOnly)
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "email et password requis" });
  }

  // 3a: Verify credentials
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "Email ou mot de passe invalide" });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Email ou mot de passe invalide" });
  }

  const payload = { id: user.id, email: user.email };

  // 3b: Generate access token -- short lived - returned in response body
  const accessToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  // 3c: Generate refresh token -- long lived - stored in httpOnly cookie
  const refreshToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: REFRESH_EXPIRES_IN,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
  });

  res.json({ accessToken });
});

// ----- REFRESH -----
// TODO ÉTAPE 5 : lire le refresh token depuis le cookie,
//               le vérifier, et émettre un nouvel access token
router.post("/refresh", (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    return res.status(401).json({ error: "Refresh token manquant" });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const accessToken = jwt.sign(
      { id: payload.id, email: payload.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    );
    res.json({ accessToken });
  } catch (err) {
    return res.status(401).json({ error: "Refresh token invalide ou expiré" });
  }
});

// ----- DÉCONNEXION -----
//  ÉTAPE 6 : supprimer le cookie de refresh token
router.post("/logout", (req, res) => {
  res.clearCookie("refreshToken", { httpOnly: true, sameSite: "strict" });
  res.json({ message: "Déconnecté" });
});

module.exports = router;
