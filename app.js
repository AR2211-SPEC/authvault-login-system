// ===== TAB SWITCHER =====
function switchTab(tab) {
  const indicator = document.getElementById('tab-indicator');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const tabs = document.querySelectorAll('.tab');

  tabs.forEach(t => t.classList.remove('active'));

  if (tab === 'login') {
    indicator.classList.remove('right');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    tabs[0].classList.add('active');
  } else {
    indicator.classList.add('right');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
    tabs[1].classList.add('active');
  }
}

// ===== TOGGLE PASSWORD VISIBILITY =====
function togglePass(fieldId, btn) {
  const input = document.getElementById(fieldId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

// ===== PASSWORD STRENGTH =====
document.getElementById('reg-password')?.addEventListener('input', function () {
  const val = this.value;
  const fill = document.getElementById('strength-fill');
  let strength = 0;
  if (val.length >= 6) strength++;
  if (val.length >= 10) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const colors = ['#ef4444', '#f59e0b', '#f59e0b', '#22c55e', '#22c55e'];
  const widths  = ['20%', '40%', '60%', '80%', '100%'];
  fill.style.width = val.length === 0 ? '0' : widths[strength - 1] || widths[0];
  fill.style.background = val.length === 0 ? '' : colors[strength - 1] || colors[0];
});

// ===== SHOW MESSAGE =====
function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = 'msg ' + type;
}

// ===== BUTTON LOADING STATE =====
function setLoading(form, loading) {
  const btn = form.querySelector('.btn-primary');
  const text = btn.querySelector('.btn-text');
  const loader = btn.querySelector('.btn-loader');
  btn.disabled = loading;
  text.style.display = loading ? 'none' : 'inline';
  loader.style.display = loading ? 'inline' : 'none';
}

// ===== LOGIN HANDLER =====
async function handleLogin(e) {
  e.preventDefault();
  const form = document.getElementById('login-form');
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  setLoading(form, true);
  showMsg('login-msg', '', '');

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
      showMsg('login-msg', '✓ Login successful! Redirecting...', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 900);
    } else {
      showMsg('login-msg', data.error || 'Login failed.', 'error');
    }
  } catch {
    showMsg('login-msg', 'Server unreachable. Is the backend running?', 'error');
  } finally {
    setLoading(form, false);
  }
}

// ===== REGISTER HANDLER =====
async function handleRegister(e) {
  e.preventDefault();
  const form = document.getElementById('register-form');
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;

  if (password.length < 6) {
    showMsg('reg-msg', 'Password must be at least 6 characters.', 'error');
    return;
  }

  setLoading(form, true);
  showMsg('reg-msg', '', '');

  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();

    if (res.ok) {
      showMsg('reg-msg', '✓ Account created! Switch to Login.', 'success');
      setTimeout(() => switchTab('login'), 1200);
    } else {
      showMsg('reg-msg', data.error || 'Registration failed.', 'error');
    }
  } catch {
    showMsg('reg-msg', 'Server unreachable. Is the backend running?', 'error');
  } finally {
    setLoading(form, false);
  }
}

// ===== AUTO-REDIRECT IF ALREADY LOGGED IN =====
if (localStorage.getItem('token')) {
  window.location.href = 'dashboard.html';
}
