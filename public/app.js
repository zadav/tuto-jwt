// Access token stocké en mémoire (jamais dans localStorage en prod)
let accessToken = null;

function log(msg, type = 'info') {
  const el = document.getElementById('log');
  const line = document.createElement('div');
  line.className = `log-${type}`;
  line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
}

function logToken(label, token) {
  log(`${label}:`, 'info');
  const el = document.getElementById('log');
  const line = document.createElement('div');
  line.className = 'log-token';
  line.textContent = token;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
}

async function fetchWithAuth(method, url, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

  return fetch(url, {
    method,
    headers,
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function api(method, url, body) {
  let res = await fetchWithAuth(method, url, body);

  // Refresh réactif : si 401, on tente un refresh silencieux puis on relance
  if (res.status === 401) {
    log('Access token expiré, tentative de refresh...', 'info');

    const refreshRes = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });

    if (!refreshRes.ok) {
      // Refresh token expiré ou absent → session terminée
      accessToken = null;
      log('Session expirée, veuillez vous reconnecter.', 'err');
      return { status: 401, data: { error: 'Session expirée' } };
    }

    const { accessToken: newToken } = await refreshRes.json();
    accessToken = newToken;
    log('Token renouvelé silencieusement.', 'ok');

    // On relance la requête originale avec le nouveau token
    res = await fetchWithAuth(method, url, body);
  }

  const data = await res.json();
  return { status: res.status, data };
}

async function register() {
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const { status, data } = await api('POST', '/api/auth/register', { email, password });
  if (status === 201) log(`Inscrit : ${data.message || email}`, 'ok');
  else log(`Erreur ${status} : ${data.error || data.message}`, 'err');
}

async function login() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const { status, data } = await api('POST', '/api/auth/login', { email, password });

  if (status === 200) {
    accessToken = data.accessToken;
    log('Connecté !', 'ok');
    logToken('Access token', accessToken);
  } else {
    log(`Erreur ${status} : ${data.error || data.message}`, 'err');
  }
}

async function getProfile() {
  const { status, data } = await api('GET', '/api/profile');
  if (status === 200) log(`Profil : ${JSON.stringify(data)}`, 'ok');
  else log(`Erreur ${status} : ${data.error || data.message}`, 'err');
}

async function getSecret() {
  const { status, data } = await api('GET', '/api/secret');
  if (status === 200) log(`Secret : ${JSON.stringify(data)}`, 'ok');
  else log(`Erreur ${status} : ${data.error || data.message}`, 'err');
}

async function refresh() {
  const { status, data } = await api('POST', '/api/auth/refresh');
  if (status === 200) {
    accessToken = data.accessToken;
    log('Token renouvelé !', 'ok');
    logToken('Nouvel access token', accessToken);
  } else {
    log(`Erreur ${status} : ${data.error || data.message}`, 'err');
  }
}

async function logout() {
  await api('POST', '/api/auth/logout');
  accessToken = null;
  log('Déconnecté. Access token effacé de la mémoire.', 'info');
}
