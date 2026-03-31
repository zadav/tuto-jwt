// ============================================================
// ÉTAPE 4 — Middleware de protection des routes
// ============================================================
// Ce middleware vérifie que la requête contient un JWT valide
// dans le header Authorization: Bearer <token>

const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

function authenticate(req, res, next) {
  // 4a : extraire le token du header Authorization: Bearer <token>
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token manquant" });
  }

  // 4b/4c : vérifier la signature et attacher le payload à req.user
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next(); // 4d : tout est OK, on passe à la route
  } catch (err) {
    // jwt.verify lance une erreur si le token est expiré ou falsifié
    return res.status(401).json({ error: "Token invalide ou expiré" });
  }
}

module.exports = authenticate;
