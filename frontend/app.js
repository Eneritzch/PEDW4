// URL de la API. En local es localhost; al desplegar se cambia por la de Render.
const API = 'https://pedw4.onrender.com';

const salida = document.getElementById('salida');

function mostrar(dato) {
  salida.textContent = JSON.stringify(dato, null, 2);
}

async function registrar() {
  const body = {
    nombre: document.getElementById('reg-nombre').value,
    email: document.getElementById('reg-email').value,
    password: document.getElementById('reg-password').value,
  };
  const res = await fetch(`${API}/api/usuarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  mostrar(await res.json());
}

async function login() {
  const body = {
    email: document.getElementById('log-email').value,
    password: document.getElementById('log-password').value,
  };
  const res = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();

  // Si hay token, lo guardamos en el navegador para usarlo despues.
  if (data.token) {
    localStorage.setItem('token', data.token);
  }
  mostrar(data);
}

function loginGoogle() {
  // Redirige al flujo de OAuth del back-end.
  window.location.href = `${API}/api/auth/google`;
}

async function verPerfil() {
  const token = localStorage.getItem('token');
  if (!token) {
    mostrar({ mensaje: 'Primero inicia sesión para tener un token.' });
    return;
  }
  const res = await fetch(`${API}/api/auth/perfil`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  mostrar(await res.json());
}

// Si volvemos del login de Google, la URL trae ?token=... Lo guardamos.
const params = new URLSearchParams(window.location.search);
if (params.get('token')) {
  localStorage.setItem('token', params.get('token'));
  mostrar({ mensaje: 'Token de Google guardado. Ya puedes ver tu perfil.' });
}
