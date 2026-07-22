const AUTH_BASE_URL = 'http://localhost:5000/api/auth';
const USERS_BASE_URL = 'http://localhost:5000/api/users';

async function request(url, { method = 'GET', token, body } = {}) {
  const headers = {
    Accept: 'application/json',
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(payload?.message || 'Une erreur est survenue.');
  }

  return payload;
}

export async function loginApi(credentials) {
  return request(`${AUTH_BASE_URL}/login`, {
    method: 'POST',
    body: credentials,
  });
}

export async function registerApi(data) {
  return request(`${AUTH_BASE_URL}/register`, {
    method: 'POST',
    body: data,
  });
}

export async function meApi(token) {
  return request(`${AUTH_BASE_URL}/me`, { token });
}

export async function getUsersApi(token) {
  return request(USERS_BASE_URL, { token });
}

export async function getUserByIdApi(token, userId) {
  return request(`${USERS_BASE_URL}/${userId}`, { token });
}

export async function createUserApi(token, data) {
  return request(USERS_BASE_URL, {
    method: 'POST',
    token,
    body: data,
  });
}

export async function updateUserApi(token, userId, data) {
  return request(`${USERS_BASE_URL}/${userId}`, {
    method: 'PUT',
    token,
    body: data,
  });
}

export async function deleteUserApi(token, userId) {
  return request(`${USERS_BASE_URL}/${userId}`, {
    method: 'DELETE',
    token,
  });
}
