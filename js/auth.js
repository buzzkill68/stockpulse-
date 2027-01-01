/* =============================================================================
   auth.js  -  the login page: sign-in form, captcha, demo buttons, log out
   -----------------------------------------------------------------------------
   IMPORTANT: this is a DEMO. Everything runs in the visitor's browser, so the
   password is visible to anyone who reads this file. A real site would check
   the password on a server. We use it only to show the idea:
      - an email that matches an admin account  -> goes to the admin dashboard
      - any other valid email                   -> goes to the customer portal
   ============================================================================= */

// The only admin account of the demo (email -> password)
const ADMINS = { 'admin@stockpulse.com': 'Admin@123' };
const isAdmin = (email) => Object.hasOwn(ADMINS, email.trim().toLowerCase());

// `user` is who is signed in: { email, role } or null. It is remembered in
// sessionStorage, which the browser clears when the tab is closed.
let user = null;
try { user = JSON.parse(sessionStorage.getItem('sp-user')); } catch (e) {}

// Update the page to match the signed-in state (header link, welcome line, ...)
function session() {
  B.classList.toggle('user', !!user);                          // CSS shows/hides things using these classes
  B.classList.toggle('admin', !!user && user.role === 'admin');
  $('#auth').textContent = user ? 'Log out' : 'Log in';
  $('#who').textContent = user ? 'Signed in as ' + user.role + ': ' + user.email : '';
}

function signIn(email, role) {
  user = { email: email, role: role };
  try { sessionStorage.setItem('sp-user', JSON.stringify(user)); } catch (e) {}
  session();
  location.hash = role === 'admin' ? 'admin' : 'platform';
}

// "Log out" link in the header (when nobody is signed in it is just a link to the login page)
$('#auth').onclick = (e) => {
  if (!user) return;
  e.preventDefault();
  user = null;
  try { sessionStorage.removeItem('sp-user'); } catch (x) {}
  session();
  location.hash = 'home';
};

// Live hint under "Log in": says whether the typed email is an admin or a customer
$('#em').oninput = (e) => {
  const v = e.target.value;
  $('#role').textContent = !v.includes('@')
    ? 'Your email decides whether you sign in as admin or customer.'
    : isAdmin(v) ? 'Admin login' : 'Customer login';
};

/* ---------------------------------------------------------------------------
   CAPTCHA: a picture of 5 random characters that a person must retype.
   It is drawn on a <canvas> with wobbly letters, curves and dots so it is
   harder for a simple script to read.
   --------------------------------------------------------------------------- */
const CAPTCHA_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // no 0/O or 1/I to avoid confusion
let captchaCode = '';

// random whole number from 0 to n-1 using the browser's secure generator
const randomInt = (n) => {
  const a = new Uint32Array(1), limit = 4294967296 - (4294967296 % n);
  let x;
  do { crypto.getRandomValues(a); x = a[0]; } while (x >= limit);
  return x % n;
};

function newCaptcha() {
  let code = '';
  for (let i = 0; i < 5; i++) code += CAPTCHA_CHARS[randomInt(CAPTCHA_CHARS.length)];
  captchaCode = code;

  const canvas = $('#capc');
  const ratio = Math.max(1, Math.min(3, devicePixelRatio || 1));   // sharper on high-resolution screens
  const W = 200, H = 62;
  const rand = (a, b) => a + Math.random() * (b - a);
  canvas.width = W * ratio;
  canvas.height = H * ratio;
  const g = canvas.getContext('2d');
  g.setTransform(ratio, 0, 0, ratio, 0, 0);

  g.fillStyle = '#f4f1e6';                       // background
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) {                  // coloured curves behind the letters
    g.strokeStyle = 'hsl(' + randomInt(360) + ',35%,55%)';
    g.lineWidth = 1 + Math.random() * 1.5;
    g.beginPath();
    g.moveTo(rand(0, W), rand(0, H));
    g.bezierCurveTo(rand(0, W), rand(0, H), rand(0, W), rand(0, H), rand(0, W), rand(0, H));
    g.stroke();
  }
  for (let i = 0; i < 80; i++) {                 // random dots
    g.fillStyle = 'rgba(0,0,0,' + rand(0.15, 0.4) + ')';
    g.fillRect(rand(0, W), rand(0, H), 1.6, 1.6);
  }
  for (let i = 0; i < 5; i++) {                  // the 5 letters, each a bit rotated and shifted
    g.save();
    g.translate(24 + i * 38 + rand(-4, 4), H / 2 + rand(-5, 5));
    g.rotate(rand(-0.45, 0.45));
    g.font = 'bold ' + Math.round(rand(30, 38)) + 'px Georgia,"Times New Roman",serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = 'hsl(' + randomInt(360) + ',55%,24%)';
    g.fillText(code[i], 0, 0);
    g.restore();
  }
  for (let i = 0; i < 2; i++) {                  // two lines struck through the text
    g.strokeStyle = 'rgba(30,30,30,.55)';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(rand(0, 30), rand(14, H - 14));
    g.lineTo(rand(W - 30, W), rand(14, H - 14));
    g.stroke();
  }
  $('#cap').value = '';
}
$('#capNew').onclick = () => { newCaptcha(); $('#capErr').textContent = ''; $('#cap').focus(); };

