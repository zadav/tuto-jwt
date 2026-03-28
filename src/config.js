// ============================================================
// ÉTAPE 1 — Configuration JWT
// ============================================================
// Le secret est la clé utilisée pour signer et vérifier les tokens.
// En prod : stocker dans une variable d'environnement, jamais en dur.

module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || 'super-secret-dev-only',
  JWT_EXPIRES_IN: '15m',       // durée de vie de l'access token
  REFRESH_EXPIRES_IN: '7d',    // durée de vie du refresh token
};
