// =====================================
// Autenticación básica (simulada)
// =====================================

document.addEventListener('DOMContentLoaded', () => {
  const profileBtn = document.getElementById('profileToggle');
  let panel = document.getElementById('profilePanel');
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.auth-form.panel');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // ================= Modal Setup Dinámico =================
  let backdrop, closeBtn;
  if (panel) {
    backdrop = document.createElement('div');
    backdrop.className = 'auth-backdrop';
    backdrop.id = 'authBackdrop';
    backdrop.hidden = true;
    panel.parentNode.insertBefore(backdrop, panel);
    backdrop.appendChild(panel);
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'auth-close';
    closeBtn.setAttribute('aria-label', 'Cerrar');
    closeBtn.textContent = '×';
    panel.insertBefore(closeBtn, panel.firstChild);
    panel.hidden = false; // el control visibilidad se hace con backdrop
  }

  let lastFocusedEl = null;
  const focusableSelector = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
  function getFocusable() {
    return panel ? Array.from(panel.querySelectorAll(focusableSelector)).filter(el => el.offsetParent !== null) : [];
  }
  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const focusables = getFocusable();
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function onKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    }
  }
  function openModal() {
    if (!backdrop || !panel) return;
    lastFocusedEl = document.activeElement;
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('show'));
    profileBtn && profileBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    const firstInput = panel.querySelector('input, textarea, select');
    (firstInput || closeBtn || panel).focus();
    document.addEventListener('keydown', onKeyDown);
    panel.addEventListener('keydown', trapFocus);
  }
  function closeModal() {
    if (!backdrop || !panel) return;
    backdrop.classList.remove('show');
    backdrop.hidden = true;
    profileBtn && profileBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKeyDown);
    panel.removeEventListener('keydown', trapFocus);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    } else if (profileBtn) {
      profileBtn.focus();
    }
  }

  if (profileBtn && panel) {
    profileBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (backdrop.hidden) openModal(); else closeModal();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  // ================= Tabs de autenticación =================
  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const arr = Array.from(tabs);
        let idx = arr.indexOf(tab) + dir;
        if (idx < 0) idx = arr.length - 1; else if (idx >= arr.length) idx = 0;
        activateTab(arr[idx]);
        arr[idx].focus();
      }
    });
  });
  function activateTab(tab) {
    tabs.forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    panels.forEach(p => p.classList.toggle('active', p.getAttribute('aria-labelledby') === tab.id));
  }

  // ================= Validación reutilizable =================
  function setError(input, msg) {
    const small = document.querySelector(`[data-error-for="${input.id}"]`);
    if (small) small.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail');
    const pass = document.getElementById('loginPassword');
    let ok = true;
    if (!email.value.trim()) { setError(email, 'Requerido'); ok = false; } else if (!validateEmail(email.value)) { setError(email, 'Correo inválido'); ok = false; } else setError(email, '');
    if (!pass.value.trim()) { setError(pass, 'Requerido'); ok = false; } else if (pass.value.length < 6) { setError(pass, 'Mínimo 6 caracteres'); ok = false; } else setError(pass, '');
    if (!ok) return;
    const usuarios = JSON.parse(localStorage.getItem('tt_users') || '[]');
    const user = usuarios.find(u => u.email.toLowerCase() === email.value.toLowerCase() && u.pass === pass.value);
    if (!user) { setError(pass, 'Credenciales incorrectas'); return; }
    localStorage.setItem('tt_session', JSON.stringify({ email: user.email, name: user.name }));
    loginForm.reset();
    updateProfileLogged(user);
    window.showToast && window.showToast('Sesión iniciada');
    closeModal();
  }
  function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName');
    const email = document.getElementById('regEmail');
    const pass = document.getElementById('regPassword');
    let ok = true;
    if (!name.value.trim()) { setError(name, 'Requerido'); ok = false; } else if (name.value.trim().length < 3) { setError(name, 'Mín. 3 letras'); ok = false; } else setError(name, '');
    if (!email.value.trim()) { setError(email, 'Requerido'); ok = false; } else if (!validateEmail(email.value)) { setError(email, 'Correo inválido'); ok = false; } else setError(email, '');
    if (!pass.value.trim()) { setError(pass, 'Requerido'); ok = false; } else if (pass.value.length < 6) { setError(pass, 'Mín. 6 caracteres'); ok = false; } else setError(pass, '');
    if (!ok) return;
    const usuarios = JSON.parse(localStorage.getItem('tt_users') || '[]');
    if (usuarios.some(u => u.email.toLowerCase() === email.value.toLowerCase())) { setError(email, 'Ya registrado'); return; }
    usuarios.push({ name: name.value.trim(), email: email.value.trim(), pass: pass.value });
    localStorage.setItem('tt_users', JSON.stringify(usuarios));
    registerForm.reset();
    activateTab(document.getElementById('tab-login'));
    window.showToast && window.showToast('Cuenta creada. Inicia sesión.');
  }
  function updateProfileLogged(user) {
    const authSection = document.getElementById('authSection');
    if (!authSection) return;
    authSection.innerHTML = `\n      <div class="logged-user" style="display:flex;flex-direction:column;gap:.75rem;">\n        <p style="font-size:.7rem;color:var(--txt-2);">Sesión iniciada como <strong>${user.name}</strong></p>\n        <button class="btn outline" id="logoutBtn">Cerrar sesión</button>\n      </div>`;
    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem('tt_session');
      location.reload();
    });
  }
  if (loginForm) loginForm.addEventListener('submit', handleLogin);
  if (registerForm) registerForm.addEventListener('submit', handleRegister);
  const session = localStorage.getItem('tt_session');
  if (session) {
    try { updateProfileLogged(JSON.parse(session)); } catch (e) { /* noop */ }
  }
});