/* ---------------------------------------------------------------------------
   LOCKOUT: after 5 failed attempts the Log in button is disabled for 30 seconds
   --------------------------------------------------------------------------- */
let captchaFails = 0, lockUntil = 0, lockTimer = 0;
try {
  const saved = JSON.parse(sessionStorage.getItem('sp-lock'));
  if (saved) { captchaFails = saved.f | 0; lockUntil = saved.u | 0; }
} catch (e) {}

function lockUI() {
  clearInterval(lockTimer);
  const button = $('#loginBtn'), message = $('#lockMsg');
  const tick = () => {
    const seconds = Math.ceil((lockUntil - Date.now()) / 1000);
    if (seconds > 0) {
      button.disabled = true;
      button.textContent = 'Try again in ' + seconds + 's';
      message.textContent = 'Too many failed attempts. Please wait before trying again.';
    } else {
      clearInterval(lockTimer);
      button.disabled = false;
      button.textContent = 'Log in';
      message.textContent = '';
    }
  };
  if (lockUntil > Date.now()) { tick(); lockTimer = setInterval(tick, 500); }
  else { button.disabled = false; button.textContent = 'Log in'; message.textContent = ''; }
}
const saveLock = () => {
  try { sessionStorage.setItem('sp-lock', JSON.stringify({ f: captchaFails, u: lockUntil })); } catch (e) {}
};
function loginFailed() {
  captchaFails++;
  if (captchaFails >= 5) { lockUntil = Date.now() + 30000; captchaFails = 0; }
  saveLock();
  newCaptcha();            // a wrong attempt always gets a fresh captcha
  $('#pw').value = '';
  lockUI();
}

/* ---------------------------------------------------------------------------
   THE SIGN-IN FORM: check each field, show an error under it if something is wrong
   --------------------------------------------------------------------------- */
$('#signin').onsubmit = (e) => {
  e.preventDefault();
  if (Date.now() < lockUntil) return;
  if ($('#hp').value) { loginFailed(); return; }   // hidden "honeypot" field: only bots fill it in

  const email = $('#em').value.trim().toLowerCase();
  const password = $('#pw').value;
  const typed = $('#cap').value.trim().toUpperCase();
  const admin = isAdmin(email);

  // 1. check the format of each field
  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Enter a valid email, such as name@example.com.';
  let passwordError = '', captchaError = '';
  if (!password) passwordError = 'Enter your password.';
  else if (!admin && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) passwordError = 'Use 8+ characters with a letter and a number.';
  if (!typed) captchaError = 'Type the characters from the image.';
  else if (!/^[A-Z0-9]{5}$/.test(typed)) captchaError = 'The code has 5 letters or digits.';

  $('#emErr').textContent = emailError;
  $('#pwErr').textContent = passwordError;
  $('#capErr').textContent = captchaError;
  if (emailError || passwordError || captchaError) return;

  // 2. check the captcha and (for admins) the password
  if (typed !== captchaCode) {
    $('#capErr').textContent = 'That code does not match. A new one has been made.';
    loginFailed();
    return;
  }
  if (admin && password !== ADMINS[email]) {
    $('#pwErr').textContent = 'That admin password is incorrect.';
    loginFailed();
    return;
  }

  // 3. all good: sign in and go to the right place
  captchaFails = 0;
  saveLock();
  e.target.reset();
  newCaptcha();
  signIn(email, admin ? 'admin' : 'customer');
};

// The two yellow demo buttons skip the form and sign in straight away
$$('[data-demo]').forEach((button) => {
  button.onclick = () => {
    const admin = button.dataset.demo === 'admin';
    $('#signin').reset();
    ['#emErr', '#pwErr', '#capErr'].forEach((id) => ($(id).textContent = ''));
    newCaptcha();
    signIn(admin ? 'admin@stockpulse.com' : 'demo.customer@example.com', admin ? 'admin' : 'customer');
  };
});
