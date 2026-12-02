// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// admin.js â€” Ù„ÙˆØ­Ø© Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©ØŒ Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© E-PLUS
// ØªÙ… ØªØ¬Ù…ÙŠØ¹Ù‡ Ù…Ù† 3 ÙƒØªÙ„ <script> ÙÙŠ Ø§Ù„Ù…Ù„Ù Ø§Ù„Ø£ØµÙ„ÙŠ
// Ù…Ù„Ø§Ø­Ø¸Ø©: Ù‡Ø°Ø§ Ø§Ù„Ù…Ù„Ù ÙŠØ­ØªÙˆÙŠ Ø¹Ù„Ù‰ ES Module importsØŒ Ù„Ø°Ø§ ÙŠØ¬Ø¨
// ØªØ­Ù…ÙŠÙ„Ù‡ ÙÙŠ HTML Ø¹Ø¨Ø±: <script type="module" src="admin.js"></script>
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ [Ø§Ù„Ø¬Ø²Ø¡ 1] Ù†Ø¸Ø§Ù… Ø§Ù„Ù…ØµØ§Ø¯Ù‚Ø© + Ù„ÙˆØ­Ø© Ø§Ù„ØªØ­ÙƒÙ… Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc, deleteDoc, doc, updateDoc, setDoc, getDoc, getDocs, query, orderBy, where, onSnapshot, serverTimestamp, Timestamp, writeBatch, limit } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAMcplfO4veFVLtZZcyqfTJx9NGCit8gjo",
  authDomain: "eplus-center-39.firebaseapp.com",
  projectId: "eplus-center-39",
  storageBucket: "eplus-center-39.firebasestorage.app",
  messagingSenderId: "191532732034",
  appId: "1:191532732034:web:b11449a2f0595db5d02e9b",
  databaseURL: "https://eplus-center-39-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
window._auth = auth;
const db = getFirestore(app);
const rtdb = getDatabase(app);

// â”€â”€ Secondary app Ù„Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨Ø§Øª Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ø¯ÙˆÙ† Ø¥Ù„ØºØ§Ø¡ Ø¬Ù„Ø³Ø© Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† â”€â”€
let secondaryApp;
let secondaryAuth;
try {
  secondaryApp = initializeApp(firebaseConfig, 'secondary');
  secondaryAuth = getAuth(secondaryApp);
} catch(e) {
  // Ø¥Ø°Ø§ ÙƒØ§Ù† Ù…ÙˆØ¬ÙˆØ¯Ø§Ù‹ Ù…Ø³Ø¨Ù‚Ø§Ù‹
  secondaryApp = getApps().find(a => a.name === 'secondary');
  secondaryAuth = getAuth(secondaryApp);
}

// ÙƒØ´Ù Ø§Ù„Ù…ØªØºÙŠØ±Ø§Øª Ù„Ù„Ù€ modules Ø§Ù„Ø£Ø®Ø±Ù‰
window._secondaryAuth = secondaryAuth;
window._signOut = signOut;
window._signInWithEmailAndPassword = signInWithEmailAndPassword;
window._mainDb = db; // Ù…Ø´Ø§Ø±ÙƒØ© db Ù…Ø¹ Ø¨Ø§Ù‚ÙŠ Ø§Ù„Ù€ modules (Finance, etc.)

// Date in topbar
const days = ['Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©','Ø§Ù„Ø³Ø¨Øª'];
const months = ['ÙŠÙ†Ø§ÙŠØ±','ÙØ¨Ø±Ø§ÙŠØ±','Ù…Ø§Ø±Ø³','Ø£Ø¨Ø±ÙŠÙ„','Ù…Ø§ÙŠÙˆ','ÙŠÙˆÙ†ÙŠÙˆ','ÙŠÙˆÙ„ÙŠÙˆ','Ø£ØºØ³Ø·Ø³','Ø³Ø¨ØªÙ…Ø¨Ø±','Ø£ÙƒØªÙˆØ¨Ø±','Ù†ÙˆÙÙ…Ø¨Ø±','Ø¯ÙŠØ³Ù…Ø¨Ø±'];
const now = new Date();
document.getElementById('topbar-date').textContent = `${days[now.getDay()]}ØŒ ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

// â”€â”€ Flag Ù„Ù…Ù†Ø¹ ØªØ­Ù…ÙŠÙ„ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© ÙƒØ§Ù…Ù„Ø© Ø¹Ù†Ø¯ Ø¯Ø®ÙˆÙ„ Ø£Ø³ØªØ§Ø° â”€â”€
let isTeacherMode = false;


// â”€â”€â”€ Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø­Ø³Ø§Ø¨Ø§Øª Ø§Ù„Ù…ÙˆØ¸ÙÙŠÙ† â”€â”€â”€
const EMPLOYEES = {
  'hafnaouilanez@epluscenter.com': {
    uid: 'hosccL14t9cSAI0MP1BcUZ7xr7Y2',
    name: 'Ø§Ù„Ø­ÙÙ†Ø§ÙˆÙŠ Ø§Ù„Ø¹Ø§Ù†Ø²',
    role: 'Ù…ÙˆØ¸Ù',
    allowedSections: ['home', 'summer', 'teachers', 'msgs', 'finance', 'settings', 'winterplus'],
    showWebsite: true,
    restrictions: {
      noDeleteTicket: true,
      noEditTicket: true,
      noDeleteMsg: true,
      noClearMsg: true,
      noAddTeacher: true,
      noEditTeacher: true,
      noDeleteTeacher: true,
      noMaintenanceToggle: true,
      noActivityLog: true,
      teachersReadOnly: true,
    }
  }
};

function applyEmployeeMode(cfg) {
  window._employeeRestrictions = cfg.restrictions;

  // â”€â”€ Ø§Ù„Ù€ sidebar: Ø¥Ø¸Ù‡Ø§Ø± Ø§Ù„Ø£Ù‚Ø³Ø§Ù… Ø§Ù„Ù…Ø³Ù…ÙˆØ­Ø© ÙÙ‚Ø· â”€â”€
  const navItems = document.querySelectorAll('.nav-item');
  const navMap = {
    home: 'home',
    announcements: 'announcements',
    summer: 'summer',
    winterplus: 'winterplus',
    students: 'students',
    teachers: 'teachers',
    msgs: 'msgs',
    finance: 'finance',
    settings: 'settings',
    website: 'website',
  };
  navItems.forEach(el => {
    const sec = navMap[el.dataset.nav];
    if (!sec) return;
    if (sec === 'website') { el.style.display = cfg.showWebsite ? '' : 'none'; return; }
    el.style.display = cfg.allowedSections.includes(sec) ? '' : 'none';
  });
  document.querySelectorAll('.nav-section').forEach(el => el.style.display = '');

  // â”€â”€ Ø¥Ø®ÙØ§Ø¡ Ø³Ø¬Ù„ Ø§Ù„Ù†Ø´Ø§Ø·Ø§Øª â”€â”€
  if (cfg.restrictions.noActivityLog) {
    const lp = document.getElementById('admin-log-panel');
    if (lp) lp.style.display = 'none';
  }

  // â”€â”€ Ø¥Ø®ÙØ§Ø¡ Ø¨Ø·Ø§Ù‚Ø© Ø§Ù„ØµÙŠØ§Ù†Ø© â”€â”€
  if (cfg.restrictions.noMaintenanceToggle) {
    const mc = document.getElementById('maintenance-card');
    if (mc) mc.style.display = 'none';
  }

  // â”€â”€ Ù‚Ø³Ù… Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©: Ø¥Ø®ÙØ§Ø¡ Ù†Ù…ÙˆØ°Ø¬ Ø§Ù„Ø¥Ø¶Ø§ÙØ©/Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â”€â”€
  if (cfg.restrictions.noAddTeacher) {
    const tfp = document.querySelector('.teacher-form-panel');
    if (tfp) tfp.style.display = 'none';
  }

  // â”€â”€ Ø¥Ø®ÙØ§Ø¡ Ø£Ø²Ø±Ø§Ø± Ø§Ù„Ø­Ø°Ù ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€
  if (cfg.restrictions.noDeleteTicket) {
    document.querySelectorAll('.tbl-action.del').forEach(b => b.style.display = 'none');
  }

  // â”€â”€ ØªØ¹Ø·ÙŠÙ„ ØªØ¹Ø¯ÙŠÙ„ ÙˆØ­Ø°Ù Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ù…Ù† Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© â”€â”€
  if (cfg.restrictions.noEditTeacher || cfg.restrictions.noDeleteTeacher) {
    // Ù†Ø±Ø§Ù‚Ø¨ ØªØ­Ø¯ÙŠØ«Ø§Øª DOM ÙÙŠ Ù‚Ø³Ù… Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©
    const observer = new MutationObserver(() => {
      if (cfg.restrictions.noDeleteTeacher)
        document.querySelectorAll('button[onclick*="deleteTeacher"]').forEach(b => b.style.display = 'none');
      if (cfg.restrictions.noEditTeacher)
        document.querySelectorAll('button[onclick*="editTeacher"]').forEach(b => b.style.display = 'none');
      if (cfg.restrictions.noDeleteTicket)
        document.querySelectorAll('.tbl-action.del').forEach(b => b.style.display = 'none');
      if (cfg.restrictions.noDeleteMsg || cfg.restrictions.noClearMsg)
        document.querySelectorAll('button[onclick*="_deleteMsg"], .msg-clear-btn, button[onclick*="clearRoom"]').forEach(b => b.style.display = 'none');
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // â”€â”€ ØªØ¹Ø·ÙŠÙ„ Ø¯ÙˆØ§Ù„ Ø§Ù„Ø­Ø°Ù/Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ù…Ø¨Ø§Ø´Ø±Ø© â”€â”€
  if (cfg.restrictions.noDeleteTicket) {
    window.deleteTicket = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© Ø­Ø°Ù Ø§Ù„ØªØ°Ø§ÙƒØ±', true);
  }
  if (cfg.restrictions.noDeleteTeacher) {
    window.deleteTeacher = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© Ø­Ø°Ù Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©', true);
  }
  if (cfg.restrictions.noEditTeacher) {
    window.editTeacher = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø°', true);
    window.addTeacher  = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© Ø¥Ø¶Ø§ÙØ© Ø£Ø³ØªØ§Ø°', true);
  }
  if (cfg.restrictions.noMaintenanceToggle) {
    window.toggleMaintenance = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© ØªØºÙŠÙŠØ± Ø­Ø§Ù„Ø© Ø§Ù„ØµÙŠØ§Ù†Ø©', true);
    const mc = document.getElementById('btn-maintenance');
    if (mc) { mc.disabled = true; mc.style.opacity = '0.4'; mc.style.cursor = 'not-allowed'; }
  }
  if (cfg.restrictions.noDeleteMsg || cfg.restrictions.noClearMsg) {
    window._deleteMsg  = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© Ø­Ø°Ù Ø§Ù„Ø±Ø³Ø§Ø¦Ù„', true);
    window.clearRoom   = () => showToast('â›” Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ ØµÙ„Ø§Ø­ÙŠØ© Ù…Ø³Ø­ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø©', true);
  }

  // â”€â”€ Ø§Ù„Ø§Ù†ØªÙ‚Ø§Ù„ Ù„Ù„Ù‚Ø³Ù… Ø§Ù„Ø£ÙˆÙ„ Ø§Ù„Ù…ØªØ§Ø­ â”€â”€
  switchNavSection(cfg.allowedSections[0] || 'home');
}

onAuthStateChanged(auth, async user => {
  const ls = document.getElementById('login-screen');
  const dash = document.getElementById('dashboard');
  if (user) {
    // ØªØ­Ù‚Ù‚ Ù‡Ù„ Ù‡Ø°Ø§ Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… Ø£Ø³ØªØ§Ø°
    try {
      const teacherSnap = await getDoc(doc(db, 'teachers', user.uid));
      if (teacherSnap.exists()) {
        // â”€â”€ ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø° â”€â”€
        isTeacherMode = true;
        ls.classList.add('hidden');
        setTimeout(() => ls.style.display = 'none', 600);
        dash.style.display = 'flex';
        const td = teacherSnap.data();
        document.getElementById('admin-name').textContent = td.name || user.email;
        document.getElementById('admin-role-text') && (document.getElementById('admin-role-text').textContent = 'Ø£Ø³ØªØ§Ø°');
        document.querySelector('.admin-role').textContent = 'ðŸ‘¨â€ðŸ« Ø£Ø³ØªØ§Ø°';
        window.setGreeting(td.name || user.email);
        // Ø¥Ø®ÙØ§Ø¡ Ø¹Ù†Ø§ØµØ± Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†ØŒ Ø¥Ø¸Ù‡Ø§Ø± Ù‚Ø³Ù… Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© ÙÙ‚Ø·
        document.querySelectorAll('.nav-item').forEach(el => el.style.display = 'none');
        if (document.getElementById('nav-finance')) document.getElementById('nav-finance').style.display = 'none';
        const teacherNav = document.querySelectorAll('.nav-item')[3];
        if (teacherNav) { teacherNav.style.display = 'flex'; teacherNav.classList.add('active'); }
        // Ø¥Ø¸Ù‡Ø§Ø± Ø²Ø± Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ Ù„Ù„Ø£Ø³ØªØ§Ø° Ø£ÙŠØ¶Ø§Ù‹
        const msgsNav = document.querySelectorAll('.nav-item')[4];
        if (msgsNav) { msgsNav.style.display = 'flex'; }
        document.querySelectorAll('.nav-section').forEach(el => el.style.display = 'none');
        document.getElementById('maintenance-card').style.display = 'none';
        ['home','announcements','summer','settings'].forEach(s => {
          const el = document.getElementById('section-' + s);
          if (el) el.style.display = 'none';
        });
        document.getElementById('section-teachers').style.display = 'block';
        // Ø¥Ø®ÙØ§Ø¡ Ù†Ù…ÙˆØ°Ø¬ Ø¥Ø¶Ø§ÙØ© Ø£Ø³ØªØ§Ø° ÙˆØ³Ø¬Ù„ Ø§Ù„Ù†Ø´Ø§Ø·Ø§Øª
        document.querySelector('.teacher-form-panel').style.display = 'none';
        const logPanel = document.getElementById('admin-log-panel');
        if (logPanel) logPanel.style.display = 'none';
        // Ø¥Ø®ÙØ§Ø¡ Ø§Ù„Ø¨Ø§Ù†Ø± Ø§Ù„Ø¨Ù†ÙØ³Ø¬ÙŠ ÙƒØ§Ù…Ù„Ø§Ù‹ ÙÙŠ Ø­Ø³Ø§Ø¨ Ø§Ù„Ø£Ø³ØªØ§Ø°
        const teachersHero = document.getElementById('teachers-hero');
        if (teachersHero) teachersHero.style.display = 'none';
        // Ø¹Ø±Ø¶ Ù†Ø§ÙØ°Ø© Ø§Ù„ØªØ±Ø­ÙŠØ¨
        currentTeacherData = { uid: user.uid, id: user.uid, ...td };
        window.currentTeacherData = currentTeacherData;
        document.getElementById('welcome-teacher-name').textContent = `Ø£Ù‡Ù„Ø§Ù‹ Ø§Ø³ØªØ§Ø° ${td.name} .. ÙŠÙˆÙ… Ø³Ø¹ÙŠØ¯ ðŸŒŸ`;
        document.getElementById('welcome-modal').classList.add('open');
        // ØªØ­Ù…ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø°
        loadTeacherStudentsView(user.uid, td);
        loadTickets(); // Ù†Ø­ØªØ§Ø¬ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„ØªØ°Ø§ÙƒØ± Ù„Ø¹Ø±Ø¶ Ø­Ø§Ù„Ø© Ø§Ù„Ø¯ÙØ¹ ÙÙŠ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø­Ø¶ÙˆØ±
        // ØªÙ‡ÙŠØ¦Ø© Ù†Ø¸Ø§Ù… Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ Ù„Ù„Ø£Ø³ØªØ§Ø°
        setTimeout(() => { if (window.initMessaging) window.initMessaging(user.uid, td.name || user.email, false); }, 800);
        return;
      }
    } catch(e) { console.warn('Teacher check error:', e); }
    // â”€â”€ ÙØ­Øµ Ù‡Ù„ Ù‡Ùˆ Ù…ÙˆØ¸Ù â”€â”€
    const empCfg = EMPLOYEES[user.email];
    isTeacherMode = false;
    ls.classList.add('hidden');
    setTimeout(() => ls.style.display = 'none', 600);
    dash.style.display = 'flex';
    const uname = empCfg ? empCfg.name : user.email.split('@')[0];
    document.getElementById('admin-name').textContent = uname;
    window.setGreeting(uname);
    document.querySelector('.admin-role').textContent = empCfg ? ('ðŸ‘” ' + empCfg.role) : 'Ù…Ø´Ø±Ù Ø§Ù„Ù†Ø¸Ø§Ù…';
    // Ø¥Ø¹Ø§Ø¯Ø© Ø¥Ø¸Ù‡Ø§Ø± Ø¬Ù…ÙŠØ¹ Ø¹Ù†Ø§ØµØ± Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†
    document.querySelectorAll('.nav-item').forEach(el => el.style.display = '');
    document.querySelectorAll('.nav-section').forEach(el => el.style.display = '');
    const mc = document.getElementById('maintenance-card');
    if (mc) mc.style.display = '';
    const tfp = document.querySelector('.teacher-form-panel');
    if (tfp) tfp.style.display = '';
    const lp = document.getElementById('admin-log-panel');
    if (lp) lp.style.display = '';
    // ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª
    loadRegistrations();
    loadVisitorStats();
    loadMaintenanceStatus();
    loadAnnouncements();
    loadTickets();
    loadTeachers();
    const isEmpAdmin = !empCfg; // Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠ ÙÙ‚Ø·
    setTimeout(() => { if (window.initMessaging) window.initMessaging(user.uid, empCfg ? empCfg.name : 'Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©', isEmpAdmin); }, 800);
    if (empCfg) {
      // ÙˆØ¶Ø¹ Ø§Ù„Ù…ÙˆØ¸Ù â€” ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„ØµÙ„Ø§Ø­ÙŠØ§Øª Ø¨Ø¹Ø¯ ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª
      setTimeout(() => applyEmployeeMode(empCfg), 500);
    } else {
      // ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† Ø§Ù„ÙƒØ§Ù…Ù„
      switchNavSection('home');
    }
  } else {
    isTeacherMode = false;
    ls.style.display = 'flex';
    ls.classList.remove('hidden');
    dash.style.display = 'none';
  }
});

window.syncEmailInp = () => {
  const user = document.getElementById('email-user-inp').value.trim();
  document.getElementById('email-inp').value = user ? user + '@epluscenter.com' : '';
};

window.doLogin = async () => {
  syncEmailInp();
  const email = document.getElementById('email-inp').value.trim();
  const pass = document.getElementById('password-inp').value;
  const errEl = document.getElementById('login-error');
  errEl.style.display = 'none';
  try {
    await signInWithEmailAndPassword(auth, email, pass);
  } catch {
    errEl.style.display = 'block';
  }
};
window.doLogout = () => {
  if (_unsubTickets) { _unsubTickets(); _unsubTickets = null; }
  signOut(auth);
};

// NAV SWITCHING (sidebar-based, not tabs)
window.switchNavSection = (section) => {
  ['home','announcements','summer','teachers','finance','settings'].forEach(s => {
    const el = document.getElementById('section-' + s);
    if (el) el.style.display = s === section ? 'block' : 'none';
  });
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  const navMap = {home:0, announcements:1, summer:2, teachers:3, settings:5};
  const navItems = document.querySelectorAll('.nav-item');
  if (navMap[section] !== undefined) navItems[navMap[section]]?.classList.add('active');
  // Finance nav item by ID
  const finNav = document.getElementById('nav-finance');
  if (finNav) finNav.classList.toggle('active', section === 'finance');
  if (section === 'finance') {
    if (window.loadFinanceSection) window.loadFinanceSection();
    else setTimeout(() => window.loadFinanceSection?.(), 600);
  }
};

// Keep old switchTab for compatibility
window.switchTab = (tab) => {
  const map = {announcements:'announcements', summer:'summer', settings:'settings'};
  switchNavSection(map[tab] || tab);
};

async function loadMaintenanceStatus() {
  try {
    const snap = await getDoc(doc(db, 'settings', 'maintenance'));
    updateMaintenanceUI(snap.exists() && snap.data().active === true);
  } catch(e) { console.error(e); }
}

window.toggleMaintenance = async () => {
  const snap = await getDoc(doc(db, 'settings', 'maintenance'));
  const isOn = snap.exists() && snap.data().active === true;
  const msg = isOn ? 'Ù‡Ù„ Ø£Ù†Øª Ù…ØªØ£ÙƒØ¯ Ù…Ù† Ø¥Ø¹Ø§Ø¯Ø© ÙØªØ­ Ø§Ù„Ù…ÙˆÙ‚Ø¹ Ù„Ù„Ø²ÙˆØ§Ø±ØŸ' : 'Ù‡Ù„ Ø£Ù†Øª Ù…ØªØ£ÙƒØ¯ Ù…Ù† ØªÙØ¹ÙŠÙ„ ÙˆØ¶Ø¹ Ø§Ù„ØµÙŠØ§Ù†Ø© ÙˆØ¥ØºÙ„Ø§Ù‚ Ø§Ù„Ù…ÙˆÙ‚Ø¹ØŸ';
  if (!(await EPUI.confirm(msg, 'ÙˆØ¶Ø¹ Ø§Ù„ØµÙŠØ§Ù†Ø©'))) return;
  try {
    await setDoc(doc(db, 'settings', 'maintenance'), { active: !isOn, updatedAt: serverTimestamp() });
    updateMaintenanceUI(!isOn);
    showToast(!isOn ? 'âš ï¸ ØªÙ… ØªÙØ¹ÙŠÙ„ ÙˆØ¶Ø¹ Ø§Ù„ØµÙŠØ§Ù†Ø©' : 'âœ… ØªÙ… Ø¥Ø¹Ø§Ø¯Ø© ÙØªØ­ Ø§Ù„Ù…Ù†ØµØ©');
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

function updateMaintenanceUI(isOn) {
  const card = document.getElementById('maintenance-card');
  const text = document.getElementById('status-text');
  const btn = document.getElementById('btn-maintenance');
  card.classList.toggle('is-on', isOn);
  text.textContent = isOn ? 'âš ï¸ Ø§Ù„Ù…Ù†ØµØ© Ù…ØºÙ„Ù‚Ø© (ÙˆØ¶Ø¹ Ø§Ù„ØµÙŠØ§Ù†Ø© Ù…ÙØ¹Ù‘Ù„)' : 'âœ… Ø§Ù„Ù…Ù†ØµØ© ØªØ¹Ù…Ù„ ÙˆÙ…ØªØ§Ø­Ø© Ù„Ù„Ø²ÙˆØ§Ø±';
  btn.textContent = isOn ? 'ðŸ”“ Ø¥Ø¹Ø§Ø¯Ø© ÙØªØ­ Ø§Ù„Ù…Ù†ØµØ©' : 'ðŸ”’ Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„Ù…Ù†ØµØ© Ù„Ù„ØµÙŠØ§Ù†Ø©';
}

window.showToast = (msg, isError = false) => {
  const t = document.getElementById('toast');
  const icon = document.getElementById('toast-icon');
  document.getElementById('toast-msg').textContent = msg;
  icon.textContent = isError ? '!' : 'âœ“';
  t.classList.toggle('error', isError);
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
};

function loadRegistrations() {
  onSnapshot(query(collection(db, 'registrations'), orderBy('timestamp', 'desc')), snap => {
    const r = snap.docs.map(d => d.data());
    document.getElementById('stat-total').textContent = r.length;
    document.getElementById('stat-support').textContent = r.filter(x => x.type === 'support').length;
    document.getElementById('stat-lang').textContent = r.filter(x => x.type === 'lang').length;
    document.getElementById('stat-vip').textContent = r.filter(x => x.type === 'vip').length;
  });
}

function loadVisitorStats() {
  onValue(ref(rtdb, 'visitors/total'), s => document.getElementById('vis-total').textContent = s.val() || 0);
  onValue(ref(rtdb, 'visitors/online'), s => document.getElementById('vis-online').textContent = s.val() || 0);
  const n = Timestamp.now();
  const t24 = Timestamp.fromMillis(n.toMillis() - 24 * 3600000);
  const t7d = Timestamp.fromMillis(n.toMillis() - 7 * 24 * 3600000);
  onSnapshot(query(collection(db,'pageViews'), where('visitedAt','>=',t24)), s => document.getElementById('vis-24h').textContent = s.size);
  onSnapshot(query(collection(db,'pageViews'), where('visitedAt','>=',t7d)), s => document.getElementById('vis-week').textContent = s.size);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ANNOUNCEMENTS PRO
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
let annImageBase64 = null;
let allAnnouncements = [];
let currentAnnFilter = 'all';

window.setAnnType = (type, btn) => {
  document.getElementById('ann-type').value = type;
  document.querySelectorAll('.ann-type-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
};

window.onAnnImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('âŒ Ø§Ù„ØµÙˆØ±Ø© Ø£ÙƒØ¨Ø± Ù…Ù† 5MB', true); return; }
  const reader = new FileReader();
  reader.onload = (ev) => {
    annImageBase64 = ev.target.result;
    document.getElementById('ann-img-preview').src = annImageBase64;
    document.getElementById('ann-img-preview').style.display = 'block';
    document.getElementById('ann-img-placeholder').style.display = 'none';
    document.getElementById('ann-img-remove').style.display = 'flex';
    document.getElementById('ann-img-zone').classList.add('has-img');
  };
  reader.readAsDataURL(file);
};

window.removeAnnImage = (e) => {
  e.stopPropagation();
  annImageBase64 = null;
  document.getElementById('ann-img-input').value = '';
  document.getElementById('ann-img-preview').style.display = 'none';
  document.getElementById('ann-img-placeholder').style.display = 'block';
  document.getElementById('ann-img-remove').style.display = 'none';
  document.getElementById('ann-img-zone').classList.remove('has-img');
};

window.publishAnnouncement = async () => {
  const title = document.getElementById('ann-title').value.trim();
  const text  = document.getElementById('ann-text').value.trim();
  const link  = document.getElementById('ann-link').value.trim();
  const type  = document.getElementById('ann-type').value || 'general';
  if (!title) { showToast('ÙŠØ±Ø¬Ù‰ ÙƒØªØ§Ø¨Ø© Ø¹Ù†ÙˆØ§Ù† Ø§Ù„Ø¥Ø¹Ù„Ø§Ù†', true); return; }
  const btn = document.getElementById('submit-ann-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ù†Ø´Ø±...';
  try {
    const payload = { title, text, link, type, hidden: false, createdAt: serverTimestamp() };
    if (annImageBase64) payload.imageBase64 = annImageBase64;
    await addDoc(collection(db, 'announcements'), payload);
    showToast('âœ¨ ØªÙ… Ù†Ø´Ø± Ø§Ù„Ø¥Ø¹Ù„Ø§Ù† Ø¨Ù†Ø¬Ø§Ø­!');
    document.getElementById('ann-title').value = '';
    document.getElementById('ann-text').value = '';
    document.getElementById('ann-link').value = '';
    removeAnnImage({ stopPropagation: () => {} });
    // reset type to general
    setAnnType('general', document.querySelector('.ann-type-chip[data-type="general"]'));
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
  btn.disabled = false; btn.textContent = 'ðŸš€ Ù†Ø´Ø± Ø§Ù„Ø¥Ø¹Ù„Ø§Ù†';
};

const ANN_TYPE_LABELS = {
  general: { label: 'Ø¹Ø§Ù…', emoji: 'ðŸ“¢' },
  event:   { label: 'ÙØ¹Ø§Ù„ÙŠØ©', emoji: 'ðŸŽ‰' },
  urgent:  { label: 'Ø¹Ø§Ø¬Ù„', emoji: 'ðŸš¨' },
  offer:   { label: 'Ø¹Ø±Ø¶', emoji: 'ðŸŽ' },
  news:    { label: 'Ø®Ø¨Ø±', emoji: 'ðŸ“°' },
};

function renderAnnGrid(data) {
  const el = document.getElementById('admin-ann-list');
  const filtered = data.filter(({x}) => {
    if (currentAnnFilter === 'visible') return !x.hidden;
    if (currentAnnFilter === 'hidden')  return x.hidden;
    if (currentAnnFilter === 'urgent')  return x.type === 'urgent';
    return true;
  });
  if (!filtered.length) {
    el.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">ðŸ“­</div><h3>Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¥Ø¹Ù„Ø§Ù†Ø§Øª</h3><p>Ø§Ø¨Ø¯Ø£ Ø¨Ù†Ø´Ø± Ø£ÙˆÙ„ Ø¥Ø¹Ù„Ø§Ù† Ø§Ù„Ø¢Ù†</p></div>`;
    return;
  }
  el.innerHTML = '';
  filtered.forEach(({id, x}) => {
    const dateStr = x.createdAt?.toDate ? x.createdAt.toDate().toLocaleDateString('ar-DZ') : '';
    const typeInfo = ANN_TYPE_LABELS[x.type] || ANN_TYPE_LABELS.general;
    const card = document.createElement('div');
    card.className = 'ann-card' + (x.hidden ? ' hidden-item' : '');
    const imgHtml = x.imageBase64
      ? `<img class="ann-card-img" src="${x.imageBase64}" alt="ØµÙˆØ±Ø© Ø§Ù„Ø¥Ø¹Ù„Ø§Ù†" loading="lazy">`
      : `<div class="ann-card-img-placeholder">${typeInfo.emoji}</div>`;
    const linkBtn = x.link ? `<a href="${x.link}" target="_blank" class="btn-sm" style="text-decoration:none;font-size:11px">ðŸ”— Ø§Ù„Ø±Ø§Ø¨Ø·</a>` : '';
    card.innerHTML = `
      ${imgHtml}
      <div class="ann-card-body">
        <div class="ann-card-meta">
          <span class="ann-type-badge ${x.type || 'general'}">${typeInfo.emoji} ${typeInfo.label}</span>
          <span class="ann-card-date">ðŸ“… ${dateStr}</span>
        </div>
        <div class="ann-card-title">${x.title}</div>
        ${x.text ? `<div class="ann-card-text">${x.text}</div>` : ''}
      </div>
      <div class="ann-card-footer">
        <span class="ann-visibility-chip ${x.hidden ? 'hidden-chip' : 'visible'}">${x.hidden ? 'ðŸ™ˆ Ù…Ø®ÙÙŠ' : 'ðŸ‘ï¸ Ù…Ø±Ø¦ÙŠ'}</span>
        <div class="ann-card-actions">
          ${linkBtn}
          <button class="btn-sm warn" onclick="toggleAnn('${id}',${x.hidden})">${x.hidden ? 'ðŸ‘ï¸' : 'ðŸ™ˆ'}</button>
          <button class="btn-sm danger" onclick="deleteAnn('${id}')">ðŸ—‘ï¸</button>
        </div>
      </div>`;
    el.appendChild(card);
  });
}

window.filterAnn = (filter, btn) => {
  currentAnnFilter = filter;
  document.querySelectorAll('.ann-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAnnGrid(allAnnouncements);
};

function loadAnnouncements() {
  onSnapshot(query(collection(db,'announcements'), orderBy('createdAt','desc')), snap => {
    allAnnouncements = snap.docs.map(d => ({ id: d.id, x: d.data() }));
    // update stats
    const total   = allAnnouncements.length;
    const visible = allAnnouncements.filter(({x}) => !x.hidden).length;
    const hidden  = allAnnouncements.filter(({x}) => x.hidden).length;
    const urgent  = allAnnouncements.filter(({x}) => x.type === 'urgent').length;
    document.getElementById('ann-stat-total').textContent   = total;
    document.getElementById('ann-stat-visible').textContent = visible;
    document.getElementById('ann-stat-hidden').textContent  = hidden;
    document.getElementById('ann-stat-urgent').textContent  = urgent;
    renderAnnGrid(allAnnouncements);
  });
}

window.toggleAnn = async (id, isHidden) => {
  try { await updateDoc(doc(db,'announcements',id), { hidden: !isHidden }); showToast('âœ… ØªÙ… Ø§Ù„ØªØ­Ø¯ÙŠØ«'); } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};
window.deleteAnn = async (id) => {
  if (!(await EPUI.confirm('âš ï¸ Ø­Ø°Ù Ø§Ù„Ø¥Ø¹Ù„Ø§Ù† Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹ØŸ', 'Ø­Ø°Ù Ø§Ù„Ø¥Ø¹Ù„Ø§Ù†', { danger: true }))) return;
  try { await deleteDoc(doc(db,'announcements',id)); showToast('ðŸ—‘ï¸ ØªÙ… Ø§Ù„Ø­Ø°Ù'); } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// ===== TICKET GENERATION =====
let selectedProgram = null;

// â”€â”€ Ø§Ø®ØªÙŠØ§Ø± Ù…Ù† Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø¨Ø§Ù‚Ø§Øª â”€â”€
window.onPackSelect = (val) => {
  if (!val) return;
  // Ø¹Ø·Ù‘Ù„ Ø§Ù„Ø¨Ø±Ø§Ù…Ø¬
  document.querySelectorAll('#program-btns .prog-btn').forEach(b => {
    b.disabled = true;
    b.style.opacity = '0.35';
    b.style.pointerEvents = 'none';
  });
  document.getElementById('category-group').style.display = 'none';
  document.getElementById('reset-row').style.display = 'block';
  document.getElementById('sc-pack').value = val;
  document.getElementById('sc-amount').value = '';
  selectedProgram = null;

  const PRICES = {
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (5-10)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (5-10)':10000,
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (11-14)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (11-14)':10000,
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (15-18)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (15-18)':10000,
    'Ø¨Ø§Ù‚Ø© ØªØ­Ø¶ÙŠØ± Ø§Ù„Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§ (15-18)':15000,
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ†':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©':12000,
    'English Communication Class':8000
    // English for Specific Purposes Ùˆ IELTS Preparation: Ø³Ø¹Ø± Ø¨Ø§Ù„ØªÙˆØ§ØµÙ„ â€” Ù„Ø§ ÙŠÙØ¹Ø¨Ø£ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
  };
  if (PRICES[val]) document.getElementById('sc-amount').value = PRICES[val];
};

// â”€â”€ Ø§Ø®ØªÙŠØ§Ø± Ø¨Ø±Ù†Ø§Ù…Ø¬ â”€â”€
window.selectProgram = (programName, btn) => {
  selectedProgram = programName;
  // Ø¹Ø·Ù‘Ù„ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø¨Ø§Ù‚Ø§Øª
  const packSel = document.getElementById('sc-pack-select');
  packSel.disabled = true;
  packSel.style.opacity = '0.35';
  packSel.value = '';
  document.getElementById('sc-pack').value = '';
  document.getElementById('sc-amount').value = '';
  // Highlight
  document.querySelectorAll('#program-btns .prog-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  // Ø£Ø¸Ù‡Ø± ÙØ¦Ø© Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬
  document.getElementById('category-group').style.display = 'block';
  document.querySelectorAll('#category-btns .cat-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('reset-row').style.display = 'block';
};

// â”€â”€ Ø§Ø®ØªÙŠØ§Ø± Ø¨Ø±Ù†Ø§Ù…Ø¬ Ø¨Ø³Ø¹Ø± Ø«Ø§Ø¨Øª (Ø¨Ø¯ÙˆÙ† ÙØ¦Ø§Øª) â”€â”€
window.selectProgramFixed = (programName, price, btn) => {
  selectedProgram = programName;
  const packSel = document.getElementById('sc-pack-select');
  packSel.disabled = true;
  packSel.style.opacity = '0.35';
  packSel.value = '';
  document.getElementById('sc-pack').value = programName;
  document.getElementById('sc-amount').value = price;
  document.querySelectorAll('#program-btns .prog-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  // Ø£Ø®ÙÙ ÙØ¦Ø© Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬ (Ù„Ø£Ù† Ø§Ù„Ø³Ø¹Ø± Ø«Ø§Ø¨Øª)
  document.getElementById('category-group').style.display = 'none';
  document.querySelectorAll('#category-btns .cat-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('reset-row').style.display = 'block';
  showToast(`âœ… ${programName} â€” ${price.toLocaleString('ar-DZ')} Ø¯Ø¬`);
};

// â”€â”€ Ø§Ø®ØªÙŠØ§Ø± ÙØ¦Ø© Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬ â”€â”€
window.selectCategory = (category, price, btn) => {
  document.getElementById('sc-pack').value = `${selectedProgram} â€” ÙØ¦Ø© ${category}`;
  document.getElementById('sc-amount').value = price;
  document.querySelectorAll('#category-btns .cat-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  showToast(`âœ… ${selectedProgram} â€” ÙØ¦Ø© ${category} â€” ${price.toLocaleString('ar-DZ')} Ø¯Ø¬`);
};

// â”€â”€ Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø¶Ø¨Ø· â”€â”€
window.resetSelection = () => {
  selectedProgram = null;
  // Ø£Ø¹Ø¯ ØªÙØ¹ÙŠÙ„ ÙƒÙ„ Ø´ÙŠØ¡
  const packSel = document.getElementById('sc-pack-select');
  packSel.disabled = false;
  packSel.style.opacity = '';
  packSel.value = '';
  document.querySelectorAll('#program-btns .prog-btn').forEach(b => {
    b.disabled = false;
    b.style.opacity = '';
    b.style.pointerEvents = '';
    b.classList.remove('selected');
  });
  document.querySelectorAll('#category-btns .cat-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('category-group').style.display = 'none';
  document.getElementById('reset-row').style.display = 'none';
  document.getElementById('sc-pack').value = '';
  document.getElementById('sc-amount').value = '';
};

// â”€â”€ kept for compatibility â”€â”€
window.resetProgram = window.resetSelection;
window.autoFillAmount = () => {};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø§Ù„Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„Ø·Ø§Ù„Ø¨ ÙÙŠ Ø¬Ø¯ÙˆÙ„ÙŽÙŠ Google Sheets
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// â† Ø¶Ø¹ Ù‡Ù†Ø§ Ù…Ø¹Ø±Ù‘ÙÙŽÙŠ Ø¬Ø¯ÙˆÙ„ÙŽÙŠ Google Sheets
const SHEET_ID_1 = '1dsCDRAo0f5mDSbTjaK_iqWGFBaEXmkHqkDPFp8ClkNI';   // Ø§Ù„Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø£ÙˆÙ„
const SHEET_ID_2 = '1AM1uKyQ9GjuPlw7_baWfU3z6nMAkwtl4i83ydJc8Rb4';  // Ø§Ù„Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø«Ø§Ù†ÙŠ

// Ø§Ø³Ù… Ø§Ù„ØµÙØ­Ø© (Sheet) Ø¯Ø§Ø®Ù„ ÙƒÙ„ Ù…Ù„Ù â€” Ø¹Ø¯Ù‘Ù„ Ø­Ø³Ø¨ Ø­Ø§Ø¬ØªÙƒ
const SHEET_NAME_1 = 'SummerPlus';
const SHEET_NAME_2 = 'programsummerschool';

// â”€â”€ Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø£Ø³Ø¹Ø§Ø± Ø­Ø³Ø¨ Ø§Ù„Ø¨Ø§Ù‚Ø© ÙˆØ§Ù„Ù„ØºØ§Øª â”€â”€
const PACK_BASE_PRICES = {
  'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (5-10)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (5-10)':10000,
  'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (11-14)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (11-14)':10000,
  'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (15-18)':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (15-18)':10000,
  'Ø¨Ø§Ù‚Ø© ØªØ­Ø¶ÙŠØ± Ø§Ù„Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§ (15-18)':15000,
  'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ†':8000,'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©':12000,
  'English Communication Class':8000,
};
// Ø³Ø¹Ø± ÙƒÙ„ Ù„ØºØ© â€” ÙƒÙ„ Ù„ØºØ© = 8,000 Ø¯Ø¬ (Ù†ÙØ³ Ù…Ù†Ø·Ù‚ camp.js)
const PRICE_PER_LANG = 8000;

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// âš¡ APPS SCRIPT PROXY â€” Ø§Ù„Ø­Ù„ Ø§Ù„ÙˆØ­ÙŠØ¯ Ù„Ù…Ø´ÙƒÙ„Ø© CORS
//
// Ø®Ø·ÙˆØ§Øª Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ (Ù…Ø±Ø© ÙˆØ§Ø­Ø¯Ø© ÙÙ‚Ø·):
//  1. Ø§ÙØªØ­: https://script.google.com/  â†’ New Project
//  2. Ø§Ø­Ø°Ù Ø§Ù„ÙƒÙˆØ¯ Ø§Ù„Ù…ÙˆØ¬ÙˆØ¯ ÙˆØ§Ù„ØµÙ‚ Ù‡Ø°Ø§ Ø§Ù„ÙƒÙˆØ¯:
//
//     function doGet(e) {
//       var id   = e.parameter.id;
//       var name = e.parameter.sheet;
//       var ss   = SpreadsheetApp.openById(id);
//       var sh   = ss.getSheetByName(name);
//       var data = sh.getDataRange().getValues();
//       var keys = data[0];
//       var rows = data.slice(1).map(function(r){
//         var obj = {};
//         keys.forEach(function(k,i){ obj[k] = r[i] === undefined ? '' : String(r[i]); });
//         return obj;
//       });
//       return ContentService
//         .createTextOutput(JSON.stringify(rows))
//         .setMimeType(ContentService.MimeType.JSON);
//     }
//
//  3. Deploy â†’ New Deployment â†’ Web App
//     - Execute as: Me
//     - Who has access: Anyone
//  4. Ø§Ù†Ø³Ø® Ø§Ù„Ù€ URL ÙˆØ¶Ø¹Ù‡ ÙÙŠ APPS_SCRIPT_URL Ø£Ø¯Ù†Ø§Ù‡
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzGcJb8TVAfyyGjlvbXKwsbELBeYI831KU09cpit7k4smSgZ0kRmSPhdjC_m4NO5tcw4g/exec';

async function fetchSheetData(sheetId, sheetName) {
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL_HERE') {
    console.warn('âš ï¸ APPS_SCRIPT_URL ØºÙŠØ± Ù…ÙØ¹ÙŠÙŽÙ‘Ù†');
    return [];
  }
  try {
    const url = `${APPS_SCRIPT_URL}?action=sheet&id=${encodeURIComponent(sheetId)}&sheet=${encodeURIComponent(sheetName)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    // ÙŠØ¯Ø¹Ù… Ø§Ù„Ø±Ø¯Ù‘ÙŠÙ†: Ù…ØµÙÙˆÙØ© Ù…Ø¨Ø§Ø´Ø±Ø© [] Ø£Ùˆ ÙƒØ§Ø¦Ù† { rows: [] }
    return Array.isArray(data) ? data : (Array.isArray(data.rows) ? data.rows : []);
  } catch(e) {
    console.warn('Ø®Ø·Ø£ ÙÙŠ Ø¬Ù„Ø¨ Ø§Ù„Ø´ÙŠØª:', sheetId, e);
    return [];
  }
}

// Ø­Ø³Ø§Ø¨ Ø§Ù„Ø³Ø¹Ø± Ø§Ù„Ø§Ø­ØªÙŠØ§Ø·ÙŠ (ÙŠÙØ³ØªØ®Ø¯Ù… ÙÙ‚Ø· Ø¥Ø°Ø§ Ù„Ù… ÙŠÙƒÙ† Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ù…ÙˆØ¬ÙˆØ¯Ø§Ù‹ ÙÙŠ Ø§Ù„Ø´ÙŠØª)
function calcTotalPrice(pack, langCount) {
  // Ø¨Ø§Ù‚Ø§Øª Ø¨Ø³Ø¹Ø± Ø«Ø§Ø¨Øª Ø¨ØºØ¶ Ø§Ù„Ù†Ø¸Ø± Ø¹Ù† Ø§Ù„Ù„ØºØ§Øª
  const FIXED = {
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (5-10)': 10000,
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (11-14)': 10000,
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (15-18)': 10000,
    'Ø¨Ø§Ù‚Ø© ØªØ­Ø¶ÙŠØ± Ø§Ù„Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§ (15-18)': 15000,
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©': 12000,
    'English Communication Class': 8000,
  };
  if (FIXED[pack]) return FIXED[pack];
  // Ø¨Ø§Ù‚Ø§Øª Ø§Ù„Ù„ØºØ©: ÙƒÙ„ Ù„ØºØ© = 8,000 Ø¯Ø¬
  const langs = parseInt(langCount) || 1;
  return langs * PRICE_PER_LANG;
}

window.searchStudent = async () => {
  const query = document.getElementById('student-search-inp').value.trim();
  if (!query) { showToast('âš ï¸ Ø§ÙƒØªØ¨ Ø§Ø³Ù… Ø§Ù„Ø·Ø§Ù„Ø¨ Ø£ÙˆÙ„Ø§Ù‹', true); return; }

  const btn = document.getElementById('student-search-btn');
  const resultsDiv = document.getElementById('student-search-results');
  btn.disabled = true;
  btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¨Ø­Ø«...';
  resultsDiv.style.display = 'none';

  try {
    // Ø¬Ù„Ø¨ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ù…Ù† Ø§Ù„Ø¬Ø¯ÙˆÙ„ÙŠÙ†
    const [rows1, rows2] = await Promise.all([
      SHEET_ID_1 !== 'YOUR_FIRST_SHEET_ID'  ? fetchSheetData(SHEET_ID_1, SHEET_NAME_1) : [],
      SHEET_ID_2 !== 'YOUR_SECOND_SHEET_ID' ? fetchSheetData(SHEET_ID_2, SHEET_NAME_2) : [],
    ]);
    // âœ… Ø­ÙØ¸ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø´ÙŠØª Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù…Ù‡Ø§ ÙÙŠ Ù†Ø¸Ø§Ù… Ø§Ù„Ø­Ø¶ÙˆØ± (ØªØ­Ø¯ÙŠØ¯ Ù…ØµØ¯Ø± Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° ÙˆØ¨Ø§Ù‚ØªÙ‡Ù…)
    window._lastSheetRows = [...rows1, ...rows2];

    const allRows = [
      ...rows1.map(r => ({ ...r, _source: 'Ø§Ù„Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø£ÙˆÙ„' })),
      ...rows2.map(r => ({ ...r, _source: 'Ø§Ù„Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø«Ø§Ù†ÙŠ' })),
    ];

    // Ø¨Ø­Ø« ØºÙŠØ± Ø­Ø³Ø§Ø³ Ù„Ø­Ø§Ù„Ø© Ø§Ù„Ø£Ø­Ø±Ù ÙˆÙ„Ù„Ù…Ø³Ø§ÙØ§Øª
    const q = query.trim().toLowerCase();

    // Ø£Ø³Ù…Ø§Ø¡ Ø§Ù„Ø£Ø¹Ù…Ø¯Ø© Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠØ© Ù…Ù† Ø§Ù„Ø¬Ø¯ÙˆÙ„ÙŠÙ†:
    // Ø¬Ø¯ÙˆÙ„ 1 (SummerPlus):        Ø§Ù„Ø§Ø³Ù…ØŒ Ø§Ù„Ù„Ù‚Ø¨ØŒ Ø§Ù„Ø¨Ø§Ù‚Ø©ØŒ Ø§Ù„Ù„ØºØ© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©
    // Ø¬Ø¯ÙˆÙ„ 2 (programsummerschool): Ø§Ù„Ø§Ø³Ù…ØŒ Ø§Ù„Ù„Ù‚Ø¨ØŒ Ù†ÙˆØ¹ Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬
    const nameKeys = ['Ø§Ù„Ø§Ø³Ù…', 'Ø§Ù„Ù„Ù‚Ø¨', 'Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„', 'name', 'student', 'Ø§Ø³Ù… Ø§Ù„Ø·Ø§Ù„Ø¨', 'Student Name'];

    const matches = allRows.filter(row => {
      // Ø¨Ø­Ø« ÙÙŠ Ø¹Ù…ÙˆØ¯ÙŽÙŠ Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ù„Ù‚Ø¨ Ø£ÙˆÙ„Ø§Ù‹
      const firstName  = String(row['Ø§Ù„Ø§Ø³Ù…']  || '').toLowerCase();
      const lastName   = String(row['Ø§Ù„Ù„Ù‚Ø¨']  || '').toLowerCase();
      const fullName   = (firstName + ' ' + lastName).trim();
      if (firstName.includes(q) || lastName.includes(q) || fullName.includes(q)) return true;
      // fallback: Ø¨Ø­Ø« ÙÙŠ Ø£ÙŠ Ø­Ù‚Ù„ Ø¢Ø®Ø±
      return Object.values(row).some(v => String(v).toLowerCase().includes(q));
    });

    if (!matches.length) {
      resultsDiv.style.display = 'block';
      resultsDiv.innerHTML = `<div style="text-align:center;padding:14px;color:var(--text-muted);font-weight:700;font-size:13px;background:rgba(239,68,68,0.05);border-radius:10px;border:1px solid rgba(239,68,68,0.15)">âŒ Ù„Ù… ÙŠÙØ¹Ø«Ø± Ø¹Ù„Ù‰ Ø·Ø§Ù„Ø¨ Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø§Ø³Ù… ÙÙŠ ÙƒÙ„Ø§ Ø§Ù„Ø¬Ø¯ÙˆÙ„ÙŠÙ†</div>`;
      return;
    }

    // Ø¹Ø±Ø¶ Ø§Ù„Ù†ØªØ§Ø¦Ø¬
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = `<div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:8px">ðŸŽ¯ ${matches.length} Ù†ØªÙŠØ¬Ø© â€” Ø§Ø®ØªØ± Ø§Ù„Ø·Ø§Ù„Ø¨:</div>`;

    matches.slice(0, 8).forEach((row, idx) => {
      // â”€â”€ Ø§Ø³ØªØ®Ù„Ø§Øµ Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„ â”€â”€
      const firstName   = String(row['Ø§Ù„Ø§Ø³Ù…']  || '').trim();
      const lastName    = String(row['Ø§Ù„Ù„Ù‚Ø¨']  || '').trim();
      const studentName = [firstName, lastName].filter(Boolean).join(' ') || Object.values(row)[0] || 'â€”';

      // â”€â”€ Ø§Ù„Ø¨Ø§Ù‚Ø© â”€â”€
      const packKey = ['Ø§Ù„Ø¨Ø§Ù‚Ø©', 'Ù†ÙˆØ¹ Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬', 'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©', 'pack', 'Package', 'plan'].find(k => row[k]);
      const pack = packKey ? String(row[packKey]).trim() : '';

      // â”€â”€ Ø§Ù„Ù„ØºØ§Øª â”€â”€
      const langsRaw = String(row['Ø§Ù„Ù„ØºØ§Øª'] || row['Ø§Ù„Ù„ØºØ© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©'] || row['languages'] || '').trim();

      // â”€â”€ Ù…Ø³Ø§Ø± Ø§Ù„Ø¥Ø¹Ù„Ø§Ù… Ø§Ù„Ø¢Ù„ÙŠ â”€â”€
      const itTrack = String(row['Ù…Ø³Ø§Ø± Ø§Ù„Ø¥Ø¹Ù„Ø§Ù… Ø§Ù„Ø¢Ù„ÙŠ'] || row['itTrack'] || '').trim();

      // â”€â”€ Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ù…Ù† Ø§Ù„Ø´ÙŠØª Ù…Ø¨Ø§Ø´Ø±Ø© (Ø§Ù„Ø¹Ù…ÙˆØ¯ J) â”€â”€
      const sheetTotalRaw = String(row['Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ'] || '').trim();
      // Ù†Ø³ØªØ®Ø±Ø¬ Ø§Ù„Ø±Ù‚Ù…: "16,000 Ø¯Ø¬" â†’ 16000
      const sheetTotalNum = parseFloat(sheetTotalRaw.replace(/[^\d.]/g, '')) || 0;

      // â”€â”€ Ù…Ø¹Ù„ÙˆÙ…Ø§Øª ÙˆÙ„ÙŠ Ø§Ù„Ø£Ù…Ø± â”€â”€
      const parentName  = String(row['Ø§Ø³Ù… ÙˆÙ„ÙŠ Ø§Ù„Ø£Ù…Ø±'] || row['parentName'] || '').trim();
      const parentPhone = String(row['Ø±Ù‚Ù… Ù‡Ø§ØªÙ ÙˆÙ„ÙŠ Ø§Ù„Ø£Ù…Ø±'] || row['Ø±Ù‚Ù… Ø§Ù„Ù‡Ø§ØªÙ'] || row['parentPhone'] || '').trim();
      const age         = String(row['Ø§Ù„Ø¹Ù…Ø±'] || row['age'] || '').trim();

      // â”€â”€ Ø­Ø³Ø§Ø¨ totalPrice: Ù…Ù† Ø§Ù„Ø´ÙŠØª Ø£ÙˆÙ„Ø§Ù‹ØŒ ÙˆØ¥Ù„Ø§ Ù…Ù† Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ø£Ø³Ø¹Ø§Ø± â”€â”€
      const langCount  = langsRaw ? (langsRaw.split('+').length || 1) : 1;
      const totalPrice = sheetTotalNum > 0 ? sheetTotalNum : calcTotalPrice(pack, langCount);

      const card = document.createElement('div');
      card.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--border-2);background:white;cursor:pointer;transition:all 0.2s;margin-bottom:8px';
      card.onmouseenter = () => { card.style.borderColor = 'var(--primary)'; card.style.background = 'var(--primary-light)'; };
      card.onmouseleave = () => { card.style.borderColor = 'var(--border-2)'; card.style.background = 'white'; };
      card.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
          <div style="flex:1">
            <div style="font-size:14px;font-weight:800;color:var(--text)">${studentName}</div>
            ${pack ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px">ðŸ“¦ ${pack}</div>` : ''}
            ${langsRaw ? `<div style="font-size:12px;color:var(--text-muted);margin-top:1px">ðŸŒ ${langsRaw}</div>` : ''}
            ${itTrack ? `<div style="font-size:12px;color:var(--text-muted);margin-top:1px">ðŸ’» ${itTrack}</div>` : ''}
            ${parentPhone ? `<div style="font-size:12px;color:var(--text-muted);margin-top:1px">ðŸ“ž ${parentPhone}</div>` : ''}
            <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">
              ${totalPrice > 0 ? `<span style="font-size:11px;padding:3px 8px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);font-weight:800">ðŸ’° ${totalPrice.toLocaleString('ar-DZ')} Ø¯Ø¬</span>` : ''}
              ${sheetTotalRaw && sheetTotalRaw !== 'â€”' && sheetTotalRaw !== 'ØºÙŠØ± Ù…Ø­Ø¯Ø¯' ? `<span style="font-size:11px;padding:3px 8px;border-radius:99px;background:rgba(34,197,94,0.1);color:#059669;font-weight:800">âœ… Ù…Ø¨Ù„Øº Ø§Ù„Ø´ÙŠØª</span>` : ''}
            </div>
          </div>
          <span style="font-size:10px;padding:2px 7px;border-radius:6px;background:rgba(124,58,237,0.08);color:var(--primary);font-weight:700;white-space:nowrap">${row._source}</span>
        </div>`;

      card.onclick = () => applyStudentData(
        studentName, pack, langCount, totalPrice, 0, totalPrice,
        row, firstName, lastName,
        langsRaw, itTrack, parentName, parentPhone, age, sheetTotalNum
      );
      resultsDiv.appendChild(card);
    });

    if (matches.length > 8) {
      const more = document.createElement('div');
      more.style.cssText = 'text-align:center;font-size:12px;color:var(--text-muted);font-weight:700;padding:6px';
      more.textContent = `+ ${matches.length - 8} Ù†ØªÙŠØ¬Ø© Ø£Ø®Ø±Ù‰ â€” Ø¯Ù‚Ù‘Ù‚ Ø§Ø³Ù… Ø§Ù„Ø¨Ø­Ø«`;
      resultsDiv.appendChild(more);
    }
  } catch(e) {
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = `<div style="padding:12px;color:var(--danger);font-weight:700;font-size:13px;background:var(--danger-soft);border-radius:10px">âš ï¸ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø¨Ø­Ø«: ${e.message}</div>`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'ðŸ” Ø¨Ø­Ø«';
  }
};

function applyStudentData(name, pack, langCount, totalPrice, paid, remaining, rawRow,
                          firstName, lastName,
                          langsRaw, itTrack, parentName, parentPhone, age, sheetTotalNum) {

  // â”€â”€ 1. Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„ â”€â”€
  const fullName = firstName && lastName ? firstName + ' ' + lastName : name;
  document.getElementById('sc-name').value = fullName;

  // â”€â”€ 2. Ø§Ù„Ø¨Ø§Ù‚Ø© â”€â”€
  const finalTotal = sheetTotalNum > 0 ? sheetTotalNum : totalPrice;

  if (pack) {
    console.log('ðŸ“¦ Ù‚ÙŠÙ…Ø© Ø§Ù„Ø¨Ø§Ù‚Ø© Ù…Ù† Ø§Ù„Ø´ÙŠØª:', JSON.stringify(pack));
    const sel = document.getElementById('sc-pack-select');

    // Ø¯Ø§Ù„Ø© ØªÙ†Ø¸ÙŠÙ Ù„Ù„Ù…Ù‚Ø§Ø±Ù†Ø©: ØªØ²ÙŠÙ„ Ø§Ù„Ø£Ù‚ÙˆØ§Ø³ ÙˆØ§Ù„Ù…Ø³Ø§ÙØ§Øª Ø§Ù„Ø²Ø§Ø¦Ø¯Ø© ÙˆØªÙˆØ­Ù‘Ø¯ Ø§Ù„Ø£Ø±Ù‚Ø§Ù…
    const norm = s => String(s).trim()
      .replace(/[()ï¼ˆï¼‰\-â€“â€”]/g, ' ')
      .replace(/\s+/g, ' ')
      .toLowerCase();

    const packNorm = norm(pack);
    let found = false;

    // 1) Ù…Ø·Ø§Ø¨Ù‚Ø© ÙƒØ§Ù…Ù„Ø©
    for (const opt of sel.options) {
      if (!opt.value) continue;
      if (opt.value === pack) { sel.value = opt.value; found = true; break; }
    }
    // 2) Ù…Ø·Ø§Ø¨Ù‚Ø© Ø¨Ø¹Ø¯ Ø§Ù„ØªÙ†Ø¸ÙŠÙ
    if (!found) {
      for (const opt of sel.options) {
        if (!opt.value) continue;
        if (norm(opt.value) === packNorm) { sel.value = opt.value; found = true; break; }
      }
    }
    // 3) Ù…Ø·Ø§Ø¨Ù‚Ø© Ø¬Ø²Ø¦ÙŠØ©: Ø§Ù„Ù€ option Ù…ÙˆØ¬ÙˆØ¯ Ø¯Ø§Ø®Ù„ Ù‚ÙŠÙ…Ø© Ø§Ù„Ø´ÙŠØª
    if (!found) {
      for (const opt of sel.options) {
        if (!opt.value) continue;
        if (packNorm.includes(norm(opt.value))) { sel.value = opt.value; found = true; break; }
      }
    }

    console.log(found ? 'âœ… ØªÙ… ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø¨Ø§Ù‚Ø©: ' + sel.value : 'âŒ Ù„Ù… ØªÙÙˆØ¬Ø¯ Ø§Ù„Ø¨Ø§Ù‚Ø© ÙÙŠ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© â€” ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„ÙƒÙˆÙ†Ø³ÙˆÙ„');

    // Ø§Ø­ÙØ¸ Ø§Ù„Ù‚ÙŠÙ…Ø© Ø§Ù„ÙƒØ§Ù…Ù„Ø© (Ù…Ø¹ Ø§Ù„Ù„ØºØ§Øª) ÙÙŠ Ø§Ù„Ø­Ù‚Ù„ Ø§Ù„Ù…Ø®ÙÙŠ
    document.getElementById('sc-pack').value = pack;
  }

  // â”€â”€ 3. Ø³Ø¹Ø± Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„ÙƒØ§Ù…Ù„ â”€â”€
  if (finalTotal > 0) {
    document.getElementById('sc-full-price').value = finalTotal;
    document.getElementById('sc-paid-amount').value = finalTotal; // Ø§ÙØªØ±Ø§Ø¶ÙŠ: Ø¯ÙØ¹ Ø§Ù„ÙƒÙ„
    document.getElementById('sc-amount').value = finalTotal;
    calcRemaining();
  }

  // â”€â”€ 4. Ù…Ù„Ø§Ø­Ø¸Ø© Ø§Ù„Ù„ØºØ§Øª ÙˆÙ…Ø³Ø§Ø± IT ÙÙŠ Ø­Ù‚Ù„ Ø§Ù„Ø¨Ø§Ù‚Ø© Ø¥Ù† Ù„Ù… ØªÙƒÙ† Ù…ÙˆØ¬ÙˆØ¯Ø© ÙÙŠ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© â”€â”€
  const packField = document.getElementById('sc-pack');
  if (langsRaw || itTrack) {
    const currentPack = packField.value || pack;
    const extras = [langsRaw, itTrack].filter(Boolean).join(' | ');
    if (extras && !currentPack.includes(langsRaw || '')) {
      packField.value = currentPack + (extras ? ' â€” ' + extras : '');
    }
  }

  // â”€â”€ 4b. ØªÙØ¹ÙŠÙ„ checkboxes Ø§Ù„Ù„ØºØ© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ø­Ø³Ø¨ Ø§Ù„Ù„ØºØ§Øª Ø§Ù„Ù…Ø®ØªØ§Ø±Ø© Ù…Ù† Ø§Ù„Ø´ÙŠØª â”€â”€
  // Ù‡Ø°Ø§ ÙŠØ¶Ù…Ù† Ø£Ù† Ø­Ù‚Ù„ Ø§Ù„Ù…Ù„Ø§Ø­Ø¸Ø© ÙÙŠ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙŠØ­ØªÙˆÙŠ Ø¹Ù„Ù‰ Ø§Ù„Ù„ØºØ§Øª Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©
  if (langsRaw) {
    const cbEn = document.getElementById('tick-lang-en');
    const cbFr = document.getElementById('tick-lang-fr');
    const cbEs = document.getElementById('tick-lang-es');
    const langsLower = langsRaw.toLowerCase();
    // Ø¥Ø¹Ø§Ø¯Ø© ØªØ¹ÙŠÙŠÙ† Ø£ÙˆÙ„Ø§Ù‹
    if (cbEn) cbEn.checked = false;
    if (cbFr) cbFr.checked = false;
    if (cbEs) cbEs.checked = false;
    // ØªÙØ¹ÙŠÙ„ Ø­Ø³Ø¨ Ù…Ø§ Ù‡Ùˆ Ù…ÙˆØ¬ÙˆØ¯ ÙÙŠ Ø§Ù„Ù‚ÙŠÙ…Ø©
    if (cbEn && (langsLower.includes('Ø§Ù„Ø¥Ù†Ø¬Ù„ÙŠØ²ÙŠØ©') || langsLower.includes('english') || langsLower.includes('Ø§Ù†Ø¬Ù„ÙŠØ²ÙŠØ©'))) cbEn.checked = true;
    if (cbFr && (langsLower.includes('Ø§Ù„ÙØ±Ù†Ø³ÙŠØ©') || langsLower.includes('franÃ§ais') || langsLower.includes('french') || langsLower.includes('ÙØ±Ù†Ø³ÙŠØ©'))) cbFr.checked = true;
    if (cbEs && (langsLower.includes('Ø§Ù„Ø¥Ø³Ø¨Ø§Ù†ÙŠØ©') || langsLower.includes('espaÃ±ol') || langsLower.includes('spanish') || langsLower.includes('Ø§Ø³Ø¨Ø§Ù†ÙŠØ©') || langsLower.includes('Ø¥Ø³Ø¨Ø§Ù†ÙŠØ©'))) cbEs.checked = true;
    // ØªØ­Ø¯ÙŠØ« ÙˆØ§Ø¬Ù‡Ø© chips Ø§Ù„Ù„ØºØ©
    if (typeof window.updateLangChips === 'function') window.updateLangChips();
  }

  // â”€â”€ 5. ØªØ§Ø±ÙŠØ® Ø§Ù„ÙŠÙˆÙ… ÙƒØ§ÙØªØ±Ø§Ø¶ÙŠ (Ø¨Ø¯ÙˆÙ† ØªØºÙŠÙŠØ± Ù…Ø§ Ù‡Ùˆ Ù…Ø­Ø¯Ø¯) â”€â”€
  // Ù„Ø§ Ù†ØºÙŠÙ‘Ø±Ù‡ â€” Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙŠØ­Ø¯Ø¯Ù‡ ÙŠØ¯ÙˆÙŠØ§Ù‹

  // â”€â”€ 6. Ø£ØºÙ„Ù‚ Ù†ØªØ§Ø¦Ø¬ Ø§Ù„Ø¨Ø­Ø« â”€â”€
  document.getElementById('student-search-results').style.display = 'none';
  document.getElementById('student-search-inp').value = '';

  // â”€â”€ 7. ØªÙ…Ø±ÙŠØ± Ù„Ø£Ø¹Ù„Ù‰ Ù†Ù…ÙˆØ°Ø¬ Ø§Ù„ØªØ°ÙƒØ±Ø© â”€â”€
  document.getElementById('sc-name').scrollIntoView({ behavior: 'smooth', block: 'center' });

  // â”€â”€ 8. toast ÙŠÙ„Ø®Øµ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ù…ÙØ¯Ø®Ù„Ø© â”€â”€
  const parts = [`âœ… ${fullName}`];
  if (pack) parts.push(`ðŸ“¦ ${pack}`);
  if (langsRaw) parts.push(`ðŸŒ ${langsRaw}`);
  if (itTrack) parts.push(`ðŸ’» ${itTrack}`);
  if (parentPhone) parts.push(`ðŸ“ž ${parentPhone}`);
  if (finalTotal > 0) parts.push(`ðŸ’° ${finalTotal.toLocaleString('ar-DZ')} Ø¯Ø¬`);
  showToast(parts.join('  '));
}

// â•â• Ø¥Ø¯Ø®Ø§Ù„ Ø§Ù„Ù…Ø¨Ù„Øº ÙŠØ¯ÙˆÙŠØ§Ù‹ â•â•
let manualAmountMode = false;
window.toggleManualAmount = () => {
  manualAmountMode = !manualAmountMode;
  const btn = document.getElementById("manual-amount-btn");
  const note = document.getElementById("manual-amount-note");
  const inp = document.getElementById("sc-amount");
  if (manualAmountMode) {
    btn.style.background = "var(--primary)";
    btn.style.color = "white";
    btn.style.borderStyle = "solid";
    btn.textContent = "âœï¸ ÙŠØ¯ÙˆÙŠ âœ”";
    note.style.display = "block";
    inp.removeAttribute("readonly");
    inp.focus();
    inp.select();
    showToast("âœï¸ ÙˆØ¶Ø¹ Ø§Ù„Ø¥Ø¯Ø®Ø§Ù„ Ø§Ù„ÙŠØ¯ÙˆÙŠ â€” Ø§ÙƒØªØ¨ Ø§Ù„Ù…Ø¨Ù„Øº ÙƒÙ…Ø§ ØªØ±ÙŠØ¯");
  } else {
    btn.style.background = "var(--primary-light)";
    btn.style.color = "var(--primary)";
    btn.style.borderStyle = "dashed";
    btn.textContent = "âœï¸ ÙŠØ¯ÙˆÙŠ";
    note.style.display = "none";
  }
};

window.onAmountChange = () => {
  const paidField = document.getElementById("sc-paid-amount");
  if (!paidField.value) {
    paidField.value = document.getElementById("sc-amount").value;
  }
  calcRemaining();
};

// â•â• Ø­Ø§Ø³Ø¨Ø© Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ â•â•
window.calcRemaining = () => {
  const full = parseFloat(document.getElementById("sc-full-price").value) || 0;
  const paid = parseFloat(document.getElementById("sc-paid-amount").value) || 0;
  const resultBox = document.getElementById("remaining-result");
  if (!full && !paid) { resultBox.style.display = "none"; return; }
  resultBox.style.display = "block";
  const remaining = full - paid;
  const remVal = document.getElementById("remaining-value");
  const remNote = document.getElementById("remaining-note");
  const applyBtn = document.getElementById("apply-remaining-btn");
  if (remaining > 0) {
    remVal.textContent = remaining.toLocaleString("ar-DZ") + " Ø¯Ø¬";
    remVal.style.color = "var(--danger)";
    remNote.textContent = "Ø¯ÙØ¹ " + paid.toLocaleString("ar-DZ") + " Ø¯Ø¬ Ù…Ù† Ø£ØµÙ„ " + full.toLocaleString("ar-DZ") + " Ø¯Ø¬";
    applyBtn.style.display = "block";
  } else if (remaining === 0) {
    remVal.textContent = "âœ… Ø§Ù„Ù…Ø¨Ù„Øº Ù…ÙƒØªÙ…Ù„";
    remVal.style.color = "var(--success)";
    remNote.textContent = "Ø¯ÙÙØ¹ ÙƒØ§Ù…Ù„ Ù…Ø¨Ù„Øº " + full.toLocaleString("ar-DZ") + " Ø¯Ø¬";
    applyBtn.style.display = "none";
  } else {
    remVal.textContent = "âš ï¸ Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…Ø¯ÙÙˆØ¹ Ø£ÙƒØ¨Ø± Ù…Ù† Ø³Ø¹Ø± Ø§Ù„Ø¨Ø§Ù‚Ø©";
    remVal.style.color = "var(--warning)";
    remNote.textContent = "ÙØ±Ù‚: " + Math.abs(remaining).toLocaleString("ar-DZ") + " Ø¯Ø¬";
    applyBtn.style.display = "none";
  }
};

window.applyRemainingToTicket = () => {
  const full = parseFloat(document.getElementById("sc-full-price").value) || 0;
  const paid = parseFloat(document.getElementById("sc-paid-amount").value) || 0;
  if (paid <= 0) return;
  document.getElementById("sc-amount").value = paid;
  const remaining = full - paid;
  showToast("âœ… ØªÙ… ØªØ³Ø¬ÙŠÙ„ " + paid.toLocaleString("ar-DZ") + " Ø¯Ø¬ â€” Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ: " + remaining.toLocaleString("ar-DZ") + " Ø¯Ø¬");
};

let currentReceipt = null;

// â”€â”€ Language chips â”€â”€
window.toggleLangChip = (label) => {
  // Prevent double-toggle from label click + checkbox change
  const cb = label.querySelector('input[type=checkbox]');
  // The click on label will toggle checkbox automatically, just sync UI
  setTimeout(() => {
    updateLangChips();
  }, 0);
};

window.updateLangChips = () => {
  const chips = [
    { chip: document.getElementById('chip-en'), cb: document.getElementById('tick-lang-en') },
    { chip: document.getElementById('chip-fr'), cb: document.getElementById('tick-lang-fr') },
    { chip: document.getElementById('chip-es'), cb: document.getElementById('tick-lang-es') },
  ];
  const selected = [];
  chips.forEach(({ chip, cb }) => {
    if (cb && cb.checked) { if(chip) chip.classList.add('selected'); selected.push(cb.value); }
    else { if(chip) chip.classList.remove('selected'); }
  });
  const preview = document.getElementById('lang-preview');
  const previewText = document.getElementById('lang-preview-text');
  if (selected.length > 0) {
    if(preview) preview.style.display = 'block';
    if(previewText) previewText.textContent = selected.join(' + ');
    // ØªØ­Ø¯ÙŠØ« Ø­Ù‚Ù„ Ø§Ù„Ù…Ù„Ø§Ø­Ø¸Ø© Ø§Ù„ÙŠØ¯ÙˆÙŠØ© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
    const manualInp = document.getElementById('sc-note-manual');
    if (manualInp) manualInp.value = selected.join(' + ');
  } else {
    if(preview) preview.style.display = 'none';
  }
};

window.syncNoteFromManual = (val) => {
  const preview = document.getElementById('lang-preview');
  const previewText = document.getElementById('lang-preview-text');
  if (val.trim()) {
    if (preview) preview.style.display = 'block';
    if (previewText) previewText.textContent = val.trim();
  } else {
    if (preview) preview.style.display = 'none';
  }
};

function getSelectedLanguages() {
  const langs = [];
  const cbEn = document.getElementById('tick-lang-en');
  const cbFr = document.getElementById('tick-lang-fr');
  const cbEs = document.getElementById('tick-lang-es');
  if (cbEn && cbEn.checked) langs.push('Ø§Ù„Ø¥Ù†Ø¬Ù„ÙŠØ²ÙŠØ©');
  if (cbFr && cbFr.checked) langs.push('Ø§Ù„ÙØ±Ù†Ø³ÙŠØ©');
  if (cbEs && cbEs.checked) langs.push('Ø§Ù„Ø¥Ø³Ø¨Ø§Ù†ÙŠØ©');
  if (langs.length > 0) return langs.join(' + ');
  // fallback: Ø§Ù„Ø­Ù‚Ù„ Ø§Ù„ÙŠØ¯ÙˆÙŠ
  const manual = (document.getElementById('sc-note-manual') || {}).value || '';
  return manual.trim();
}

function generateReceiptNumber() {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth()+1).padStart(2,'0');
  const d = String(now.getDate()).padStart(2,'0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SP-${y}${m}${d}-${rand}`;
}

window.generateTicket = async () => {
  const name = document.getElementById('sc-name').value.trim();
  const pack = document.getElementById('sc-pack').value;
  const amount = document.getElementById('sc-amount').value;
  const note = getSelectedLanguages();
  const now = new Date();
  const dateRaw = now.toISOString().split('T')[0];
  const status = 'paid';
  if (!name || !pack || !amount) { showToast('ÙŠØ±Ø¬Ù‰ Ù…Ù„Ø¡ Ø§Ù„Ø­Ù‚ÙˆÙ„ Ø§Ù„Ø¥Ù„Ø²Ø§Ù…ÙŠØ©', true); return; }
  const btn = document.getElementById('sc-gen-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„ØªÙˆÙ„ÙŠØ¯...';
  const receipt = generateReceiptNumber();
  currentReceipt = receipt;
  const verifyURL = `https://e-plus-center.pages.dev/verify.html?r=${receipt}`;
  const dateFormatted = dateRaw ? new Date(dateRaw).toLocaleDateString('ar-DZ',{weekday:'long',year:'numeric',month:'long',day:'numeric'}) : 'â€”';
  try {
    const fullPrice = parseFloat(document.getElementById('sc-full-price').value) || 0;
    const paidCalc = parseFloat(document.getElementById('sc-paid-amount').value) || 0;
    const remainingAmount = fullPrice > 0 ? Math.max(0, fullPrice - paidCalc) : 0;
    const paidAmount = Number(amount);
    const finalFullPrice = fullPrice > 0 ? fullPrice : paidAmount;

    // â”€â”€ Ø­ÙØ¸ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙÙŠ summerTickets ÙˆØ§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ ticketId â”€â”€
    const ticketRef = await addDoc(collection(db,'summerTickets'), {
      name, pack, amount: paidAmount,
      fullPrice: finalFullPrice,
      remainingAmount, date: dateRaw, status, receipt, note, verifyURL,
      financeSynced: false,
      createdAt: serverTimestamp()
    });
    const ticketId = ticketRef.id;

    // â”€â”€ ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ù…Ø¨Ù„Øº ÙÙŠ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ© (Ù…Ø¹ ticketId Ù„Ù…Ù†Ø¹ Ø§Ù„ØªÙƒØ±Ø§Ø±) â”€â”€
    if (paidAmount > 0) {
      try {
        await addDoc(collection(db,'financeTx'), {
          type: 'income',
          desc: `â˜€ï¸ ØªØ°ÙƒØ±Ø© Ù…Ø®ÙŠÙ… â€” ${name} (${pack})`,
          amount: paidAmount,
          date: dateRaw,
          receipt,
          ticketId,
          source: 'summer_ticket',
          createdAt: serverTimestamp()
        });
        // ÙˆØ¶Ø¹ Ø¹Ù„Ø§Ù…Ø© Ø£Ù† Ø§Ù„ØªØ°ÙƒØ±Ø© Ù…Ø³Ø¬Ù‘Ù„Ø© Ù…Ø§Ù„ÙŠØ§Ù‹
        await updateDoc(ticketRef, { financeSynced: true }).catch(() => {});
        console.log('âœ… financeTx saved for', name, paidAmount, 'ticketId:', ticketId);
      } catch(finErr) {
        console.error('financeTx save failed:', finErr.code, finErr.message);
        showToast('âš ï¸ Ø§Ù„ØªØ°ÙƒØ±Ø© Ø­ÙÙØ¸Øª Ù„ÙƒÙ† Ø§Ù„Ù…Ø¨Ù„Øº Ù„Ù… ÙŠÙØ³Ø¬ÙŽÙ‘Ù„ ÙÙŠ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ© â€” ' + finErr.message, true);
      }
    }

    drawTicketOnCanvas({ name, pack, amount, dateRaw, dateFormatted, status, receipt, remainingAmount, note }, null, btn, verifyURL);
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); btn.disabled = false; btn.textContent = 'ðŸŽŸï¸ ØªÙˆÙ„ÙŠØ¯ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙˆØ­ÙØ¸Ù‡Ø§'; }
};

function drawTicketOnCanvas(data, qrCanvas, btn, verifyURL) {
  const canvas = document.getElementById('ticket-canvas');
  // ticketeplus.png â€” 2480 Ã— 1063 px @ 72 PPI (landscape)
  const W = 2480, H = 1063;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  const img = new Image();
  img.src = 'images/ticketeplus.png?v=' + Date.now();
  img.onload = () => {
    // Ø®Ù„ÙÙŠØ© Ø¨ÙŠØ¶Ø§Ø¡ Ø£ÙˆÙ„Ø§Ù‹ Ù„Ù…Ù†Ø¹ Ø§Ù„Ø´ÙØ§ÙÙŠØ© Ù…Ù† Ø§Ù„Ø¸Ù‡ÙˆØ± ÙƒØ£Ø²Ø±Ù‚ Ø¹Ù†Ø¯ Ø§Ù„Ø·Ø¨Ø§Ø¹Ø©
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(img, 0, 0, W, H);

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // Ø¥Ø­Ø¯Ø§Ø«ÙŠØ§Øª Ù…Ø³ØªØ®Ø±Ø¬Ø© Ø¨Ø¯Ù‚Ø© Ø¨ÙƒØ³Ù„ Ù…Ù† ØªØ­Ù„ÙŠÙ„ ticketeplus.png
    // Canvas: 2480 Ã— 1063 px
    //
    // ÙƒÙ„ Ù‚ÙŠÙ…Ø© ØªÙÙƒØªØ¨ Ø¹Ù„Ù‰ ÙŠØ³Ø§Ø± Ø§Ù„Ù€ label Ù…Ø¨Ø§Ø´Ø±Ø© (textAlign=right)
    // baseline = y Ø§Ù„ÙˆØ³Ø·ÙŠ Ù„Ù†Øµ Ø§Ù„Ù€ label Ø§Ù„Ù…Ø³ØªØ®Ø±Ø¬ Ù…Ù† Ø§Ù„ØµÙˆØ±Ø©
    //
    //  Ø§Ù„Ø­Ù‚Ù„            baseline  rightEdge  maxW
    //  Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ù„Ù‚Ø¨      348       2204       700
    //  Ø§Ø³Ù… Ø§Ù„Ø¨Ø§Ù‚Ø©        444       2250       900
    //  Ø§Ù„Ù…Ø¨Ù„Øº             556       2324       480
    //  Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ     556       1935       450
    //  Ø§Ù„ØªØ§Ø±ÙŠØ®            675       2314       900
    //  Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„         771       2247       900
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

    const CLR = '#0D2080';

    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
    // Ø¥Ø­Ø¯Ø§Ø«ÙŠØ§Øª Ù…Ø­Ø³ÙˆØ¨Ø© Ø¨Ø¯Ù‚Ø© Ø¨ÙƒØ³Ù„ Ù…Ù† ticketeplus.png (2480Ã—1063)
    // Ø§Ù„Ù…Ø¹Ù„ÙˆÙ…Ø§Øª Ø¹Ù„Ù‰ Ø§Ù„ÙŠØ³Ø§Ø± â€” Ø§Ù„Ù‚ÙŠÙ… ØªÙÙƒØªØ¨ ÙŠÙ…ÙŠÙ† Ø§Ù„Ù€ label (textAlign=left)
    //
    //  Ø§Ù„Ø­Ù‚Ù„             y      leftEdge   maxW
    //  Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ù„Ù‚Ø¨     248      651        1789
    //  Ø§Ø³Ù… Ø§Ù„Ø¨Ø§Ù‚Ø©       345      654        1786
    //  Ø§Ù„Ù…Ø¨Ù„Øº           460      651        1789
    //  Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ   460      382        450
    //  Ø§Ù„ØªØ§Ø±ÙŠØ®          580      650        1790
    //  Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„        679      650        1790
    // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

    // Ø§Ù„Ù‚ÙŠÙ… ØªÙÙƒØªØ¨ ÙŠØ³Ø§Ø± ÙƒÙ„ label (textAlign=right, rightEdge = label_xStart - 20)
    const val = (txt, rightEdge, baseline, maxW, font, color) => {
      ctx.save();
      ctx.font = font || 'bold 36px Tajawal, Arial';
      ctx.fillStyle = color || CLR;
      ctx.textAlign = 'right';
      let t = String(txt || 'â€”');
      while (ctx.measureText(t).width > maxW && t.length > 1) t = t.slice(0, -1);
      ctx.fillText(t, rightEdge, baseline);
      ctx.restore();
    };

    val(data.name,
        384, 218, 344, 'bold 36px Tajawal, Arial');

    val(data.pack,
        428, 315, 388, 'bold 32px Tajawal, Arial');

    val(Number(data.amount || 0).toLocaleString('ar-DZ') + ' Ø¯Ø¬',
        502, 430, 462, 'bold 32px Tajawal, Arial');

    val(data.dateFormatted || 'â€”',
        493, 550, 453, 'bold 32px Tajawal, Arial');

    val(data.receipt || 'â€”',
        427, 649, 387, 'bold 28px monospace');

    // â”€â”€ Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ â€” Ø³Ø·Ø± Ù…Ø³ØªÙ‚Ù„ y=490 (Ø¨ÙŠÙ† Ø§Ù„Ù…Ø¨Ù„Øº ÙˆØ§Ù„ØªØ§Ø±ÙŠØ®) â”€â”€
    const remainingAmtDraw = data.remainingAmount !== undefined
      ? data.remainingAmount
      : (() => {
          const full = parseFloat(document.getElementById('sc-full-price').value) || 0;
          const paid = parseFloat(document.getElementById('sc-paid-amount').value) || 0;
          return full > 0 ? Math.max(0, full - paid) : 0;
        })();

    val(Number(remainingAmtDraw).toLocaleString('ar-DZ') + ' Ø¯Ø¬',
        357, 490, 317,
        'bold 28px Tajawal, Arial',
        remainingAmtDraw > 0 ? '#DC2626' : CLR);

    // â”€â”€ Ø§Ù„Ù…Ù„Ø§Ø­Ø¸Ø© (Ø§Ù„Ù„ØºØ© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©) â€” Ù†ÙØ³ baseline Ø­Ù‚Ù„ Ù…Ù„Ø§Ø­Ø¸Ø©: y=700, rightEdge=483 â”€â”€
    if (data.note) {
      val(data.note,
          483, 700, 360,
          'bold 30px Tajawal, Arial',
          '#14B8A6');
    }

    document.getElementById('ticket-empty').style.display = 'none';
    document.getElementById('ticket-canvas-wrap').style.display = 'block';
    if (btn) { btn.disabled = false; btn.textContent = 'ðŸŽŸï¸ ØªÙˆÙ„ÙŠØ¯ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙˆØ­ÙØ¸Ù‡Ø§'; }
    showToast('ðŸŽ‰ ØªÙ… ØªÙˆÙ„ÙŠØ¯ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙˆØ­ÙØ¸Ù‡Ø§ Ø¨Ù†Ø¬Ø§Ø­!');
  };

  img.onerror = () => {
    ctx.fillStyle = '#1a0533'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 40px Arial'; ctx.textAlign = 'right';
    ctx.fillText('âš ï¸ images/ticketeplus.png ØºÙŠØ± Ù…ÙˆØ¬ÙˆØ¯Ø©', W - 60, 100);
    document.getElementById('ticket-empty').style.display = 'none';
    document.getElementById('ticket-canvas-wrap').style.display = 'block';
    if (btn) { btn.disabled = false; btn.textContent = 'ðŸŽŸï¸ ØªÙˆÙ„ÙŠØ¯ Ø§Ù„ØªØ°ÙƒØ±Ø© ÙˆØ­ÙØ¸Ù‡Ø§'; }
    showToast('âš ï¸ ØµÙˆØ±Ø© Ø§Ù„ØªØ°ÙƒØ±Ø© ØºÙŠØ± Ù…ÙˆØ¬ÙˆØ¯Ø©', true);
  };
}

window.downloadTicket = () => {
  const canvas = document.getElementById('ticket-canvas');
  const link = document.createElement('a');
  link.download = `ticket-${currentReceipt || 'eplus'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};

// â”€â”€â”€ Ù†Ø¸Ø§Ù… Ø·Ø¨Ø§Ø¹Ø© Ø§Ù„ØªØ°ÙƒØ±Ø© Ø§Ù„Ù…Ø­Ø³Ù‘Ù† â”€â”€â”€
let _printMode = 'single'; // 'single' | 'double'

window.setPrintMode = (mode) => {
  _printMode = mode;
  document.getElementById('pmt-single').classList.toggle('active', mode === 'single');
  document.getElementById('pmt-double').classList.toggle('active', mode === 'double');
  _buildPrintPreview();
};

function _buildPrintPreview() {
  const canvas = document.getElementById('ticket-canvas');
  const dataURL = canvas.toDataURL('image/png');
  const page = document.getElementById('print-preview-page');

  if (_printMode === 'single') {
    page.className = 'print-preview-page a4-landscape';
    page.innerHTML = `<div class="preview-ticket-single"><img src="${dataURL}" alt="ticket"></div>`;
  } else {
    page.className = 'print-preview-page a4-landscape';
    page.innerHTML = `<div class="preview-ticket-double"><img src="${dataURL}" alt="ticket"><img src="${dataURL}" alt="ticket"></div>`;
  }
}

window.openPrintPreview = () => {
  const canvas = document.getElementById('ticket-canvas');
  if (!canvas || canvas.width === 0) { showToast('âš ï¸ Ù„Ø§ ØªÙˆØ¬Ø¯ ØªØ°ÙƒØ±Ø© Ù„Ù„Ø·Ø¨Ø§Ø¹Ø©', true); return; }
  _printMode = 'single';
  document.getElementById('pmt-single').classList.add('active');
  document.getElementById('pmt-double').classList.remove('active');
  _buildPrintPreview();
  document.getElementById('print-preview-modal').classList.add('open');
};

window.closePrintPreview = () => {
  document.getElementById('print-preview-modal').classList.remove('open');
};

window.executePrint = () => {
  const srcCanvas = document.getElementById('ticket-canvas');
  if (!srcCanvas || srcCanvas.width === 0) { showToast('âš ï¸ Ù„Ø§ ØªÙˆØ¬Ø¯ ØªØ°ÙƒØ±Ø© Ù„Ù„Ø·Ø¨Ø§Ø¹Ø©', true); return; }
  const isDouble = _printMode === 'double';

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // Ø§Ù„ØªØ°ÙƒØ±Ø©: 2480 Ã— 1063 px (landscape)
  // Ù†Ø·Ø¨Ø¹ Ù…Ø¨Ø§Ø´Ø±Ø© Ø¨Ø¯ÙˆÙ† Ø¯ÙˆØ±Ø§Ù† â€” Ù†Ø³ØªØ®Ø¯Ù… @page landscape
  // Ø§Ù„ØµÙˆØ±Ø© ØªÙØ¶Ù…Ù‘Ù† ÙƒÙ€ dataURL ÙÙŠ popup â†’ Chrome ÙŠØ­ØªØ±Ù… landscape Ù„Ø£Ù†
  // Ø§Ù„Ù€ img Ù†ÙØ³Ù‡ Ø¹Ø±ÙŠØ¶ (2480 > 1063) ÙˆÙŠÙ…Ù„Ø£ Ø§Ù„ØµÙØ­Ø© Ø£ÙÙ‚ÙŠØ§Ù‹
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

  const dataURL = srcCanvas.toDataURL('image/png');
  const count = isDouble ? 2 : 1;

  let imgs = '';
  for (let i = 0; i < count; i++) {
    imgs += `<img src="${dataURL}" style="display:block;width:100%;${count===2?'height:48vh;':'height:95vh;'}object-fit:contain;object-position:center;">`;
    if (i === 0 && count === 2) imgs += '<div style="height:2vh"></div>';
  }

  const ST = '<scr'+'ipt>', SE = '<\/scr'+'ipt>';

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // Ù†Ø¨Ù†ÙŠ HTML Ø§Ù„Ø·Ø¨Ø§Ø¹Ø©:
  // - @page landscape Ù„ÙƒÙ„ Ø§Ù„Ù…ØªØµÙØ­Ø§Øª
  // - Ø§Ù„ØµÙˆØ±Ø© Ø¨Ù€ width:100vw height:100vh object-fit:contain
  // - meta viewport ÙŠØ¬Ø¨Ø± Ø§Ù„Ù€ layout Ø¹Ù„Ù‰ landscape
  // - CSS transform fallback Ù„Ùˆ Ø§Ù„Ù…ØªØµÙØ­ Ù…Ø§ Ø§Ø­ØªØ±Ù…Ø´ @page
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  const html = '<!DOCTYPE html>'
    + '<html><head>'
    + '<meta charset="UTF-8">'
    + '<meta name="viewport" content="width=297mm,height=210mm">'
    + '<style>'
    + '@page{size:297mm 210mm landscape;margin:0}'
    + '*{margin:0;padding:0;box-sizing:border-box}'
    + 'html,body{'
    +   'width:297mm;height:210mm;'
    +   'overflow:hidden;background:#fff;'
    +   '-webkit-print-color-adjust:exact!important;'
    +   'print-color-adjust:exact!important;'
    +   'display:flex;align-items:center;justify-content:center'
    + '}'
    + '.ticket-wrap{width:297mm;height:210mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:' + (isDouble?'4mm':'0') + '}'
    + '.ticket-img{display:block;max-width:297mm;max-height:' + (isDouble?'100mm':'210mm') + ';width:auto;height:auto;object-fit:contain}'
    + '@media print{'
    +   '@page{size:297mm 210mm landscape;margin:0}'
    +   'html,body{width:297mm;height:210mm}'
    + '}'
    + '</style>'
    + '</head><body>'
    + '<div class="ticket-wrap">'
    + imgs.replace(/style="[^"]*"/g, 'class="ticket-img"')
    + '</div>'
    + ST
    + '(function(){'
    +   'function doPrint(){'
    +     'window.print();'
    +   '}'
    +   'var images=document.querySelectorAll("img");'
    +   'var total=images.length,done=0;'
    +   'if(!total){setTimeout(doPrint,500);return;}'
    +   'images.forEach(function(img){'
    +     'function onDone(){done++;if(done>=total)setTimeout(doPrint,300);}'
    +     'if(img.complete&&img.naturalWidth>0)onDone();'
    +     'else{img.onload=onDone;img.onerror=onDone;}'
    +   '});'
    + '})();'
    + SE
    + '</html>';

  const printWin = window.open('', '_blank', 'width=1120,height=800');
  if (!printWin) { showToast('âš ï¸ ÙŠØ±Ø¬Ù‰ Ø§Ù„Ø³Ù…Ø§Ø­ Ø¨Ø§Ù„Ù†ÙˆØ§ÙØ° Ø§Ù„Ù…Ù†Ø¨Ø«Ù‚Ø©', true); return; }
  printWin.document.open();
  printWin.document.write(html);
  printWin.document.close();
};


// Ø¥Ø¨Ù‚Ø§Ø¡ Ø§Ù„Ø§Ø³Ù… Ø§Ù„Ù‚Ø¯ÙŠÙ… Ù„Ù„ØªÙˆØ§ÙÙ‚
window.printTicketCanvas = window.openPrintPreview;

window.copyReceiptNum = () => {
  if (currentReceipt) { navigator.clipboard.writeText(currentReceipt).then(() => showToast('ðŸ“‹ ØªÙ… Ù†Ø³Ø® Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„: ' + currentReceipt)); }
};

// store tickets globally for export
let allTicketsData = [];

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ðŸŽ¯ ØªÙˆØ­ÙŠØ¯ Ø§Ù„Ø£Ø³Ù…Ø§Ø¡ â€” ÙŠØ­Ù„ Ù…Ø´ÙƒÙ„Ø© ØªØ±ØªÙŠØ¨ Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ù„Ù‚Ø¨
//    "ÙØ§Ø±ÙˆÙ‚ ÙƒÙŠØ±" === "ÙƒÙŠØ± ÙØ§Ø±ÙˆÙ‚" Ø¯Ø§Ø¦Ù…Ø§Ù‹
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function normalizeName(n) {
  return String(n || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[Ø¢Ø£Ø¥]/g, "Ø§")
    .replace(/Ø©/g, "Ù‡")
    .replace(/[Ù‰ÙŠØ¦]/g, "ÙŠ")
    .toLowerCase();
}

function matchNames(a, b) {
  const na = normalizeName(a);
  const nb = normalizeName(b);
  if (na === nb) return true;
  const sa = na.split(" ").sort().join(" ");
  const sb = nb.split(" ").sort().join(" ");
  if (sa === sb) return true;
  const wa = na.split(" ").filter(w => w.length > 1);
  const wb = nb.split(" ").filter(w => w.length > 1);
  if (wa.length > 0 && wb.length > 0) {
    if (wa.every(w => wb.some(x => x === w || x.includes(w) || w.includes(x)))) return true;
    if (wb.every(w => wa.some(x => x === w || x.includes(w) || w.includes(x)))) return true;
  }
  if (na.includes(nb) || nb.includes(na)) return true;
  return false;
}

let _ticketsSearchVal = '';
let _ticketsFilterVal = 'all';

// â”€â”€â”€ Ø¨Ù†Ø§Ø¡ ØµÙÙˆÙ Ø¬Ø¯ÙˆÙ„ Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€â”€
function renderTicketRows(data) {
  const tbody = document.getElementById('tickets-tbody');
  if (!tbody) return;
  const norm = s => String(s || '').trim().toLowerCase();
  const q = norm(_ticketsSearchVal);
  const f = _ticketsFilterVal;

  // â”€â”€ ÙˆØ¶Ø¹ Ø³Ù„Ø© Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª â”€â”€
  const isTrash = f === 'trash';
  const thStatus = document.getElementById('th-status-col');
  if (thStatus) thStatus.textContent = isTrash ? 'Ø­ÙØ°Ù Ø¨ÙˆØ§Ø³Ø·Ø©' : 'Ø§Ù„Ø­Ø§Ù„Ø©';

  let filtered = isTrash
    ? data.filter(x => x.deleted === true)
    : data.filter(x => !x.deleted);

  if (!isTrash) {
    filtered = q ? filtered.filter(x => norm(x.receipt).includes(q) || norm(x.name).includes(q)) : filtered;
    if (f === 'paid')           filtered = filtered.filter(x => x.status === 'paid');
    else if (f === 'pending')   filtered = filtered.filter(x => x.status !== 'paid');
    else if (f.startsWith('pack:')) { const pk=norm(f.slice(5)); filtered=filtered.filter(x=>norm(x.pack).includes(pk)); }
    else if (f === 'source:website') filtered = filtered.filter(x => x.receipt && x.receipt.trim() !== '');
    else if (f === 'source:manual')  filtered = filtered.filter(x => !x.receipt || x.receipt.trim() === '');
  } else {
    filtered = q ? filtered.filter(x => norm(x.receipt).includes(q) || norm(x.name).includes(q)) : filtered;
  }

  // ØªØ­Ø¯ÙŠØ« badge Ø¹Ø¯Ø¯ Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª
  const trashCount = data.filter(x => x.deleted === true).length;
  const badge = document.getElementById('trash-count-badge');
  if (badge) { badge.textContent = trashCount; badge.style.display = trashCount > 0 ? 'inline' : 'none'; }

  tbody.innerHTML = '';
  if (!filtered.length) {
    const msg = isTrash ? 'ðŸŽ‰ Ø³Ù„Ø© Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª ÙØ§Ø±ØºØ©' : (q ? 'ðŸ” Ù„Ø§ ØªÙˆØ¬Ø¯ Ù†ØªØ§Ø¦Ø¬ Ù…Ø·Ø§Ø¨Ù‚Ø©' : 'ðŸ“­ Ù„Ù… ÙŠØªÙ… Ø¥ØµØ¯Ø§Ø± Ø£ÙŠ ØªØ°Ø§ÙƒØ± Ø¨Ø¹Ø¯');
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:32px;color:var(--text-muted)">${msg}</td></tr>`;
    return;
  }
  filtered.forEach(x => {
    const remaining = Number(x.remainingAmount || 0);
    const dateStr   = x.date ? new Date(x.date).toLocaleDateString('ar-DZ') : 'â€”';
    const tr = document.createElement('tr');
    if (isTrash) tr.style.cssText = 'opacity:0.75;background:rgba(239,68,68,0.03)';

    const statusCell = isTrash
      ? `<span style="font-size:12px;font-weight:700;color:#DC2626">${x.deletedBy || 'Ù…Ø´Ø±Ù'}</span>`
      : (x.status === 'paid'
          ? '<span class="status-paid">âœ… Ù…ÙØ¹Ù‘Ù„Ø©</span>'
          : '<span class="status-pending">â³ Ù‚ÙŠØ¯ Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø©</span>');

    const actionsCell = isTrash
      ? `<button class="tbl-action" onclick="restoreTicket('${x.id}')" style="background:rgba(16,185,129,0.1);color:#059669;border-color:rgba(16,185,129,0.3)">â†©ï¸ Ø§Ø³ØªØ±Ø¬Ø§Ø¹</button>`
      : `<button class="tbl-action view" onclick="previewFromDB('${x.id}')">ðŸ‘ï¸ Ø¹Ø±Ø¶</button>
         <button class="tbl-action" onclick="openEditTicketModal('${x.id}')" style="background:var(--primary-light);color:var(--primary);border-color:var(--border-2)">âœï¸ ØªØ¹Ø¯ÙŠÙ„</button>
         <button class="tbl-action del" onclick="deleteTicket('${x.id}')">ðŸ—‘ï¸</button>`;

    const isWebSource = x.receipt && x.receipt.trim() !== '';
    const sourceCell = isWebSource
      ? '<span style="font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;background:rgba(20,184,166,0.1);color:var(--teal);border:1px solid rgba(20,184,166,0.25);white-space:nowrap">ðŸŒ Ù…ÙˆÙ‚Ø¹</span>'
      : '<span style="font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;background:var(--primary-light);color:var(--primary);border:1px solid var(--border-2);white-space:nowrap">âœï¸ ÙŠØ¯ÙˆÙŠ</span>';
    tr.innerHTML = `
      <td><span class="receipt-code">${x.receipt || 'â€”'}</span></td>
      <td style="font-weight:700;color:var(--text)">${x.name || 'â€”'}</td>
      <td><span class="pack-chip">${x.pack || 'â€”'}</span></td>
      <td><span class="amount-badge">${Number(x.amount || 0).toLocaleString('ar-DZ')} Ø¯Ø¬</span></td>
      <td>${remaining > 0
        ? `<span style="font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px;background:rgba(239,68,68,0.1);color:#DC2626">${Number(remaining).toLocaleString('ar-DZ')} Ø¯Ø¬</span>`
        : '<span style="font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px;background:rgba(16,185,129,0.1);color:#059669">âœ… Ù…ÙƒØªÙ…Ù„</span>'}</td>
      <td style="color:var(--text-muted)">${dateStr}</td>
      <td>${statusCell}</td>
      <td>${sourceCell}</td>
      <td style="display:flex;gap:6px">${actionsCell}</td>`;
    tbody.appendChild(tr);
  });
}

// â”€â”€â”€ ÙÙ„ØªØ±Ø© Ø§Ù„Ø¬Ø¯ÙˆÙ„ Ø¹Ù†Ø¯ Ø§Ù„ÙƒØªØ§Ø¨Ø© â”€â”€â”€
window.filterTicketsTable = (val) => { _ticketsSearchVal = val; renderTicketRows(allTicketsData); };
window.setTicketFilter = (val, btn) => {
  _ticketsFilterVal = val;
  document.querySelectorAll('#tickets-filter-bar .ticket-filter-btn').forEach(b => b.classList.remove('active','active-green','active-amber'));
  if (btn) { if(val==='paid') btn.classList.add('active-green'); else if(val==='pending') btn.classList.add('active-amber'); else btn.classList.add('active'); }
  renderTicketRows(allTicketsData);
};

let _unsubTickets = null;

function loadTickets() {
  // Ø¥Ù„ØºØ§Ø¡ Ø§Ù„Ø§Ø´ØªØ±Ø§Ùƒ Ø§Ù„Ø³Ø§Ø¨Ù‚ Ø¥Ù† ÙˆÙØ¬Ø¯
  if (_unsubTickets) { _unsubTickets(); _unsubTickets = null; }
  let paid = 0, pending = 0;
  _unsubTickets = onSnapshot(query(collection(db,'summerTickets'), orderBy('createdAt','desc')), snap => {
    paid = 0; pending = 0;
    allTicketsData = [];
    let totalExpected = 0, totalCollected = 0, totalRemaining = 0;
    let studentsWithRemaining = 0;

    // ØªØ­Ø¯ÙŠØ« allTicketsData Ø¯Ø§Ø¦Ù…Ø§Ù‹ (Ù„Ù„Ø£Ø³ØªØ§Ø° ÙˆØ§Ù„Ø£Ø¯Ù…ÙŠÙ†)
    snap.forEach(d => {
      const x = d.data();
      allTicketsData.push({ id: d.id, ...x });
    });
    window._allTicketsData = allTicketsData; // expose for edit modal
    window.allTicketsData = allTicketsData; // expose for SOV panel
    // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ© Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ù…Ø­Ù…Ù‘Ù„Ø© â€” Ù„Ø¶Ù…Ø§Ù† Ø§Ù„ØªØ²Ø§Ù…Ù† Ø§Ù„ÙÙˆØ±ÙŠ Ù…Ø¹ Ø§Ù„Ù…Ø®ÙŠÙ…
    if (typeof window.renderFinanceKPIs === 'function') window.renderFinanceKPIs();
    // Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø­Ø¶ÙˆØ± Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ù…ÙØªÙˆØ­Ø©
    refreshAttendanceListIfOpen();

    // Ø¨Ø§Ù‚ÙŠ Ø§Ù„ØªØ­Ø¯ÙŠØ«Ø§Øª Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† ÙÙ‚Ø· â€” Ø¥Ø°Ø§ Ù…Ø§ ÙƒØ§Ù† Ø§Ù„Ù€ DOM Ù…ÙˆØ¬ÙˆØ¯ Ù†ØªÙˆÙ‚Ù
    const tbody = document.getElementById('tickets-tbody');
    if (!tbody) return;

    if (snap.empty) {
      renderTicketRows([]);
      updateSummerStats(0,0,0);
      updateFinancialStats(0,0,0,0,0,0);
      return;
    }
    allTicketsData.forEach(x => {
      if (x.deleted) return; // ØªØ¬Ø§Ù‡Ù„ Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª ÙÙŠ Ø§Ù„Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª
      if (x.status === 'paid') paid++; else pending++;

      const amountPaid    = Number(x.amount || 0);
      const remaining     = Number(x.remainingAmount || 0);
      const fullPrice     = Number(x.fullPrice || 0);
      const expectedTotal = fullPrice > 0 ? fullPrice : (amountPaid + remaining);

      totalExpected   += expectedTotal;
      totalCollected  += amountPaid;
      totalRemaining  += remaining;
      if (remaining > 0) studentsWithRemaining++;
    });
    renderTicketRows(allTicketsData);
    const activeTickets = allTicketsData.filter(x => !x.deleted);
    const tsmA=document.getElementById('tsm-active'), tsmP=document.getElementById('tsm-pending'), tsmT=document.getElementById('tsm-total-amount');
    if(tsmA) tsmA.textContent=paid;
    if(tsmP) tsmP.textContent=pending;
    if(tsmT) tsmT.textContent=activeTickets.filter(x=>x.status==='paid').reduce((s,x)=>s+Number(x.amount||0),0).toLocaleString('ar-DZ')+' Ø¯Ø¬';
    updateSummerStats(activeTickets.length, paid, pending);
    updateFinancialStats(activeTickets.length, paid, studentsWithRemaining, totalExpected, totalCollected, totalRemaining);
    const summerBadge = document.getElementById('nav-badge-summer');
    if (summerBadge) summerBadge.textContent = activeTickets.length;
    // Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø­Ø¶ÙˆØ± Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ù…ÙØªÙˆØ­Ø© â€” Ø­ØªÙ‰ ØªÙ†Ø¹ÙƒØ³ Ø£ÙŠ ØªØºÙŠÙŠØ±Ø§Øª ÙÙŠ Ø­Ø§Ù„Ø© Ø§Ù„ØªØ°Ø§ÙƒØ± ÙÙˆØ±Ø§Ù‹
    refreshAttendanceListIfOpen();
  });
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   FINANCIAL ENGINE â€” Ù†Ø¸Ø§Ù… Ø§Ù„Ø­Ø³Ø§Ø¨Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ© Ø§Ù„ÙƒØ§Ù…Ù„
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

let _finActivePeriod = 'weekly';   // Ø§Ù„ÙØªØ±Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø© ÙÙŠ Hero
let _chartActiveView = 'weekly';   // Ø¹Ø±Ø¶ Ø§Ù„Ù…Ø®Ø·Ø·

/* â”€â”€ Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: Ø­Ø¯ÙˆØ¯ Ø§Ù„ÙØªØ±Ø© â”€â”€ */
function getDateBounds(period) {
  const now = new Date();
  if (period === 'weekly') {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay()); // Ø¨Ø¯Ø§ÙŠØ© Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹ (Ø§Ù„Ø£Ø­Ø¯)
    start.setHours(0, 0, 0, 0);
    return start;
  }
  if (period === 'monthly') {
    return new Date(now.getFullYear(), now.getMonth(), 1); // Ø¨Ø¯Ø§ÙŠØ© Ø§Ù„Ø´Ù‡Ø±
  }
  return new Date(0); // Ø§Ù„ÙƒÙ„
}

/* â”€â”€ Ø­Ø³Ø§Ø¨ Ø¥Ø¬Ù…Ø§Ù„ÙŠØ§Øª Ù„ÙØªØ±Ø© Ù…Ø¹ÙŠÙ†Ø© â”€â”€ */
function calcPeriodTotals(data, since) {
  let collected = 0, expected = 0, remaining = 0, count = 0;
  data.forEach(x => {
    const d = x.date ? new Date(x.date) : null;
    if (!d || d < since) return;
    const amountPaid  = Number(x.amount || 0);
    const rem         = Number(x.remainingAmount || 0);
    const fp          = Number(x.fullPrice || 0);
    const exp         = fp > 0 ? fp : (amountPaid + rem);
    collected += amountPaid;
    expected  += exp;
    remaining += rem;
    count++;
  });
  return { collected, expected, remaining, count };
}

/* â”€â”€ ØªØ­Ø¯ÙŠØ« Hero Period Display â”€â”€ */
function updateHeroDisplay(period) {
  const fmt = n => Number(n).toLocaleString('ar-DZ');
  const since = getDateBounds(period);
  const t = calcPeriodTotals(allTicketsData, since);
  const labels = { weekly:'Ø§Ù„Ù…Ø¯Ø®ÙˆÙ„ Ù‡Ø°Ø§ Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹', monthly:'Ø§Ù„Ù…Ø¯Ø®ÙˆÙ„ Ù‡Ø°Ø§ Ø§Ù„Ø´Ù‡Ø±', all:'Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„ÙƒÙ„ÙŠ' };
  document.getElementById('fin-period-label').textContent  = labels[period] || 'â€”';
  document.getElementById('fin-period-amount').textContent = fmt(t.collected) + ' Ø¯Ø¬';
  document.getElementById('fin-period-count').textContent  = t.count + ' ØªØ³Ø¬ÙŠÙ„';
}

/* â”€â”€ Ù…ÙØªØ§Ø­ Ø§Ù„ÙØªØ±Ø© ÙÙŠ Hero â”€â”€ */
window.finSwitchPeriod = btn => {
  document.querySelectorAll('.fin-pp-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  _finActivePeriod = btn.dataset.period;
  updateHeroDisplay(_finActivePeriod);
};

/* â”€â”€ Ù…ÙØªØ§Ø­ Ø§Ù„Ù…Ø®Ø·Ø· â”€â”€ */
window.finSwitchChart = btn => {
  document.querySelectorAll('.fin-ct').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  _chartActiveView = btn.dataset.view;
  renderFinancialChart(_chartActiveView);
};

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   updateFinancialStats â€” Ø§Ù„Ø¯Ø§Ù„Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function updateFinancialStats(total, paidCount, withRemaining, totalExpected, totalCollected, totalRemaining) {
  const fmt = n => Number(n).toLocaleString('ar-DZ');
  const pct          = totalExpected > 0 ? Math.round((totalCollected / totalExpected) * 100) : 0;
  const remainingPct = totalExpected > 0 ? Math.round((totalRemaining / totalExpected) * 100) : 0;

  /* â”€â”€ Hero (Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„ÙƒÙ„ÙŠ Ø¯Ø§Ø¦Ù…Ø§Ù‹) â”€â”€ */
  document.getElementById('fc-collected-amount').textContent = fmt(totalCollected) + ' Ø¯Ø¬';
  document.getElementById('fin-hero-pct-val').textContent    = pct + '%';
  document.getElementById('fin-hero-paid-count').textContent = paidCount + ' Ø¯ÙØ¹Ø© Ù…ÙƒØªÙ…Ù„Ø©';

  /* â”€â”€ KPI Cards â€” Ø§Ù„Ø£Ø±Ù‚Ø§Ù… Ø§Ù„ÙƒÙ„ÙŠØ© â”€â”€ */
  document.getElementById('fc-total-amount').textContent         = fmt(totalExpected) + ' Ø¯Ø¬';
  document.getElementById('fc-total-count').textContent          = total + ' Ø·Ø§Ù„Ø¨';
  document.getElementById('fc-collected-amount-kpi').textContent = fmt(totalCollected) + ' Ø¯Ø¬';
  document.getElementById('fc-paid-count').textContent           = paidCount + ' Ø¯ÙØ¹Ø© Ù…ÙƒØªÙ…Ù„Ø©';
  document.getElementById('fc-collected-sub').textContent        = 'ðŸ“ˆ ' + pct + '% Ù…Ù† Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ';
  document.getElementById('fc-remaining-amount').textContent     = fmt(totalRemaining) + ' Ø¯Ø¬';
  document.getElementById('fc-remaining-count').textContent      = withRemaining + ' Ø·Ø§Ù„Ø¨ Ù„Ù… ÙŠÙƒÙ…Ù„';
  document.getElementById('fc-remaining-sub').textContent        = 'âš ï¸ ' + remainingPct + '% Ù…Ù† Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ';

  /* â”€â”€ Ø­Ø³Ø§Ø¨ Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹ÙŠ ÙˆØ§Ù„Ø´Ù‡Ø±ÙŠ Ù„ÙƒÙ„ KPI â”€â”€ */
  const weekSince  = getDateBounds('weekly');
  const monthSince = getDateBounds('monthly');
  const wk = calcPeriodTotals(allTicketsData, weekSince);
  const mn = calcPeriodTotals(allTicketsData, monthSince);

  // Ø¥Ø¬Ù…Ø§Ù„ÙŠ
  document.getElementById('fin-week-total').textContent  = fmt(wk.expected)   + ' Ø¯Ø¬';
  document.getElementById('fin-month-total').textContent = fmt(mn.expected)   + ' Ø¯Ø¬';
  // Ù…Ø­ØµÙ‘Ù„
  document.getElementById('fin-week-collected').textContent  = fmt(wk.collected)  + ' Ø¯Ø¬';
  document.getElementById('fin-month-collected').textContent = fmt(mn.collected)  + ' Ø¯Ø¬';
  // Ù…ØªØ¨Ù‚ÙŠ
  document.getElementById('fin-week-remaining').textContent  = fmt(wk.remaining)  + ' Ø¯Ø¬';
  document.getElementById('fin-month-remaining').textContent = fmt(mn.remaining)  + ' Ø¯Ø¬';

  /* â”€â”€ Hero period display â”€â”€ */
  updateHeroDisplay(_finActivePeriod);

  /* â”€â”€ Progress bar â”€â”€ */
  document.getElementById('fc-pct').textContent = pct + '%';
  const fill  = document.getElementById('progress-fill');
  const track = document.getElementById('progress-track');
  fill.style.width = pct + '%';
  track.classList.toggle('progress-danger', pct < 50);
  document.getElementById('progress-mid-label').textContent   = fmt(Math.round(totalExpected / 2)) + ' Ø¯Ø¬';
  document.getElementById('progress-total-label').textContent = fmt(totalExpected) + ' Ø¯Ø¬';

  /* â”€â”€ Ø±Ø³Ù… Ø§Ù„Ù…Ø®Ø·Ø· â”€â”€ */
  renderFinancialChart(_chartActiveView);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   renderFinancialChart â€” Ù…Ø®Ø·Ø· SVG Ø§Ø­ØªØ±Ø§ÙÙŠ
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function renderFinancialChart(view) {
  const svg = document.getElementById('fin-chart-svg');
  if (!svg || !allTicketsData.length) {
    if (svg) svg.innerHTML = `<text x="350" y="90" text-anchor="middle" font-size="13" fill="#B8B4D8" font-family="Tajawal">Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¨ÙŠØ§Ù†Ø§Øª ÙƒØ§ÙÙŠØ© Ù„Ù„Ø¹Ø±Ø¶</text>`;
    return;
  }

  const W = 700, H = 180;
  const pad = { t: 18, r: 10, b: 32, l: 42 };
  const cW = W - pad.l - pad.r;
  const cH = H - pad.t - pad.b;

  /* â”€â”€ Ø¨Ù†Ø§Ø¡ buckets â”€â”€ */
  const now  = new Date();
  let buckets = [], labels = [];

  if (view === 'weekly') {
    const dayAr = ['Ø£Ø­Ø¯','Ø§Ø«Ù†','Ø«Ù„Ø«','Ø£Ø±Ø¨','Ø®Ù…Ø³','Ø¬Ù…Ø¹','Ø³Ø¨Øª'];
    for (let i = 6; i >= 0; i--) {
      const d  = new Date(now); d.setDate(now.getDate() - i); d.setHours(0,0,0,0);
      const d2 = new Date(d); d2.setHours(23,59,59,999);
      let col=0, exp=0, rem=0;
      allTicketsData.forEach(x => {
        const xd = x.date ? new Date(x.date) : null;
        if (!xd || xd < d || xd > d2) return;
        const a = Number(x.amount||0), r = Number(x.remainingAmount||0), fp = Number(x.fullPrice||0);
        col += a; rem += r; exp += fp>0?fp:(a+r);
      });
      buckets.push({ col, exp, rem });
      labels.push(dayAr[d.getDay()]);
    }
  } else {
    const mAr = ['ÙŠÙ†Ø§ÙŠØ±','ÙØ¨Ø±Ø§ÙŠØ±','Ù…Ø§Ø±Ø³','Ø£Ø¨Ø±ÙŠÙ„','Ù…Ø§ÙŠÙˆ','ÙŠÙˆÙ†ÙŠÙˆ','ÙŠÙˆÙ„ÙŠÙˆ','Ø£ØºØ³Ø·Ø³','Ø³Ø¨ØªÙ…Ø¨Ø±','Ø£ÙƒØªÙˆØ¨Ø±','Ù†ÙˆÙÙ…Ø¨Ø±','Ø¯ÙŠØ³Ù…Ø¨Ø±'];
    for (let i = 5; i >= 0; i--) {
      const ms  = new Date(now.getFullYear(), now.getMonth()-i, 1);
      const me  = new Date(now.getFullYear(), now.getMonth()-i+1, 0, 23, 59, 59);
      let col=0, exp=0, rem=0;
      allTicketsData.forEach(x => {
        const xd = x.date ? new Date(x.date) : null;
        if (!xd || xd < ms || xd > me) return;
        const a = Number(x.amount||0), r = Number(x.remainingAmount||0), fp = Number(x.fullPrice||0);
        col += a; rem += r; exp += fp>0?fp:(a+r);
      });
      buckets.push({ col, exp, rem });
      labels.push(mAr[ms.getMonth()]);
    }
  }

  const n = buckets.length;
  const maxVal = Math.max(...buckets.map(b => Math.max(b.col, b.exp)), 1);
  const sy = v => pad.t + cH - (v / maxVal) * cH;
  const sx = i => pad.l + (n > 1 ? (i / (n-1)) * cW : cW/2);
  const fmtK = v => v >= 1000000 ? (v/1000000).toFixed(1)+'M' : v >= 1000 ? Math.round(v/1000)+'K' : v;

  /* paths */
  const pathCol = buckets.map((b,i) => `${i===0?'M':'L'}${sx(i).toFixed(1)},${sy(b.col).toFixed(1)}`).join(' ');
  const pathExp = buckets.map((b,i) => `${i===0?'M':'L'}${sx(i).toFixed(1)},${sy(b.exp).toFixed(1)}`).join(' ');
  const areaCol = pathCol + ` L${sx(n-1).toFixed(1)},${(pad.t+cH).toFixed(1)} L${sx(0).toFixed(1)},${(pad.t+cH).toFixed(1)} Z`;
  const areaExp = pathExp + ` L${sx(n-1).toFixed(1)},${(pad.t+cH).toFixed(1)} L${sx(0).toFixed(1)},${(pad.t+cH).toFixed(1)} Z`;

  /* grid lines */
  const gridLines = [0.25, 0.5, 0.75, 1].map(f => {
    const y = sy(maxVal*f).toFixed(1);
    return `<line x1="${pad.l}" y1="${y}" x2="${W-pad.r}" y2="${y}" stroke="#F0EEFF" stroke-width="1"/>
            <text x="${pad.l-4}" y="${parseFloat(y)+4}" text-anchor="end" font-size="9" fill="#C4C0E8" font-family="Tajawal">${fmtK(Math.round(maxVal*f))}</text>`;
  }).join('');

  /* bar chart for individual buckets */
  const barW = Math.max(8, (cW / n) * 0.45);
  const bars = buckets.map((b,i) => {
    const x = sx(i) - barW/2;
    const barH = b.col > 0 ? (b.col/maxVal)*cH : 0;
    const y = pad.t + cH - barH;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}"
              rx="3" fill="url(#barGrad)" opacity="0.6"/>`;
  }).join('');

  /* dots with tooltip triggers */
  const dots = buckets.map((b,i) => {
    const cx = sx(i).toFixed(1), cy = sy(b.col).toFixed(1);
    const tip = `${labels[i]} â€” Ù…Ø­ØµÙ‘Ù„: ${Number(b.col).toLocaleString('ar-DZ')} Ø¯Ø¬ / Ù…ØªÙˆÙ‚Ø¹: ${Number(b.exp).toLocaleString('ar-DZ')} Ø¯Ø¬`;
    return `<circle cx="${cx}" cy="${cy}" r="5" fill="#7C3AED" stroke="#fff" stroke-width="2"
              style="cursor:pointer"
              onmouseenter="showFinTip(event,'${tip}',${cx},${cy})"
              onmouseleave="hideFinTip()"/>`;
  }).join('');

  /* x labels */
  const xlabels = labels.map((l,i) =>
    `<text x="${sx(i).toFixed(1)}" y="${(H-6).toFixed(1)}" text-anchor="middle" font-size="10" fill="#8B87B8" font-family="Tajawal">${l}</text>`
  ).join('');

  /* render */
  svg.innerHTML = `
    <defs>
      <linearGradient id="gradCol" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#7C3AED" stop-opacity="0.01"/>
      </linearGradient>
      <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DDD6FE" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#DDD6FE" stop-opacity="0.01"/>
      </linearGradient>
      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7C3AED"/>
        <stop offset="100%" stop-color="#A78BFA"/>
      </linearGradient>
    </defs>
    ${gridLines}
    ${bars}
    <path d="${areaExp}" fill="url(#gradExp)"/>
    <path d="${pathExp}" fill="none" stroke="#DDD6FE" stroke-width="1.8" stroke-dasharray="5,4"/>
    <path d="${areaCol}" fill="url(#gradCol)"/>
    <path d="${pathCol}" fill="none" stroke="#7C3AED" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}
    ${xlabels}
  `;
}

/* â”€â”€ Tooltip helpers â”€â”€ */
window.showFinTip = (e, text, cx, cy) => {
  const tip  = document.getElementById('fin-tooltip');
  const wrap = document.getElementById('fin-chart-svg');
  if (!tip || !wrap) return;
  const rect  = wrap.getBoundingClientRect();
  const scaleX = rect.width  / 700;
  const scaleY = rect.height / 180;
  tip.textContent = text;
  tip.style.left    = (cx * scaleX) + 'px';
  tip.style.top     = (cy * scaleY - 12) + 'px';
  tip.style.opacity = '1';
};
window.hideFinTip = () => {
  const t = document.getElementById('fin-tooltip');
  if (t) t.style.opacity = '0';
};

window.exportFinancialReport = () => {
  if (!allTicketsData.length) { showToast('âš ï¸ Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¨ÙŠØ§Ù†Ø§Øª Ù„Ù„ØªØµØ¯ÙŠØ±', true); return; }
  const rows = [['Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„','Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„','Ø§Ù„Ø¨Ø§Ù‚Ø©','Ø§Ù„Ù…Ø¯ÙÙˆØ¹ (Ø¯Ø¬)','Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ (Ø¯Ø¬)','Ø§Ù„Ø³Ø¹Ø± Ø§Ù„ÙƒØ§Ù…Ù„ (Ø¯Ø¬)','Ø§Ù„ØªØ§Ø±ÙŠØ®','Ø§Ù„Ø­Ø§Ù„Ø©']];
  allTicketsData.forEach(x => {
    rows.push([
      x.receipt || '',
      x.name || '',
      x.pack || '',
      Number(x.amount || 0),
      Number(x.remainingAmount || 0),
      Number(x.fullPrice || (Number(x.amount||0) + Number(x.remainingAmount||0))),
      x.date ? new Date(x.date).toLocaleDateString('ar-DZ') : '',
      x.status === 'paid' ? 'Ù…ÙØ¹Ù‘Ù„Ø©' : 'Ù‚ÙŠØ¯ Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø©'
    ]);
  });
  // add summary rows
  const totalExp = allTicketsData.reduce((s,x)=>{const fp=Number(x.fullPrice||0);return s+(fp>0?fp:(Number(x.amount||0)+Number(x.remainingAmount||0)));},0);
  const totalCol = allTicketsData.reduce((s,x)=>s+Number(x.amount||0),0);
  const totalRem = allTicketsData.reduce((s,x)=>s+Number(x.remainingAmount||0),0);
  rows.push([]);
  rows.push(['Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ','','',totalCol,totalRem,totalExp,'','']);

  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
  const bom = '\uFEFF'; // UTF-8 BOM for Arabic
  const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `ØªÙ‚Ø±ÙŠØ±-Ø§Ù„Ù…Ø®ÙŠÙ…-Ø§Ù„ØµÙŠÙÙŠ-${new Date().toLocaleDateString('ar-DZ').replace(/\//g,'-')}.csv`;
  a.click(); URL.revokeObjectURL(url);
  showToast('ðŸ“¥ ØªÙ… ØªØµØ¯ÙŠØ± Ø§Ù„ØªÙ‚Ø±ÙŠØ± Ø¨Ù†Ø¬Ø§Ø­');
};

function updateSummerStats(total, paid, pending) {
  document.getElementById('sc-count').textContent  = total;
  document.getElementById('sc-paid').textContent    = paid;
  document.getElementById('sc-pending').textContent = pending;
}

// â”€â”€ Ø³Ø¬Ù„ Ù†Ø´Ø§Ø·: ØªØ³Ø¬ÙŠÙ„ ÙƒÙ„ Ø¹Ù…Ù„ÙŠØ© â”€â”€
async function logActivity(action, ticketId, details) {
  try {
    const adminName = document.getElementById('topbar-greeting')?.getAttribute('data-name') || 'Ù…Ø´Ø±Ù';
    await addDoc(collection(db, 'ticketActivityLogs'), {
      action,       // "delete" | "restore" | "edit" | "create"
      ticketId,
      adminName,
      details,
      timestamp: serverTimestamp()
    });
  } catch(e) { console.warn('logActivity error:', e); }
}

// â”€â”€ Soft Delete: Ø­Ø°Ù Ø¢Ù…Ù† Ø¨Ø¯Ù„ Ø§Ù„Ø­Ø°Ù Ø§Ù„Ù†Ù‡Ø§Ø¦ÙŠ â”€â”€
window.deleteTicket = async (id) => {
  const confirmed = await showDeleteConfirm();
  if (!confirmed) return;
  try {
    const snap = await getDoc(doc(db, 'summerTickets', id));
    const data = snap.exists() ? snap.data() : {};
    const adminName = document.getElementById('topbar-greeting')?.getAttribute('data-name') || 'Ù…Ø´Ø±Ù';
    await updateDoc(doc(db, 'summerTickets', id), {
      deleted: true,
      deletedAt: serverTimestamp(),
      deletedBy: adminName
    });
    await logActivity('delete', id, { name: data.name, receipt: data.receipt, pack: data.pack });
    showToast('ðŸ—‘ï¸ ØªÙ… Ù†Ù‚Ù„ Ø§Ù„ØªØ°ÙƒØ±Ø© Ù„Ø³Ù„Ø© Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª');
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€ Ø§Ø³ØªØ±Ø¬Ø§Ø¹ ØªØ°ÙƒØ±Ø© Ù…Ù† Ø§Ù„Ø³Ù„Ø© â”€â”€
window.restoreTicket = async (id) => {
  try {
    const snap = await getDoc(doc(db, 'summerTickets', id));
    const data = snap.exists() ? snap.data() : {};
    await updateDoc(doc(db, 'summerTickets', id), {
      deleted: false,
      deletedAt: null,
      deletedBy: null
    });
    await logActivity('restore', id, { name: data.name, receipt: data.receipt });
    showToast('âœ… ØªÙ… Ø§Ø³ØªØ±Ø¬Ø§Ø¹ Ø§Ù„ØªØ°ÙƒØ±Ø© Ø¨Ù†Ø¬Ø§Ø­');
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€ Ù†Ø§ÙØ°Ø© ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø­Ø°Ù Ø§Ù„Ù…Ø®ØµØµØ© â”€â”€
function showDeleteConfirm() {
  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s ease';
    overlay.innerHTML = `
      <div style="background:var(--card-bg);border-radius:20px;padding:28px 32px;max-width:360px;width:90%;box-shadow:var(--shadow-lg);border:1px solid var(--border-2);text-align:center">
        <div style="font-size:42px;margin-bottom:12px">ðŸ—‘ï¸</div>
        <h3 style="font-size:17px;font-weight:800;color:var(--text);margin-bottom:8px">Ø­Ø°Ù Ø§Ù„ØªØ°ÙƒØ±Ø©</h3>
        <p style="font-size:13px;color:var(--text-muted);line-height:1.6;margin-bottom:20px">Ø³ÙŠØªÙ… Ù†Ù‚Ù„ Ø§Ù„ØªØ°ÙƒØ±Ø© Ø¥Ù„Ù‰ <strong>Ø³Ù„Ø© Ø§Ù„Ù…Ø­Ø°ÙˆÙØ§Øª</strong><br>ÙˆÙŠÙ…ÙƒÙ†Ùƒ Ø§Ø³ØªØ±Ø¬Ø§Ø¹Ù‡Ø§ ÙÙŠ Ø£ÙŠ ÙˆÙ‚Øª</p>
        <div style="display:flex;gap:10px;justify-content:center">
          <button id="del-cancel" style="flex:1;padding:10px;border-radius:12px;border:1px solid var(--border-2);background:var(--card-bg);color:var(--text-2);font-size:14px;font-weight:700;font-family:'Tajawal',sans-serif;cursor:pointer">Ø¥Ù„ØºØ§Ø¡</button>
          <button id="del-confirm" style="flex:1;padding:10px;border-radius:12px;border:none;background:#EF4444;color:white;font-size:14px;font-weight:800;font-family:'Tajawal',sans-serif;cursor:pointer">ðŸ—‘ï¸ Ø­Ø°Ù</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('#del-confirm').onclick = () => { document.body.removeChild(overlay); resolve(true); };
    overlay.querySelector('#del-cancel').onclick  = () => { document.body.removeChild(overlay); resolve(false); };
    overlay.onclick = (e) => { if (e.target === overlay) { document.body.removeChild(overlay); resolve(false); } };
  });
}

window.previewFromDB = async (id) => {
  try {
    const snap = await getDoc(doc(db,'summerTickets',id));
    if (!snap.exists()) return;
    const x = snap.data();
    switchNavSection('summer');
    document.getElementById('sc-name').value   = x.name   || '';
    document.getElementById('sc-pack').value   = x.pack   || '';
    document.getElementById('sc-amount').value = x.amount || '';
    document.getElementById('sc-date').value   = x.date   || '';
    if (x.fullPrice) document.getElementById('sc-full-price').value = x.fullPrice;
    if (x.remainingAmount !== undefined) {
      document.getElementById('sc-paid-amount').value = x.amount || '';
      calcRemaining();
    }
    if (x.pack) {
      document.getElementById('program-group').style.display = 'none';
      document.getElementById('category-group').style.display = 'block';
      document.querySelector('#category-group label').textContent = 'âœ… Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©: ' + x.pack;
    }
    currentReceipt = x.receipt;
    const btn = document.getElementById('sc-gen-btn');
    btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø¹Ø±Ø¶ Ø§Ù„ØªØ°ÙƒØ±Ø©...';
    const dateFormatted = x.date ? new Date(x.date).toLocaleDateString('ar-DZ',{weekday:'long',year:'numeric',month:'long',day:'numeric'}) : 'â€”';
    drawTicketOnCanvas({ name: x.name, pack: x.pack, amount: x.amount, dateRaw: x.date, dateFormatted, status: x.status, receipt: x.receipt, remainingAmount: x.remainingAmount, note: x.note || '' }, null, btn, x.verifyURL);
    document.getElementById('ticket-canvas').scrollIntoView({ behavior:'smooth', block:'start' });
  } catch(e) { showToast('Ø®Ø·Ø£ ÙÙŠ Ø¹Ø±Ø¶ Ø§Ù„ØªØ°ÙƒØ±Ø©: ' + e.message, true); }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// TEACHERS & ATTENDANCE SYSTEM
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

const AR_DAYS = ['Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©','Ø§Ù„Ø³Ø¨Øª'];
let allTeachers = [];
let currentTeacherData = null;
let currentAttTeacherId = null; window.currentAttTeacherId = null;
let currentAttStudents  = [];
let newTeacherPhotoBase64 = null;
let editTeacherPhotoBase64 = null;

// â”€â”€â”€ Add teacher modal â”€â”€â”€
window.openAddTeacherModal = () => {
  document.getElementById('add-teacher-modal').classList.add('open');
};
window.closeAddTeacherModal = () => {
  document.getElementById('add-teacher-modal').classList.remove('open');
};

// â”€â”€â”€ Day picker toggle â”€â”€â”€
document.getElementById('t-days-picker').addEventListener('click', e => {
  const btn = e.target.closest('.day-pick-btn');
  if (btn) btn.classList.toggle('selected');
});
document.getElementById('edit-days-picker').addEventListener('click', e => {
  const btn = e.target.closest('.day-pick-btn');
  if (btn) btn.classList.toggle('selected');
});

function getSelectedDays(pickerId) {
  return [...document.querySelectorAll(`#${pickerId} .day-pick-btn.selected`)].map(b => b.dataset.day);
}
function setSelectedDays(pickerId, days) {
  document.querySelectorAll(`#${pickerId} .day-pick-btn`).forEach(b => {
    b.classList.toggle('selected', days.includes(b.dataset.day));
  });
}

// â”€â”€â”€ Teacher photo handling â”€â”€â”€
window.onTeacherPhotoChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    newTeacherPhotoBase64 = ev.target.result;
    const prev = document.getElementById('teacher-photo-preview');
    prev.src = newTeacherPhotoBase64; prev.style.display = 'block';
  };
  reader.readAsDataURL(file);
};
window.onEditPhotoChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    editTeacherPhotoBase64 = ev.target.result;
    const prev = document.getElementById('edit-photo-preview');
    prev.src = editTeacherPhotoBase64; prev.style.display = 'block';
  };
  reader.readAsDataURL(file);
};

// â”€â”€â”€ Generate teacher ID â”€â”€â”€
function genTeacherId() {
  return 'T-' + Date.now().toString(36).toUpperCase().slice(-5);
}
function genStudentId(teacherId, idx) {
  return teacherId + '-S' + String(idx + 1).padStart(3, '0');
}

// â”€â”€â”€ Add teacher (admin creates Firebase Auth account + Firestore doc) â”€â”€â”€
// âš ï¸ Ù†Ø³ØªØ®Ø¯Ù… secondaryAuth Ù„Ø¥Ù†Ø´Ø§Ø¡ Ø§Ù„Ø­Ø³Ø§Ø¨ Ø­ØªÙ‰ Ù„Ø§ ØªØªØºÙŠØ± Ø¬Ù„Ø³Ø© Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† Ø§Ù„Ø­Ø§Ù„ÙŠØ©

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// â”€â”€â”€â”€â”€â”€â”€â”€â”€ Ù†Ø¸Ø§Ù… Ø§Ù„Ø£ÙÙˆØ§Ø¬ (Groups) â”€â”€â”€â”€â”€â”€â”€â”€â”€
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const GROUP_DAYS = ['Ø§Ù„Ø³Ø¨Øª','Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©'];

function buildGroupRow(containerId, groupData) {
  /* groupData = { name, days:[], students:[] } */
  const container = document.getElementById(containerId);
  const emptyEl = document.getElementById(containerId.replace('-list','-empty'));
  if (emptyEl) emptyEl.style.display = 'none';

  const idx = container.children.length;
  const g = groupData || { name: '', days: [], students: [] };

  const row = document.createElement('div');
  row.className = 'group-row';
  row.dataset.gidx = idx;

  // Ø±Ø³Ù… Ø§Ù„Ø£ÙŠØ§Ù…
  const daysHtml = GROUP_DAYS.map(d =>
    `<button type="button" class="group-day-btn${(g.days||[]).includes(d)?' sel':''}" data-day="${d}" onclick="toggleGroupDay(this)">${d}</button>`
  ).join('');

  // Ø±Ø³Ù… Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°
  const studentsHtml = (g.students||[]).map((name,si) =>
    `<span class="group-student-chip" data-si="${si}"><span>${name}</span><button onclick="removeGroupStudent(this)" title="Ø­Ø°Ù">âœ•</button></span>`
  ).join('');

  row.innerHTML = `
    <div class="group-row-header">
      <span style="font-size:16px">ðŸ«</span>
      <input class="group-name-inp" type="text" placeholder="Ø§Ø³Ù… Ø§Ù„ÙÙˆØ¬ (Ù…Ø«Ø§Ù„: ÙÙˆØ¬ Ø£ØŒ Ù…Ø¬Ù…ÙˆØ¹Ø© 1...)" value="${(g.name||'').replace(/"/g,'&quot;')}">
      <button class="group-del-btn" onclick="deleteGroupRow(this)" title="Ø­Ø°Ù Ø§Ù„ÙÙˆØ¬">ðŸ—‘ï¸</button>
    </div>
    <div class="group-label-sm">ðŸ“… Ø£ÙŠØ§Ù… Ø§Ù„ÙÙˆØ¬</div>
    <div class="group-days-wrap">${daysHtml}</div>
    <div class="group-label-sm">ðŸ‘¥ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬</div>
    <div class="group-students-area">${studentsHtml}</div>
    <div class="group-add-student-wrap" style="flex-wrap:wrap;position:relative">
      <div style="flex:1;position:relative;min-width:160px">
        <input class="inp" type="text" placeholder="Ø§Ø³Ù… Ø§Ù„ØªÙ„Ù…ÙŠØ°..." style="width:100%;padding:7px 12px;font-size:13px"
          onkeydown="handleGroupStudentKey(event,this)"
          oninput="onGroupStudentTyping(this)">
        <div class="group-sheet-suggestions" style="display:none;position:absolute;top:100%;right:0;left:0;z-index:300;background:var(--card-bg);border:1.5px solid var(--border-2);border-radius:12px;box-shadow:0 8px 28px rgba(124,58,237,0.15);max-height:200px;overflow-y:auto;margin-top:4px"></div>
      </div>
      <button type="button" onclick="addGroupStudentFromInp(this.previousElementSibling.querySelector('input'))" style="padding:7px 14px;border-radius:10px;border:1.5px solid var(--border-2);background:var(--primary-light);color:var(--primary);font-size:12px;font-weight:800;cursor:pointer;font-family:'Tajawal',sans-serif;white-space:nowrap;flex-shrink:0">+ ØªÙ„Ù…ÙŠØ°</button>
    </div>`;

  container.appendChild(row);
}

window.addGroupRow = (containerId) => {
  buildGroupRow(containerId, null);
};

window.toggleGroupDay = (btn) => {
  btn.classList.toggle('sel');
};

window.deleteGroupRow = (btn) => {
  const row = btn.closest('.group-row');
  const container = row.parentElement;
  row.remove();
  const emptyId = container.id.replace('-list','-empty');
  const emptyEl = document.getElementById(emptyId);
  if (emptyEl && !container.children.length) emptyEl.style.display = 'block';
};

window.addGroupStudentFromInp = (inp) => {
  const name = inp.value.trim();
  if (!name) return;
  const area = inp.closest('.group-row').querySelector('.group-students-area');
  const chip = document.createElement('span');
  chip.className = 'group-student-chip';
  chip.innerHTML = `<span>${name}</span><button onclick="removeGroupStudent(this)" title="Ø­Ø°Ù">âœ•</button>`;
  area.appendChild(chip);
  inp.value = '';
};

window.removeGroupStudent = (btn) => {
  btn.closest('.group-student-chip').remove();
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// AUTOCOMPLETE Ø§Ù„Ø£ÙÙˆØ§Ø¬ Ù…Ù† Google Sheet SummerPlus
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
let _sheetStudentsCache = null;
let _sheetStudentsLoading = false;

async function loadSheetStudentsCache() {
  if (_sheetStudentsCache !== null) return _sheetStudentsCache;
  if (_sheetStudentsLoading) {
    await new Promise(res => { const t = setInterval(() => { if(!_sheetStudentsLoading){clearInterval(t);res();} }, 100); });
    return _sheetStudentsCache || [];
  }
  _sheetStudentsLoading = true;
  try {
    const rows = await fetchSheetData(SHEET_ID_1, SHEET_NAME_1);
    // Ù†Ø­ÙØ¸ objects ÙƒØ§Ù…Ù„Ø© â€” Ø§Ø³Ù… + ÙƒÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„ØµÙ
    _sheetStudentsCache = rows.map(r => {
      const first = String(r['Ø§Ù„Ø§Ø³Ù…'] || '').trim();
      const last  = String(r['Ø§Ù„Ù„Ù‚Ø¨'] || '').trim();
      const fullName = [first, last].filter(Boolean).join(' ');
      if (!fullName) return null;
      return {
        name:     fullName,
        pack:     String(r['Ø§Ù„Ø¨Ø§Ù‚Ø©'] || r['Ù†ÙˆØ¹ Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬'] || r['Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©'] || '').trim(),
        langs:    String(r['Ø§Ù„Ù„ØºØ© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©'] || r['Ø§Ù„Ù„ØºØ§Øª'] || r['languages'] || '').trim(),
        age:      String(r['Ø§Ù„Ø¹Ù…Ø±'] || r['age'] || '').trim(),
        phone:    String(r['Ø±Ù‚Ù… Ù‡Ø§ØªÙ ÙˆÙ„ÙŠ Ø§Ù„Ø£Ù…Ø±'] || r['Ø±Ù‚Ù… Ø§Ù„Ù‡Ø§ØªÙ'] || '').trim(),
        parent:   String(r['Ø§Ø³Ù… ÙˆÙ„ÙŠ Ø§Ù„Ø£Ù…Ø±'] || '').trim(),
      };
    }).filter(Boolean);
    console.log('âœ… Sheet cache loaded:', _sheetStudentsCache.length, 'students');
    return _sheetStudentsCache;
  } catch(e) {
    console.warn('âš ï¸ ØªØ¹Ø°Ù‘Ø± ØªØ­Ù…ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø´ÙŠØª:', e.message);
    _sheetStudentsCache = [];
    return [];
  } finally {
    _sheetStudentsLoading = false;
  }
}

// Pre-load cache in background when page is ready
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => loadSheetStudentsCache(), 3000);
});

window.handleGroupStudentKey = (e, inp) => {
  const sugBox = inp.parentElement.querySelector('.group-sheet-suggestions');
  if (e.key === 'Escape') {
    if (sugBox) sugBox.style.display = 'none';
  } else if (e.key === 'Enter') {
    e.preventDefault();
    // Ø¥Ø°Ø§ ÙÙŠÙ‡ suggestion Ù…Ø®ØªØ§Ø±ØŒ Ø§Ø³ØªØ®Ø¯Ù…Ù‡
    const highlighted = sugBox && sugBox.querySelector('[data-highlighted="true"]');
    if (highlighted) {
      inp.value = highlighted.dataset.name;
      sugBox.style.display = 'none';
    }
    addGroupStudentFromInp(inp);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!sugBox || sugBox.style.display === 'none') return;
    const items = [...sugBox.querySelectorAll('[data-name]')];
    if (!items.length) return;
    const cur = items.findIndex(i => i.dataset.highlighted === 'true');
    items.forEach(i => delete i.dataset.highlighted);
    const next = e.key === 'ArrowDown' ? Math.min(cur + 1, items.length - 1) : Math.max(cur - 1, 0);
    const target = items[cur === -1 ? 0 : next];
    if (target) {
      target.dataset.highlighted = 'true';
      target.style.background = 'var(--primary-light)';
      target.scrollIntoView({ block: 'nearest' });
    }
  }
};

window.onGroupStudentTyping = async (inp) => {
  const q = inp.value.trim().toLowerCase();
  const sugBox = inp.parentElement.querySelector('.group-sheet-suggestions');
  if (!sugBox) return;

  if (q.length < 2) { sugBox.style.display = 'none'; return; }

  // Ø£Ø¸Ù‡Ø± loading Ù…Ø¤Ù‚Øª
  sugBox.innerHTML = `<div style="padding:10px 14px;font-size:12px;color:var(--text-muted);font-weight:700">â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¨Ø­Ø«...</div>`;
  sugBox.style.display = 'block';

  const allStudents = await loadSheetStudentsCache();

  if (inp.value.trim().toLowerCase() !== q) return; // ØªØ¬Ø§Ù‡Ù„ Ø¥Ø°Ø§ ØªØºÙŠÙ‘Ø± Ø§Ù„Ù†Øµ

  const matches = allStudents.filter(s => s.name.toLowerCase().includes(q)).slice(0, 10);

  if (!matches.length) {
    sugBox.innerHTML = `<div style="padding:10px 14px;font-size:12px;color:var(--text-muted);font-weight:700;text-align:center">âŒ Ù„Ø§ Ù†ØªØ§Ø¦Ø¬ ÙÙŠ Ø§Ù„Ø´ÙŠØª</div>`;
    return;
  }

  const esc = s => s.replace(/"/g, '&quot;');
  const highlight = (text, q) => {
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return text.slice(0, idx) + `<mark style="background:rgba(124,58,237,0.15);color:var(--primary);border-radius:3px;padding:0 2px">${text.slice(idx, idx + q.length)}</mark>` + text.slice(idx + q.length);
  };

  sugBox.innerHTML = matches.map(s => `
    <div style="padding:10px 14px;cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.12s"
      data-name="${esc(s.name)}"
      onmousedown="event.preventDefault()"
      onclick="selectGroupSuggestion(this, event)"
      onmouseenter="this.style.background='var(--primary-light)'"
      onmouseleave="this.style.background=''"
    >
      <div style="display:flex;align-items:center;gap:7px;margin-bottom:${s.pack||s.langs||s.age?'4px':'0'}">
        <span style="font-size:14px">ðŸ‘¤</span>
        <span style="font-size:13px;font-weight:800;color:var(--text)">${highlight(s.name, q)}</span>
      </div>
      ${s.pack||s.langs||s.age ? `<div style="display:flex;flex-wrap:wrap;gap:5px;padding-right:21px">
        ${s.pack ? `<span style="font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(124,58,237,0.08);color:var(--primary);font-weight:700">ðŸ“¦ ${s.pack}</span>` : ''}
        ${s.langs ? `<span style="font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(20,184,166,0.1);color:var(--teal);font-weight:700">ðŸŒ ${s.langs}</span>` : ''}
        ${s.age ? `<span style="font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(245,158,11,0.1);color:#92400e;font-weight:700">ðŸŽ‚ ${s.age} Ø³Ù†Ø©</span>` : ''}
      </div>` : ''}
    </div>
  `).join('');
  sugBox.style.display = 'block';

  // Ø¥ØºÙ„Ø§Ù‚ Ø¹Ù†Ø¯ ÙÙ‚Ø¯Ø§Ù† Ø§Ù„ØªØ±ÙƒÙŠØ²
  inp.onblur = () => setTimeout(() => { if (sugBox) sugBox.style.display = 'none'; }, 200);
};

window.selectGroupSuggestion = (el, e) => {
  e.stopPropagation();
  const name = el.dataset.name;
  const sugBox = el.closest('.group-sheet-suggestions');
  const inp = sugBox ? sugBox.previousElementSibling : null;
  if (!inp) return;
  inp.value = name;
  sugBox.style.display = 'none';
  addGroupStudentFromInp(inp);
};

function collectGroups(containerId) {
  const rows = document.querySelectorAll(`#${containerId} .group-row`);
  const groups = [];
  rows.forEach(row => {
    const name = row.querySelector('.group-name-inp').value.trim();
    const days = [...row.querySelectorAll('.group-day-btn.sel')].map(b => b.dataset.day);
    const students = [...row.querySelectorAll('.group-students-area .group-student-chip span:first-child')].map(s => s.textContent.trim());
    if (name) groups.push({ name, days, students });
  });
  return groups;
}

function populateGroupsList(containerId, groups) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  const emptyEl = document.getElementById(containerId.replace('-list','-empty'));
  if (!groups || !groups.length) {
    if (emptyEl) emptyEl.style.display = 'block';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  groups.forEach(g => buildGroupRow(containerId, g));
}
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

window.addTeacher = async () => {
  const name = document.getElementById('t-name').value.trim();
  const email = document.getElementById('t-email').value.trim();
  const pass = document.getElementById('t-password').value;
  const spec = document.getElementById('t-spec').value.trim();
  const levels = document.getElementById('t-levels').value.trim();
  const days = getSelectedDays('t-days-picker');
  const groups = collectGroups('t-groups-list');
  if (!name || !email || !pass || !spec || !days.length) {
    showToast('âŒ ÙŠØ±Ø¬Ù‰ Ù…Ù„Ø¡ Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø­Ù‚ÙˆÙ„ ÙˆØ§Ø®ØªÙŠØ§Ø± ÙŠÙˆÙ… ÙˆØ§Ø­Ø¯ Ø¹Ù„Ù‰ Ø§Ù„Ø£Ù‚Ù„', true); return;
  }
  if (pass.length < 6) { showToast('âŒ ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± ÙŠØ¬Ø¨ Ø£Ù† ØªÙƒÙˆÙ† 6 Ø£Ø­Ø±Ù Ø¹Ù„Ù‰ Ø§Ù„Ø£Ù‚Ù„', true); return; }
  const btn = document.getElementById('add-teacher-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¥Ù†Ø´Ø§Ø¡...';
  try {
    // Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Firebase Auth Ø¹Ø¨Ø± Ø§Ù„Ù€ app Ø§Ù„Ø«Ø§Ù†ÙŠ â€” Ø¬Ù„Ø³Ø© Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† Ù„Ø§ ØªØªØ£Ø«Ø± âœ…
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email, pass);
    const uid = cred.user.uid;
    // ØªØ³Ø¬ÙŠÙ„ Ø®Ø±ÙˆØ¬ Ø§Ù„Ù€ secondary auth Ø­Ø§Ù„Ø§Ù‹ Ù„ØªÙ†Ø¸ÙŠÙÙ‡
    await signOut(secondaryAuth);
    const teacherId = genTeacherId();
    const payload = {
      name, email, spec, levels, days, groups,
      teacherId, uid,
      password: pass,
      photo: newTeacherPhotoBase64 || null,
      createdAt: serverTimestamp()
    };
    await setDoc(doc(db, 'teachers', uid), payload);
    await addLog('âž• Ø£Ø³ØªØ§Ø° Ø¬Ø¯ÙŠØ¯', `ØªÙ… Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ù„Ù„Ø£Ø³ØªØ§Ø° ${name} (${teacherId})`, 'ðŸ‘¨â€ðŸ«');
    showToast(`âœ… ØªÙ… Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ø§Ù„Ø£Ø³ØªØ§Ø° ${name} Ø¨Ù†Ø¬Ø§Ø­! â€” ÙŠÙ…ÙƒÙ†Ù‡ Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§Ù„Ø¢Ù† Ø¨Ø§Ù„Ø¨Ø±ÙŠØ¯ ÙˆÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±`);
    // Ø¥Ø¹Ø§Ø¯Ø© Ø¶Ø¨Ø· Ø§Ù„Ù†Ù…ÙˆØ°Ø¬
    document.getElementById('t-name').value = '';
    document.getElementById('t-email').value = '';
    document.getElementById('t-password').value = '';
    document.getElementById('t-spec').value = '';
    document.getElementById('t-levels').value = '';
    setSelectedDays('t-days-picker', []);
    document.getElementById('t-groups-list').innerHTML = '';
    document.getElementById('t-groups-empty').style.display = 'block';
    newTeacherPhotoBase64 = null;
    document.getElementById('teacher-photo-preview').style.display = 'none';
    document.getElementById('teacher-photo-input').value = '';
    // Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„Ù€ modal
    closeAddTeacherModal();
  } catch(e) {
    let msg = e.message;
    if (e.code === 'auth/email-already-in-use') msg = 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ Ù…Ø³ØªØ®Ø¯Ù… Ø¨Ø§Ù„ÙØ¹Ù„';
    else if (e.code === 'auth/invalid-email') msg = 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ ØºÙŠØ± ØµØ§Ù„Ø­';
    else if (e.code === 'auth/weak-password') msg = 'ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± Ø¶Ø¹ÙŠÙØ© Ø¬Ø¯Ø§Ù‹';
    showToast('âŒ ' + msg, true);
  }
  btn.disabled = false; btn.textContent = 'ðŸ‘¨â€ðŸ« Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ø§Ù„Ø£Ø³ØªØ§Ø°';
};

// â”€â”€â”€ Ø¨Ø­Ø« Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø¹Ø¨Ø± Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© â”€â”€â”€
window.crossSearchStudent = async (rawVal) => {
  const val = (rawVal || '').trim().toLowerCase();
  const container = document.getElementById('cross-search-results');
  if (!container) return;

  if (val.length < 2) {
    container.style.display = 'none';
    container.innerHTML = '';
    return;
  }

  container.style.display = 'block';
  container.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-weight:700">â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¨Ø­Ø«...</div>`;

  // â”€â”€ 1. Ø§Ø¨Ø­Ø« ÙÙŠ allTeachers Ø¹Ù† ÙƒÙ„ ØªÙ„Ù…ÙŠØ° ÙŠØ·Ø§Ø¨Ù‚ Ø§Ù„Ø§Ø³Ù… â”€â”€
  const matches = []; // { teacher, student, groupName, groupIdx }
  for (const t of allTeachers) {
    const allStudents = t.students || [];
    const groups = t.groups || [];

    // Ø§Ø¨Ø­Ø« Ø¨Ø¯ÙˆÙ† Ø£ÙÙˆØ§Ø¬
    allStudents.forEach(s => {
      if (!s.name) return;
      if (!s.name.toLowerCase().includes(val)) return;
      // Ø­Ø¯Ø¯ Ø§Ù„ÙÙˆØ¬
      let groupName = 'â€”';
      let groupIdx = -1;
      groups.forEach((g, gi) => {
        if ((g.students || []).some(gs => gs.trim().toLowerCase() === s.name.trim().toLowerCase())) {
          groupName = g.name;
          groupIdx = gi;
        }
      });
      matches.push({ teacher: t, student: s, groupName, groupIdx });
    });
  }

  if (!matches.length) {
    container.innerHTML = `<div class="cs-no-result"><div style="font-size:36px;margin-bottom:10px">ðŸ”</div><div style="font-weight:700">Ù„Ù… ÙŠÙØ¹Ø«Ø± Ø¹Ù„Ù‰ ØªÙ„Ù…ÙŠØ° Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø§Ø³Ù…</div><div style="font-size:12px;margin-top:4px">ØªØ£ÙƒØ¯ Ù…Ù† Ø§Ù„ÙƒØªØ§Ø¨Ø© Ø§Ù„ØµØ­ÙŠØ­Ø©</div></div>`;
    return;
  }

  // â”€â”€ 2. Ù„ÙƒÙ„ ØªØ·Ø§Ø¨Ù‚: Ø§Ø¬Ù„Ø¨ Ø³Ø¬Ù„Ø§Øª Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ù† Firestore â”€â”€
  const resultsHtml = await Promise.all(matches.map(async ({ teacher, student, groupName, groupIdx }) => {
    const tid = teacher.id;
    const groupSuffix = groupIdx >= 0 ? `_g${groupIdx}` : '_g0';

    let presentCount = 0, absentCount = 0, totalSessions = 0;
    try {
      const snap = await getDocs(
        query(collection(db, 'sessionAttendance'),
          where('teacherId', '==', tid + groupSuffix))
      );
      snap.forEach(d => {
        const data = d.data();
        const stuArr = data.students || [];
        const stuRec = stuArr.find(s => s.name?.trim().toLowerCase() === student.name?.trim().toLowerCase());
        if (stuRec !== undefined) {
          totalSessions++;
          if (stuRec.present) presentCount++;
          else absentCount++;
        }
      });
    } catch(e) {}

    // â”€â”€ 3. Ø§Ø¨Ø­Ø« ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± Ø¹Ù† Ø­Ø§Ù„Ø© Ø§Ù„Ø¯ÙØ¹ â”€â”€
    const ticketData = (() => {
      const _tks = window._allTicketsData || allTicketsData || [];
      const _norm = s => String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
      const _sortNorm = s => _norm(s).split(' ').sort().join(' ');
      const _t = _norm(student.name), _ts = _sortNorm(student.name);
      return _tks.find(tk => _norm(tk.name) === _t)
          || _tks.find(tk => _sortNorm(tk.name) === _ts)
          || _tks.find(tk => _norm(tk.name).includes(_t) || _t.includes(_norm(tk.name)))
          || undefined;
    })();

    const packLabel  = ticketData?.pack || student.pack || 'â€”';
    const noteLabel  = ticketData?.note || '';
    const paidAmt    = ticketData ? Number(ticketData.amount || 0) : null;
    const remaining  = ticketData ? Number(ticketData.remainingAmount || 0) : null;
    const isPaid     = ticketData ? (remaining === 0) : null;
    const receipt    = ticketData?.receipt || '';

    const payBadge = ticketData === undefined
      ? `<span class="cs-badge unpaid">â“ Ù„Ø§ ØªØ°ÙƒØ±Ø©</span>`
      : isPaid
        ? `<span class="cs-badge paid">âœ… Ù…Ø¯ÙÙˆØ¹ â€” ${paidAmt?.toLocaleString('ar-DZ')} Ø¯Ø¬</span>`
        : `<span class="cs-badge unpaid">â³ Ù…ØªØ¨Ù‚ÙŠ ${remaining?.toLocaleString('ar-DZ')} Ø¯Ø¬</span>`;

    const presentPct = totalSessions > 0 ? Math.round(presentCount / totalSessions * 100) : null;
    const barColor   = presentPct === null ? '#d1d5db' : presentPct >= 75 ? '#10B981' : presentPct >= 50 ? '#F59E0B' : '#EF4444';

    return `
      <div class="cs-result-card">
        <div class="cs-header">
          <div class="cs-avatar">${(student.name||'?')[0]}</div>
          <div style="flex:1">
            <div class="cs-name">${student.name}</div>
            <div class="cs-teacher">ðŸ‘¨â€ðŸ« ${teacher.name} &nbsp;Â·&nbsp; ðŸŽ“ ${teacher.spec || 'â€”'}</div>
          </div>
          <div style="font-size:11px;font-weight:700;color:var(--text-muted);background:var(--bg-2);padding:4px 10px;border-radius:8px">ðŸ”‘ ${receipt || 'â€”'}</div>
        </div>

        <div class="cs-stats">
          <div class="cs-stat">
            <div class="cs-stat-n" style="color:var(--success)">${presentCount}</div>
            <div class="cs-stat-l">âœ… Ø­ØµØµ Ø­Ø§Ø¶Ø±</div>
          </div>
          <div class="cs-stat">
            <div class="cs-stat-n" style="color:var(--danger)">${absentCount}</div>
            <div class="cs-stat-l">âŒ Ø­ØµØµ ØºØ§Ø¦Ø¨</div>
          </div>
          <div class="cs-stat">
            <div class="cs-stat-n" style="color:var(--primary)">${totalSessions}</div>
            <div class="cs-stat-l">ðŸ“‹ Ø­ØµØµ Ù…Ø³Ø¬Ù‘Ù„Ø©</div>
          </div>
          <div class="cs-stat">
            <div class="cs-stat-n" style="color:${barColor}">${presentPct !== null ? presentPct + '%' : 'â€”'}</div>
            <div class="cs-stat-l">ðŸ“ˆ Ù†Ø³Ø¨Ø© Ø§Ù„Ø­Ø¶ÙˆØ±</div>
          </div>
        </div>

        ${totalSessions > 0 ? `
        <div style="margin-bottom:14px">
          <div style="height:8px;border-radius:99px;background:#e5e7eb;overflow:hidden">
            <div style="height:100%;width:${presentPct}%;background:${barColor};border-radius:99px;transition:width 0.6s ease"></div>
          </div>
        </div>` : ''}

        <div class="cs-info-row">
          ${groupName !== 'â€”' ? `<span class="cs-badge group">ðŸ« ${groupName}</span>` : ''}
          ${packLabel !== 'â€”' ? `<span class="cs-badge pack">ðŸ“¦ ${packLabel}</span>` : ''}
          ${noteLabel ? `<span class="cs-badge note">ðŸŒ ${noteLabel}</span>` : ''}
          ${payBadge}
        </div>
      </div>`;
  }));

  container.innerHTML = `
    <div style="font-size:12px;font-weight:800;color:var(--text-muted);margin-bottom:12px">
      ðŸ”Ž ${matches.length} Ù†ØªÙŠØ¬Ø© Ù„Ù€ "<span style="color:var(--primary)">${rawVal.trim()}</span>"
    </div>
    ${resultsHtml.join('')}`;
};

// â”€â”€â”€ Load teachers list â”€â”€â”€
function loadTeachers() {
  // Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ù„Ø§ ÙŠØ­Ù…Ù„ÙˆÙ† Ù‚Ø§Ø¦Ù…Ø© Ø¨Ù‚ÙŠØ© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©
  if (isTeacherMode) return;
  onSnapshot(query(collection(db, 'teachers'), orderBy('createdAt', 'desc')), async snap => {
    allTeachers = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    window._allTeachersCache = allTeachers; // for finance salary dropdown
    window.allTeachers = allTeachers; // expose for SOV panel
    document.getElementById('nav-badge-teachers').textContent = allTeachers.length;
    document.getElementById('t-stat-total').textContent = allTeachers.length;
    // Count total students
    let totalStudents = 0;
    allTeachers.forEach(t => { totalStudents += (t.students || []).length; });
    document.getElementById('t-stat-students').textContent = totalStudents;
    // Today's label
    const todayName = AR_DAYS[new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Algiers'})).getDay()];
    const todayCount = allTeachers.filter(t => (t.days || []).includes(todayName)).length;
    document.getElementById('t-stat-today').textContent = todayCount;
    document.getElementById('t-today-label').textContent = `ðŸ“… Ø§Ù„ÙŠÙˆÙ…: ${todayName} â€” ${todayCount} Ø£Ø³ØªØ§Ø°`;
    renderTeachersGrid(allTeachers);
  });
}

// â”€â”€â”€ Render teachers grid â”€â”€â”€
function renderTeachersGrid(teachers) {
  const grid = document.getElementById('teachers-grid');
  if (!teachers.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)"><div style="font-size:48px;opacity:0.3;margin-bottom:10px">ðŸ‘¨â€ðŸ«</div><div style="font-weight:700">Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø£Ø³Ø§ØªØ°Ø© Ø¨Ø¹Ø¯</div></div>`;
    return;
  }
  const todayName = AR_DAYS[new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Algiers'})).getDay()];
  grid.innerHTML = '';
  teachers.forEach(t => {
    const card = document.createElement('div');
    card.className = 'teacher-card';
    const avatarHtml = t.photo
      ? `<img class="teacher-avatar" src="${t.photo}" alt="${t.name}">`
      : `<div class="teacher-avatar-placeholder">${(t.name || '?')[0]}</div>`;
    const daysHtml = (t.days || []).map(d =>
      `<span class="day-chip ${d === todayName ? 'today' : ''}">${d}</span>`
    ).join('');
    const students = t.students || [];
    card.innerHTML = `
      <div class="teacher-card-top">
        <div class="teacher-avatar-wrap">
          ${avatarHtml}
          ${(t.days || []).includes(todayName) ? '<div class="teacher-online-dot"></div>' : ''}
        </div>
        <div class="teacher-info">
          <div class="teacher-name">${t.name}</div>
          <div class="teacher-id">ðŸªª ${t.teacherId}</div>
          <div class="teacher-spec">${t.spec}</div>
        </div>
      </div>
      <div class="teacher-card-body">
        <div class="teacher-days-wrap">${daysHtml}</div>
        ${t.levels ? `<div class="teacher-levels">ðŸ“š ${t.levels}</div>` : ''}
        <div style="font-size:12px;color:var(--text-muted);font-weight:600">ðŸ‘¥ ${students.length} ØªÙ„Ù…ÙŠØ° Ù…Ø³Ø¬Ù‘Ù„</div>
      </div>
      <div class="teacher-card-footer">
        <button class="btn-sm-icon" onclick="openAttModal('${t.id}')">ðŸ“‹ Ø§Ù„Ø­Ø¶ÙˆØ±</button>
        <button class="btn-sm-icon" onclick="openTeacherEditModal('${t.id}')">âœï¸ ØªØ¹Ø¯ÙŠÙ„</button>
        <button class="btn-sm-icon" onclick="openChangeCredentialsModal('${t.id}','${(t.name||'').replace(/'/g,String.fromCharCode(39))}')">ðŸ” Ø¯Ø®ÙˆÙ„</button>
        <button class="btn-sm-icon danger" onclick="deleteTeacher('${t.id}','${t.name}')">ðŸ—‘ï¸</button>
      </div>`;
    grid.appendChild(card);
  });
}

// â”€â”€â”€ Delete teacher â”€â”€â”€
window.deleteTeacher = async (id, name) => {
  if (!(await EPUI.confirm(`âš ï¸ Ø­Ø°Ù Ø§Ù„Ø£Ø³ØªØ§Ø° "${name}" Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹ Ù…Ø¹ ÙƒÙ„ Ø¨ÙŠØ§Ù†Ø§ØªÙ‡ØŸ`, 'Ø­Ø°Ù Ø£Ø³ØªØ§Ø°', { danger: true }))) return;
  try {
    await deleteDoc(doc(db, 'teachers', id));
    await addLog('ðŸ—‘ï¸ Ø­Ø°Ù Ø£Ø³ØªØ§Ø°', `ØªÙ… Ø­Ø°Ù Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø° ${name}`, 'âŒ');
    showToast(`ðŸ—‘ï¸ ØªÙ… Ø­Ø°Ù Ø§Ù„Ø£Ø³ØªØ§Ø° ${name}`);
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ Edit teacher modal â”€â”€â”€
window.openTeacherEditModal = (id) => {
  const t = allTeachers.find(x => x.id === id);
  if (!t) return;
  document.getElementById('edit-teacher-id').value = id;
  document.getElementById('edit-t-name').value = t.name || '';
  document.getElementById('edit-t-spec').value = t.spec || '';
  document.getElementById('edit-t-levels').value = t.levels || '';
  setSelectedDays('edit-days-picker', t.days || []);
  populateGroupsList('edit-groups-list', t.groups || []);
  editTeacherPhotoBase64 = t.photo || null;
  const prev = document.getElementById('edit-photo-preview');
  if (t.photo) { prev.src = t.photo; prev.style.display = 'block'; }
  else prev.style.display = 'none';
  document.getElementById('teacher-edit-modal').classList.add('open');
};
window.closeTeacherEditModal = () => {
  document.getElementById('teacher-edit-modal').classList.remove('open');
  editTeacherPhotoBase64 = null;
};
window.saveTeacherEdit = async () => {
  const id = document.getElementById('edit-teacher-id').value;
  const name = document.getElementById('edit-t-name').value.trim();
  const spec = document.getElementById('edit-t-spec').value.trim();
  const levels = document.getElementById('edit-t-levels').value.trim();
  const days = getSelectedDays('edit-days-picker');
  const groups = collectGroups('edit-groups-list');
  if (!name || !spec || !days.length) { showToast('âŒ Ù…Ù„Ø¡ Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„ØªØ®ØµØµ ÙˆØ§Ù„Ø£ÙŠØ§Ù… Ù…Ø·Ù„ÙˆØ¨', true); return; }

  // â”€â”€ Ù…Ø²Ø§Ù…Ù†Ø© ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„Ø£ÙÙˆØ§Ø¬ Ù…Ø¹ Ù‚Ø§Ø¦Ù…Ø© students Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© â”€â”€
  const teacher = allTeachers.find(t => t.id === id);
  const existingStudents = teacher ? [...(teacher.students || [])] : [];

  // Ø¬Ù…Ø¹ ÙƒÙ„ Ø£Ø³Ù…Ø§Ø¡ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ù…Ù† Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø£ÙÙˆØ§Ø¬
  const allGroupStudentNames = new Set();
  groups.forEach(g => (g.students || []).forEach(s => allGroupStudentNames.add(s.trim().toLowerCase())));

  // Ø¥Ø¶Ø§ÙØ© Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„Ø¬Ø¯Ø¯ (Ù…Ù† Ø§Ù„Ø£ÙÙˆØ§Ø¬) Ø¥Ù„Ù‰ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© Ø¥Ø°Ø§ Ù…Ø§ ÙƒØ§Ù†ÙˆØ§ Ù…ÙˆØ¬ÙˆØ¯ÙŠÙ†
  const existingNames = new Set(existingStudents.map(s => s.name.trim().toLowerCase()));
  allGroupStudentNames.forEach(nameLC => {
    if (!existingNames.has(nameLC)) {
      // Ù†Ø¬ÙŠØ¨ Ø§Ù„Ø§Ø³Ù… Ø¨ØµÙŠØºØªÙ‡ Ø§Ù„Ø£ØµÙ„ÙŠØ© Ù…Ù† Ø§Ù„Ø£ÙÙˆØ§Ø¬
      let originalName = nameLC;
      groups.forEach(g => (g.students || []).forEach(s => {
        if (s.trim().toLowerCase() === nameLC) originalName = s.trim();
      }));
      existingStudents.push({
        id: 'gs_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
        name: originalName,
        present: false,
        marked: false,
        payStatus: 'unknown'
      });
    }
  });

  const updates = { name, spec, levels, days, groups, students: existingStudents };
  if (editTeacherPhotoBase64) updates.photo = editTeacherPhotoBase64;
  try {
    await updateDoc(doc(db, 'teachers', id), updates);
    await addLog('âœï¸ ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª', `ØªÙ… ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø° ${name}`, 'ðŸ“');
    showToast('âœ… ØªÙ… Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª');
    closeTeacherEditModal();
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ Attendance modal (admin view) â”€â”€â”€
window.openAttModal = async (teacherId) => {
  // Ù†Ù‚Ø±Ø£ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ù…Ù† Firestore Ù…Ø¨Ø§Ø´Ø±Ø© Ù„Ø¶Ù…Ø§Ù† Ø§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ Ø¢Ø®Ø± ØªØ­Ø¯ÙŠØ«
  let t;
  try {
    const freshSnap = await getDoc(doc(db, 'teachers', teacherId));
    if (freshSnap.exists()) {
      t = { id: freshSnap.id, ...freshSnap.data() };
      const cacheIdx = allTeachers.findIndex(x => x.id === teacherId);
      if (cacheIdx !== -1) allTeachers[cacheIdx] = t;
    }
  } catch(e) { /* fallback */ }
  if (!t) t = allTeachers.find(x => x.id === teacherId);
  if (!t) return;
  currentAttTeacherId = teacherId; window.currentAttTeacherId = currentAttTeacherId;
  // âœ… Ù†Ø­ØªÙØ¸ Ø¨ÙƒÙ„ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° ÙÙŠ Ù…ØªØºÙŠØ± Ù…Ø¤Ù‚Øª Ù„Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… Ù„Ø§Ø­Ù‚Ø§Ù‹
  const allStudentsOfTeacher = t.students ? [...t.students] : [];
  window._activeAttGroupIdx  = 'all';
  window._activeAttGroups    = t.groups || [];
  window._activeAttTeacherId = teacherId;
  _allRecordedSessions = {};
  _allRecordedSessionsByGroup = {};
  try {
    const sessSnap = await getDocs(query(
      collection(db, 'sessionAttendance'),
      where('teacherId', '>=', teacherId + '_g'),
      where('teacherId', '<=', teacherId + '_gï£¿')
    ));
    sessSnap.forEach(d => {
      const data = d.data();
      if (!data.sessionNum) return;
      const gStr = String(data.teacherId || '');
      const gi = parseInt((gStr.match(/_g(\d+)$/) || [0,0])[1]);
      if (!_allRecordedSessionsByGroup[gi]) _allRecordedSessionsByGroup[gi] = {};
      _allRecordedSessionsByGroup[gi][data.sessionNum] = data;
      if (gi === 0) _allRecordedSessions[data.sessionNum] = data;
    });
  } catch(e) {}
  // Header
  const avatarWrap = document.getElementById('att-modal-avatar-wrap');
  avatarWrap.innerHTML = t.photo
    ? `<img class="att-modal-avatar" src="${t.photo}" alt="${t.name}">`
    : `<div class="att-modal-avatar-placeholder">${(t.name||'?')[0]}</div>`;
  document.getElementById('att-modal-teacher-name').textContent = t.name;
  const _dzNow = new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Algiers'}));
  const todayLabel = `Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± â€” ${AR_DAYS[_dzNow.getDay()]} ${_dzNow.toLocaleDateString('ar-DZ')}`;
  document.getElementById('att-modal-date-label').textContent = todayLabel;

  // ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©
  const gi0Sessions = _allRecordedSessionsByGroup[0] || {};
  let currentSessionNum = 13;
  for (let i = 1; i <= 12; i++) { if (!gi0Sessions[i]) { currentSessionNum = i; break; } }
  const currentRecordedSession = currentSessionNum <= 12 ? gi0Sessions[currentSessionNum] : null;

  // â”€â”€ Ø¨Ø§Ù†Ø± Ø­Ø§Ù„Ø© Ø§Ù„Ø­ØµØ© â”€â”€
  const bannerEl = document.getElementById('att-session-status-banner');
  if (bannerEl) {
    bannerEl.style.display = 'block';
    bannerEl.style.marginTop = '8px';
    bannerEl.style.padding = '12px 16px';
    bannerEl.style.borderRadius = '14px';
    bannerEl.style.fontSize = '13px';
    bannerEl.style.fontWeight = '700';
    bannerEl.style.lineHeight = '1.6';
    if (currentSessionNum > 12) {
      bannerEl.style.background = 'var(--success-soft)';
      bannerEl.style.border = '1px solid rgba(16,185,129,0.25)';
      bannerEl.style.color = '#059669';
      bannerEl.innerHTML = `âœ… Ø£ÙƒÙ…Ù„ Ø§Ù„Ø£Ø³ØªØ§Ø° <strong>${t.name}</strong> Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù€ 12 Ø­ØµØ© â€” ÙŠÙ…ÙƒÙ†Ùƒ ØªØ¹Ø¯ÙŠÙ„ Ø£ÙŠ Ø­ØµØ© Ù…Ù† "ØªØ¹Ø¯ÙŠÙ„ Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø©"`;
    } else if (currentRecordedSession) {
      const absentList = (currentRecordedSession.students || []).filter(s => !s.present);
      const presentCount = (currentRecordedSession.students || []).filter(s => s.present).length;
      const totalCount = (currentRecordedSession.students || []).length;
      bannerEl.style.background = 'rgba(124,58,237,0.06)';
      bannerEl.style.border = '1px solid var(--border-2)';
      bannerEl.style.color = 'var(--text-2)';
      bannerEl.innerHTML = `ðŸ“‹ Ø§Ù„Ø­ØµØ© <strong>${currentSessionNum}</strong> â€” Ø³Ø¬Ù‘Ù„Ù‡Ø§ Ø§Ù„Ø£Ø³ØªØ§Ø° âœ… &nbsp;|&nbsp; <span style="color:var(--success);font-weight:900">${presentCount} Ø­Ø§Ø¶Ø±</span> &nbsp;/&nbsp; <span style="color:var(--danger);font-weight:900">${absentList.length} ØºØ§Ø¦Ø¨</span> Ù…Ù† ${totalCount} ØªÙ„Ù…ÙŠØ°` + (absentList.length > 0 ? `<br><span style="font-size:11px;color:var(--text-muted);margin-top:4px;display:block">ðŸ‘‡ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ØºØ§Ø¦Ø¨ÙˆÙ† Ø£Ø¯Ù†Ø§Ù‡ â€” Ù„Ù„ØªØ¹Ø¯ÙŠÙ„ Ø§Ø¶ØºØ· "ØªØ¹Ø¯ÙŠÙ„ Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø©"</span>` : '');
    } else {
      bannerEl.style.background = 'rgba(245,158,11,0.08)';
      bannerEl.style.border = '1px solid rgba(245,158,11,0.3)';
      bannerEl.style.color = '#92400e';
      bannerEl.innerHTML = `â³ Ø§Ù„Ø­ØµØ© <strong>${currentSessionNum}</strong> â€” Ù„Ù… ÙŠÙØ³Ø¬ÙÙ‘Ù„Ù‡Ø§ Ø§Ù„Ø£Ø³ØªØ§Ø° Ø¨Ø¹Ø¯<br><span style="font-size:11px;color:var(--primary);margin-top:4px;display:block">âœï¸ Ø¨Ø¥Ù…ÙƒØ§Ù†Ùƒ ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ø¨Ø§Ø´Ø±Ø©Ù‹ Ù…Ù† Ø´Ø¨ÙƒØ© Ø§Ù„Ø­ØµØµ Ø£Ø¯Ù†Ø§Ù‡</span>`;
    }
  }

  // â”€â”€ ØªØ­Ø¯ÙŠØ¯ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„Ù…Ø¹Ø±ÙˆØ¶Ø© â”€â”€
  // Ø¥Ø°Ø§ Ø³Ø¬Ù‘Ù„ Ø§Ù„Ø£Ø³ØªØ§Ø° Ø§Ù„Ø­ØµØ© â†’ Ù†Ø¹Ø±Ø¶ Ø§Ù„ØºØ§Ø¦Ø¨ÙŠÙ† ÙÙ‚Ø·
  // Ø¥Ø°Ø§ Ù„Ù… ÙŠÙØ³Ø¬Ù‘Ù„ Ø¨Ø¹Ø¯ â†’ Ù†Ø¹Ø±Ø¶ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© ÙƒØ§Ù…Ù„Ø© (ÙˆØ¶Ø¹ Ø¹Ø±Ø¶)
  let studentsToShow = [];
  if (currentRecordedSession) {
    studentsToShow = (currentRecordedSession.students || [])
      .filter(s => !s.present)
      .map(s => {
        const full = allStudentsOfTeacher.find(x =>
          x.id === s.id || x.name.trim().toLowerCase() === s.name.trim().toLowerCase()
        );
        return full ? { ...full, present: false, marked: true } : { ...s, present: false, marked: true };
      });
  } else {
    studentsToShow = allStudentsOfTeacher.map(s => ({ ...s, marked: false }));
  }
  currentAttStudents = studentsToShow; window.currentAttStudents = currentAttStudents;

  // â”€â”€ Ø¨Ù†Ø§Ø¡ ØªØ¨ÙˆÙŠØ¨Ø§Øª Ø§Ù„Ø£ÙÙˆØ§Ø¬ â”€â”€
  const groups = t.groups || [];
  const tabsWrap = document.getElementById('att-groups-tabs-wrap');
  const tabsEl = document.getElementById('att-groups-tabs');
  const groupHeader = document.getElementById('att-group-header');
  tabsEl.innerHTML = '';

  if (groups.length > 0) {
    tabsWrap.style.display = 'block';
    const allTab = document.createElement('button');
    allTab.className = 'att-group-tab active';
    allTab.dataset.gidx = 'all';
    allTab.innerHTML = `ðŸ« Ø§Ù„ÙƒÙ„ <span class="g-count">${studentsToShow.length}</span>`;
    allTab.onclick = () => switchAttGroupTab('all', t, groups);
    tabsEl.appendChild(allTab);
    groups.forEach((g, idx) => {
      const tab = document.createElement('button');
      tab.className = 'att-group-tab';
      tab.dataset.gidx = idx;
      tab.innerHTML = `ðŸ« ${g.name} <span class="g-count">${(g.students||[]).length}</span>`;
      tab.onclick = () => switchAttGroupTab(idx, t, groups);
      tabsEl.appendChild(tab);
    });
    groupHeader.style.display = 'none';
  } else {
    tabsWrap.style.display = 'none';
  }

  renderAttStudents(currentAttStudents, '');
  updateAttSummary(currentAttStudents);

  // âœ… ØªÙ‡ÙŠØ¦Ø© ÙÙ„ØªØ± Ø§Ù„Ø¯ÙØ¹
  window._adminPayFilter = 'all';
  document.querySelectorAll('#admin-pay-filter-bar .pay-filter-btn').forEach((b,i) => {
    b.classList.remove('active','active-green','active-red');
    if (i===0) b.classList.add('active');
  });
  adminApplyPayFilter();

  // âœ… ØªØ­Ù…ÙŠÙ„ Ø­Ø§Ù„Ø© Ø§Ù„Ù‚ÙÙ„ ÙˆØ§Ù„ÙØªØ­ Ø§Ù„ÙŠØ¯ÙˆÙŠ Ù…Ù† Firestore Ø«Ù… Ø±Ø³Ù… Ø§Ù„Ø´Ø¨ÙƒØ©
  (async () => {
    try {
      const tDoc = await getDoc(doc(db, 'teachers', t.id));
      if (tDoc.exists()) {
        const locked = tDoc.data().lockedSessions || {};
        const opened = tDoc.data().openedSessions || {};
        if (!window._lockedSessions) window._lockedSessions = {};
        if (!window._openedSessions) window._openedSessions = {};
        // Ø¨Ù†Ø§Ø¡ cache: key = tid_gi, val = { sessionNum: true }
        const groups = t.groups || [];
        groups.forEach((_, gi) => {
          window._lockedSessions[t.id + '_' + gi] = {};
          window._openedSessions[t.id + '_' + gi] = {};
          Object.entries(locked).forEach(([k, v]) => {
            const [gStr, sStr] = k.split('_');
            if (parseInt(gStr) === gi && v === true)
              window._lockedSessions[t.id + '_' + gi][parseInt(sStr)] = true;
          });
          Object.entries(opened).forEach(([k, v]) => {
            const [gStr, sStr] = k.split('_');
            if (parseInt(gStr) === gi && v === true)
              window._openedSessions[t.id + '_' + gi][parseInt(sStr)] = true;
          });
        });
      }
    } catch(e) { console.warn('lock load error', e); }
    renderAdminAttGroupsGrid(t);
  })();

  document.getElementById('att-modal').classList.add('open');
};
window.closeAttModal = () => {
  document.getElementById('att-modal').classList.remove('open');
  currentAttTeacherId = null; window.currentAttTeacherId = null;
};

// â”€â”€â”€ Ø±Ø³Ù… Ø´Ø¨ÙƒØ© Ø§Ù„Ø£ÙÙˆØ§Ø¬ + Ø§Ù„Ù€ 12 Ø­ØµØ© Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† Ø¯Ø§Ø®Ù„ att-modal â”€â”€â”€
function renderAdminAttGroupsGrid(teacher) {
  const container = document.getElementById('admin-att-groups-grid');
  if (!container) return;
  const groups = teacher.groups || [];
  const teacherDays = teacher.days || [];
  const tid = teacher.id;

  if (!groups.length) {
    // Ù„Ø§ Ø£ÙÙˆØ§Ø¬ â€” Ø´Ø¨ÙƒØ© ÙˆØ§Ø­Ø¯Ø©
    container.innerHTML = buildSessionGridHtml(tid, 0, { name: '', days: teacherDays, students: teacher.students || [] }, teacherDays);
    return;
  }

  // ØªØ¨ÙˆÙŠØ¨Ø§Øª Ø§Ù„Ø£ÙÙˆØ§Ø¬ + Ø´Ø¨ÙƒØ© Ù„ÙƒÙ„ ÙÙˆØ¬
  const tabsHtml = groups.map((g, i) =>
    `<button onclick="adminSwitchAttGroup(${i})" id="admin-gtab-${i}"
      style="padding:7px 16px;border-radius:99px;border:2px solid ${i===0?'var(--primary)':'var(--border-2)'};
      background:${i===0?'linear-gradient(135deg,var(--primary),#9333EA)':'white'};
      color:${i===0?'white':'var(--text-2)'};font-size:12px;font-weight:800;cursor:pointer;
      font-family:'Tajawal',sans-serif;transition:all 0.2s;white-space:nowrap;flex-shrink:0">
      ðŸ« ${g.name}
      <span style="font-size:10px;opacity:0.75">(${(g.students||[]).length})</span>
    </button>`
  ).join('');

  const gridsHtml = groups.map((g, i) =>
    `<div id="admin-gp-${i}" style="display:${i===0?'block':'none'}">
      ${buildSessionGridHtml(tid, i, g, teacherDays)}
    </div>`
  ).join('');

  container.innerHTML = `
    <div style="font-size:12px;font-weight:800;color:var(--text-muted);margin-bottom:8px">ðŸ“‹ Ø´Ø¨ÙƒØ© Ø§Ù„Ø­ØµØµ â€” Ø§Ø¶ØºØ· Ø¹Ù„Ù‰ Ø£ÙŠ Ø­ØµØ© Ù„ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ±</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${tabsHtml}</div>
    ${gridsHtml}`;

  window.adminSwitchAttGroup = (gi) => {
    groups.forEach((_,i) => {
      const p = document.getElementById(`admin-gp-${i}`);
      const t = document.getElementById(`admin-gtab-${i}`);
      if (p) p.style.display = i===gi?'block':'none';
      if (t) {
        t.style.background = i===gi?'linear-gradient(135deg,var(--primary),#9333EA)':'white';
        t.style.color = i===gi?'white':'var(--text-2)';
        t.style.borderColor = i===gi?'var(--primary)':'var(--border-2)';
      }
    });
  };
}

function buildSessionGridHtml(tid, gi, group, teacherDays) {
  const gDays = (group.days && group.days.length) ? group.days : teacherDays;
  const sessions = [];
  for (let i = 0; i < 12; i++) sessions.push({ num: i+1, day: gDays[i % (gDays.length||1)] || 'â€”' });

  // â”€â”€ Ù‚Ø±Ø§Ø¡Ø© Ø­Ø§Ù„Ø© Ø§Ù„Ù‚ÙÙ„ ÙˆØ­Ø§Ù„Ø© Ø§Ù„ÙØªØ­ Ø§Ù„ÙŠØ¯ÙˆÙŠ Ù…Ù† Firestore cache â”€â”€
  const lockedSessions = (window._lockedSessions || {})[tid + '_' + gi] || {};
  const openedSessions = (window._openedSessions || {})[tid + '_' + gi] || {};

  const sessionCards = sessions.map(s => {
    const rec = (_allRecordedSessionsByGroup[gi] || {})[s.num];
    const isDone = !!rec;
    const isLocked = !!lockedSessions[s.num];
    const isManuallyOpened = !!openedSessions[s.num];
    const pres = isDone ? (rec.students||[]).filter(x=>x.present).length : 0;
    const tot  = isDone ? (rec.students||[]).length : 0;
    let bg, clickFn;
    if (isLocked) {
      bg = 'background:rgba(107,114,128,0.08);border-color:rgba(107,114,128,0.3);opacity:0.7';
      clickFn = '';
    } else if (isDone) {
      bg = 'background:linear-gradient(135deg,rgba(16,185,129,0.12),rgba(16,185,129,0.06));border-color:rgba(16,185,129,0.35)';
      clickFn = `editSession_g(${s.num},${gi})`;
    } else if (isManuallyOpened) {
      bg = 'background:linear-gradient(135deg,rgba(59,130,246,0.12),rgba(59,130,246,0.06));border-color:rgba(59,130,246,0.4)';
      clickFn = `adminOpenSession(${s.num},${gi})`;
    } else {
      bg = 'background:white;border-color:var(--border-2)';
      clickFn = `adminOpenSession(${s.num},${gi})`;
    }
    const lockBtnHtml = isLocked
      ? `<button class="admin-session-lock-btn unlock" onclick="event.stopPropagation();adminToggleSessionLock('${tid}',${gi},${s.num},false)" style="margin-top:6px">ðŸ”“ ÙØªØ­</button>`
      : `<button class="admin-session-lock-btn lock" onclick="event.stopPropagation();adminToggleSessionLock('${tid}',${gi},${s.num},true)" style="margin-top:6px">ðŸ”’ Ù‚ÙÙ„</button>`;
    // â”€â”€ Ø²Ø± ÙØªØ­/Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„Ø­ØµØ© ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù„Ù„Ø£Ø³ØªØ§Ø° (Ù…Ø³ØªÙ‚Ù„ Ø¹Ù† Ù‚ÙÙ„ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† Ø£Ø¹Ù„Ø§Ù‡) â”€â”€
    const teacherOpenBtnHtml = (!isLocked && !isDone)
      ? (isManuallyOpened
          ? `<button class="admin-session-lock-btn unlock" onclick="event.stopPropagation();adminToggleSessionOpenForTeacher('${tid}',${gi},${s.num},false)" style="margin-top:4px;background:rgba(59,130,246,0.12);color:#2563EB">ðŸ”µ Ù…ÙØªÙˆØ­Ø© â€” Ø¥Ù„ØºØ§Ø¡</button>`
          : `<button class="admin-session-lock-btn" onclick="event.stopPropagation();adminToggleSessionOpenForTeacher('${tid}',${gi},${s.num},true)" style="margin-top:4px;background:rgba(59,130,246,0.08);color:#2563EB;border:1px dashed rgba(59,130,246,0.4)">ðŸ”“ ÙØªØ­ Ù„Ù„Ø£Ø³ØªØ§Ø°</button>`)
      : '';
    return `<div onclick="${isLocked ? '' : clickFn}" style="padding:10px 8px;border-radius:12px;border:1.5px solid;${bg};cursor:${isLocked?'default':'pointer'};text-align:center;transition:all 0.2s;min-width:0;position:relative"
        ${isLocked ? '' : "onmouseover=\"this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 12px rgba(124,58,237,0.15)'\""}
        ${isLocked ? '' : "onmouseout=\"this.style.transform='';this.style.boxShadow=''\""}>
      <div style="font-size:11px;font-weight:900;color:var(--text)">${isLocked?'ðŸ”’':(isManuallyOpened?'ðŸ”µ':'')} Ø­ØµØ© ${s.num}</div>
      <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${s.day}</div>
      ${isDone
        ? `<div style="margin-top:5px;font-size:10px;font-weight:800;color:#059669">âœ… ${pres}/${tot}</div>
           ${isLocked ? '' : '<div style="font-size:9px;color:var(--text-muted)">ØªØ¹Ø¯ÙŠÙ„ âœï¸</div>'}`
        : `<div style="margin-top:5px;font-size:18px;opacity:0.3">${isLocked?'â€”':'+'}</div>
           ${isManuallyOpened && !isLocked ? '<div style="font-size:9px;color:#2563EB;font-weight:800;margin-top:2px">Ù…ÙØªÙˆØ­Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù„Ù„Ø£Ø³ØªØ§Ø°</div>' : ''}`}
      ${lockBtnHtml}
      ${teacherOpenBtnHtml}
    </div>`;
  }).join('');

  // â”€â”€ Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª Ø§Ù„ÙÙˆØ¬ (Ø­Ø¶ÙˆØ± ØªØ±Ø§ÙƒÙ…ÙŠ Ø¹Ø¨Ø± ÙƒÙ„ Ø§Ù„Ø­ØµØµ) â”€â”€
  const allGroupSessions = _allRecordedSessionsByGroup[gi] || {};
  let totalPresent = 0, totalAbsent = 0, totalLate = 0, recordedCount = 0;
  Object.values(allGroupSessions).forEach(sess => {
    if (!sess || !sess.students) return;
    recordedCount++;
    sess.students.forEach(st => {
      if (st.late) { totalLate++; totalPresent++; }
      else if (st.present) totalPresent++;
      else totalAbsent++;
    });
  });
  const totalStudents = (group.students||[]).length || (Object.values(allGroupSessions)[0]?.students?.length || 0);
  const totalExpectedAttendance = totalStudents * recordedCount;
  const attPct = totalExpectedAttendance > 0 ? Math.round((totalPresent / totalExpectedAttendance) * 100) : null;
  const statsHtml = recordedCount > 0 ? `
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:8px 12px;background:var(--bg);border-radius:10px;border:1px solid var(--border);margin-bottom:8px;font-size:12px;font-weight:800">
      <span style="color:var(--text-muted)">ðŸ“Š ØªØ±Ø§ÙƒÙ…ÙŠ (${recordedCount} Ø­ØµØ©):</span>
      <span style="color:var(--success)">âœ… ${totalPresent} Ø­Ø¶Ø±</span>
      <span style="color:var(--danger)">âŒ ${totalAbsent} ØºØ§Ø¦Ø¨</span>
      <span style="color:#F59E0B">â± ${totalLate} Ù…ØªØ£Ø®Ø±</span>
      ${attPct !== null ? `<span style="color:var(--primary);margin-right:auto">Ù†Ø³Ø¨Ø©: ${attPct}%</span>` : ''}
    </div>` : '';

  const groupLabel = group.name ? `<div style="font-size:12px;font-weight:800;color:var(--text-2);margin-bottom:8px;padding:6px 12px;background:var(--primary-light);border-radius:8px;border:1px solid var(--border-2)">ðŸ« ${group.name} â€” ${(group.students||[]).length} ØªÙ„Ù…ÙŠØ° â€” ðŸ“… ${(group.days||teacherDays).join('ØŒ ')}</div>` : '';

  return `${groupLabel}${statsHtml}<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${sessionCards}</div>`;
}

// â”€â”€â”€ Ù‚ÙÙ„/ÙØªØ­ Ø­ØµØ© â”€â”€â”€
window.adminToggleSessionLock = async (tid, gi, sessionNum, lock) => {
  try {
    const key = `lockedSessions.${gi}_${sessionNum}`;
    const updateData = {};
    // Ù†Ù‚Ø±Ø£ Ø§Ù„Ù€ locked sessions Ø§Ù„Ø­Ø§Ù„ÙŠØ© Ø«Ù… Ù†Ø¹Ø¯Ù‘Ù„Ù‡Ø§ ÙƒÙ€ object ÙƒØ§Ù…Ù„
    const snap = await getDoc(doc(db, 'teachers', tid));
    const existing = snap.exists() ? (snap.data().lockedSessions || {}) : {};
    const lockKey = gi + '_' + sessionNum;
    if (lock) existing[lockKey] = true;
    else delete existing[lockKey];
    await updateDoc(doc(db, 'teachers', tid), { lockedSessions: existing });
    // ØªØ­Ø¯ÙŠØ« cache
    if (!window._lockedSessions) window._lockedSessions = {};
    const cacheKey = tid + '_' + gi;
    if (!window._lockedSessions[cacheKey]) window._lockedSessions[cacheKey] = {};
    if (lock) window._lockedSessions[cacheKey][sessionNum] = true;
    else delete window._lockedSessions[cacheKey][sessionNum];
    // Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ø§Ù„Ø´Ø¨ÙƒØ©
    const teacher = allTeachers.find(x => x.id === tid);
    if (teacher) renderAdminAttGroupsGrid(teacher);
    showToast(lock ? `ðŸ”’ ØªÙ… Ù‚ÙÙ„ Ø§Ù„Ø­ØµØ© ${sessionNum}` : `ðŸ”“ ØªÙ… ÙØªØ­ Ø§Ù„Ø­ØµØ© ${sessionNum}`);
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ ÙØªØ­/Ø¥Ù„ØºØ§Ø¡ ÙØªØ­ Ø­ØµØ© ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù„Ù„Ø£Ø³ØªØ§Ø° (Ø¨ØºØ¶ Ø§Ù„Ù†Ø¸Ø± Ø¹Ù† ÙŠÙˆÙ…Ù‡Ø§ Ø£Ùˆ Ù†Ø§ÙØ°ØªÙ‡Ø§ Ø§Ù„Ø²Ù…Ù†ÙŠØ©) â”€â”€â”€
// Ù…Ø³ØªÙ‚Ù„ ØªÙ…Ø§Ù…Ø§Ù‹ Ø¹Ù† adminToggleSessionLock Ø£Ø¹Ù„Ø§Ù‡:
// - Ø§Ù„Ù‚ÙÙ„ (lockedSessions) = ÙŠÙ…Ù†Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø° Ù…Ù† Ø§Ù„ÙˆØµÙˆÙ„ Ù„Ù„Ø­ØµØ© Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹
// - Ø§Ù„ÙØªØ­ Ø§Ù„ÙŠØ¯ÙˆÙŠ (openedSessions) = ÙŠØ³Ù…Ø­ Ù„Ù„Ø£Ø³ØªØ§Ø° Ø¨ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­ØµØ© Ø­ØªÙ‰ Ù„Ùˆ Ù„Ù… ÙŠØ­Ù† ÙŠÙˆÙ…Ù‡Ø§/ÙˆÙ‚ØªÙ‡Ø§ Ø§Ù„Ø·Ø¨ÙŠØ¹ÙŠ
window.adminToggleSessionOpenForTeacher = async (tid, gi, sessionNum, open) => {
  try {
    const snap = await getDoc(doc(db, 'teachers', tid));
    const existing = snap.exists() ? (snap.data().openedSessions || {}) : {};
    const openKey = gi + '_' + sessionNum;
    if (open) existing[openKey] = true;
    else delete existing[openKey];
    await updateDoc(doc(db, 'teachers', tid), { openedSessions: existing });
    // ØªØ­Ø¯ÙŠØ« cache
    if (!window._openedSessions) window._openedSessions = {};
    const cacheKey = tid + '_' + gi;
    if (!window._openedSessions[cacheKey]) window._openedSessions[cacheKey] = {};
    if (open) window._openedSessions[cacheKey][sessionNum] = true;
    else delete window._openedSessions[cacheKey][sessionNum];
    // Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ø§Ù„Ø´Ø¨ÙƒØ©
    const teacher = allTeachers.find(x => x.id === tid);
    if (teacher) renderAdminAttGroupsGrid(teacher);
    showToast(open ? `ðŸ”“ ØªÙ… ÙØªØ­ Ø§Ù„Ø­ØµØ© ${sessionNum} Ù„Ù„Ø£Ø³ØªØ§Ø°` : `ØªÙ… Ø¥Ù„ØºØ§Ø¡ Ø§Ù„ÙØªØ­ Ø§Ù„ÙŠØ¯ÙˆÙŠ Ù„Ù„Ø­ØµØ© ${sessionNum}`);
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ ÙØªØ­ Ø­ØµØ© Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† Ù…Ø¨Ø§Ø´Ø±Ø© Ù…Ù† att-modal â”€â”€â”€
window.adminOpenSession = (sessionNum, gi) => {
  // ØªØ¹ÙŠÙŠÙ† currentAttTeacherId Ùˆ group index Ù‚Ø¨Ù„ ÙØªØ­ Ø§Ù„Ù€ modal
  window._activeAttGroupIdx = gi;
  window._currentGroupIdx   = gi;

  // âœ… Ø¥ØµÙ„Ø§Ø­ Ø±Ø¦ÙŠØ³ÙŠ: ØªØ­Ù…ÙŠÙ„ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù…Ø®ØªØ§Ø± ÙÙŠ currentAttStudents
  // Ø­ØªÙ‰ ÙŠØ¹Ø±Ø¶ openSession_g Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ØµØ­ÙŠØ­Ø©
  const teacherData = allTeachers.find(x => x.id === currentAttTeacherId);
  if (teacherData) {
    const allStuds  = teacherData.students || [];
    const groupData = (teacherData.groups || [])[gi];
    if (groupData && (groupData.students || []).length > 0) {
      const groupNames = new Set(groupData.students.map(s => s.trim().toLowerCase()));
      currentAttStudents = allStuds.filter(s => groupNames.has(s.name.trim().toLowerCase()));
    } else {
      currentAttStudents = [...allStuds];
    }
    window.currentAttStudents = currentAttStudents;
    // Ù…Ø²Ø§Ù…Ù†Ø© _activeAttGroups Ù„Ø¯ÙˆØ§Ù„ Ø§Ù„Ø­ÙØ¸
    window._activeAttGroups = teacherData.groups || [];
  }

  openSession_g(sessionNum, gi);
};

// â”€â”€â”€ ØªØ¨Ø¯ÙŠÙ„ ØªØ¨ÙˆÙŠØ¨ Ø§Ù„ÙÙˆØ¬ ÙÙŠ modal Ø§Ù„Ø­Ø¶ÙˆØ± â”€â”€â”€
window.switchAttGroupTab = (gidx, teacher, groups) => {
  // ØªØªØ¨Ø¹ Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø· Ø­Ø§Ù„ÙŠØ§Ù‹
  window._activeAttGroupIdx    = gidx;
  window._activeAttGroups      = groups;
  window._activeAttTeacherId   = teacher ? teacher.id : currentAttTeacherId;

  // ØªØ­Ø¯ÙŠØ« active
  document.querySelectorAll('.att-group-tab').forEach(t => t.classList.remove('active'));
  const activeTab = document.querySelector(`.att-group-tab[data-gidx="${gidx}"]`);
  if (activeTab) activeTab.classList.add('active');

  const groupHeader = document.getElementById('att-group-header');

  if (gidx === 'all') {
    groupHeader.style.display = 'none';
    // Ø¹Ø±Ø¶ ÙƒÙ„ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°
    renderAttStudents(currentAttStudents, '');
    updateAttSummary(currentAttStudents);
    return;
  }

  const g = groups[gidx];
  if (!g) return;

  // ØªØ­Ø¯ÙŠØ« header Ø§Ù„ÙÙˆØ¬
  groupHeader.style.display = 'flex';
  document.getElementById('att-group-header-name').textContent = `ÙÙˆØ¬: ${g.name}`;
  const days = (g.days || []).join('ØŒ ');
  document.getElementById('att-group-header-meta').textContent = `ðŸ“… ${days || 'ÙŠÙˆÙ…ÙŠØ§Ù‹'} â€” ðŸ‘¥ ${(g.students||[]).length} ØªÙ„Ù…ÙŠØ°`;

  // ØªØµÙÙŠØ© Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø­Ø³Ø¨ Ø£Ø³Ù…Ø§Ø¡ Ø§Ù„ÙÙˆØ¬
  const groupStudentNames = new Set((g.students || []).map(s => s.trim().toLowerCase()));
  const filtered = currentAttStudents.filter(s =>
    groupStudentNames.has(s.name.trim().toLowerCase())
  );

  // Ø¥Ø°Ø§ Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªØ·Ø§Ø¨Ù‚ØŒ Ù†Ø¯Ù…Ø¬ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ ÙÙŠ currentAttStudents Ù„ØªØ¬Ù†Ø¨ Ø§Ù„Ø§Ø®ØªÙØ§Ø¡ Ø§Ù„Ù…Ø¤Ù‚Øª
  if (filtered.length === 0 && g.students && g.students.length > 0) {
    // Ø¨Ù†Ø§Ø¡ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„Ø¬Ø¯Ø¯ Ø§Ù„ØºØ§Ø¦Ø¨ÙŠÙ† Ø¹Ù† currentAttStudents ÙˆØ¥Ø¶Ø§ÙØªÙ‡Ù…
    const newStudents = [];
    g.students.forEach((name, idx) => {
      const existing = currentAttStudents.find(s => s.name.trim().toLowerCase() === name.trim().toLowerCase());
      if (!existing) {
        newStudents.push({ id: `g${gidx}_${idx}_${Date.now()}`, name, present: false, marked: false, payStatus: 'unknown' });
      }
    });
    if (newStudents.length > 0) {
      currentAttStudents.push(...newStudents);
      // Ø­ÙØ¸ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ù…Ø­Ø¯Ø«Ø© ÙÙŠ Firestore
      _suppressSnapshot = true;
      setDoc(doc(db, 'teachers', currentAttTeacherId), { students: currentAttStudents }, { merge: true })
        .catch(e => showToast('Ø®Ø·Ø£: ' + e.message, true))
        .finally(() => { setTimeout(() => { _suppressSnapshot = false; }, 1500); });
    }
    // Ø§Ù„Ø¢Ù† Ù†ÙØµÙÙ‘ÙŠ Ù…Ø¬Ø¯Ø¯Ø§Ù‹ Ù…Ù† currentAttStudents Ø§Ù„Ù…Ø­Ø¯Ø«Ø©
    const groupStudentNames2 = new Set((g.students || []).map(s => s.trim().toLowerCase()));
    const filtered2 = currentAttStudents.filter(s => groupStudentNames2.has(s.name.trim().toLowerCase()));
    renderAttStudents(filtered2, '');
    updateAttSummary(filtered2);
  } else {
    renderAttStudents(filtered, '');
    updateAttSummary(filtered);
  }
};

function getStudentSourceInfo(s) {
  const ticket = (allTicketsData || []).find(t =>
    (s.receipt && t.receipt === s.receipt) ||
    matchNames(t.name, s.name)
  );

  const sheetEntry = (window._lastSheetRows || []).find(r => {
    const fn = String(r['Ø§Ù„Ø§Ø³Ù…'] || "").trim();
    const ln = String(r['Ø§Ù„Ù„Ù‚Ø¨'] || "").trim();
    const full = [fn, ln].filter(Boolean).join(" ");
    return matchNames(full, s.name) || matchNames(fn, s.name);
  });

  let source = "manual";
  if (ticket) source = "ticket";
  if (sheetEntry) source = "sheet";

  let pack = "";
  if (ticket && ticket.pack) pack = ticket.pack;
  else if (sheetEntry) {
    const pk = ["Ø§Ù„Ø¨Ø§Ù‚Ø©", "Ù†ÙˆØ¹ Ø§Ù„Ø¨Ø±Ù†Ø§Ù…Ø¬", "Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©", "pack"].find(k => sheetEntry[k]);
    if (pk) pack = String(sheetEntry[pk]).trim();
  }

  return { source, pack };
}

function renderAttStudents(students, filter) {
  const list = document.getElementById('att-students-list');
  if (!list) return;
  const filtered = filter ? students.filter(s => s.name.includes(filter)) : students;

  if (!filtered.length) {
    list.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13px">
      ${filter ? 'Ù„Ù… ÙŠØªÙ… Ø§Ù„Ø¹Ø«ÙˆØ± Ø¹Ù„Ù‰ Ù†ØªØ§Ø¦Ø¬' : 'Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° Ø¨Ø¹Ø¯ â€” Ø£Ø¶Ù ØªÙ„Ù…ÙŠØ°Ø§Ù‹ Ø£Ø¯Ù†Ø§Ù‡'}
    </div>`;
    return;
  }

  list.innerHTML = '';
  filtered.forEach(s => {
    const { ps: payStatus, rc: receipt } = getLivePayStatus(s);
    const { source, pack } = getStudentSourceInfo(s);

    const badgeHtml =
      payStatus === 'paid'   ? `<span class="pay-badge paid">âœ… Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
      payStatus === 'unpaid' ? `<span class="pay-badge unpaid">â³ ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
                               `<span class="pay-badge unknown">â€” Ù„Ø§ ØªØ°ÙƒØ±Ø©</span>`;

    const receiptHtml = receipt
      ? `<span style="font-size:10px;font-family:monospace;color:var(--primary);background:var(--primary-light);padding:2px 7px;border-radius:6px;flex-shrink:0">${receipt}</span>`
      : '';

    // Ø¨Ø§Ø¯Ø¬ Ø§Ù„Ù…ØµØ¯Ø±
    const sourceBadge =
      source === 'sheet'  ? `<span title="Ù…Ø³Ø¬Ù‘Ù„ ÙÙŠ Ø¬Ø¯ÙˆÙ„ Google Sheet" style="font-size:9px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(20,184,166,0.12);color:var(--teal);border:1px solid rgba(20,184,166,0.3);white-space:nowrap;flex-shrink:0">ðŸ“Š Sheet</span>` :
      source === 'ticket' ? `<span title="Ù…Ù† Ø³Ø¬Ù„ Ø§Ù„ØªØ°Ø§ÙƒØ±" style="font-size:9px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);border:1px solid var(--border-2);white-space:nowrap;flex-shrink:0">ðŸŽŸï¸ ØªØ°ÙƒØ±Ø©</span>` :
                            `<span title="Ù…Ø¶Ø§Ù ÙŠØ¯ÙˆÙŠØ§Ù‹" style="font-size:9px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(245,158,11,0.12);color:#92400e;border:1px solid rgba(245,158,11,0.3);white-space:nowrap;flex-shrink:0">âœï¸ ÙŠØ¯ÙˆÙŠ</span>`;

    // Ø¨Ø§Ø¯Ø¬ Ø§Ù„Ø¨Ø§Ù‚Ø©
    const packBadge = pack
      ? `<span title="Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ù…Ø®ØªØ§Ø±Ø©" style="font-size:9px;font-weight:700;padding:2px 7px;border-radius:99px;background:rgba(99,102,241,0.08);color:#4f46e5;border:1px solid rgba(99,102,241,0.18);white-space:nowrap;max-width:100px;overflow:hidden;text-overflow:ellipsis;flex-shrink:0" title="${pack}">ðŸ“¦ ${pack.length > 14 ? pack.slice(0,13)+'â€¦' : pack}</span>`
      : '';

    const row = document.createElement('div');
    row.className = 'att-student-row';
    row.dataset.sid = s.id;
    row.innerHTML = `
      <span class="att-student-id">${s.id}</span>
      <span class="att-student-name">${s.name}</span>
      ${badgeHtml}
      ${receiptHtml}
      ${sourceBadge}
      ${packBadge}
      <div class="att-toggle" style="margin-right:auto">
        <div class="att-check ${s.present && !s.late ? 'present' : ''}" title="Ø­Ø§Ø¶Ø±" onclick="toggleStudentAtt('${s.id}',true,this)">âœ“</div>
        <div class="att-check ${!s.present && !s.late && s.marked ? 'absent' : ''}" title="ØºØ§Ø¦Ø¨" onclick="toggleStudentAtt('${s.id}',false,this)" style="font-size:12px">âœ—</div>
        <div class="att-check ${s.late ? 'late' : ''}" title="Ù…ØªØ£Ø®Ø±" onclick="toggleStudentLate('${s.id}',this)" style="font-size:11px">â°</div>
      </div>
      <button style="padding:4px 8px;border-radius:8px;border:1px solid rgba(239,68,68,0.3);background:var(--danger-soft);color:var(--danger);font-size:11px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700;flex-shrink:0" onclick="removeStudent('${s.id}')">Ø­Ø°Ù</button>`;
    list.appendChild(row);
  });

}

window.toggleStudentAtt = (sid, isPresent, el) => {
  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù…ØªØºÙŠØ± Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…ÙˆØ¬ÙˆØ¯Ø§Ù‹
  const s = currentAttStudents.find(x => x.id === sid);
  if (s) { s.present = isPresent; s.marked = true; s.late = false; } // âœ… Ø¥Ù„ØºØ§Ø¡ ÙˆØ¶Ø¹ "Ù…ØªØ£Ø®Ø±" Ø¹Ù†Ø¯ ØªØºÙŠÙŠØ± Ø§Ù„Ø­Ø¶ÙˆØ±
  // âœ… ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù€ DOM Ø¯Ø§Ø¦Ù…Ø§Ù‹
  const row = el.closest('.att-student-row');
  row.querySelectorAll('.att-check').forEach(c => c.classList.remove('present','absent','late'));
  if (isPresent) row.querySelectorAll('.att-check')[0].classList.add('present');
  else           row.querySelectorAll('.att-check')[1].classList.add('absent');
  updateAttSummary(currentAttStudents);
};

// â”€â”€â”€ ØªØ¨Ø¯ÙŠÙ„ Ø­Ø§Ù„Ø© "Ù…ØªØ£Ø®Ø±" â”€â”€â”€
// Ø§Ù„Ù…ØªØ£Ø®Ø± = Ø­Ø§Ø¶Ø± ÙØ¹Ù„ÙŠØ§Ù‹ + Ø¹Ù„Ø§Ù…Ø© ØªØ£Ø®Ø± (ÙŠÙØ­Ø³Ø¨ ÙÙŠ Ø¹Ø¯Ø§Ø¯ Ø§Ù„Ø­Ø¶ÙˆØ± ÙƒØ­Ø§Ø¶Ø±)
window.toggleStudentLate = (sid, el) => {
  const row = el.closest('.att-student-row');
  const checks = row.querySelectorAll('.att-check');
  const isCurrentlyLate = el.classList.contains('late');
  // âœ… Ø¥Ø²Ø§Ù„Ø© ÙƒÙ„ Ø§Ù„Ø­Ø§Ù„Ø§Øª Ø£ÙˆÙ„Ø§Ù‹
  checks.forEach(c => c.classList.remove('present','absent','late'));
  const s = currentAttStudents.find(x => x.id === sid);
  if (isCurrentlyLate) {
    // Ø¥Ù„ØºØ§Ø¡ Ø§Ù„ØªØ£Ø®Ø± â†’ ÙŠØ±Ø¬Ø¹ Ù„ØºÙŠØ± Ù…Ø­Ø¯Ø¯ (ØºØ§Ø¦Ø¨)
    if (s) { s.late = false; s.present = false; s.marked = true; }
    checks[1].classList.add('absent');
  } else {
    // ØªÙØ¹ÙŠÙ„ Ø§Ù„Ù…ØªØ£Ø®Ø± â†’ Ø­Ø§Ø¶Ø± + Ù…ØªØ£Ø®Ø±
    if (s) { s.late = true; s.present = true; s.marked = true; }
    checks[0].classList.add('present'); // âœ“ ÙŠØ¶ÙŠØ¡ (Ø­Ø§Ø¶Ø± Ø¶Ù…Ù†ÙŠØ§Ù‹)
    el.classList.add('late');           // â° ÙŠØ¶ÙŠØ¡
  }
  updateAttSummary(currentAttStudents);
};

function updateAttSummary(students) {
  // â”€â”€â”€ ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø­Ø§ÙˆÙŠØ© Ø§Ù„Ù†Ø´Ø·Ø© â”€â”€â”€
  // Ù†Ø¹Ø·ÙŠ Ø§Ù„Ø£ÙˆÙ„ÙˆÙŠØ© Ù„Ù€ session-modal-inner Ø¥Ø°Ø§ ÙƒØ§Ù† Ù…Ø±Ø¦ÙŠØ§Ù‹ØŒ ÙˆØ¥Ù„Ø§ Ù†Ø±Ø¬Ø¹ Ù„Ù„Ù€ att-modal
  const sessionModalBg = document.getElementById('session-modal-bg');
  const sessionModalOpen = sessionModalBg && sessionModalBg.style.visibility === 'visible';

  // Ø§Ø®ØªØ± Ø§Ù„Ø­Ø§ÙˆÙŠØ© Ø§Ù„ØµØ­ÙŠØ­Ø© Ù„Ù‚Ø±Ø§Ø¡Ø© Ø§Ù„Ø¹Ù†Ø§ØµØ± Ù…Ù†Ù‡Ø§
  const container = sessionModalOpen
    ? document.getElementById('session-modal-inner')
    : document.getElementById('att-modal');

  // Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: ØªØ¬Ù„Ø¨ Ø¹Ù†ØµØ±Ø§Ù‹ Ø¨Ù€ ID Ù…Ù† Ø¯Ø§Ø®Ù„ Ø§Ù„Ø­Ø§ÙˆÙŠØ© Ø§Ù„Ù†Ø´Ø·Ø© ÙÙ‚Ø·
  const getEl = (id) => container ? container.querySelector('#' + id) : document.getElementById(id);

  // âœ… Ù†Ø­Ø³Ø¨ Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ù…Ù† Ø§Ù„Ù€ array (Ø£Ø¯Ù‚ ÙˆØ£Ø³Ø±Ø¹)
  // currentAttStudents ÙŠÙØ­Ø¯ÙŽÙ‘Ø« ÙÙŠ toggleStudentAtt Ùˆ toggleStudentLate Ù‚Ø¨Ù„ Ø§Ø³ØªØ¯Ø¹Ø§Ø¡ Ù‡Ø°Ù‡ Ø§Ù„Ø¯Ø§Ù„Ø©
  const src = (students && students.length > 0) ? students : (window.currentAttStudents || []);
  const total   = src.length;
  const late    = src.filter(s => s.late).length;
  const present = src.filter(s => s.present).length; // Ø´Ø§Ù…Ù„ Ø§Ù„Ù…ØªØ£Ø®Ø±ÙŠÙ†
  const absent  = total - present;

  const totalEl   = getEl('att-total');
  const presentEl = getEl('att-present');
  const absentEl  = getEl('att-absent');
  const lateEl    = getEl('att-late');
  if (totalEl)   totalEl.textContent   = total;
  if (presentEl) presentEl.textContent = present - late; // Ø­Ø§Ø¶Ø± ÙÙ‚Ø· (Ø¨Ø¯ÙˆÙ† Ø§Ù„Ù…ØªØ£Ø®Ø±ÙŠÙ†)
  if (absentEl)  absentEl.textContent  = absent;
  if (lateEl)    lateEl.textContent    = late;
}

window.filterStudents = () => {
  const val = document.getElementById('att-search').value;
  // âœ… Ø¥ØµÙ„Ø§Ø­: Ù†ÙØµÙÙ‘ÙŠ Ù…Ù† Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø· ÙÙ‚Ø· ÙˆÙ„ÙŠØ³ Ù…Ù† ÙƒÙ„ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°
  const activeGidx = window._activeAttGroupIdx;
  const activeGroups = window._activeAttGroups || [];
  if (activeGidx !== 'all' && activeGidx !== undefined && activeGroups[activeGidx]) {
    const groupNames = new Set((activeGroups[activeGidx].students || []).map(s => s.trim().toLowerCase()));
    const groupStudents = currentAttStudents.filter(s => groupNames.has(s.name.trim().toLowerCase()));
    renderAttStudents(groupStudents, val);
  } else {
    renderAttStudents(currentAttStudents, val);
  }
};

// â”€â”€â”€ ÙÙ„ØªØ± Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø­Ø³Ø¨ Ø­Ø§Ù„Ø© Ø§Ù„Ø¯ÙØ¹ (Ø®Ø§Øµ Ø¨Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙÙŠ att-modal) â”€â”€â”€
window._adminPayFilter = 'all';
window.adminFilterByPayment = (type, btn) => {
  window._adminPayFilter = type;
  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ø£Ø²Ø±Ø§Ø±
  document.querySelectorAll('#admin-pay-filter-bar .pay-filter-btn').forEach(b => {
    b.classList.remove('active','active-green','active-red');
  });
  if (type === 'paid')   btn.classList.add('active-green');
  else if (type === 'unpaid') btn.classList.add('active-red');
  else btn.classList.add('active');
  // ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„ÙÙ„ØªØ±
  adminApplyPayFilter();
};

function adminApplyPayFilter() {
  // Ø¬Ù„Ø¨ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ø­Ø§Ù„ÙŠ
  const activeGidx = window._activeAttGroupIdx;
  const activeGroups = window._activeAttGroups || [];
  let students = currentAttStudents;
  if (activeGidx !== 'all' && activeGidx !== undefined && activeGroups[activeGidx]) {
    const groupNames = new Set((activeGroups[activeGidx].students || []).map(s => s.trim().toLowerCase()));
    students = currentAttStudents.filter(s => groupNames.has(s.name.trim().toLowerCase()));
  }
  const filter = window._adminPayFilter || 'all';
  let filtered;
  if (filter === 'paid') {
    filtered = students.filter(s => getLivePayStatus(s).ps === 'paid');
  } else if (filter === 'unpaid') {
    filtered = students.filter(s => getLivePayStatus(s).ps !== 'paid');
  } else {
    filtered = students;
  }
  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ø¹Ø¯Ø§Ø¯
  const countEl = document.getElementById('admin-pay-filter-count');
  if (countEl) {
    const paidCount   = students.filter(s => getLivePayStatus(s).ps === 'paid').length;
    const unpaidCount = students.filter(s => getLivePayStatus(s).ps !== 'paid').length;
    countEl.innerHTML = `âœ… <b>${paidCount}</b> Ù…ÙØ¹Ù‘Ù„ &nbsp;|&nbsp; â³ <b>${unpaidCount}</b> ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„ &nbsp;/&nbsp; ðŸ‘¥ <b>${students.length}</b> Ø¥Ø¬Ù…Ø§Ù„ÙŠ`;
  }
  renderAttStudents(filtered, '');
  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª
  adminUpdateGroupStats(filtered);
}

function adminUpdateGroupStats(students) {
  // Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© Ø§Ù„Ø£Ø®ÙŠØ±Ø© Ø§Ù„Ù…Ø³Ø¬Ù‘Ù„Ø©
  const gi = window._activeAttGroupIdx;
  const allGroupSessions = _allRecordedSessionsByGroup[typeof gi === 'number' ? gi : 0] || {};
  const sessionNums = Object.keys(allGroupSessions).map(Number).sort((a,b) => b-a);
  const lastSession = sessionNums.length ? allGroupSessions[sessionNums[0]] : null;
  let total = students.length, present = 0, absent = 0, late = 0;
  if (lastSession && lastSession.students) {
    const names = new Set(students.map(s => s.name.trim().toLowerCase()));
    lastSession.students.forEach(st => {
      if (!names.has(st.name.trim().toLowerCase())) return;
      if (st.late) { late++; present++; }
      else if (st.present) present++;
      else absent++;
    });
    absent = total - present;
  }
  const pct = total > 0 ? Math.round((present / total) * 100) : null;
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl('gas-total', total);
  setEl('gas-present', present - late);
  setEl('gas-absent', absent);
  setEl('gas-late', late);
  setEl('gas-pct', pct !== null ? pct + '%' : 'â€”');
}

// â”€â”€â”€ Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø­Ø¶ÙˆØ± Ø¹Ù†Ø¯ ØªØ­Ø¯ÙŠØ« Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€â”€
function refreshAttendanceListIfOpen() {
  const list = document.getElementById('att-students-list');
  if (!list || !currentAttStudents.length) return;
  const saveBtn = document.getElementById('save-att-btn');
  if (!saveBtn) return; // ÙˆØ¶Ø¹ Ø§Ù„Ù‚Ø±Ø§Ø¡Ø© ÙÙ‚Ø· â€” Ù„Ø§ Ù†ÙØ­Ø¯Ù‘Ø«
  const searchVal = (document.getElementById('att-search') || {}).value || '';
  renderAttStudents(currentAttStudents, searchVal);
}

// â”€â”€â”€ Ù…ØªØºÙŠØ±Ø§Øª Ù…Ø´ØªØ±ÙƒØ© Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø­Ø¶ÙˆØ± â”€â”€â”€
let _selectedStudentData = null;
let _suppressSnapshot = false;

// â”€â”€â”€ Ø¨Ø­Ø« Ø°ÙƒÙŠ ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ±: Ø¨Ø§Ù„Ø§Ø³Ù… Ø£Ùˆ Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„ â”€â”€â”€
window.searchStudentSuggestions = async (val) => {
  // â”€â”€ Ù†Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„Ø¹Ù†Ø§ØµØ± Ø§Ù„Ù…Ø±Ø¦ÙŠØ© Ø¯Ø§Ø¦Ù…Ø§Ù‹ â”€â”€
  const findVisible = (sel) => {
    const all = document.querySelectorAll(sel);
    for (const el of all) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') return el; }
    return all[all.length - 1] || null;
  };
  const suggestionsEl = findVisible('#student-suggestions');
  const infoEl = findVisible('#selected-student-info');
  if (!suggestionsEl) return;

  // Ø¥Ø°Ø§ Ù…Ø³Ø­ Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… Ø§Ù„Ø­Ù‚Ù„ØŒ Ù†ØµÙÙ‘Ø± Ø§Ù„Ø§Ø®ØªÙŠØ§Ø±
  if (!val || val.trim().length < 2) {
    suggestionsEl.style.display = 'none';
    if (infoEl) infoEl.style.display = 'none';
    _selectedStudentData = null;
    return;
  }

  // Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…Ø®ØªØ§Ø±Ø§Ù‹ Ù…Ø³Ø¨Ù‚Ø§Ù‹ ÙˆØ§Ù„Ø§Ø³Ù… Ù„Ø§ ÙŠØ²Ø§Ù„ Ù†ÙØ³Ù‡ â€” Ù„Ø§ Ù†ØªØ¯Ø®Ù„
  if (_selectedStudentData && _selectedStudentData.name === val.trim()) return;

  const norm  = s => String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
  const normSort = s => norm(s).split(' ').sort().join(' ');
  const q     = norm(val);
  const qSort = normSort(val);

  // â”€â”€ 1. Ø§Ù„Ø¨Ø­Ø« ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± (Firebase) â”€â”€
  const ticketMatches = (allTicketsData || []).filter(t => {
    const tn = norm(t.name);
    const ts = normSort(t.name);
    return tn.includes(q) || ts.includes(qSort) || qSort.includes(ts) ||
           (t.receipt && norm(t.receipt).includes(q));
  }).slice(0, 8);

  // â”€â”€ 2. Ø¥Ø°Ø§ Ù„Ù… ØªÙˆØ¬Ø¯ Ù†ØªØ§Ø¦Ø¬ ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± â€” Ø§Ø¨Ø­Ø« ÙÙŠ Google Sheet â”€â”€
  if (!ticketMatches.length) {
    // Ø£Ø¸Ù‡Ø± loading Ù…Ø¤Ù‚Øª
    suggestionsEl.style.display = 'block';
    suggestionsEl.innerHTML = `<div style="padding:12px 16px;font-size:12px;color:var(--text-muted);font-weight:700;text-align:center">ðŸ” Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¨Ø­Ø« ÙÙŠ Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ù…Ø®ÙŠÙ…...</div>`;

    let sheetMatches = [];
    try {
      const sheetRows = await loadSheetStudentsCache();
      // sheetRows Ø§Ù„Ø¢Ù† objects â€” Ù†Ø¨Ø­Ø« ÙÙŠ Ø§Ù„Ø§Ø³Ù…
      sheetMatches = sheetRows.filter(s => {
        const sn = norm(s.name); const ss = normSort(s.name);
        return sn.includes(q) || ss.includes(qSort) || qSort.includes(ss) ||
               q.split(' ').every(part => part.length > 0 && sn.includes(part));
      }).slice(0, 8);
    } catch(e) { console.warn('sheet search error:', e); }

    // Ø¥Ø°Ø§ ØªØºÙŠÙ‘Ø± Ø§Ù„Ù†Øµ Ø£Ø«Ù†Ø§Ø¡ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø± â€” ØªØ¬Ø§Ù‡Ù„
    const curVal = findVisible('#new-student-name');
    if (curVal && norm(curVal.value) !== q) return;

    if (!sheetMatches.length) {
      // Ù„Ø§ Ù†ØªØ§Ø¦Ø¬ ÙÙŠ Ø£ÙŠ Ù…ÙƒØ§Ù† â€” Ø¹Ø±Ø¶ Ø¥Ø¶Ø§ÙØ© ÙŠØ¯ÙˆÙŠØ©
      suggestionsEl.innerHTML = `
        <div style="padding:14px 16px">
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;font-weight:600">Ù„Ù… ÙŠÙÙˆØ¬Ø¯ ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± ÙˆÙ„Ø§ ÙÙŠ Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ù…Ø®ÙŠÙ… â€” ÙŠÙ…ÙƒÙ†Ùƒ Ø§Ù„Ø¥Ø¶Ø§ÙØ© ÙŠØ¯ÙˆÙŠØ§Ù‹:</div>
          <div class="student-suggest-item" style="border:1.5px dashed var(--border-2);border-radius:10px;cursor:pointer;padding:10px 14px" onclick="selectManualStudent('${val.replace(/'/g,"\\'")}')">
            <div style="font-size:14px;font-weight:800;color:var(--text)">âž• ${val}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:2px">Ø¥Ø¶Ø§ÙØ© Ø¨Ø¯ÙˆÙ† ØªØ°ÙƒØ±Ø© â€” Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø±Ù‚Ù… ÙˆØµÙ„</div>
          </div>
        </div>`;
      return;
    }

    // â”€â”€ Ø¹Ø±Ø¶ Ù†ØªØ§Ø¦Ø¬ Ø§Ù„Ø´ÙŠØª Ù…Ø¹ Ø§Ù„Ø¨Ø§Ù‚Ø© ÙˆØ§Ù„Ù„ØºØ© ÙˆØ§Ù„Ø¹Ù…Ø± â”€â”€
    const esc2 = s => s.replace(/'/g, "\\'");
    const hlQ = (text) => {
      const idx = norm(text).indexOf(q);
      if (idx === -1) return text;
      return text.slice(0, idx) + `<mark style="background:rgba(124,58,237,0.15);color:var(--primary);border-radius:3px;padding:0 1px">${text.slice(idx, idx+q.length)}</mark>` + text.slice(idx+q.length);
    };
    suggestionsEl.innerHTML = `
      <div style="padding:8px 14px 4px;font-size:11px;color:var(--text-muted);font-weight:800;border-bottom:1px solid var(--border)">
        ðŸ“‹ Ù…Ù† Ø¬Ø¯ÙˆÙ„ Ø§Ù„Ù…Ø®ÙŠÙ… â€” Ù„Ø§ ØªØ°ÙƒØ±Ø© Ø¨Ø¹Ø¯
      </div>
      ${sheetMatches.map(s => `
        <div class="student-suggest-item" onclick="selectManualStudent('${esc2(s.name)}')"
          style="padding:11px 16px;cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.12s"
          onmouseenter="this.style.background='var(--primary-light)'"
          onmouseleave="this.style.background=''">
          <div style="font-size:14px;font-weight:800;color:var(--text);margin-bottom:${s.pack||s.langs||s.age?'5px':'0'}">
            ðŸ‘¤ ${hlQ(s.name)}
          </div>
          ${s.pack||s.langs||s.age ? `<div style="display:flex;flex-wrap:wrap;gap:5px">
            ${s.pack  ? `<span style="font-size:11px;padding:2px 9px;border-radius:99px;background:rgba(124,58,237,0.08);color:var(--primary);font-weight:700;border:1px solid var(--border-2)">ðŸ“¦ ${s.pack}</span>` : ''}
            ${s.langs ? `<span style="font-size:11px;padding:2px 9px;border-radius:99px;background:rgba(20,184,166,0.1);color:var(--teal);font-weight:700;border:1px solid rgba(20,184,166,0.2)">ðŸŒ ${s.langs}</span>` : ''}
            ${s.age   ? `<span style="font-size:11px;padding:2px 9px;border-radius:99px;background:rgba(245,158,11,0.1);color:#92400e;font-weight:700;border:1px solid rgba(245,158,11,0.2)">ðŸŽ‚ ${s.age} Ø³Ù†Ø©</span>` : ''}
          </div>` : `<div style="font-size:11px;color:var(--text-muted)">Ù…Ù† Ø¬Ø¯ÙˆÙ„ SummerPlus</div>`}
        </div>`).join('')}
      <div style="padding:10px 14px;border-top:1px solid var(--border)">
        <div class="student-suggest-item" style="border:1.5px dashed var(--border-2);border-radius:10px;cursor:pointer;padding:8px 12px" onclick="selectManualStudent('${esc2(val)}')">
          <div style="font-size:12px;font-weight:800;color:var(--text-muted)">âž• Ø¥Ø¶Ø§ÙØ© "${val}" ÙŠØ¯ÙˆÙŠØ§Ù‹ ÙƒÙ…Ø§ Ù‡Ùˆ</div>
        </div>
      </div>`;
    return;
  }

  // â”€â”€ Ø¹Ø±Ø¶ Ù†ØªØ§Ø¦Ø¬ Ø§Ù„ØªØ°Ø§ÙƒØ± (Ø§Ù„Ø­Ø§Ù„Ø© Ø§Ù„Ø§Ø¹ØªÙŠØ§Ø¯ÙŠØ©) â”€â”€
  const matches = ticketMatches;

  suggestionsEl.style.display = 'block';
  suggestionsEl.innerHTML = matches.map(t => {
    const isPaid = t.status === 'paid';
    const badgeColor = isPaid ? 'var(--success)' : 'var(--danger)';
    const badgeBg = isPaid ? 'var(--success-soft)' : 'var(--danger-soft)';
    const badgeText = isPaid ? 'âœ… Ù…ÙØ¹Ù‘Ù„Ø©' : 'â³ ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©';
    // Ø§Ù„ØªØ­Ù‚Ù‚ Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…Ø¶Ø§Ù Ù…Ø³Ø¨Ù‚Ø§Ù‹
    const alreadyAdded = currentAttStudents.some(s => s.receipt === t.receipt || (s.name === t.name && !s.receipt && !t.receipt));
    return `
      <div class="student-suggest-item" onclick="selectTicketStudent('${(t.receipt||'').replace(/'/g,"\\'")}','${t.name.replace(/'/g,"\\'")}')" style="padding:12px 16px;cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.15s;${alreadyAdded?'opacity:0.5;pointer-events:none;':''}">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div style="flex:1">
            <div style="font-size:14px;font-weight:800;color:var(--text)">${t.name}${alreadyAdded?' <span style="font-size:10px;color:var(--text-muted)">(Ù…Ø¶Ø§Ù)</span>':''}</div>
            ${t.receipt ? `<div style="font-size:11px;font-family:monospace;color:var(--primary);margin-top:2px">ðŸŽŸï¸ ${t.receipt}</div>` : ''}
            ${t.pack ? `<div style="font-size:11px;color:var(--text-muted);margin-top:1px">ðŸ“¦ ${t.pack}</div>` : ''}
          </div>
          <span style="font-size:10px;font-weight:800;padding:3px 10px;border-radius:99px;background:${badgeBg};color:${badgeColor};border:1px solid ${badgeColor}30;white-space:nowrap">${badgeText}</span>
        </div>
      </div>`;
  }).join('') + (matches.length >= 8 ? `<div style="padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:700;text-align:center">+ Ø¯Ù‚Ù‘Ù‚ Ø§Ù„Ø¨Ø­Ø« Ù„Ø±Ø¤ÙŠØ© Ù†ØªØ§Ø¦Ø¬ Ø£ÙƒØ«Ø±</div>` : '');
};

// â”€â”€â”€ Ø§Ø®ØªÙŠØ§Ø± ØªÙ„Ù…ÙŠØ° Ù…Ù† Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€â”€
window.selectTicketStudent = (receipt, name) => {
  const ticket = (allTicketsData || []).find(t => t.receipt === receipt) || (allTicketsData || []).find(t => t.name === name);
  if (!ticket) return;
  _selectedStudentData = {
    name: ticket.name,
    receipt: ticket.receipt || null,
    payStatus: ticket.status === 'paid' ? 'paid' : 'unpaid',
    fromTicket: true
  };
  // Ø§Ù„Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„Ø¹Ù†Ø§ØµØ± Ø§Ù„Ù…Ø±Ø¦ÙŠØ©
  const allInps = document.querySelectorAll('#new-student-name');
  let inp = null;
  for (const el of allInps) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { inp = el; break; } }
  if (!inp) inp = allInps[allInps.length - 1];
  if (inp) inp.value = ticket.name;
  const allSugs = document.querySelectorAll('#student-suggestions');
  let sug = null;
  for (const el of allSugs) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { sug = el; break; } }
  if (!sug) sug = allSugs[allSugs.length - 1];
  if (sug) sug.style.display = 'none';
  const allInfos = document.querySelectorAll('#selected-student-info');
  let info = null;
  for (const el of allInfos) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { info = el; break; } }
  if (!info) info = allInfos[allInfos.length - 1];
  if (info) {
    const isPaid = ticket.status === 'paid';
    info.style.display = 'block';
    info.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span style="font-size:16px">âœ…</span>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:800;color:var(--text)">${ticket.name}</div>
          ${ticket.receipt ? `<div style="font-size:11px;font-family:monospace;color:var(--primary);margin-top:1px">ðŸŽŸï¸ ${ticket.receipt}</div>` : ''}
        </div>
        <span style="font-size:10px;font-weight:800;padding:3px 10px;border-radius:99px;background:${isPaid?'var(--success-soft)':'var(--danger-soft)'};color:${isPaid?'#059669':'#DC2626'}">
          ${isPaid?'âœ… Ù…ÙØ¹Ù‘Ù„Ø©':'â³ ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©'}
        </span>
      </div>`;
  }
};

// â”€â”€â”€ Ø¥Ø¶Ø§ÙØ© ÙŠØ¯ÙˆÙŠØ© Ø¨Ø¯ÙˆÙ† ØªØ°ÙƒØ±Ø© â”€â”€â”€
window.selectManualStudent = (name) => {
  _selectedStudentData = { name, receipt: null, payStatus: 'unknown', fromTicket: false };
  const allInps = document.querySelectorAll('#new-student-name');
  let inp = null;
  for (const el of allInps) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { inp = el; break; } }
  if (!inp) inp = allInps[allInps.length - 1];
  if (inp) inp.value = name;
  const allSugs = document.querySelectorAll('#student-suggestions');
  let sug = null;
  for (const el of allSugs) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { sug = el; break; } }
  if (!sug) sug = allSugs[allSugs.length - 1];
  if (sug) sug.style.display = 'none';
  const allInfos = document.querySelectorAll('#selected-student-info');
  let info = null;
  for (const el of allInfos) { if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') { info = el; break; } }
  if (!info) info = allInfos[allInfos.length - 1];
  if (info) {
    info.style.display = 'block';
    info.innerHTML = `<span style="font-size:13px;color:var(--text-2)">ðŸ“ ${name} â€” Ø³ÙŠÙØ¶Ø§Ù Ø¨Ø¯ÙˆÙ† Ø±Ù‚Ù… ÙˆØµÙ„</span>`;
  }
};

// â”€â”€â”€ Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: Ø§Ù„Ø¨Ø­Ø« Ø¹Ù† ØªØ°ÙƒØ±Ø© Ø§Ù„ØªÙ„Ù…ÙŠØ° ÙÙŠ Ø³Ø¬Ù„ Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€â”€
// â”€â”€â”€ Ø­Ø§Ù„Ø© Ø§Ù„Ø¯ÙØ¹ Ø§Ù„Ø­ÙŠØ© â€” ØªØªØ¬Ø§Ù‡Ù„ Ø§Ù„Ù‚ÙŠÙ…Ø© Ø§Ù„Ù…Ø­ÙÙˆØ¸Ø© ÙˆØªØ¨Ø­Ø« Ø¯Ø§Ø¦Ù…Ø§Ù‹ ÙÙŠ Ø§Ù„ØªØ°Ø§ÙƒØ± â”€â”€â”€
function getLivePayStatus(student) {
  if (!allTicketsData || !allTicketsData.length) return { ps: 'unknown', rc: student.receipt || null };
  // Ø§Ù„Ø¨Ø­Ø« Ø£ÙˆÙ„Ø§Ù‹ Ø¨Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„ (Ø£Ø¯Ù‚)
  let ticket = student.receipt
    ? allTicketsData.find(t => t.receipt && t.receipt === student.receipt)
    : null;
  // Ø«Ù… Ø¨Ø§Ù„Ø§Ø³Ù…
  if (!ticket) ticket = findStudentTicket(student.name);
  if (!ticket) return { ps: 'unknown', rc: student.receipt || null };
  return {
    ps: ticket.status === 'paid' ? 'paid' : 'unpaid',
    rc: ticket.receipt || student.receipt || null
  };
}

function findStudentTicket(name) {
  if (!allTicketsData || !allTicketsData.length) return null;
  return allTicketsData.find(t => matchNames(t.name, name)) || null;
}

window.addStudent = async () => {
  // â”€â”€ Ù†Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„Ø­Ù‚Ù„ Ø§Ù„Ù…Ø±Ø¦ÙŠ (Ù‚Ø¯ ÙŠÙˆØ¬Ø¯ Ø£ÙƒØ«Ø± Ù…Ù† Ø¹Ù†ØµØ± Ø¨Ù†ÙØ³ Ø§Ù„Ù€ id) â”€â”€
  const allNameInps = document.querySelectorAll('#new-student-name');
  let nameInp = null;
  for (const el of allNameInps) {
    if (el.offsetParent !== null || el.closest('#session-modal-bg')?.style.visibility === 'visible') {
      nameInp = el; break;
    }
  }
  if (!nameInp) nameInp = allNameInps[allNameInps.length - 1];
  const rawName = nameInp ? nameInp.value.trim() : '';
  if (!rawName) return;

  let name, receipt, isPaid, isUnpaid, payStatus;

  if (_selectedStudentData) {
    // Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø§Ù„Ù…Ø®ØªØ§Ø± Ù…Ù† Ø§Ù„Ø¨Ø­Ø«
    name      = _selectedStudentData.name;
    receipt   = _selectedStudentData.receipt;
    payStatus = _selectedStudentData.payStatus;
    isPaid    = payStatus === 'paid';
    isUnpaid  = payStatus === 'unpaid';
  } else {
    // Ø§Ù„Ø¨Ø­Ø« Ø§Ù„ØªÙ„Ù‚Ø§Ø¦ÙŠ (fallback Ø¥Ø°Ø§ Ø£Ø¶Ø§Ù Ù…Ø¨Ø§Ø´Ø±Ø© Ø¨Ø¯ÙˆÙ† Ø§Ø®ØªÙŠØ§Ø±)
    name = rawName;
    const ticket = findStudentTicket(name);
    isPaid   = !!(ticket && ticket.status === 'paid');
    isUnpaid = !!(ticket && ticket.status !== 'paid');
    receipt  = ticket ? (ticket.receipt || null) : null;
    payStatus = ticket ? (isPaid ? 'paid' : 'unpaid') : 'unknown';
  }

  // Ù…Ù†Ø¹ Ø§Ù„ØªÙƒØ±Ø§Ø± â€” Ø¨Ø§Ù„ÙˆØµÙ„ Ø¥Ø°Ø§ Ù…ÙˆØ¬ÙˆØ¯ØŒ ÙˆØ¥Ù„Ø§ Ø¨Ø§Ù„Ø§Ø³Ù… Ù…Ø¹ Ù…Ù‚Ø§Ø±Ù†Ø© Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø¨ØºØ¶ Ø§Ù„Ù†Ø¸Ø± Ø¹Ù† Ø§Ù„ØªØ±ØªÙŠØ¨
  const normName = n => String(n||'').trim().toLowerCase().replace(/\s+/g,' ').split(' ').sort().join(' ');
  const duplicate = currentAttStudents.some(s =>
    (receipt && s.receipt && s.receipt === receipt) ||
    (!receipt && normName(s.name) === normName(name))
  );
  if (duplicate) {
    showToast(`âš ï¸ ${name} Ù…Ø¶Ø§Ù Ù…Ø³Ø¨Ù‚Ø§Ù‹ ÙÙŠ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©`, true);
    return;
  }

  // â”€â”€ Ø¶Ù…Ø§Ù† currentAttTeacherId â€” fallback Ù„ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø° â”€â”€
  if (!currentAttTeacherId && window.currentTeacherData?.uid) {
    currentAttTeacherId = window.currentTeacherData.uid; window.currentAttTeacherId = currentAttTeacherId;
  }
  if (!currentAttTeacherId) {
    showToast('âš ï¸ Ø®Ø·Ø£: Ù„Ù… ÙŠØªÙ… ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø£Ø³ØªØ§Ø°ØŒ ÙŠØ±Ø¬Ù‰ Ø¥Ø¹Ø§Ø¯Ø© ØªØ­Ù…ÙŠÙ„ Ø§Ù„ØµÙØ­Ø©', true);
    return;
  }

  const idx = currentAttStudents.length;
  const id  = receipt || genStudentId(currentAttTeacherId.slice(-4).toUpperCase(), idx);

  // âœ… Ø¥ØµÙ„Ø§Ø­ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø§Ù„Ù…ØªØ£Ø®Ø±:
  // Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ø­ØµØ© Ù…ÙØªÙˆØ­Ø© Ø§Ù„Ø¢Ù†ØŒ ÙØ£ÙŠ ØªÙ„Ù…ÙŠØ° ÙŠÙØ¶Ø§Ù Ø®Ù„Ø§Ù„Ù‡Ø§ ÙŠÙØ¹ØªØ¨Ø± "Ù…ØªØ£Ø®Ø±Ø§Ù‹" ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
  const isSessionCurrentlyOpen = !!window._buildSessionModalHtml;
  const newStudent = {
    id,
    name,
    present: isSessionCurrentlyOpen, // Ù…ØªØ£Ø®Ø± = Ø­Ø§Ø¶Ø± Ø¶Ù…Ù†ÙŠØ§Ù‹
    late:    isSessionCurrentlyOpen, // Ø¹Ù„Ø§Ù…Ø© Ø§Ù„ØªØ£Ø®Ø±
    marked:  isSessionCurrentlyOpen,
    payStatus,
    receipt: receipt || null
  };

  currentAttStudents.push(newStudent);

  // â”€â”€ Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… ÙÙŠ ØªØ§Ø¨ ÙÙˆØ¬ Ù…Ø¹ÙŠÙ†ØŒ Ø£Ø¶Ù Ø§Ù„ØªÙ„Ù…ÙŠØ° ÙÙŠ groups[x].students Ø£ÙŠØ¶Ø§Ù‹ â”€â”€
  const activeGidx  = window._activeAttGroupIdx;
  // ÙÙŠ ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø° ÙŠÙƒÙˆÙ† _activeAttGroups ØºÙŠØ± Ù…Ø­Ø¯Ø¯ â€” Ù†Ø£Ø®Ø° Ø§Ù„Ø£ÙÙˆØ§Ø¬ Ù…Ù† currentTeacherData
  const _rawGroups = (window._activeAttGroups && window._activeAttGroups.length > 0)
    ? window._activeAttGroups
    : (window.currentTeacherData?.groups || []);
  const activeGroups = _rawGroups.map(g => ({...g, students: [...(g.students||[])]}));
  if (activeGidx !== 'all' && activeGidx !== undefined && activeGroups[activeGidx]) {
    const gStudents = activeGroups[activeGidx].students;
    const alreadyInGroup = gStudents.some(s => s.trim().toLowerCase() === name.trim().toLowerCase());
    if (!alreadyInGroup) {
      gStudents.push(name);
      window._activeAttGroups = activeGroups;
      // ØªØ­Ø¯ÙŠØ« currentTeacherData Ù…Ø­Ù„ÙŠØ§Ù‹ Ø­ØªÙ‰ ÙŠØ¨Ù‚Ù‰ Ø§Ù„ÙÙ„ØªØ± Ø¯Ù‚ÙŠÙ‚Ø§Ù‹ Ù‚Ø¨Ù„ Firestore snapshot
      if (window.currentTeacherData?.groups?.[activeGidx]) {
        window.currentTeacherData.groups[activeGidx].students = activeGroups[activeGidx].students;
      }
    }
  }

  // âœ… Ø¥ØµÙ„Ø§Ø­: Ù†Ø­ÙØ¸ currentAttStudents Ø¯Ø§Ø¦Ù…Ø§Ù‹ ÙÙŠ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø£Ø³ØªØ§Ø° Ø§Ù„ÙƒØ§Ù…Ù„Ø© (merge Ø¢Ù…Ù†)
  _suppressSnapshot = true;
  // Ø¯Ù…Ø¬ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø§Ù„Ø¬Ø¯ÙŠØ¯ Ù…Ø¹ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ÙƒØ§Ù…Ù„Ø© Ù„Ù„Ø£Ø³ØªØ§Ø° (ÙˆÙ„ÙŠØ³ ÙÙ‚Ø· Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ù…Ø¹Ø±ÙˆØ¶Ø©)
  const savePayload = { students: currentAttStudents };
  if (activeGidx !== 'all' && activeGroups.length > 0) savePayload.groups = activeGroups;
  try {
    // Ù†Ù‚Ø±Ø£ Ø£ÙˆÙ„Ø§Ù‹ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ÙƒØ§Ù…Ù„Ø© ÙˆÙ†Ø¶ÙŠÙ Ø§Ù„Ø·Ø§Ù„Ø¨ Ø¥Ù„ÙŠÙ‡Ø§ Ø¨Ø£Ù…Ø§Ù†
    const teacherDoc = await getDoc(doc(db, 'teachers', currentAttTeacherId));
    const existingFull = teacherDoc.exists() ? (teacherDoc.data().students || []) : [];
    const normN = n => String(n||'').trim().toLowerCase().replace(/\s+/g,' ').split(' ').sort().join(' ');
    const alreadyInFull = existingFull.some(s =>
      (newStudent.receipt && s.receipt === newStudent.receipt) ||
      normN(s.name) === normN(newStudent.name)
    );
    if (!alreadyInFull) existingFull.push(newStudent);
    const mergedPayload = { students: existingFull };
    if (activeGidx !== 'all' && activeGroups.length > 0) mergedPayload.groups = activeGroups;
    await setDoc(doc(db, 'teachers', currentAttTeacherId), mergedPayload, { merge: true });
  } catch(e) {
    showToast('Ø®Ø·Ø£ ÙÙŠ Ø­ÙØ¸ Ø§Ù„ØªÙ„Ù…ÙŠØ°: ' + e.message, true);
    _suppressSnapshot = false;
    return;
  }
  setTimeout(() => { _suppressSnapshot = false; }, 1500);

  // ØªØ­Ø¯ÙŠØ« Ø¹Ø¯Ø§Ø¯ ØªØ§Ø¨ Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø·
  if (activeGidx !== 'all' && activeGroups[activeGidx]) {
    const activeTabEl = document.querySelector(`.att-group-tab[data-gidx="${activeGidx}"]`);
    if (activeTabEl) {
      const cnt = activeTabEl.querySelector('.g-count');
      if (cnt) cnt.textContent = activeGroups[activeGidx].students.length;
    }
    // ØªØ­Ø¯ÙŠØ« header Ø§Ù„ÙÙˆØ¬
    const metaEl = document.getElementById('att-group-header-meta');
    if (metaEl) {
      const days = (activeGroups[activeGidx].days || []).join('ØŒ ');
      metaEl.textContent = `ðŸ“… ${days || 'ÙŠÙˆÙ…ÙŠØ§Ù‹'} â€” ðŸ‘¥ ${activeGroups[activeGidx].students.length} ØªÙ„Ù…ÙŠØ°`;
    }
  }
  // ØªØ­Ø¯ÙŠØ« Ø¹Ø¯Ø§Ø¯ ØªØ§Ø¨ Ø§Ù„ÙƒÙ„
  const allTabEl = document.querySelector('.att-group-tab[data-gidx="all"]');
  if (allTabEl) { const cnt = allTabEl.querySelector('.g-count'); if (cnt) cnt.textContent = currentAttStudents.length; }

  // ØªÙ†Ø¸ÙŠÙ Ø§Ù„Ø­Ù‚Ù„ ÙˆØ§Ù„Ø§Ø®ØªÙŠØ§Ø±
  _selectedStudentData = null;

  // â”€â”€ Ø¥Ø¹Ø§Ø¯Ø© Ø±Ø³Ù… Ø§Ù„Ù€ modal Ø£Ùˆ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø­Ø³Ø¨ Ø§Ù„Ø³ÙŠØ§Ù‚ â”€â”€
  if (window._buildSessionModalHtml) {
    // ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø°: Ù†Ø¹ÙŠØ¯ Ø¨Ù†Ø§Ø¡ session modal Ø¨Ø§Ù„ÙƒØ§Ù…Ù„ Ù…Ø¹ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ù…Ø­Ø¯Ø«Ø©
    openSessionModal(window._buildSessionModalHtml());
    // Ù…Ù„Ø®Øµ Ø§Ù„Ø­Ø¶ÙˆØ± Ø¹Ù„Ù‰ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø· ÙÙ‚Ø·
    const _gi = window._activeAttGroupIdx;
    const _grpData = (window.currentTeacherData?.groups || [])[_gi];
    if (_grpData && _grpData.students && _grpData.students.length > 0) {
      const _gSet = new Set(_grpData.students.map(s => s.trim().toLowerCase()));
      updateAttSummary(currentAttStudents.filter(s => _gSet.has(s.name.trim().toLowerCase())));
    } else {
      updateAttSummary(currentAttStudents);
    }
  } else {
    // ÙˆØ¶Ø¹ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†: Ù†Ø³ØªØ®Ø¯Ù… renderAttStudents Ø§Ù„Ø¹Ø§Ø¯ÙŠØ©
    const scrollY = window.scrollY;
    if (activeGidx !== 'all' && activeGidx !== undefined && activeGroups[activeGidx]) {
      const groupStudentNames = new Set((activeGroups[activeGidx].students || []).map(s => s.trim().toLowerCase()));
      const filteredForGroup = currentAttStudents.filter(s => groupStudentNames.has(s.name.trim().toLowerCase()));
      renderAttStudents(filteredForGroup, '');
      updateAttSummary(filteredForGroup);
    } else {
      renderAttStudents(currentAttStudents, '');
      updateAttSummary(currentAttStudents);
    }
    window.scrollTo({ top: scrollY });
  }

  const lateNote = isSessionCurrentlyOpen ? ' â€” â° Ù…ÙØ¶Ø§Ù ÙƒÙ…ØªØ£Ø®Ø±' : '';
  if (isPaid)         showToast(`âœ… ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© ${name}${lateNote} â€” Ø§Ù„ØªØ°ÙƒØ±Ø© Ù…ÙØ¹Ù‘Ù„Ø© âœ”`);
  else if (isUnpaid)  showToast(`âš ï¸ ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© ${name}${lateNote} â€” Ø§Ù„ØªØ°ÙƒØ±Ø© ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©`, true);
  else                showToast(`âœ… ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© ${name}${lateNote} â€” Ù„Ø§ ØªÙˆØ¬Ø¯ ØªØ°ÙƒØ±Ø© Ù…Ø³Ø¬Ù‘Ù„Ø©`);
};

window.removeStudent = async (sid) => {
  if (!(await EPUI.confirm('Ø­Ø°Ù Ù‡Ø°Ø§ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹ØŸ', 'Ø­Ø°Ù ØªÙ„Ù…ÙŠØ°', { danger: true }))) return;
  // Ø­Ø°Ù ÙÙˆØ±ÙŠ Ù…Ù† DOM
  const row = document.querySelector(`.att-student-row[data-sid="${sid}"]`);
  if (row) row.remove();

  // Ø§Ø³Ù… Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø§Ù„Ù…Ø­Ø°ÙˆÙ
  const removedStudent = currentAttStudents.find(s => s.id === sid);
  const removedName = removedStudent ? removedStudent.name.trim().toLowerCase() : null;

  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©
  currentAttStudents = currentAttStudents.filter(s => s.id !== sid);
  updateAttSummary(currentAttStudents);

  // Ø­Ø°Ù Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…Ù† Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø£ÙÙˆØ§Ø¬ Ø£ÙŠØ¶Ø§Ù‹
  const updatedGroups = (window._activeAttGroups || []).map(g => ({
    ...g,
    students: (g.students || []).filter(s => s.trim().toLowerCase() !== removedName)
  }));
  window._activeAttGroups = updatedGroups;

  // Ø­ÙØ¸ ÙÙŠ Firestore Ù…Ø¹ ØªØ¬Ù…ÙŠØ¯ Ø§Ù„Ù€ snapshot
  _suppressSnapshot = true;
  try {
    await setDoc(doc(db, 'teachers', currentAttTeacherId),
      { students: currentAttStudents, groups: updatedGroups }, { merge: true });
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
  setTimeout(() => { _suppressSnapshot = false; }, 1500);

  // ØªØ­Ø¯ÙŠØ« Ø¹Ø¯Ø§Ø¯ ØªØ§Ø¨ Ø§Ù„ÙƒÙ„
  const allTabEl = document.querySelector('.att-group-tab[data-gidx="all"]');
  if (allTabEl) { const cnt = allTabEl.querySelector('.g-count'); if (cnt) cnt.textContent = currentAttStudents.length; }
};

window.saveAttendance = async () => {
  if (!currentAttTeacherId) return;
  const tid      = currentAttTeacherId;
  // âœ… Ø¥ØµÙ„Ø§Ø­: _activeAttGroupIdx Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ø±Ù‚Ù… Ø¹Ù†Ø¯ Ø§Ù„Ø­ÙØ¸ (ÙŠÙØ¹ÙŠÙŽÙ‘Ù† ÙÙŠ openSession_g Ùˆ adminOpenSession)
  // Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ù‚ÙŠÙ…ØªÙ‡ 'all' ÙÙ‡Ø°Ø§ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„ØªØ³Ù„Ø³Ù„ â€” Ù†Ø³ØªØ®Ø¯Ù… _currentGroupIdx ÙƒÙ€ fallback
  const gi = (typeof window._activeAttGroupIdx === 'number')
    ? window._activeAttGroupIdx
    : (typeof window._currentGroupIdx === 'number' ? window._currentGroupIdx : 0);
  const todayKey = new Date().toISOString().slice(0,10);
  // âœ… Ø¥ØµÙ„Ø§Ø­: Ø­ÙØ¸ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù…Ø­Ø¯Ø¯ ÙÙ‚Ø· (ÙˆÙ„ÙŠØ³ ÙƒÙ„ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°)
  let studentsToSave = currentAttStudents;
  const activeGroup = (window._activeAttGroups || [])[gi];
  if (activeGroup && activeGroup.students && activeGroup.students.length > 0) {
    const groupNames = new Set(activeGroup.students.map(s => s.trim().toLowerCase()));
    studentsToSave = currentAttStudents.filter(s => groupNames.has(s.name.trim().toLowerCase()));
  }
  const students = studentsToSave.map(s => ({ id: s.id, name: s.name, present: !!s.present }));
  const existingSessions = _allRecordedSessionsByGroup[gi] || {};
  let sessionNum = 1;
  for (let i = 1; i <= 12; i++) { if (!existingSessions[i]) { sessionNum = i; break; } }
  const groupSuffix = '_g' + gi;
  const sessionKey  = tid + groupSuffix + '_session_' + sessionNum;
  const record = { teacherId: tid + groupSuffix, sessionNum, date: todayKey, savedAt: serverTimestamp(), students };
  try {
    await setDoc(doc(db, 'sessionAttendance', sessionKey), record);
    await setDoc(doc(db, 'attendance', tid + '_' + todayKey),
      { teacherId: tid, date: todayKey, savedAt: serverTimestamp(), students }, { merge: true });
    if (!_allRecordedSessionsByGroup[gi]) _allRecordedSessionsByGroup[gi] = {};
    _allRecordedSessionsByGroup[gi][sessionNum] = record;
    if (gi === 0) _allRecordedSessions[sessionNum] = record;
    const t     = allTeachers.find(x => x.id === tid) || currentTeacherData;
    const pres  = students.filter(s => s.present).length;
    const gName = (window._activeAttGroups || [])[gi]?.name || '';
    await addLog('ðŸ“‹ ØªØ³Ø¬ÙŠÙ„ Ø­Ø¶ÙˆØ±',
      (t?.name||'Ø£Ø³ØªØ§Ø°') + ' â€” Ø­ØµØ© ' + sessionNum + (gName?' ('+gName+')':'') + ' â€” ' + pres + '/' + students.length + ' Ø­Ø§Ø¶Ø±', 'âœ…');
    showToast('âœ… ØªÙ… Ø­ÙØ¸ Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© ' + sessionNum + (gName?' ('+gName+')':''));
    if (!isTeacherMode) closeAttModal();
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ Teacher self-view (when teacher logs in) â”€â”€â”€
async function loadTeacherStudentsView(uid, teacherData) {

  onSnapshot(doc(db, 'teachers', uid), snap => {
    if (!snap.exists()) return;
    if (_suppressSnapshot) return; // Ø¬Ø§Ø±ÙŠ ØªØ¹Ø¯ÙŠÙ„ â€” ØªØ¬Ø§Ù‡Ù„ Ù‡Ø°Ø§ Ø§Ù„ØªØ­Ø¯ÙŠØ«
    // âœ… Ø¥ØµÙ„Ø§Ø­ Ù†Ù‡Ø§Ø¦ÙŠ: Ù„Ø§ ØªÙØ¹Ø¯ÙÙ‘Ù„ currentAttStudents Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„Ù€ session modal Ù…ÙØªÙˆØ­Ø§Ù‹
    // (Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… ÙŠØ³Ø¬Ù‘Ù„ Ø­Ø¶ÙˆØ± Ø£Ùˆ ÙŠØ¹Ø¯Ù‘Ù„Ù‡ Ø§Ù„Ø¢Ù†)
    const sessionModalOpen = (() => {
      const bg = document.getElementById('session-modal-bg');
      return bg && bg.style.visibility === 'visible';
    })();
    const t = snap.data();
    currentTeacherData = { uid, id: uid, ...t };
    window.currentTeacherData = currentTeacherData;
    // â”€â”€ ØªØ­Ù…ÙŠÙ„ Ø­Ø§Ù„Ø© Ù‚ÙÙ„ Ø§Ù„Ø­ØµØµ ÙˆØ§Ù„ÙØªØ­ Ø§Ù„ÙŠØ¯ÙˆÙŠ Ù„Ù„Ø£Ø³ØªØ§Ø° â”€â”€
    const lockedData = t.lockedSessions || {};
    const openedData = t.openedSessions || {};
    if (!window._lockedSessions) window._lockedSessions = {};
    if (!window._openedSessions) window._openedSessions = {};
    const groups = t.groups || [];
    groups.forEach((_, gi) => {
      window._lockedSessions[uid + '_' + gi] = {};
      window._openedSessions[uid + '_' + gi] = {};
      Object.entries(lockedData).forEach(([k, v]) => {
        const parts = k.split('_');
        if (parts.length === 2 && parseInt(parts[0]) === gi && v === true)
          window._lockedSessions[uid + '_' + gi][parseInt(parts[1])] = true;
      });
      Object.entries(openedData).forEach(([k, v]) => {
        const parts = k.split('_');
        if (parts.length === 2 && parseInt(parts[0]) === gi && v === true)
          window._openedSessions[uid + '_' + gi][parseInt(parts[1])] = true;
      });
    });
    // âœ… Ø¥ØµÙ„Ø§Ø­: Ø­ÙØ¸ Ø±Ù‚Ù… Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø· Ù‚Ø¨Ù„ Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø¨Ù†Ø§Ø¡
    const _savedGroupIdx = window._currentGroupIdx || 0;
    if (!sessionModalOpen) {
      currentAttStudents = t.students ? [...t.students] : []; window.currentAttStudents = currentAttStudents;
    }

    // ØªØ­Ø¯ÙŠØ« Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª Ø§Ù„Ù‡ÙŠØ¯Ø± â€” Ù…Ø¹ ØªØ­Ù‚Ù‚ Ø¢Ù…Ù† Ù…Ù† ÙˆØ¬ÙˆØ¯ Ø§Ù„Ø¹Ù†ØµØ±
    const heroEl = document.getElementById('teachers-hero');
    if (heroEl) {
      const heroSub = heroEl.querySelector('.teachers-hero-sub');
      if (heroSub) {
        heroSub.textContent = `Ù…Ø±Ø­Ø¨Ø§Ù‹ ${t.name} â€” ØªØ®ØµØµ: ${t.spec} â€” Ø£ÙŠØ§Ù… Ø§Ù„ØªØ¯Ø±ÙŠØ³: ${(t.days||[]).join('ØŒ ')}`;
      }
    }
    const statTotal = document.getElementById('t-stat-total');
    if (statTotal) statTotal.textContent = 1;
    const statStudents = document.getElementById('t-stat-students');
    if (statStudents) statStudents.textContent = currentAttStudents.length;

    // Ø¹Ø±Ø¶ Ù‚Ø§Ø¦Ù…Ø© Ø­Ø¶ÙˆØ± Ø§Ù„Ø£Ø³ØªØ§Ø° Ù…Ø¨Ø§Ø´Ø±Ø© ÙÙŠ Ø§Ù„ØµÙØ­Ø© (ÙˆÙ„ÙŠØ³ ÙÙŠ modal)
    showTeacherInlineAttendance(uid, t);
    // âœ… Ø¥ØµÙ„Ø§Ø­: Ø§Ø³ØªØ¹Ø§Ø¯Ø© Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ù†Ø´Ø· Ø¨Ø¹Ø¯ Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø¨Ù†Ø§Ø¡
    setTimeout(() => {
      if (_savedGroupIdx > 0 && window.switchGroupTab) {
        window.switchGroupTab(_savedGroupIdx);
      }
    }, 100);
  });
}

// â”€â”€â”€ Ø¹Ø±Ø¶ Ù†Ø¸Ø§Ù… Ø§Ù„Ø­Ø¶ÙˆØ± Ø¨Ø§Ù„Ù€ 12 Ø­ØµØ© Ù„Ù„Ø£Ø³ØªØ§Ø° â€” Ù…Ù‚Ø³Ù‘Ù… Ø¹Ù„Ù‰ Ø§Ù„Ø£ÙÙˆØ§Ø¬ â”€â”€â”€
function showTeacherInlineAttendance(teacherId, teacherData) {
  currentAttTeacherId = teacherId; window.currentAttTeacherId = currentAttTeacherId;
  const grid = document.getElementById('teachers-grid');
  if (!grid) return;

  const teacherDays   = teacherData.days || [];
  const groups        = teacherData.groups || [];
  const arabicDayNames = ['Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©','Ø§Ù„Ø³Ø¨Øª'];
  const todayArabic   = arabicDayNames[new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Algiers'})).getDay()];

  const avatarHtml = teacherData.photo
    ? `<img src="${teacherData.photo}" alt="${teacherData.name}" style="width:56px;height:56px;border-radius:16px;object-fit:cover;flex-shrink:0">`
    : `<div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,var(--primary),#9333EA);display:flex;align-items:center;justify-content:center;font-size:22px;color:white;font-weight:900;flex-shrink:0">${(teacherData.name||'?')[0]}</div>`;

  // â”€â”€ Ø¨Ù†Ø§Ø¡ tabs Ø§Ù„Ø£ÙÙˆØ§Ø¬ â”€â”€
  const hasGroups = groups.length > 0;
  const groupsTabsHtml = hasGroups ? `
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px" id="group-tabs-row">
      ${groups.map((g,i) => {
        const isActiveToday = (g.days||[]).includes(todayArabic);
        return `<button onclick="switchGroupTab(${i})" id="gtab-${i}"
          style="padding:8px 18px;border-radius:99px;border:2px solid ${i===0?'var(--primary)':'var(--border-2)'};
          background:${i===0?'linear-gradient(135deg,var(--primary),#9333EA)':'white'};
          color:${i===0?'white':'var(--text-2)'};font-size:13px;font-weight:800;cursor:pointer;
          font-family:'Tajawal',sans-serif;transition:all 0.2s;white-space:nowrap">
          ðŸ« ${g.name}
          ${isActiveToday?`<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${i===0?'rgba(255,255,255,0.85)':'var(--success)'};margin-right:5px;vertical-align:middle"></span>`:''}
        </button>`;
      }).join('')}
    </div>` : '';

  grid.innerHTML = `
    <div style="grid-column:1/-1">
      <!-- Ù‡ÙŠØ¯Ø± Ø§Ù„Ø£Ø³ØªØ§Ø° -->
      <div class="sessions-header">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px">
          ${avatarHtml}
          <div>
            <div style="font-size:18px;font-weight:900;color:var(--text)">${teacherData.name}</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px">ðŸŽ“ ${teacherData.spec}</div>
            <div style="font-size:12px;color:var(--primary);font-weight:700;margin-top:3px">ðŸ“… Ø£ÙŠØ§Ù… Ø§Ù„ØªØ¯Ø±ÙŠØ³: ${teacherDays.join('ØŒ ')}</div>
          </div>
        </div>
        <div class="sessions-title">ðŸ“… Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± â€” 12 Ø­ØµØ© ÙÙŠ Ø§Ù„Ø´Ù‡Ø±</div>
        <div class="sessions-sub">
          ${hasGroups
            ? 'Ø§Ø®ØªØ± Ø§Ù„ÙÙˆØ¬ Ø«Ù… Ø§Ø¶ØºØ· Ø¹Ù„Ù‰ Ø£ÙŠ Ø­ØµØ© Ù„ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± Ø£Ùˆ ØªØ¹Ø¯ÙŠÙ„Ù‡'
            : 'Ø§Ø¶ØºØ· Ø¹Ù„Ù‰ Ø£ÙŠ Ø­ØµØ© Ù„ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± â€” Ø§Ù„Ø­ØµØµ Ø§Ù„Ù…Ø³Ø¬Ù‘Ù„Ø© Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªØ¹Ø¯ÙŠÙ„ ÙÙŠ Ø£ÙŠ ÙˆÙ‚Øª'}
        </div>
      </div>

      ${groupsTabsHtml}

      <!-- Ø­Ø§ÙˆÙŠØ© Ø§Ù„Ø´Ø¨ÙƒØ§Øª (ÙÙˆØ¬ ÙˆØ§Ø­Ø¯ ÙŠØ¸Ù‡Ø± ÙÙŠ Ø§Ù„ÙˆÙ‚Øª Ø°Ø§ØªÙ‡) -->
      <div id="groups-sessions-container">
        ${hasGroups ? groups.map((g, gi) => {
            // Ø­ØµØµ Ù‡Ø°Ø§ Ø§Ù„ÙÙˆØ¬ ØªÙØ¨Ù†Ù‰ Ø¹Ù„Ù‰ Ø£ÙŠØ§Ù…Ù‡ Ø§Ù„Ø®Ø§ØµØ©
            const gDays = g.days && g.days.length ? g.days : teacherDays;
            const sessions = [];
            for (let i = 0; i < 12; i++) {
              sessions.push({ num: i+1, day: gDays[i % gDays.length] });
            }
            return `<div id="group-panel-${gi}" style="display:${gi===0?'block':'none'}">
              <div style="background:var(--primary-light);border:1px solid var(--border-2);border-radius:14px;padding:10px 16px;margin-bottom:14px;font-size:13px;font-weight:700;color:var(--text-2);display:flex;align-items:center;gap:8px">
                <span style="font-size:16px">ðŸ«</span>
                <span>${g.name}</span>
                ${(g.days||[]).length ? `<span style="font-size:11px;color:var(--primary);background:white;padding:2px 10px;border-radius:99px;border:1px solid var(--border-2)">${(g.days||[]).join(' Â· ')}</span>` : ''}
                <span style="margin-right:auto;font-size:11px;color:var(--text-muted)">${(g.students||[]).length} ØªÙ„Ù…ÙŠØ°</span>
              </div>
              <div class="sessions-grid" id="sessions-grid-g${gi}">
                ${sessions.map((s,i) => `
                  <div class="session-card locked" id="session-card-g${gi}-${i+1}" data-session="${i+1}" data-group="${gi}" onclick="">
                    <div class="session-num">Ø­ØµØ© ${s.num}</div>
                    <div class="session-day">${s.day}</div>
                    <div class="session-dots" id="session-dots-g${gi}-${i+1}"></div>
                    <div id="session-chip-g${gi}-${i+1}"></div>
                  </div>`).join('')}
                <!-- Ø¨Ø·Ø§Ù‚Ø© Ø§Ù„Ù…Ù„Ø®Øµ -->
                <div class="summary-card" onclick="openSummaryModal()">
                  <div class="summary-card-title">ðŸ“Š Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø±</div>
                  <div class="summary-card-num" id="summary-sessions-done-g${gi}">0/12</div>
                  <div class="summary-card-sub">Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø©</div>
                  <div style="margin-top:8px;font-size:11px;color:var(--primary);font-weight:700">Ø§Ø¶ØºØ· Ù„Ù„ØªÙØ§ØµÙŠÙ„ â†</div>
                </div>
              </div>
            </div>`;
          }).join('')
        : /* Ù„Ø§ Ø£ÙÙˆØ§Ø¬ â€” Ù†Ø¹Ø±Ø¶ Ø´Ø¨ÙƒØ© ÙˆØ§Ø­Ø¯Ø© ÙƒÙ…Ø§ ÙƒØ§Ù†Øª */ (() => {
            const sessions = [];
            for (let i = 0; i < 12; i++) {
              sessions.push({ num: i+1, day: teacherDays[i % teacherDays.length] || 'â€”' });
            }
            return `<div id="group-panel-0">
              <div class="sessions-grid" id="sessions-grid-g0">
                ${sessions.map((s,i) => `
                  <div class="session-card locked" id="session-card-g0-${i+1}" data-session="${i+1}" data-group="0" onclick="">
                    <div class="session-num">Ø­ØµØ© ${s.num}</div>
                    <div class="session-day">${s.day}</div>
                    <div class="session-dots" id="session-dots-g0-${i+1}"></div>
                    <div id="session-chip-g0-${i+1}"></div>
                  </div>`).join('')}
                <div class="summary-card" onclick="openSummaryModal()">
                  <div class="summary-card-title">ðŸ“Š Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø±</div>
                  <div class="summary-card-num" id="summary-sessions-done-g0">0/12</div>
                  <div class="summary-card-sub">Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø©</div>
                  <div style="margin-top:8px;font-size:11px;color:var(--primary);font-weight:700">Ø§Ø¶ØºØ· Ù„Ù„ØªÙØ§ØµÙŠÙ„ â†</div>
                </div>
              </div>
            </div>`;
          })()}
      </div>
    </div>`;

  // Ù…ØªØºÙŠØ± Ø§Ù„ÙÙˆØ¬ Ø§Ù„Ø­Ø§Ù„ÙŠ
  window._currentGroupIdx = 0;

  // ØªØ¨Ø¯ÙŠÙ„ Ø§Ù„Ø£ÙÙˆØ§Ø¬
  window.switchGroupTab = (gi) => {
    window._currentGroupIdx = gi;
    groups.forEach((_,i) => {
      const panel = document.getElementById(`group-panel-${i}`);
      const tab   = document.getElementById(`gtab-${i}`);
      if (panel) panel.style.display = i === gi ? 'block' : 'none';
      if (tab) {
        tab.style.background = i === gi ? 'linear-gradient(135deg,var(--primary),#9333EA)' : 'white';
        tab.style.color      = i === gi ? 'white' : 'var(--text-2)';
        tab.style.borderColor= i === gi ? 'var(--primary)' : 'var(--border-2)';
      }
    });
  };

  // ØªØ­Ù…ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­ØµØµ Ù…Ù† Firestore Ù„ÙƒÙ„ ÙÙˆØ¬
  const allGroups = hasGroups ? groups : [{ name: 'all', days: teacherDays, students: currentAttStudents }];
  allGroups.forEach((g, gi) => {
    const gDays = g.days && g.days.length ? g.days : teacherDays;
    const sessions = [];
    for (let i = 0; i < 12; i++) {
      sessions.push({ num: i+1, day: gDays[i % gDays.length] });
    }
    loadSessionsDataForGroup(teacherId, teacherData, sessions, gi, g);
  });
}

// â”€â”€â”€ Modal ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± (ÙŠÙØ¨Ù†Ù‰ Ù…Ø±Ø© ÙˆØ§Ø­Ø¯Ø© ÙÙŠ DOM) â”€â”€â”€
function ensureSessionModal() {
  if (document.getElementById('session-modal-bg')) return;
  const bg = document.createElement('div');
  bg.id = 'session-modal-bg';
  bg.style.cssText = 'position:fixed;inset:0;background:rgba(15,10,40,0.65);backdrop-filter:blur(8px);z-index:4000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;transition:all 0.3s ease';
  bg.innerHTML = `<div id="session-modal-inner" style="background:var(--card,#fff);border-radius:24px;width:100%;max-width:680px;max-height:90vh;overflow-y:auto;box-shadow:0 32px 80px rgba(0,0,0,0.35);transform:translateY(20px) scale(0.97);transition:all 0.3s ease;border:1px solid var(--border,#e5e7eb)"></div>`;
  bg.addEventListener('click', e => { if (e.target === bg) closeSessionModal(); });
  document.body.appendChild(bg);
}
function openSessionModal(html) {
  ensureSessionModal();
  const bg = document.getElementById('session-modal-bg');
  document.getElementById('session-modal-inner').innerHTML = html;
  bg.style.opacity = '1';
  bg.style.visibility = 'visible';
  document.getElementById('session-modal-inner').style.transform = 'translateY(0) scale(1)';
  document.body.style.overflow = 'hidden';
}
window.closeSessionModal = () => {
  const bg = document.getElementById('session-modal-bg');
  if (!bg) return;
  bg.style.opacity = '0';
  bg.style.visibility = 'hidden';
  document.getElementById('session-modal-inner').style.transform = 'translateY(20px) scale(0.97)';
  document.body.style.overflow = '';
  currentOpenSession = null;
  window._buildSessionModalHtml = null; // ØªÙ†Ø¸ÙŠÙ Ø¹Ù†Ø¯ Ø§Ù„Ø¥ØºÙ„Ø§Ù‚
};

// â”€â”€â”€ ØªØ­Ù…ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­ØµØµ Ù…Ù† Firestore Ù„ÙÙˆØ¬ Ù…Ø¹ÙŠÙ† â”€â”€â”€
async function loadSessionsDataForGroup(teacherId, teacherData, sessions, gi, groupData) {
  const groupSuffix = `_g${gi}`;
  onSnapshot(
    query(collection(db, 'sessionAttendance'), where('teacherId', '==', teacherId + groupSuffix)),
    snap => {
      const recordedSessions = {};
      snap.docs.forEach(d => {
        const data = d.data();
        if (data.sessionNum) recordedSessions[data.sessionNum] = data;
      });
      updateSessionCardsForGroup(sessions, recordedSessions, teacherData, gi, groupData);
    }
  );
}

// Ø¯Ø§Ù„Ø© ØªÙˆØ§ÙÙ‚ÙŠØ© Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† (ØªØ¨Ù‚Ù‰ ÙƒÙ…Ø§ Ù‡ÙŠ)
async function loadSessionsData(teacherId, teacherData, sessions) {
  loadSessionsDataForGroup(teacherId, teacherData, sessions, 0, { days: teacherData.days, students: currentAttStudents });
}

// â”€â”€â”€ ØªØ­Ø¯ÙŠØ« Ø¨Ø·Ø§Ù‚Ø§Øª Ø§Ù„Ø­ØµØµ Ø¨Ù†Ø§Ø¡Ù‹ Ø¹Ù„Ù‰ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª â€” Ù…Ø¹ Ø¯Ø¹Ù… Ø§Ù„Ø£ÙÙˆØ§Ø¬ â”€â”€â”€
let _allRecordedSessions = {}; // Ù†Ø­ØªÙØ¸ Ø¨Ù‡Ø§ Ù„Ù…Ù„Ø®Øµ Ø§Ù„Ø­Ø¶ÙˆØ±
let _allRecordedSessionsByGroup = {}; // per group

function updateSessionCardsForGroup(sessions, recordedSessions, teacherData, gi, groupData) {
  _allRecordedSessionsByGroup[gi] = recordedSessions;
  if (gi === (window._currentGroupIdx || 0)) _allRecordedSessions = recordedSessions;
  const students = currentAttStudents;

  const arabicDayNames = ['Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©','Ø§Ù„Ø³Ø¨Øª'];

  // â”€â”€â”€ Ø§Ù„ÙˆÙ‚Øª Ø§Ù„Ø±Ø³Ù…ÙŠ ÙÙŠ Ø§Ù„Ø¬Ø²Ø§Ø¦Ø± (UTC+1) â€” Ù„Ø§ Ù†Ø¹ØªÙ…Ø¯ Ø¹Ù„Ù‰ ØªÙˆÙ‚ÙŠØª Ø§Ù„Ù…ØªØµÙØ­
  const nowDZ = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' }));
  const nowMs = nowDZ.getTime();
  const todayArabic = arabicDayNames[nowDZ.getDay()];

  // Ø§Ù„Ø£ÙŠØ§Ù… Ø§Ù„Ù…Ø³Ù…ÙˆØ­ Ø¨Ù‡Ø§ Ù„Ù‡Ø°Ø§ Ø§Ù„ÙÙˆØ¬
  const allowedDays = groupData && groupData.days && groupData.days.length ? groupData.days : (teacherData.days || []);

  // â”€â”€â”€ Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: Ù‡Ù„ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© Ù…ÙØªÙˆØ­Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù…Ù† Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†ØŸ (ØªØªØ¬Ø§ÙˆØ² Ø§Ù„ÙŠÙˆÙ…/Ø§Ù„ÙˆÙ‚Øª) â”€â”€
  const isManuallyOpened = (sessionNum) => {
    const _openedKey = (window._openedSessions || {})[(currentTeacherData?.id || teacherData?.id) + '_' + gi] || {};
    return !!_openedKey[sessionNum];
  };

  // â”€â”€â”€ Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: Ù‡Ù„ Ù†Ø§ÙØ°Ø© ØªØ³Ø¬ÙŠÙ„ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© Ù…ÙØªÙˆØ­Ø© Ø§Ù„Ø¢Ù†ØŸ
  // Ø§Ù„Ù‚Ø§Ø¹Ø¯Ø© (Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±):
  //   â€¢ Ø§Ù„Ø­ØµØ© ØªÙ†ÙØªØ­ Ù…Ù† 01:00 ØµØ¨Ø§Ø­Ø§Ù‹ Ù„ÙŠÙˆÙ… ØªØ¯Ø±ÙŠØ³Ù‡Ø§
  //   â€¢ ØªÙÙ‚ÙÙ„ Ø¹Ù†Ø¯ 23:59:59 Ù…Ù† Ù†ÙØ³ Ø§Ù„ÙŠÙˆÙ…
  //   â€¢ ÙÙ‚Ø· Ø§Ù„Ø­ØµØ© Ø§Ù„Ø£ÙˆÙ„Ù‰ Ø¨Ø§Ù„ØªØ±ØªÙŠØ¨ (isCurrent) Ù‡ÙŠ Ø§Ù„ØªÙŠ ØªÙØªØ­
  //   â€¢ Ø§Ø³ØªØ«Ù†Ø§Ø¡: Ø¥Ø°Ø§ ÙØªØ­Ù‡Ø§ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙŠØ¯ÙˆÙŠØ§Ù‹ (isManuallyOpened) ÙÙ‡ÙŠ Ù…ÙØªÙˆØ­Ø© Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ø¨ØºØ¶ Ø§Ù„Ù†Ø¸Ø± Ø¹Ù† Ø§Ù„ÙŠÙˆÙ…/Ø§Ù„ÙˆÙ‚Øª
  const isSessionOpen = (sessionDay, sessionNum) => {
    if (sessionNum != null && isManuallyOpened(sessionNum)) return true;
    if (!allowedDays.includes(sessionDay)) return false;
    const dayIdx = arabicDayNames.indexOf(sessionDay);
    if (dayIdx === -1) return false;
    // ÙŠØ¬Ø¨ Ø£Ù† ÙŠÙƒÙˆÙ† ÙŠÙˆÙ… Ø§Ù„Ø­ØµØ© Ù‡Ùˆ Ø§Ù„ÙŠÙˆÙ… Ø§Ù„Ø­Ø§Ù„ÙŠ Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±
    if (nowDZ.getDay() !== dayIdx) return false;
    // Ù†Ø§ÙØ°Ø© Ø§Ù„ØªØ³Ø¬ÙŠÙ„: 01:00 â†’ 23:59:59 Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±
    const h = nowDZ.getHours(), m = nowDZ.getMinutes();
    const totalMins = h * 60 + m;
    return totalMins >= 60 && totalMins <= 1439; // 01:00=60Ø¯Ù‚ â† 23:59=1439Ø¯Ù‚
  };

  // Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†: Ù„Ø§ Ù‚ÙŠÙˆØ¯ Ø²Ù…Ù†ÙŠØ© â€” ÙƒÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªØ³Ø¬ÙŠÙ„
  const adminCanRecord = !isTeacherMode;

  // â”€â”€â”€ ØªØ­Ø¯ÙŠØ¯ "Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©" Ø¨Ø´ÙƒÙ„ ØµØ­ÙŠØ­:
  // Ù‡ÙŠ Ø£ÙˆÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© ÙŠÙˆÙ…Ù‡Ø§ Ù‡Ùˆ Ø§Ù„ÙŠÙˆÙ… Ø§Ù„Ø­Ø§Ù„ÙŠ (Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±)ØŒ Ø£Ùˆ ÙÙØªØ­Øª ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù…Ù† Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†.
  // Ø¥Ø°Ø§ Ù„Ù… ØªÙˆØ¬Ø¯ Ø­ØµØ© Ø§Ù„ÙŠÙˆÙ… â†’ Ù†Ø£Ø®Ø° Ø£ÙˆÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© Ø¨Ø§Ù„ØªØ±ØªÙŠØ¨ (Ù„Ù„Ø¹Ø±Ø¶ ÙÙ‚Ø·).
  let firstUnrecorded = 13; // Ø£ÙˆÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© Ø¨Ø§Ù„ØªØ±ØªÙŠØ¨ Ø§Ù„Ù…Ø·Ù„Ù‚
  for (let i = 1; i <= 12; i++) {
    if (!recordedSessions[i]) { firstUnrecorded = i; break; }
  }
  // Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©: Ø£ÙˆÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© (ÙŠÙˆÙ…Ù‡Ø§ Ø§Ù„ÙŠÙˆÙ… Ø£Ùˆ Ù…ÙØªÙˆØ­Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹)ØŒ Ø¨Ø´Ø±Ø· Ø£Ù„Ø§ ØªÙƒÙˆÙ† Ù‚Ø¨Ù„ firstUnrecorded
  let currentSession = 13;
  for (let i = firstUnrecorded; i <= 12; i++) {
    const sDay = sessions[i - 1]?.day || '';
    if (!recordedSessions[i] && isSessionOpen(sDay, i)) { currentSession = i; break; }
  }
  // Ø¥Ø°Ø§ Ù…Ø§ Ù„Ù‚ÙŠÙ†Ø§ Ø­ØµØ© Ù…ÙØªÙˆØ­Ø© Ø§Ù„ÙŠÙˆÙ…ØŒ Ù†Ø±Ø¬Ø¹ Ù„Ø£ÙˆÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© (Ù„Ù„Ø¹Ø±Ø¶)
  if (currentSession === 13) currentSession = firstUnrecorded;

  // ØªØ­Ø¯ÙŠØ« Ø¹Ø¯Ø§Ø¯ Ø§Ù„Ù…Ù„Ø®Øµ
  const doneCount = Object.keys(recordedSessions).length;
  const summaryEl = document.getElementById(`summary-sessions-done-g${gi}`);
  if (summaryEl) summaryEl.textContent = `${doneCount}/12`;

  for (let i = 1; i <= 12; i++) {
    const card    = document.getElementById(`session-card-g${gi}-${i}`);
    const dotsEl  = document.getElementById(`session-dots-g${gi}-${i}`);
    const chipEl  = document.getElementById(`session-chip-g${gi}-${i}`);
    if (!card) continue;

    const isRecorded  = !!recordedSessions[i];
    const sessionDay  = sessions[i - 1]?.day || '';
    const isCurrent   = i === currentSession;

    // â”€â”€ Ø§Ù„Ø­ØµØ© Ù…ÙØªÙˆØ­Ø©: Ù‡ÙŠ Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ© (Ø¨Ø§Ù„Ù…Ù†Ø·Ù‚ Ø£Ø¹Ù„Ø§Ù‡) = ÙŠÙˆÙ…Ù‡Ø§ Ø§Ù„ÙŠÙˆÙ… + Ø§Ù„Ù†Ø§ÙØ°Ø© Ù…ÙØªÙˆØ­Ø©ØŒ Ø£Ùˆ Ù…ÙØªÙˆØ­Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹
    const sessionIsOpen = (isCurrent && isSessionOpen(sessionDay, i)) || isManuallyOpened(i);

    // â”€â”€ Ø§Ù„Ø­ØµØ© "ÙØ§Ø¦ØªØ©": Ù„Ù… ØªÙØ³Ø¬Ù‘Ù„ØŒ Ù‚Ø¨Ù„ Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©ØŒ ÙˆÙ†Ø§ÙØ°ØªÙ‡Ø§ Ù…ØºÙ„Ù‚Ø©ØŒ ÙˆØºÙŠØ± Ù…ÙØªÙˆØ­Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹
    const isMissed = !isRecorded && !sessionIsOpen && i < currentSession;

    card.classList.remove('locked', 'current', 'done', 'missed');

    // â”€â”€ ÙØ­Øµ Ø§Ù„Ù‚ÙÙ„ Ø§Ù„Ø°ÙŠ ÙŠØ¶Ø¹Ù‡ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† â”€â”€
    const _lockedKey = (window._lockedSessions || {})[currentTeacherData?.id + '_' + gi] || {};
    const isAdminLocked = !!_lockedKey[i] && isTeacherMode; // Ø§Ù„Ù‚ÙÙ„ ÙŠØ¤Ø«Ø± Ø¹Ù„Ù‰ Ø§Ù„Ø£Ø³ØªØ§Ø° ÙÙ‚Ø·
    if (isAdminLocked) {
      card.classList.add('locked');
      card.setAttribute('onclick', '');
      chipEl.innerHTML = `<span class="session-status-chip locked-chip">ðŸ”’ Ù…ØºÙ„Ù‚Ø©</span>`;
      dotsEl.innerHTML = '';
      continue;
    }

    if (isRecorded) {
      // Ù…Ø³Ø¬Ù‘Ù„Ø© â€” Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙŠØ¹Ø¯Ù‘Ù„ Ø¯Ø§Ø¦Ù…Ø§Ù‹ØŒ Ø§Ù„Ø£Ø³ØªØ§Ø° Ø®Ù„Ø§Ù„ 24 Ø³Ø§Ø¹Ø© ÙÙ‚Ø·
      let teacherCanEdit = false;
      if (isTeacherMode) {
        const rec = recordedSessions[i];
        const savedTs = rec?.savedAt?.toDate ? rec.savedAt.toDate() : (rec?.date ? new Date(rec.date + 'T00:00:00') : null);
        if (savedTs) teacherCanEdit = (nowMs - savedTs.getTime()) / (1000 * 60 * 60) < 24;
      }
      if (!isTeacherMode || teacherCanEdit) {
        card.setAttribute('onclick', `editSession_g(${i}, ${gi})`);
      } else {
        card.setAttribute('onclick', `viewSessionHistory_g(${i}, ${gi})`);
      }
    } else if (adminCanRecord) {
      // Ø§Ù„Ø£Ø¯Ù…ÙŠÙ†: ÙƒÙ„ Ø­ØµØ© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© â€” Ù…ÙØªÙˆØ­Ø© Ù„Ù„ØªØ³Ø¬ÙŠÙ„ Ø¨Ù„Ø§ Ù‚ÙŠÙˆØ¯
      card.setAttribute('onclick', `openSession_g(${i}, ${gi})`);
    } else if (isMissed) {
      card.setAttribute('onclick', `viewSessionHistory_g(${i}, ${gi})`);
    } else if (sessionIsOpen) {
      card.setAttribute('onclick', `openSession_g(${i}, ${gi})`);
    } else {
      card.setAttribute('onclick', '');
    }

    if (isRecorded) {
      card.classList.add('done');
      const recDate = recordedSessions[i].savedAt?.toDate
        ? recordedSessions[i].savedAt.toDate().toLocaleDateString('ar-DZ', {day:'numeric', month:'short'})
        : (recordedSessions[i].date || '');
      let editHint = '';
      if (!isTeacherMode) {
        editHint = `<div style="font-size:9px;color:var(--primary);font-weight:700;margin-top:3px">âœï¸ Ø§Ø¶ØºØ· Ù„Ù„ØªØ¹Ø¯ÙŠÙ„</div>`;
      } else {
        const rec2 = recordedSessions[i];
        const savedTs2 = rec2?.savedAt?.toDate ? rec2.savedAt.toDate() : (rec2?.date ? new Date(rec2.date + 'T00:00:00') : null);
        if (savedTs2) {
          const hrs = (Date.now() - savedTs2.getTime()) / (1000 * 60 * 60);
          if (hrs < 24) {
            const hrsLeft = Math.max(0, Math.ceil(24 - hrs));
            editHint = `<div style="font-size:9px;color:var(--primary);font-weight:700;margin-top:3px">âœï¸ ØªØ¹Ø¯ÙŠÙ„ (${hrsLeft}Ø³ Ù…ØªØ¨Ù‚ÙŠØ©)</div>`;
          } else {
            editHint = `<div style="font-size:9px;color:var(--text-muted);font-weight:700;margin-top:3px">ðŸ”’ Ø§Ù†ØªÙ‡Øª Ù…Ø¯Ø© Ø§Ù„ØªØ¹Ø¯ÙŠÙ„</div>`;
          }
        }
      }
      chipEl.innerHTML = `<span class="session-status-chip done-chip">âœ… Ù…Ø³Ø¬Ù‘Ù„Ø©</span>${recDate ? `<div style="font-size:9px;color:#059669;font-weight:700;margin-top:3px">${recDate}</div>` : ''}${editHint}`;
      const recStudents = recordedSessions[i].students || [];
      dotsEl.innerHTML = recStudents.length
        ? recStudents.map(s => {
            if (s.late)    return `<span class="sdot" style="background:#F59E0B;border-color:#F59E0B" title="${s.name}: Ù…ØªØ£Ø®Ø±"></span>`;
            if (s.present) return `<span class="sdot recorded" title="${s.name}: Ø­Ø§Ø¶Ø±"></span>`;
            return `<span class="sdot" title="${s.name}: ØºØ§Ø¦Ø¨"></span>`;
          }).join('')
        : `<span class="sdot recorded"></span>`;
    } else if (isMissed) {
      card.classList.add('missed');
      if (adminCanRecord) {
        chipEl.innerHTML = `<span class="session-status-chip" style="background:rgba(245,158,11,0.12);color:#d97706;border:1px solid rgba(245,158,11,0.25)">âš ï¸ ÙØ§Ø¦ØªØ©</span><div style="font-size:9px;color:var(--primary);font-weight:700;margin-top:3px">âœï¸ Ø§Ø¶ØºØ· Ù„Ù„ØªØ³Ø¬ÙŠÙ„</div>`;
      } else {
        chipEl.innerHTML = `<span class="session-status-chip" style="background:rgba(245,158,11,0.12);color:#d97706;border:1px solid rgba(245,158,11,0.25)">âš ï¸ ÙØ§Ø¦ØªØ©</span><div style="font-size:9px;color:#d97706;font-weight:700;margin-top:3px">Ø§Ù†ØªÙ‡Ù‰ ÙˆÙ‚ØªÙ‡Ø§</div>`;
      }
      dotsEl.innerHTML = students.length
        ? students.map(s => `<span class="sdot" style="opacity:0.4" title="${s.name}"></span>`).join('')
        : `<span class="sdot" style="opacity:0.4"></span>`;
    } else if (sessionIsOpen) {
      card.classList.add('current');
      const openedManually = isManuallyOpened(i);
      if (openedManually) {
        // ÙÙØªØ­Øª ÙŠØ¯ÙˆÙŠØ§Ù‹ Ù…Ù† Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† â€” Ù„Ø§ Ù‚ÙŠØ¯ ÙˆÙ‚Øª/ÙŠÙˆÙ…
        chipEl.innerHTML = `<span class="session-status-chip current-chip" style="background:rgba(59,130,246,0.12);color:#2563EB;border-color:rgba(59,130,246,0.3)">ðŸ”“ ÙÙØªØ­Øª Ù„Ùƒ Ù…Ù† Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©</span><div style="font-size:9px;color:#2563EB;font-weight:700;margin-top:3px">ÙŠÙ…ÙƒÙ†Ùƒ ØªØ³Ø¬ÙŠÙ„Ù‡Ø§ Ø§Ù„Ø¢Ù†</div>`;
      } else {
        // Ø§Ù„ÙˆÙ‚Øª Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ Ø­ØªÙ‰ Ù‚ÙÙ„ Ø§Ù„Ø­ØµØ© (23:59 Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±)
        const minsLeft2 = Math.max(0, (23 * 60 + 59) - (nowDZ.getHours() * 60 + nowDZ.getMinutes()));
        const timeHint2 = minsLeft2 > 60
          ? `${Math.ceil(minsLeft2/60)}Ø³ Ù…ØªØ¨Ù‚ÙŠØ©`
          : `${minsLeft2} Ø¯Ù‚ÙŠÙ‚Ø©`;
        const todayStr = nowDZ.toLocaleDateString('ar-DZ', {day:'numeric', month:'short'});
        chipEl.innerHTML = `<span class="session-status-chip current-chip">â–¶ Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©</span><div style="font-size:9px;color:var(--primary);font-weight:700;margin-top:3px">${todayStr} â€” â³ ${timeHint2}</div>`;
      }
      dotsEl.innerHTML = students.length
        ? students.map((s,idx) => `<span class="sdot ${idx===0?'current-dot':''}" title="${s.name}"></span>`).join('')
        : `<span class="sdot current-dot"></span>`;
    } else {
      card.classList.add('locked');
      // Ø§Ù„Ø­ØµØ© Ù…Ù‚ÙÙ„Ø© â€” Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙŠÙ‚Ø¯Ø± ÙŠØ³Ø¬Ù‘Ù„ ÙÙŠ Ø£ÙŠ ÙˆÙ‚Øª
      if (adminCanRecord) {
        chipEl.innerHTML = `<span class="session-status-chip" style="background:rgba(124,58,237,0.08);color:var(--primary);border:1px solid var(--border-2);font-size:9px">ðŸ“… ${sessionDay||'â€”'}</span><div style="font-size:9px;color:var(--primary);font-weight:700;margin-top:3px">âœï¸ Ø§Ø¶ØºØ· Ù„Ù„ØªØ³Ø¬ÙŠÙ„</div>`;
      } else if (sessionDay) {
        // Ø­Ø³Ø§Ø¨ ØªØ§Ø±ÙŠØ® Ø§Ù„ÙØªØ­ Ø§Ù„Ù‚Ø§Ø¯Ù… Ø¨ØªÙˆÙ‚ÙŠØª Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±
        const dayIdx3 = arabicDayNames.indexOf(sessionDay);
        const todayIdx3 = nowDZ.getDay();
        let daysUntil3 = (dayIdx3 - todayIdx3 + 7) % 7;
        // 0 = Ø§Ù„ÙŠÙˆÙ… Ù†ÙØ³Ù‡ Ù„ÙƒÙ† Ø§Ù„Ù†Ø§ÙØ°Ø© Ù…ØºÙ„Ù‚Ø© (Ù‚Ø¨Ù„ 01:00 Ø£Ùˆ Ù„ÙŠØ³Øª Ø§Ù„Ø­ØµØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ©) â†’ Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹ Ø§Ù„Ù‚Ø§Ø¯Ù…
        if (daysUntil3 === 0) daysUntil3 = 7;
        const opensOn3 = new Date(nowDZ); opensOn3.setDate(nowDZ.getDate() + daysUntil3);
        const opensStr3 = opensOn3.toLocaleDateString('ar-DZ', {weekday:'long', day:'numeric', month:'short'});
        chipEl.innerHTML = `<span class="session-status-chip locked-chip" style="font-size:9px">ðŸ”’ ${sessionDay}</span><div style="font-size:9px;color:#888;font-weight:700;margin-top:3px">ØªÙ†ÙØªØ­ ${opensStr3} 01:00</div>`;
      } else {
        chipEl.innerHTML = `<span class="session-status-chip locked-chip" style="font-size:9px">ðŸ“… ${sessionDay}</span>`;
      }
      dotsEl.innerHTML = students.length
        ? students.map(s => `<span class="sdot" title="${s.name}"></span>`).join('')
        : `<span class="sdot"></span>`;
    }
  }
}

// Ø¯Ø§Ù„Ø© ØªÙˆØ§ÙÙ‚ÙŠØ© Ù‚Ø¯ÙŠÙ…Ø© Ù„Ù„Ø£Ø¯Ù…ÙŠÙ†
function updateSessionCards(sessions, recordedSessions, teacherData) {
  updateSessionCardsForGroup(sessions, recordedSessions, teacherData, 0, teacherData);
}

// â”€â”€â”€ Ø¹Ø±Ø¶ Ø³Ø¬Ù„ Ø­ØµØ© ÙØ§Ø¦ØªØ© Ø£Ùˆ Ù…Ø³Ø¬Ù‘Ù„Ø© (Ù‚Ø±Ø§Ø¡Ø© ÙÙ‚Ø·) â”€â”€â”€
window.viewSessionHistory = (sessionNum) => {
  const record = _allRecordedSessions[sessionNum];
  const isMissed = !record;

  const recDate = record?.savedAt?.toDate
    ? record.savedAt.toDate().toLocaleDateString('ar-DZ', {weekday:'long', day:'numeric', month:'long'})
    : (record?.date || '');

  const studentsHtml = isMissed
    ? `<div style="text-align:center;padding:30px 20px">
        <div style="font-size:36px;margin-bottom:10px">âš ï¸</div>
        <div style="font-size:15px;font-weight:800;color:#d97706;margin-bottom:6px">Ù„Ù… ÙŠÙØ³Ø¬ÙŽÙ‘Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± Ù„Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©</div>
        <div style="font-size:12px;color:var(--text-muted)">Ø§Ù†ØªÙ‡Ù‰ ÙˆÙ‚Øª ØªØ³Ø¬ÙŠÙ„ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© â€” ØªÙ… Ù‚ÙÙ„Ù‡Ø§ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹</div>
      </div>`
    : (record.students || []).map(s => `
        <div class="att-student-row" style="pointer-events:none;opacity:${(s.present||s.late)?1:0.6}">
          <span class="att-student-id">${s.id || 'â€”'}</span>
          <span class="att-student-name">${s.name}</span>
          <span class="pay-badge" style="margin-right:auto;${s.late?'background:rgba(245,158,11,0.1);color:#d97706;border:1px solid rgba(245,158,11,0.3)':s.present?'background:var(--success-soft);color:#059669;border:1px solid rgba(16,185,129,0.25)':'background:var(--danger-soft);color:#DC2626;border:1px solid rgba(239,68,68,0.2)'}">
            ${s.late ? 'â° Ù…ØªØ£Ø®Ø±' : s.present ? 'âœ… Ø­Ø§Ø¶Ø±' : 'âŒ ØºØ§Ø¦Ø¨'}
          </span>
        </div>`).join('') || `<div style="text-align:center;padding:20px;color:var(--text-muted)">Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ°</div>`;

  const presentCount = isMissed ? 0 : (record.students || []).filter(s => s.present || s.late).length;
  const lateCountV   = isMissed ? 0 : (record.students || []).filter(s => s.late).length;
  const totalCount   = isMissed ? 0 : (record.students || []).length;

  openSessionModal(`
    <div class="session-att-header" style="background:${isMissed?'rgba(245,158,11,0.08)':'var(--success-soft)'};border-radius:24px 24px 0 0;border-bottom:1px solid var(--border)">
      <div style="font-size:22px">${isMissed ? 'âš ï¸' : 'ðŸ“‹'}</div>
      <div style="flex:1">
        <div style="font-size:16px;font-weight:900;color:var(--text)">Ø³Ø¬Ù„ Ø§Ù„Ø­ØµØ© ${sessionNum} â€” ${isMissed ? 'ÙØ§Ø¦ØªØ©' : 'Ù…Ø³Ø¬Ù‘Ù„Ø©'}</div>
        ${recDate ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px">ðŸ“… ${recDate}</div>` : ''}
      </div>
      ${!isMissed ? `<div style="font-size:13px;font-weight:800;color:var(--success)">${presentCount}/${totalCount} Ø­Ø§Ø¶Ø±${lateCountV ? ` <span style="color:#d97706;font-size:11px">(${lateCountV} Ù…ØªØ£Ø®Ø±)</span>` : ''}</div>` : ''}
      <button onclick="closeSessionModal()" style="padding:8px 16px;border-radius:12px;border:1px solid var(--border-2);background:var(--card);color:var(--text-muted);font-size:13px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700">âœ•</button>
    </div>
    <div style="padding:20px 24px">
      <div style="background:rgba(99,102,241,0.06);border:1px solid rgba(99,102,241,0.15);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:var(--text-muted);font-weight:700;text-align:center">
        ðŸ”’ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© ÙÙŠ ÙˆØ¶Ø¹ Ø§Ù„Ù‚Ø±Ø§Ø¡Ø© ÙÙ‚Ø· â€” Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ø¹Ù„ÙŠÙ‡Ø§
      </div>
      <div class="att-students-list">${studentsHtml}</div>
    </div>`);
};

// â”€â”€â”€ ÙØªØ­ Ø­ØµØ© Ù„ÙÙˆØ¬ Ù…Ø¹ÙŠÙ† â”€â”€â”€
window.openSession_g = (sessionNum, gi) => {
  currentOpenSession = sessionNum;
  window._currentGroupIdx = gi;
  // âœ… Ø¥ØµÙ„Ø§Ø­: Ù…Ø²Ø§Ù…Ù†Ø© _activeAttGroupIdx Ù…Ø¹ gi Ø­ØªÙ‰ ØªØ¹Ù…Ù„ addStudent Ø¨Ø´ÙƒÙ„ ØµØ­ÙŠØ­
  window._activeAttGroupIdx = gi;
  // â”€â”€ Ø¶Ù…Ø§Ù† Ø£Ù† currentAttTeacherId Ù…Ø­Ø¯Ø¯ Ø¯Ø§Ø¦Ù…Ø§Ù‹ (Ù…Ù‡Ù… Ù„Ø¯Ø§Ù„Ø© addStudent) â”€â”€
  if (!currentAttTeacherId && window.currentTeacherData?.uid) {
    currentAttTeacherId = window.currentTeacherData.uid; window.currentAttTeacherId = currentAttTeacherId;
  }

  // â”€â”€ Ø¯Ø§Ù„Ø© Ø¨Ù†Ø§Ø¡ HTML Ù„Ù„Ù€ modal â€” Ù…Ø­ÙÙˆØ¸Ø© Ø¹Ù„Ù‰ window Ù„Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø¨Ø¹Ø¯ Ø¥Ø¶Ø§ÙØ© ØªÙ„Ù…ÙŠØ° â”€â”€
  window._buildSessionModalHtml = () => {
    // âœ… Ø¥ØµÙ„Ø§Ø­: Ø¬Ù„Ø¨ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø° Ù…Ù† allTeachers Ø¹Ù†Ø¯ Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† (currentTeacherData ØºÙŠØ± Ù…Ø­Ø¯Ø¯)
    const teacherRecord = window.currentTeacherData || (allTeachers||[]).find(x => x.id === currentAttTeacherId) || {};
    const teacherGroups = teacherRecord.groups || window._activeAttGroups || [];
    const groupData = teacherGroups[gi];
    let students = currentAttStudents;
    if (groupData && groupData.students && groupData.students.length > 0) {
      const groupNames = new Set(groupData.students.map(s => s.trim().toLowerCase()));
      students = currentAttStudents.filter(s => groupNames.has(s.name.trim().toLowerCase()));
    }
    const studentsHtml = students.length
      ? students.map(s => {
          const { ps, rc } = getLivePayStatus(s);
          const { source, pack } = getStudentSourceInfo(s);
          const badgeHtml =
            ps === 'paid'   ? `<span class="pay-badge paid">âœ… Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
            ps === 'unpaid' ? `<span class="pay-badge unpaid">â³ ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
                             `<span class="pay-badge unknown">â€” Ù„Ø§ ØªØ°ÙƒØ±Ø©</span>`;
          const receiptHtml = rc ? `<span style="font-size:10px;font-family:monospace;color:var(--primary);background:var(--primary-light);padding:2px 7px;border-radius:6px;flex-shrink:0">${rc}</span>` : '';
          const sourceBadge =
            source === 'sheet'  ? `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(20,184,166,0.12);color:var(--teal);border:1px solid rgba(20,184,166,0.3);white-space:nowrap;flex-shrink:0">ðŸ“Š</span>` :
            source === 'ticket' ? `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);border:1px solid var(--border-2);white-space:nowrap;flex-shrink:0">ðŸŽŸï¸</span>` :
                                  `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(245,158,11,0.12);color:#92400e;border:1px solid rgba(245,158,11,0.3);white-space:nowrap;flex-shrink:0">âœï¸</span>`;
          const packBadge = pack ? `<span style="font-size:9px;padding:2px 6px;border-radius:99px;background:rgba(99,102,241,0.08);color:#4f46e5;border:1px solid rgba(99,102,241,0.18);white-space:nowrap;max-width:80px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:middle;flex-shrink:0" title="${pack}">ðŸ“¦</span>` : '';
          return `
          <div class="att-student-row" data-sid="${s.id}">
            <span class="att-student-id">${s.id}</span>
            <span class="att-student-name">${s.name}</span>
            ${badgeHtml}${receiptHtml}${sourceBadge}${packBadge}
            <div class="student-dots-row">
              ${Array.from({length:12},(_,i)=>`<span class="sdot ${i===sessionNum-1?'current-dot':''}"></span>`).join('')}
            </div>
            <div class="att-toggle" style="margin-right:auto">
              <div class="att-check ${s.present&&!s.late?'present':''}" title="Ø­Ø§Ø¶Ø±" onclick="toggleStudentAtt('${s.id}',true,this)">âœ“</div>
              <div class="att-check ${(!s.present&&s.marked)||(!s.present&&!s.late&&s.marked)?'absent':''}" title="ØºØ§Ø¦Ø¨" onclick="toggleStudentAtt('${s.id}',false,this)" style="font-size:12px">âœ—</div>
              <div class="att-check ${s.late?'late':''}" title="Ù…ØªØ£Ø®Ø±" onclick="toggleStudentLate('${s.id}',this)" style="font-size:11px">â°</div>
            </div>
            <button style="padding:4px 8px;border-radius:8px;border:1px solid rgba(239,68,68,0.3);background:var(--danger-soft);color:var(--danger);font-size:11px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700;flex-shrink:0" onclick="removeStudent('${s.id}')">Ø­Ø°Ù</button>
          </div>`;
        }).join('')
      : `<div style="text-align:center;padding:30px;color:var(--text-muted)">Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° â€” Ø£Ø¶Ù ØªÙ„Ø§Ù…ÙŠØ° Ø£ÙˆÙ„Ø§Ù‹</div>`;

    const groupName = groupData?.name || '';

    return `
      <div class="session-att-header" style="border-radius:24px 24px 0 0;border-bottom:1px solid var(--border)">
        <div style="font-size:22px">ðŸ“‹</div>
        <div style="flex:1">
          <div style="font-size:16px;font-weight:900;color:var(--text)">ØªØ³Ø¬ÙŠÙ„ Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© ${sessionNum} Ù…Ù† 12 ${groupName?`â€” ${groupName}`:''}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">Ø­Ø¯Ø¯ Ø§Ù„Ø­Ø¶ÙˆØ± Ù„ÙƒÙ„ ØªÙ„Ù…ÙŠØ° Ø«Ù… Ø§Ø­ÙØ¸</div>
        </div>
        <button onclick="closeSessionModal()" style="padding:8px 16px;border-radius:12px;border:1px solid var(--border-2);background:var(--card);color:var(--text-muted);font-size:13px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700">âœ•</button>
      </div>
      <div style="padding:20px 24px">
        <div class="att-summary-grid" style="margin-bottom:16px">
          <div class="att-summary-card"><div class="att-summary-n" id="att-total">0</div><div class="att-summary-l">Ø¥Ø¬Ù…Ø§Ù„ÙŠ</div></div>
          <div class="att-summary-card" style="background:var(--success-soft);border-color:rgba(16,185,129,0.2)"><div class="att-summary-n" id="att-present" style="color:var(--success)">0</div><div class="att-summary-l">Ø­Ø§Ø¶Ø±</div></div>
          <div class="att-summary-card" style="background:var(--danger-soft);border-color:rgba(239,68,68,0.15)"><div class="att-summary-n" id="att-absent" style="color:var(--danger)">0</div><div class="att-summary-l">ØºØ§Ø¦Ø¨</div></div>
          <div class="att-summary-card" style="background:rgba(245,158,11,0.08);border-color:rgba(245,158,11,0.2)"><div class="att-summary-n" id="att-late" style="color:#d97706">0</div><div class="att-summary-l">Ù…ØªØ£Ø®Ø±</div></div>
        </div>
        <div class="att-search-wrap" style="margin-bottom:12px">
          <span class="att-search-icon">ðŸ”</span>
          <input class="inp" type="text" id="att-search" placeholder="Ø§Ø¨Ø­Ø« Ø¹Ù† ØªÙ„Ù…ÙŠØ°..." style="padding-right:40px" oninput="filterStudents()">
        </div>
        <div class="att-students-list" id="att-students-list">${studentsHtml}</div>
        <div class="att-add-student" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);flex-direction:column;gap:8px">
          <div style="display:flex;gap:10px;width:100%">
            <div style="position:relative;flex:1">
              <input class="inp" type="text" id="new-student-name" placeholder="Ø§Ø¨Ø­Ø« Ø¨Ø§Ø³Ù… Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø£Ùˆ Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„..." style="width:100%;padding-left:40px" oninput="searchStudentSuggestions(this.value)">
              <span style="position:absolute;top:50%;left:14px;transform:translateY(-50%);font-size:16px;pointer-events:none">ðŸ”</span>
            </div>
            <button class="btn-primary" style="width:auto;padding:12px 20px;white-space:nowrap" onclick="addStudent()">âž• Ø¥Ø¶Ø§ÙØ©</button>
          </div>
          <div id="student-suggestions" style="display:none;background:white;border:1px solid var(--border-2);border-radius:14px;box-shadow:var(--shadow-lg);overflow:hidden;max-height:220px;overflow-y:auto;width:100%"></div>
          <div id="selected-student-info" style="display:none;background:linear-gradient(135deg,var(--primary-light),rgba(16,185,129,0.06));border:1px solid var(--border-2);border-radius:12px;padding:10px 14px;font-size:12px;font-weight:700;color:var(--text-2)"></div>
        </div>
        <button class="btn-primary" id="save-att-btn" onclick="saveSessionAttendance_g(${sessionNum}, ${gi})" style="margin-top:14px">ðŸ’¾ Ø­ÙØ¸ Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© ${sessionNum}</button>
      </div>`;
  };

  openSessionModal(window._buildSessionModalHtml());
  // âœ… Ø¥ØµÙ„Ø§Ø­: Ø­Ø³Ø§Ø¨ Ù…Ù„Ø®Øµ Ø§Ù„Ø­Ø¶ÙˆØ± Ø¹Ù„Ù‰ ØªÙ„Ø§Ù…ÙŠØ° Ø§Ù„ÙÙˆØ¬ ÙÙ‚Ø·
  const _grps = window.currentTeacherData?.groups || [];
  const _gData = _grps[gi];
  if (_gData && _gData.students && _gData.students.length > 0) {
    const _gNames = new Set(_gData.students.map(s => s.trim().toLowerCase()));
    const _gStudents = currentAttStudents.filter(s => _gNames.has(s.name.trim().toLowerCase()));
    updateAttSummary(_gStudents);
  } else {
    updateAttSummary(currentAttStudents);
  }
};

// â”€â”€â”€ ÙØªØ­ Ø­ØµØ© Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† (Ø¯Ø§Ù„Ø© ØªÙˆØ§ÙÙ‚ÙŠØ©) â”€â”€â”€
window.openSession = (sessionNum) => {
  const card = document.getElementById(`session-card-g0-${sessionNum}`) || document.getElementById(`session-card-${sessionNum}`);
  if (!card || card.classList.contains('locked')) return;
  if (card.classList.contains('done')) {
    showToast('âœ… Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© Ù…Ø³Ø¨Ù‚Ø§Ù‹', false); return;
  }
  openSession_g(sessionNum, window._currentGroupIdx || 0);
};

// â”€â”€â”€ ØªØ¹Ø¯ÙŠÙ„ Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© â€” Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† ÙÙ‚Ø· â”€â”€â”€
// â”€â”€â”€ Ø¥Ø¹Ø§Ø¯Ø© ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ù† Ø§Ù„ØµÙØ± â€” Ø­Ø°Ù ÙƒÙ„ sessionAttendance Ù„Ù„Ø£Ø³ØªØ§Ø° â”€â”€â”€
window.resetAttendance = async () => {
  const tid = currentAttTeacherId;
  if (!tid) return;
  const teacherName = document.getElementById('att-modal-teacher-name')?.textContent || 'Ø§Ù„Ø£Ø³ØªØ§Ø°';

  const confirmed = await EPUI.confirm(`âš ï¸ Ø³ÙŠØªÙ… Ø­Ø°Ù Ø¬Ù…ÙŠØ¹ Ø³Ø¬Ù„Ø§Øª Ø§Ù„Ø­Ø¶ÙˆØ± Ù„Ù„Ø£Ø³ØªØ§Ø° "${teacherName}" Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹.\n\nÙ‡Ø°Ù‡ Ø§Ù„Ø¹Ù…Ù„ÙŠØ© Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ±Ø§Ø¬Ø¹ Ø¹Ù†Ù‡Ø§.\n\nÙ‡Ù„ Ø£Ù†Øª Ù…ØªØ£ÙƒØ¯ØŸ`, 'Ø­Ø°Ù Ø§Ù„Ø­Ø¶ÙˆØ±', { danger: true });
  if (!confirmed) return;

  // ØªØ£ÙƒÙŠØ¯ Ø«Ø§Ù†Ù
  const confirmed2 = await EPUI.confirm(`ØªØ£ÙƒÙŠØ¯ Ø£Ø®ÙŠØ±: Ø­Ø°Ù ÙƒÙ„ Ø³Ø¬Ù„Ø§Øª Ø­Ø¶ÙˆØ± "${teacherName}"ØŸ`, 'ØªØ£ÙƒÙŠØ¯ Ù†Ù‡Ø§Ø¦ÙŠ', { danger: true });
  if (!confirmed2) return;

  try {
    // Ø¬Ù„Ø¨ ÙƒÙ„ docs Ø§Ù„Ø®Ø§ØµØ© Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø£Ø³ØªØ§Ø° Ù…Ù† sessionAttendance
    const q = query(
      collection(db, 'sessionAttendance'),
      where('teacherId', '>=', tid + '_g'),
      where('teacherId', '<=', tid + '_g\uf8ff')
    );
    const snap = await getDocs(q);

    if (snap.empty) {
      showToast('Ù„Ø§ ØªÙˆØ¬Ø¯ Ø³Ø¬Ù„Ø§Øª Ø­Ø¶ÙˆØ± Ù„Ù‡Ø°Ø§ Ø§Ù„Ø£Ø³ØªØ§Ø°', false);
      return;
    }

    // Ø­Ø°Ù batch
    const batch = writeBatch(db);
    snap.docs.forEach(d => batch.delete(d.ref));
    await batch.commit();

    // ØªØµÙÙŠØ± Ø§Ù„Ù…ØªØºÙŠØ±Ø§Øª Ø§Ù„Ù…Ø­Ù„ÙŠØ©
    _allRecordedSessions = {};
    _allRecordedSessionsByGroup = {};

    await addLog('ðŸ”„ Ø¥Ø¹Ø§Ø¯Ø© Ø¶Ø¨Ø· Ø§Ù„Ø­Ø¶ÙˆØ±', `ØªÙ… Ø­Ø°Ù ${snap.size} Ø³Ø¬Ù„ Ø­Ø¶ÙˆØ± Ù„Ù„Ø£Ø³ØªØ§Ø° ${teacherName}`, 'âš ï¸');
    showToast(`âœ… ØªÙ… Ø­Ø°Ù ${snap.size} Ø³Ø¬Ù„ â€” Ø§Ù„Ø­Ø¶ÙˆØ± Ø¬Ø§Ù‡Ø² Ù„Ù„ØªØ³Ø¬ÙŠÙ„ Ù…Ù† Ø¬Ø¯ÙŠØ¯`);
    closeAttModal();
  } catch(e) {
    showToast('Ø®Ø·Ø£: ' + e.message, true);
  }
};

// â”€â”€â”€ picker: Ø§Ø®ØªÙŠØ§Ø± Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© Ù„Ù„ØªØ¹Ø¯ÙŠÙ„ â”€â”€â”€
window.openEditSessionPicker = () => {
  const tid = currentAttTeacherId;
  if (!tid) return;

  // Ø¬Ù…Ø¹ ÙƒÙ„ Ø§Ù„Ø­ØµØµ Ø§Ù„Ù…Ø³Ø¬Ù‘Ù„Ø© Ù…Ù† Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø£ÙÙˆØ§Ø¬
  const allRecorded = []; // { sessionNum, gi, groupName, date, present, total }
  const groups = window._activeAttGroups || [];

  Object.entries(_allRecordedSessionsByGroup || {}).forEach(([giStr, sessions]) => {
    const gi = parseInt(giStr);
    const groupName = groups[gi]?.name || (Object.keys(_allRecordedSessionsByGroup).length > 1 ? `ÙÙˆØ¬ ${gi+1}` : '');
    Object.entries(sessions).forEach(([num, record]) => {
      const present = (record.students || []).filter(s => s.present).length;
      const total   = (record.students || []).length;
      const date    = record.savedAt?.toDate
        ? record.savedAt.toDate().toLocaleDateString('ar-DZ', {day:'numeric', month:'long'})
        : (record.date || '');
      allRecorded.push({ sessionNum: parseInt(num), gi, groupName, date, present, total });
    });
  });

  if (!allRecorded.length) {
    showToast('âš ï¸ Ù„Ø§ ØªÙˆØ¬Ø¯ Ø­ØµØµ Ù…Ø³Ø¬Ù‘Ù„Ø© Ù„Ù‡Ø°Ø§ Ø§Ù„Ø£Ø³ØªØ§Ø° Ø¨Ø¹Ø¯', true);
    return;
  }

  // ØªØ±ØªÙŠØ¨: ÙÙˆØ¬ Ø«Ù… Ø±Ù‚Ù… Ø§Ù„Ø­ØµØ©
  allRecorded.sort((a, b) => a.gi - b.gi || a.sessionNum - b.sessionNum);

  const rowsHtml = allRecorded.map(r => `
    <div onclick="editSession_g(${r.sessionNum}, ${r.gi})"
      style="display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:14px;border:1.5px solid var(--border);background:white;cursor:pointer;transition:all 0.2s;margin-bottom:8px"
      onmouseover="this.style.borderColor='var(--primary)';this.style.background='var(--primary-light)'"
      onmouseout="this.style.borderColor='var(--border)';this.style.background='white'">
      <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,rgba(217,119,6,0.12),rgba(245,158,11,0.08));display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;color:#b45309;flex-shrink:0">${r.sessionNum}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:14px;font-weight:800;color:var(--text)">
          Ø­ØµØ© ${r.sessionNum}${r.groupName ? ` â€” ${r.groupName}` : ''}
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px">
          ${r.date ? `ðŸ“… ${r.date} Â· ` : ''}ðŸ‘¥ ${r.present}/${r.total} Ø­Ø§Ø¶Ø±
        </div>
      </div>
      <div style="font-size:12px;font-weight:800;color:#b45309;flex-shrink:0">ØªØ¹Ø¯ÙŠÙ„ âœï¸</div>
    </div>`).join('');

  openSessionModal(`
    <div class="session-att-header" style="border-radius:24px 24px 0 0;border-bottom:1px solid var(--border);background:linear-gradient(135deg,rgba(245,158,11,0.08),rgba(124,58,237,0.04))">
      <div style="font-size:22px">âœï¸</div>
      <div style="flex:1">
        <div style="font-size:16px;font-weight:900;color:var(--text)">Ø§Ø®ØªØ± Ø§Ù„Ø­ØµØ© Ù„Ù„ØªØ¹Ø¯ÙŠÙ„</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${allRecorded.length} Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø©</div>
      </div>
      <button onclick="closeSessionModal()" style="padding:8px 16px;border-radius:12px;border:1px solid var(--border-2);background:var(--card);color:var(--text-muted);font-size:13px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700">âœ•</button>
    </div>
    <div style="padding:20px 24px">${rowsHtml}</div>`);
};

window.editSession_g = async (sessionNum, gi) => {
  const tid = currentAttTeacherId;
  if (!tid) return;

  // Ù†ÙØ³ Ø§Ù„Ù…ÙØªØ§Ø­ Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… ÙÙŠ saveSessionAttendance_g
  const sessionKey = `${tid}_g${gi}_session_${sessionNum}`;
  const docRef     = doc(db, 'sessionAttendance', sessionKey);
  const docSnap    = await getDoc(docRef);

  let savedStudents = [];
  if (docSnap.exists()) {
    savedStudents = docSnap.data().students || [];
  } else {
    showToast('âš ï¸ Ù„Ù… ÙŠÙØ¹Ø«Ø± Ø¹Ù„Ù‰ Ø³Ø¬Ù„ Ù„Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©', true);
    return;
  }

  // âœ… ØªØ­Ù‚Ù‚ Ù…Ù† Ù†Ø§ÙØ°Ø© 24 Ø³Ø§Ø¹Ø© Ù„Ù„Ø£Ø³ØªØ§Ø° ÙÙ‚Ø·
  if (isTeacherMode) {
    const recData  = docSnap.data();
    const savedTs  = recData?.savedAt?.toDate ? recData.savedAt.toDate()
                   : (recData?.date ? new Date(recData.date + 'T00:00:00') : null);
    if (savedTs) {
      const hoursSince = (Date.now() - savedTs.getTime()) / (1000 * 60 * 60);
      if (hoursSince >= 24) {
        showToast('ðŸ”’ Ø§Ù†ØªÙ‡Øª Ù…Ø¯Ø© Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â€” ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ø®Ù„Ø§Ù„ 24 Ø³Ø§Ø¹Ø© ÙÙ‚Ø· Ù…Ù† ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ±', true);
        return;
      }
    }
  }

  // ØªØ­Ù…ÙŠÙ„ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° Ø¥Ù„Ù‰ currentAttStudents
  currentAttStudents = savedStudents.map(s => ({ ...s, marked: true })); window.currentAttStudents = currentAttStudents;
  currentOpenSession = sessionNum;
  window._currentGroupIdx = gi;
  window._activeAttGroupIdx = gi; // âœ… Ø¥ØµÙ„Ø§Ø­: Ù…Ø²Ø§Ù…Ù†Ø© _activeAttGroupIdx Ù„Ø¯Ø§Ù„Ø© addStudent
  window._editingDocRef    = docRef;

  const teacherGroups = (window.currentTeacherData?.groups) || (allTeachers||[]).find(x => x.id === currentAttTeacherId)?.groups || window._activeAttGroups || [];
  const groupName = teacherGroups[gi]?.name || '';

  const studentsHtml = () => currentAttStudents.length
    ? currentAttStudents.map(s => {
        const { ps, rc } = getLivePayStatus(s);
        const { source, pack } = getStudentSourceInfo(s);
        const badgeHtml =
          ps === 'paid'   ? `<span class="pay-badge paid">âœ… Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
          ps === 'unpaid' ? `<span class="pay-badge unpaid">â³ ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„Ø©</span>` :
                           `<span class="pay-badge unknown">â€” Ù„Ø§ ØªØ°ÙƒØ±Ø©</span>`;
        const receiptHtml = rc ? `<span style="font-size:10px;font-family:monospace;color:var(--primary);background:var(--primary-light);padding:2px 7px;border-radius:6px;flex-shrink:0">${rc}</span>` : '';
        const sourceBadge =
          source === 'sheet'  ? `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(20,184,166,0.12);color:var(--teal);border:1px solid rgba(20,184,166,0.3);white-space:nowrap;flex-shrink:0" title="Ù…Ù† Google Sheet">ðŸ“Š</span>` :
          source === 'ticket' ? `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);border:1px solid var(--border-2);white-space:nowrap;flex-shrink:0" title="Ù…Ù† Ø§Ù„ØªØ°Ø§ÙƒØ±">ðŸŽŸï¸</span>` :
                                `<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:99px;background:rgba(245,158,11,0.12);color:#92400e;border:1px solid rgba(245,158,11,0.3);white-space:nowrap;flex-shrink:0" title="Ù…Ø¶Ø§Ù ÙŠØ¯ÙˆÙŠØ§Ù‹">âœï¸</span>`;
        const packBadge = pack ? `<span style="font-size:9px;padding:2px 6px;border-radius:99px;background:rgba(99,102,241,0.08);color:#4f46e5;border:1px solid rgba(99,102,241,0.18);white-space:nowrap;flex-shrink:0" title="${pack}">ðŸ“¦</span>` : '';
        return `
        <div class="att-student-row" data-sid="${s.id}">
          <span class="att-student-id">${s.id}</span>
          <span class="att-student-name">${s.name}</span>
          ${badgeHtml}${receiptHtml}${sourceBadge}${packBadge}
          <div class="att-toggle" style="margin-right:auto">
            <div class="att-check ${s.present&&!s.late?'present':''}" title="Ø­Ø§Ø¶Ø±" onclick="toggleStudentAtt('${s.id}',true,this)">âœ“</div>
            <div class="att-check ${!s.present&&!s.late&&s.marked?'absent':''}" title="ØºØ§Ø¦Ø¨" onclick="toggleStudentAtt('${s.id}',false,this)" style="font-size:12px">âœ—</div>
            <div class="att-check ${s.late?'late':''}" title="Ù…ØªØ£Ø®Ø±" onclick="toggleStudentLate('${s.id}',this)" style="font-size:11px">â°</div>
          </div>
          <button style="padding:4px 8px;border-radius:8px;border:1px solid rgba(239,68,68,0.3);background:var(--danger-soft);color:var(--danger);font-size:11px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700;flex-shrink:0" onclick="removeStudent('${s.id}')">Ø­Ø°Ù</button>
        </div>`;
      }).join('')
    : `<div style="text-align:center;padding:30px;color:var(--text-muted)">Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° ÙÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©</div>`;

  // âœ… Ø¥ØµÙ„Ø§Ø­: ØªØ¹Ø±ÙŠÙ _buildSessionModalHtml Ø­ØªÙ‰ ØªØ¹Ù…Ù„ addStudent Ø¨Ø´ÙƒÙ„ ØµØ­ÙŠØ­ Ø¯Ø§Ø®Ù„ modal Ø§Ù„ØªØ¹Ø¯ÙŠÙ„
  window._buildSessionModalHtml = () => `
    <div class="session-att-header" style="border-radius:24px 24px 0 0;border-bottom:1px solid var(--border);background:linear-gradient(135deg,rgba(245,158,11,0.08),rgba(124,58,237,0.06))">
      <div style="font-size:22px">âœï¸</div>
      <div style="flex:1">
        <div style="font-size:16px;font-weight:900;color:var(--text)">ØªØ¹Ø¯ÙŠÙ„ Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© ${sessionNum} Ù…Ù† 12 ${groupName?`â€” ${groupName}`:''}</div>
        <div id="edit-session-time-hint" style="font-size:12px;color:#d97706;font-weight:700;margin-top:2px">âš ï¸ Ø£Ù†Øª ØªØ¹Ø¯Ù‘Ù„ Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© Ù…Ø³Ø¨Ù‚Ø§Ù‹</div>
      </div>
      <button onclick="closeSessionModal()" style="padding:8px 16px;border-radius:12px;border:1px solid var(--border-2);background:var(--card);color:var(--text-muted);font-size:13px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700">âœ•</button>
    </div>
    <div style="padding:20px 24px">
      <div class="att-summary-grid" style="margin-bottom:16px">
        <div class="att-summary-card"><div class="att-summary-n" id="att-total">0</div><div class="att-summary-l">Ø¥Ø¬Ù…Ø§Ù„ÙŠ</div></div>
        <div class="att-summary-card" style="background:var(--success-soft);border-color:rgba(16,185,129,0.2)"><div class="att-summary-n" id="att-present" style="color:var(--success)">0</div><div class="att-summary-l">Ø­Ø§Ø¶Ø±</div></div>
        <div class="att-summary-card" style="background:var(--danger-soft);border-color:rgba(239,68,68,0.15)"><div class="att-summary-n" id="att-absent" style="color:var(--danger)">0</div><div class="att-summary-l">ØºØ§Ø¦Ø¨</div></div>
        <div class="att-summary-card" style="background:rgba(245,158,11,0.08);border-color:rgba(245,158,11,0.2)"><div class="att-summary-n" id="att-late" style="color:#d97706">0</div><div class="att-summary-l">Ù…ØªØ£Ø®Ø±</div></div>
      </div>
      <div class="att-search-wrap" style="margin-bottom:12px">
        <span class="att-search-icon">ðŸ”</span>
        <input class="inp" type="text" id="att-search" placeholder="Ø§Ø¨Ø­Ø« Ø¹Ù† ØªÙ„Ù…ÙŠØ°..." style="padding-right:40px" oninput="filterStudents()">
      </div>
      <div class="att-students-list" id="att-students-list">${studentsHtml()}</div>
      <div class="att-add-student" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);flex-direction:column;gap:8px">
        <div style="display:flex;gap:10px;width:100%">
          <div style="position:relative;flex:1">
            <input class="inp" type="text" id="new-student-name" placeholder="Ø§Ø¨Ø­Ø« Ø¨Ø§Ø³Ù… Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø£Ùˆ Ø±Ù‚Ù… Ø§Ù„ÙˆØµÙ„..." style="width:100%;padding-left:40px" oninput="searchStudentSuggestions(this.value)">
            <span style="position:absolute;top:50%;left:14px;transform:translateY(-50%);font-size:16px;pointer-events:none">ðŸ”</span>
          </div>
          <button class="btn-primary" style="width:auto;padding:12px 20px;white-space:nowrap" onclick="addStudent()">âž• Ø¥Ø¶Ø§ÙØ©</button>
        </div>
        <div id="student-suggestions" style="display:none;background:white;border:1px solid var(--border-2);border-radius:14px;box-shadow:var(--shadow-lg);overflow:hidden;max-height:220px;overflow-y:auto;width:100%"></div>
        <div id="selected-student-info" style="display:none;background:linear-gradient(135deg,var(--primary-light),rgba(16,185,129,0.06));border:1px solid var(--border-2);border-radius:12px;padding:10px 14px;font-size:12px;font-weight:700;color:var(--text-2)"></div>
      </div>
      <button class="btn-primary" id="save-att-btn" onclick="saveEditedSession_g(${sessionNum}, ${gi})" style="margin-top:14px;background:linear-gradient(135deg,#d97706,#b45309)">ðŸ’¾ Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø¹Ù„Ù‰ Ø§Ù„Ø­ØµØ© ${sessionNum}</button>
    </div>`;

  openSessionModal(window._buildSessionModalHtml());
  updateAttSummary(currentAttStudents);

  // âœ… ØªØ­Ø¯ÙŠØ« hint Ø§Ù„ÙˆÙ‚Øª Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ Ù„Ù„ØªØ¹Ø¯ÙŠÙ„
  if (isTeacherMode) {
    const recData2 = docSnap.data();
    const ts2 = recData2?.savedAt?.toDate ? recData2.savedAt.toDate()
              : (recData2?.date ? new Date(recData2.date + 'T00:00:00') : null);
    const hintEl = document.getElementById('edit-session-time-hint');
    if (hintEl && ts2) {
      const hrsLeft = Math.max(0, 24 - (Date.now() - ts2.getTime()) / (1000 * 60 * 60));
      const minsLeft = Math.ceil(hrsLeft * 60);
      if (minsLeft > 60) {
        hintEl.textContent = `âœï¸ ÙŠÙ…ÙƒÙ†Ùƒ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â€” Ù…ØªØ¨Ù‚ÙŠ ${Math.ceil(hrsLeft)} Ø³Ø§Ø¹Ø©`;
        hintEl.style.color = '#059669';
      } else {
        hintEl.textContent = `âš ï¸ ØªÙ†ØªÙ‡ÙŠ Ù…Ø¯Ø© Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ø®Ù„Ø§Ù„ ${minsLeft} Ø¯Ù‚ÙŠÙ‚Ø©`;
        hintEl.style.color = '#d97706';
      }
    }
  }
};

// â”€â”€â”€ Ø­ÙØ¸ ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© â”€â”€â”€
window.saveEditedSession_g = async (sessionNum, gi) => {
  const docRef = window._editingDocRef;
  if (!docRef) { showToast('Ø®Ø·Ø£: Ù„Ù… ÙŠÙØ­Ø¯Ø¯ Ø³Ø¬Ù„ Ù„Ù„ØªØ¹Ø¯ÙŠÙ„', true); return; }

  // âœ… ØªØ­Ù‚Ù‚ Ø£Ø®ÙŠØ± Ù…Ù† Ù†Ø§ÙØ°Ø© 24 Ø³Ø§Ø¹Ø© Ù‚Ø¨Ù„ Ø§Ù„Ø­ÙØ¸ (Ø­Ù…Ø§ÙŠØ© Ø¥Ø¶Ø§ÙÙŠØ© Ù„Ù„Ø£Ø³ØªØ§Ø°)
  if (isTeacherMode) {
    const snap24 = await getDoc(docRef);
    if (snap24.exists()) {
      const d = snap24.data();
      const ts = d?.savedAt?.toDate ? d.savedAt.toDate() : (d?.date ? new Date(d.date + 'T00:00:00') : null);
      if (ts && (Date.now() - ts.getTime()) / (1000 * 60 * 60) >= 24) {
        showToast('ðŸ”’ Ø§Ù†ØªÙ‡Øª Ù…Ø¯Ø© Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â€” Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„Ø­ÙØ¸ Ø¨Ø¹Ø¯ 24 Ø³Ø§Ø¹Ø©', true);
        closeSessionModal();
        return;
      }
    }
  }

  try {
    // âœ… Ù‚Ø±Ø§Ø¡Ø© Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ù† DOM â€” Ø§Ù„Ù…ØµØ¯Ø± Ø§Ù„ÙˆØ­ÙŠØ¯ Ù„Ù„Ø­Ù‚ÙŠÙ‚Ø© (ÙŠØ´Ù…Ù„ ÙˆØ¶Ø¹ "Ù…ØªØ£Ø®Ø±")
    const domData = readAttendanceFromDOM();
    const savedStudents = domData
      ? domData
      : currentAttStudents.map(s => ({ id: s.id, name: s.name, present: !!s.present, late: !!s.late }));

    if (savedStudents.length === 0) {
      showToast('âš ï¸ Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° Ù„Ù„Ø­ÙØ¸ â€” Ø­Ø§ÙˆÙ„ Ù…Ø±Ø© Ø£Ø®Ø±Ù‰', true);
      return;
    }
    await setDoc(docRef, {
      teacherId: currentAttTeacherId + `_g${gi}`,
      sessionNum,
      students: savedStudents,
      editedAt: serverTimestamp(),
      editedByAdmin: true
    }, { merge: true });

    // âœ… Ø¥ØµÙ„Ø§Ø­: ØªØ­Ø¯ÙŠØ« _allRecordedSessionsByGroup ÙÙŠ Ø§Ù„Ø°Ø§ÙƒØ±Ø© Ø­ØªÙ‰ ÙŠØ¹ÙƒØ³ Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø± Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª ÙÙˆØ±Ø§Ù‹
    if (!_allRecordedSessionsByGroup[gi]) _allRecordedSessionsByGroup[gi] = {};
    _allRecordedSessionsByGroup[gi][sessionNum] = {
      ...((_allRecordedSessionsByGroup[gi][sessionNum]) || {}),
      students: savedStudents,
      sessionNum,
      editedByAdmin: true
    };
    if (gi === 0) _allRecordedSessions[sessionNum] = _allRecordedSessionsByGroup[gi][sessionNum];

    const present = savedStudents.filter(s => s.present).length;
    const groupName = (window.currentTeacherData?.groups||[])[gi]?.name || '';
    await addLog('âœï¸ ØªØ¹Ø¯ÙŠÙ„ Ø­Ø¶ÙˆØ±', `Ø§Ù„Ø­ØµØ© ${sessionNum}${groupName?' â€” '+groupName:''} â€” ${present}/${savedStudents.length} Ø­Ø§Ø¶Ø±`, 'ðŸ”§');
    showToast('âœ… ØªÙ… Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª');
    closeSessionModal();
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ Ø¹Ø±Ø¶ Ø³Ø¬Ù„ Ø­ØµØ© ÙØ§Ø¦ØªØ© Ø£Ùˆ Ù…Ø³Ø¬Ù‘Ù„Ø© â€” Ù…Ø¹ Ø§Ù„Ø£ÙÙˆØ§Ø¬ â”€â”€â”€
window.viewSessionHistory_g = (sessionNum, gi) => {
  const recordedSessions = _allRecordedSessionsByGroup[gi] || {};
  const record = recordedSessions[sessionNum];
  const isMissed = !record;
  const recDate = record?.savedAt?.toDate
    ? record.savedAt.toDate().toLocaleDateString('ar-DZ', {weekday:'long', day:'numeric', month:'long'})
    : (record?.date || '');
  const studentsHtml = isMissed
    ? `<div style="text-align:center;padding:30px 20px">
        <div style="font-size:36px;margin-bottom:10px">âš ï¸</div>
        <div style="font-size:15px;font-weight:800;color:#d97706;margin-bottom:6px">Ù„Ù… ÙŠÙØ³Ø¬ÙŽÙ‘Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± Ù„Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©</div>
        <div style="font-size:12px;color:var(--text-muted)">Ø§Ù†ØªÙ‡Ù‰ ÙˆÙ‚Øª ØªØ³Ø¬ÙŠÙ„ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© â€” ØªÙ… Ù‚ÙÙ„Ù‡Ø§ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹</div>
      </div>`
    : (record.students || []).map(s => `
        <div class="att-student-row" style="pointer-events:none;opacity:${(s.present||s.late)?1:0.6}">
          <span class="att-student-id">${s.id || 'â€”'}</span>
          <span class="att-student-name">${s.name}</span>
          <span class="pay-badge ${s.late ? '' : s.present ? 'paid' : 'unpaid'}" style="margin-right:auto;${s.late ? 'background:rgba(245,158,11,0.1);color:#d97706;border:1px solid rgba(245,158,11,0.3)' : ''}">
            ${s.late ? 'â° Ù…ØªØ£Ø®Ø±' : s.present ? 'âœ… Ø­Ø§Ø¶Ø±' : 'âŒ ØºØ§Ø¦Ø¨'}
          </span>
        </div>`).join('') || `<div style="text-align:center;padding:20px;color:var(--text-muted)">Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ°</div>`;
  const presentCount = isMissed ? 0 : (record.students || []).filter(s => s.present || s.late).length;
  const lateCount    = isMissed ? 0 : (record.students || []).filter(s => s.late).length;
  const totalCount   = isMissed ? 0 : (record.students || []).length;
  openSessionModal(`
    <div class="session-att-header" style="background:${isMissed?'rgba(245,158,11,0.08)':'var(--success-soft)'};border-radius:24px 24px 0 0;border-bottom:1px solid var(--border)">
      <div style="font-size:22px">${isMissed ? 'âš ï¸' : 'ðŸ“‹'}</div>
      <div style="flex:1">
        <div style="font-size:16px;font-weight:900;color:var(--text)">Ø³Ø¬Ù„ Ø§Ù„Ø­ØµØ© ${sessionNum} â€” ${isMissed ? 'ÙØ§Ø¦ØªØ©' : 'Ù…Ø³Ø¬Ù‘Ù„Ø©'}</div>
        ${recDate ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px">ðŸ“… ${recDate}</div>` : ''}
      </div>
      ${!isMissed ? `<div style="font-size:13px;font-weight:800;color:var(--success)">${presentCount}/${totalCount} Ø­Ø§Ø¶Ø±</div>` : ''}
      <button onclick="closeSessionModal()" style="padding:8px 16px;border-radius:12px;border:1px solid var(--border-2);background:var(--card);color:var(--text-muted);font-size:13px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700">âœ•</button>
    </div>
    <div style="padding:20px 24px">
      <div style="background:rgba(99,102,241,0.06);border:1px solid rgba(99,102,241,0.15);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:var(--text-muted);font-weight:700;text-align:center">
        ðŸ”’ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ© ÙÙŠ ÙˆØ¶Ø¹ Ø§Ù„Ù‚Ø±Ø§Ø¡Ø© ÙÙ‚Ø· â€” Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ø¹Ù„ÙŠÙ‡Ø§
      </div>
      <div class="att-students-list">${studentsHtml}</div>
    </div>`);
};

window.viewSessionHistory = (sessionNum) => {
  viewSessionHistory_g(sessionNum, window._currentGroupIdx || 0);
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// â”€â”€ Ø¯Ø§Ù„Ø© Ù‚Ø±Ø§Ø¡Ø© Ø­Ø§Ù„Ø© Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ù† DOM â€” Ø§Ù„Ù…ØµØ¯Ø± Ø§Ù„ÙˆØ­ÙŠØ¯ Ù„Ù„Ø­Ù‚ÙŠÙ‚Ø© â”€â”€
// ØªÙØ±Ø¬Ø¹: { id, name, present, late } Ù„ÙƒÙ„ ØµÙ
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function readAttendanceFromDOM() {
  const rows = document.querySelectorAll('#session-modal-inner .att-student-row');
  if (!rows.length) return null;
  return Array.from(rows).map(row => {
    const sid  = row.getAttribute('data-sid') || '';
    const name = row.querySelector('.att-student-name')?.textContent?.trim() || '';
    const btns = row.querySelectorAll('.att-check');
    const presentBtn = btns[0];
    const lateBtn    = btns[2];
    const isLate     = lateBtn    ? lateBtn.classList.contains('late')    : false;
    const isPresent  = presentBtn ? presentBtn.classList.contains('present') : false;
    return { id: sid, name, present: isPresent || isLate, late: isLate };
  });
}

// Ø­ÙØ¸ Ø­Ø¶ÙˆØ± Ø­ØµØ© Ù…Ø¹ÙŠÙ†Ø© â€” Ù…Ø¹ Ø§Ù„ÙÙˆØ¬
window.saveSessionAttendance_g = async (sessionNum, gi) => {
  if (!currentAttTeacherId && window.currentTeacherData?.uid) {
    currentAttTeacherId = window.currentTeacherData.uid;
    window.currentAttTeacherId = currentAttTeacherId;
  }
  if (!currentAttTeacherId) {
    showToast('âš ï¸ Ø®Ø·Ø£: Ù„Ù… ÙŠØªÙ… ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø£Ø³ØªØ§Ø°ØŒ ÙŠØ±Ø¬Ù‰ Ø¥Ø¹Ø§Ø¯Ø© ØªØ­Ù…ÙŠÙ„ Ø§Ù„ØµÙØ­Ø©', true);
    return;
  }
  const groupSuffix  = `_g${gi}`;
  const sessionKey   = `${currentAttTeacherId}${groupSuffix}_session_${sessionNum}`;
  const todayDateKey = new Date().toISOString().slice(0, 10);

  // âœ… Ø§Ù„Ù‚Ø±Ø§Ø¡Ø© Ù…Ù† DOM Ø£ÙˆÙ„Ø§Ù‹ØŒ fallback Ù„Ù„Ø°Ø§ÙƒØ±Ø©
  const domData = readAttendanceFromDOM();
  const studentsToSave = domData
    ? domData
    : currentAttStudents.map(s => ({ id: s.id, name: s.name, present: !!s.present, late: !!s.late }));

  if (!studentsToSave.length) {
    showToast('âš ï¸ Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° Ù„Ù„Ø­ÙØ¸', true);
    return;
  }

  const record = {
    teacherId: currentAttTeacherId + groupSuffix,
    sessionNum,
    date: todayDateKey,
    savedAt: serverTimestamp(),
    students: studentsToSave
  };
  try {
    await setDoc(doc(db, 'sessionAttendance', sessionKey), record);
    if (!_allRecordedSessionsByGroup[gi]) _allRecordedSessionsByGroup[gi] = {};
    _allRecordedSessionsByGroup[gi][sessionNum] = { ...record, savedAt: new Date() };
    if (gi === 0) _allRecordedSessions[sessionNum] = _allRecordedSessionsByGroup[gi][sessionNum];
    const present = studentsToSave.filter(s => s.present).length;
    const late    = studentsToSave.filter(s => s.late).length;
    const teacherGroups = window.currentTeacherData?.groups || (allTeachers||[]).find(x=>x.id===currentAttTeacherId)?.groups || [];
    const groupName = teacherGroups[gi]?.name || '';
    const lateNote  = late ? ` (${late} Ù…ØªØ£Ø®Ø±)` : '';
    await addLog('ðŸ“‹ ØªØ³Ø¬ÙŠÙ„ Ø­Ø¶ÙˆØ±', `Ø­ØµØ© ${sessionNum}${groupName?' â€” '+groupName:''} â€” ${present}/${studentsToSave.length} Ø­Ø§Ø¶Ø±${lateNote}`, 'âœ…');
    showToast(`âœ… ØªÙ… Ø­ÙØ¸ Ø­Ø¶ÙˆØ± Ø§Ù„Ø­ØµØ© ${sessionNum}${groupName?' ('+groupName+')':''}`);
    closeSessionModal();
    if (!window.isTeacherMode) {
      const teacher = (allTeachers||[]).find(x => x.id === currentAttTeacherId);
      if (teacher) renderAdminAttGroupsGrid(teacher);
    }
  } catch(e) { showToast('Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø­ÙØ¸: ' + e.message, true); console.error(e); }
};

// Ø­ÙØ¸ Ø­Ø¶ÙˆØ± Ø­ØµØ© Ù…Ø¹ÙŠÙ†Ø© (ØªÙˆØ§ÙÙ‚ Ù‚Ø¯ÙŠÙ… â€” Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† Ø£Ùˆ Ø¨Ø¯ÙˆÙ† Ø£ÙÙˆØ§Ø¬)
let currentOpenSession = null;
window.saveSessionAttendance = async () => {
  if (!currentAttTeacherId && window.currentTeacherData?.uid) {
    currentAttTeacherId = window.currentTeacherData.uid;
    window.currentAttTeacherId = currentAttTeacherId;
  }
  if (!currentAttTeacherId || !currentOpenSession) return;
  await saveSessionAttendance_g(currentOpenSession, window._currentGroupIdx || 0);
};

// â”€â”€â”€ Ù…ØªØºÙŠØ±Ø§Øª Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø± â”€â”€â”€
let _summaryStudentStats  = {};    // Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£ØµÙ„ÙŠØ©
let _summaryEditMode      = false; // ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„
let _summaryEdits         = {};    // { studentId: { dots: [...] } } Ù„Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø§Ù„Ù…Ø¤Ù‚ØªØ©
let _summarySearchQuery   = '';
let _summarySortKey       = 'name'; // name | present | absent | rate
let _summaryExpandedId    = null;   // id Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø§Ù„Ù…ÙØªÙˆØ­ ØªÙØµÙŠÙ„Ø§Ù‹

// â”€â”€â”€ ÙØªØ­ Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø± â”€â”€â”€
window.openSummaryModal = () => {
  const students = currentAttStudents;
  if (!students.length) { showToast('Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªÙ„Ø§Ù…ÙŠØ° Ø¨Ø¹Ø¯', true); return; }

  const mergedSessions = {};
  Object.values(_allRecordedSessionsByGroup).forEach(groupSessions => {
    Object.entries(groupSessions).forEach(([sNum, rec]) => {
      const n = parseInt(sNum);
      if (!mergedSessions[n]) mergedSessions[n] = { students: [], date: rec.date, savedAt: rec.savedAt };
      mergedSessions[n].students.push(...(rec.students || []));
    });
  });
  if (!Object.keys(mergedSessions).length) {
    Object.entries(_allRecordedSessions).forEach(([sNum, rec]) => { mergedSessions[parseInt(sNum)] = rec; });
  }
  const recordedCount = Object.keys(mergedSessions).length;
  const subEl = document.getElementById('summary-modal-sub');
  if (subEl) subEl.textContent = recordedCount + ' Ø­ØµØ© Ù…Ø³Ø¬Ù‘Ù„Ø© Ù…Ù† Ø£ØµÙ„ 12';

  // â”€â”€ Ø¨Ù†Ø§Ø¡ Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª ÙƒÙ„ ØªÙ„Ù…ÙŠØ° â”€â”€
  _summaryStudentStats = {};
  students.forEach(s => {
    const { source, pack } = getStudentSourceInfo(s);
    _summaryStudentStats[s.id] = { id: s.id, name: s.name, present: 0, absent: 0, dots: [], source, pack, joinedAt: null };
  });

  for (let i = 1; i <= 12; i++) {
    const rec = mergedSessions[i];
    const sessionLookup = {};
    if (rec && rec.students) {
      rec.students.forEach(s => { if (s.id) sessionLookup[s.id] = s; });
    }

    students.forEach(s => {
      if (!_summaryStudentStats[s.id]) return;
      if (!rec) {
        _summaryStudentStats[s.id].dots.push(null);
        return;
      }
      const found = sessionLookup[s.id];
      if (found) {
        if (found.late) {
          _summaryStudentStats[s.id].present++;
          _summaryStudentStats[s.id].dots.push('late');
        } else if (found.present) {
          _summaryStudentStats[s.id].present++;
          _summaryStudentStats[s.id].dots.push(true);
        } else {
          _summaryStudentStats[s.id].absent++;
          _summaryStudentStats[s.id].dots.push(false);
        }
      } else {
        let firstSessionWithStudent = 13;
        for (let j = 1; j <= 12; j++) {
          const r = mergedSessions[j];
          if (r && r.students && r.students.some(x => x.id === s.id)) {
            firstSessionWithStudent = j;
            break;
          }
        }
        if (i < firstSessionWithStudent) {
          _summaryStudentStats[s.id].dots.push('joined_late');
          if (!_summaryStudentStats[s.id].joinedAt) _summaryStudentStats[s.id].joinedAt = i;
        } else {
          _summaryStudentStats[s.id].absent++;
          _summaryStudentStats[s.id].dots.push(false);
        }
      }
    });
  }

  // â”€â”€ Ø¥Ø¹Ø§Ø¯Ø© Ø¶Ø¨Ø· Ø§Ù„Ø­Ø§Ù„Ø© â”€â”€
  _summaryEdits = {};
  _summaryEditMode = false;
  _summarySearchQuery = '';
  _summarySortKey = 'name';
  _summaryExpandedId = null;
  const editBtn = document.getElementById('summary-edit-toggle-btn');
  if (editBtn) { editBtn.innerHTML = 'âœï¸ ØªØ¹Ø¯ÙŠÙ„'; editBtn.style.background = 'var(--primary-light)'; editBtn.style.color = 'var(--primary)'; }
  const editBar = document.getElementById('summary-edit-bar');
  if (editBar) editBar.style.display = 'none';
  document.querySelectorAll('.summary-sort-btn').forEach(b => b.classList.remove('active'));
  const sortNameBtn = document.getElementById('sort-btn-name');
  if (sortNameBtn) sortNameBtn.classList.add('active');
  const searchInp = document.getElementById('summary-search-inp');
  if (searchInp) searchInp.value = '';
  // Ø¹Ø±Ø¶ Ø§Ù„Ù…Ø­ØªÙˆÙ‰
  _renderSummaryContent();

  // Ø­Ø§Ù„Ø© Ø§Ù„Ø±Ø§ØªØ¨ Ù„Ù„Ø£Ø¯Ù…ÙŠÙ†
  const payBar = document.getElementById('payment-status-bar');
  if (payBar) payBar.style.display = isTeacherMode ? 'none' : 'flex';
  if (!isTeacherMode) loadTeacherPaymentStatus();

  document.getElementById('summary-modal').classList.add('open');
};

// â”€â”€â”€ Ø±Ø³Ù… Ù…Ø­ØªÙˆÙ‰ Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø± â”€â”€â”€
function _renderSummaryContent() {
  const contentEl = document.getElementById('summary-modal-content');
  if (!contentEl) return;

  let rows = Object.values(_summaryStudentStats);

  // ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„Ø¨Ø­Ø«
  if (_summarySearchQuery) {
    rows = rows.filter(st => st.name.includes(_summarySearchQuery));
  }

  // ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„ØªØ±ØªÙŠØ¨
  if (_summarySortKey === 'present')     rows.sort((a,b) => b.present - a.present);
  else if (_summarySortKey === 'absent') rows.sort((a,b) => b.absent - a.absent);
  else if (_summarySortKey === 'rate') {
    rows.sort((a,b) => {
      const ra = (a.present+a.absent)>0 ? a.present/(a.present+a.absent) : -1;
      const rb = (b.present+b.absent)>0 ? b.present/(b.present+b.absent) : -1;
      return rb - ra;
    });
  } else {
    rows.sort((a,b) => a.name.localeCompare(b.name, 'ar'));
  }

  const hasJoinedLate = rows.some(st => st.dots.includes('joined_late'));

  // Legend
  contentEl.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 14px;background:var(--bg);border-radius:10px;border:1px solid var(--border);margin-bottom:14px;font-size:11px;font-weight:700;color:var(--text-muted)">
      <span style="display:flex;align-items:center;gap:5px"><span class="sdot recorded" style="width:10px;height:10px;flex-shrink:0;display:inline-block"></span> Ø­Ø§Ø¶Ø±</span>
      <span style="display:flex;align-items:center;gap:5px"><span class="sdot" style="width:10px;height:10px;border-color:rgba(239,68,68,0.4);flex-shrink:0;display:inline-block"></span> ØºØ§Ø¦Ø¨</span>
      <span style="display:flex;align-items:center;gap:5px"><span class="sdot" style="width:10px;height:10px;background:#F59E0B;border-color:#F59E0B;flex-shrink:0;font-size:7px;display:inline-flex;align-items:center;justify-content:center">â°</span> ØªØ£Ø®Ø±</span>
      ${hasJoinedLate ? `<span style="display:flex;align-items:center;gap:5px"><span class="sdot" style="width:10px;height:10px;background:rgba(99,102,241,0.12);border-color:rgba(99,102,241,0.3);font-size:7px;color:#6366f1;font-weight:900;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">âž–</span> Ø§Ù†Ø¶Ù… Ù„Ø§Ø­Ù‚Ø§Ù‹</span>` : ''}
      <span style="display:flex;align-items:center;gap:5px"><span class="sdot" style="width:10px;height:10px;opacity:0.3;flex-shrink:0;display:inline-block"></span> Ù„Ù… ØªÙØ³Ø¬ÙŽÙ‘Ù„</span>
      <span style="margin-right:auto;display:flex;gap:10px">
        <span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(20,184,166,0.12);color:var(--teal);border:1px solid rgba(20,184,166,0.3)">ðŸ“Š Sheet</span>
        <span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);border:1px solid var(--border-2)">ðŸŽŸï¸ ØªØ°ÙƒØ±Ø©</span>
        <span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(245,158,11,0.12);color:#92400e;border:1px solid rgba(245,158,11,0.3)">âœï¸ ÙŠØ¯ÙˆÙŠ</span>
      </span>
    </div>` +
  (rows.length
    ? rows.map(st => _buildStudentSummaryRow(st)).join('')
    : `<div style="text-align:center;padding:30px;color:var(--text-muted)">Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¨ÙŠØ§Ù†Ø§Øª â€” Ø£Ùˆ Ù„Ø§ ÙŠÙˆØ¬Ø¯ ØªØ·Ø§Ø¨Ù‚ Ù…Ø¹ Ø§Ù„Ø¨Ø­Ø«</div>`);
}

// â”€â”€â”€ Ø¨Ù†Ø§Ø¡ ØµÙ ØªÙ„Ù…ÙŠØ° ÙˆØ§Ø­Ø¯ ÙÙŠ Ø§Ù„Ù…Ù„Ø®Øµ â”€â”€â”€
function _buildStudentSummaryRow(st) {
  const dots = _summaryEdits[st.id]?.dots || st.dots;
  const lateCount2 = dots.filter(d => d === 'late').length;
  const joinedAfter = dots.filter(d => d === 'joined_late').length;
  const validSessions = st.present + st.absent;
  const absRate = validSessions > 0 ? Math.round(st.present / validSessions * 100) : null;
  const rateColor = absRate === null ? 'var(--text-muted)' : absRate >= 80 ? 'var(--success)' : absRate >= 60 ? '#d97706' : 'var(--danger)';

  // Ø¨Ø§Ø¯Ø¬ Ø§Ù„Ù…ØµØ¯Ø±
  const sourceBadge =
    st.source === 'sheet'  ? `<span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(20,184,166,0.12);color:var(--teal);border:1px solid rgba(20,184,166,0.3);white-space:nowrap;flex-shrink:0">ðŸ“Š Sheet</span>` :
    st.source === 'ticket' ? `<span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(124,58,237,0.1);color:var(--primary);border:1px solid var(--border-2);white-space:nowrap;flex-shrink:0">ðŸŽŸï¸ ØªØ°ÙƒØ±Ø©</span>` :
                             `<span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(245,158,11,0.12);color:#92400e;border:1px solid rgba(245,158,11,0.3);white-space:nowrap;flex-shrink:0">âœï¸ ÙŠØ¯ÙˆÙŠ</span>`;
  const packBadge = st.pack
    ? `<span style="font-size:9px;padding:2px 7px;border-radius:99px;background:rgba(99,102,241,0.08);color:#4f46e5;border:1px solid rgba(99,102,241,0.18);white-space:nowrap;max-width:90px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:middle" title="${st.pack}">ðŸ“¦ ${st.pack.length>13?st.pack.slice(0,12)+'â€¦':st.pack}</span>`
    : '';

  const joinedInfo = st.joinedAt
    ? `<span style="font-size:9px;color:var(--primary);font-weight:800;background:var(--primary-light);padding:2px 7px;border-radius:99px;white-space:nowrap">ðŸ“… Ø¯Ø®Ù„ ÙÙŠ Ø­${st.joinedAt}</span>`
    : '';

  const dotsHtml = dots.map((d,i) => {
    // ÙÙŠ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„: ÙƒÙ„ Ø§Ù„Ø¯ÙˆØªØ§Øª Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„Ù†Ù‚Ø± Ø¨Ø¯ÙˆÙ† Ø§Ø³ØªØ«Ù†Ø§Ø¡
    // Ø§Ù„Ø¯ÙˆØ±Ø§Ù†: ØºØ§Ø¦Ø¨ â†’ Ø­Ø§Ø¶Ø± â†’ Ù…ØªØ£Ø®Ø± â†’ ØºØ§Ø¦Ø¨
    const stateLabel =
      d === 'late'        ? 'Ù…ØªØ£Ø®Ø± â°'   :
      d === 'joined_late' ? 'ØºØ§Ø¦Ø¨ âŒ'    : // joined_late ØªÙØ¹Ø±Ø¶ ÙƒØºØ§Ø¦Ø¨ ÙÙŠ Ø§Ù„Ø¹Ø±Ø¶
      d === true          ? 'Ø­Ø§Ø¶Ø± âœ…'    :
      d === false         ? 'ØºØ§Ø¦Ø¨ âŒ'    : 'Ù„Ù… ØªÙØ³Ø¬ÙŽÙ‘Ù„ â—‹';
    const nextLabel =
      (d === false || d === null || d === 'joined_late') ? 'â† Ø§Ø¶ØºØ·: Ø­Ø§Ø¶Ø±' :
      d === true          ? 'â† Ø§Ø¶ØºØ·: Ù…ØªØ£Ø®Ø±' :
      d === 'late'        ? 'â† Ø§Ø¶ØºØ·: ØºØ§Ø¦Ø¨'  : 'â† Ø§Ø¶ØºØ·: Ø­Ø§Ø¶Ø±';
    const title = `Ø­${i+1}: ${stateLabel}${_summaryEditMode ? '  ' + nextLabel : ''}`;

    if (_summaryEditMode) {
      // â”€â”€ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„: ÙƒÙ„ Ø¯ÙˆØª Ù‚Ø§Ø¨Ù„ Ù„Ù„Ù†Ù‚Ø± ÙˆÙ…Ø¹ hover ÙˆØ§Ø¶Ø­ â”€â”€
      const baseClick = `onclick="toggleSummaryDot('${st.id}',${i})"`;
      const hoverStyle = `onmouseenter="this.style.transform='scale(1.5)';this.style.zIndex='10'" onmouseleave="this.style.transform='';this.style.zIndex=''"`; 
      const cursorStyle = `cursor:pointer;transition:transform 0.15s ease;`;

      if (d === 'late')
        return `<span class="sdot" ${baseClick} ${hoverStyle} style="${cursorStyle}background:#F59E0B;border-color:#F59E0B;box-shadow:0 1px 4px rgba(245,158,11,0.4)" title="${title}">â°</span>`;
      if (d === true)
        return `<span class="sdot recorded" ${baseClick} ${hoverStyle} style="${cursorStyle}" title="${title}"></span>`;
      if (d === false)
        return `<span class="sdot" ${baseClick} ${hoverStyle} style="${cursorStyle}border-color:rgba(239,68,68,0.5);background:rgba(239,68,68,0.08)" title="${title}"></span>`;
      // null Ø£Ùˆ joined_late â€” ØªØ¸Ù‡Ø± Ø¨Ø´ÙƒÙ„ Ù…Ø®ØªÙ„Ù Ù„ØªÙˆØ¶ÙŠØ­ Ø£Ù†Ù‡Ø§ ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø© Ù„ÙƒÙ† Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªØ¹Ø¯ÙŠÙ„
      return `<span class="sdot" ${baseClick} ${hoverStyle} style="${cursorStyle}opacity:0.45;border-style:dashed;border-color:var(--primary)" title="${title}"></span>`;
    }

    // â”€â”€ ÙˆØ¶Ø¹ Ø§Ù„Ø¹Ø±Ø¶ Ø§Ù„Ø¹Ø§Ø¯ÙŠ â”€â”€
    if (d === 'late')
      return `<span class="sdot" style="background:#F59E0B;border-color:#F59E0B;box-shadow:0 1px 4px rgba(245,158,11,0.4)" title="${title}">â°</span>`;
    if (d === 'joined_late')
      return `<span class="sdot" style="background:rgba(99,102,241,0.12);border-color:rgba(99,102,241,0.3);font-size:7px;color:#6366f1;font-weight:900;display:inline-flex;align-items:center;justify-content:center" title="Ø­${i+1}: Ø§Ù†Ø¶Ù… Ù„Ø§Ø­Ù‚Ø§Ù‹">âž–</span>`;
    if (d === true)
      return `<span class="sdot recorded" title="${title}"></span>`;
    if (d === false)
      return `<span class="sdot" style="border-color:rgba(239,68,68,0.4)" title="${title}"></span>`;
    return `<span class="sdot" style="opacity:0.3" title="Ø­${i+1}: Ù„Ù… ØªÙØ³Ø¬ÙŽÙ‘Ù„"></span>`;
  }).join('');

  const isExpanded = _summaryExpandedId === st.id;

  return `
    <div class="student-summary-row${_summaryEditMode?' edit-mode':''}" id="srow-${st.id}" style="cursor:default">
      <div class="student-summary-name" style="display:flex;flex-direction:column;gap:3px;cursor:pointer" onclick="toggleStudentSummaryDetail('${st.id}')">
        <span style="font-size:13px;font-weight:800">${st.name} <span style="font-size:11px;color:var(--text-muted)">â–¾</span></span>
        <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center">
          ${sourceBadge}
          ${packBadge}
          ${joinedInfo}
        </div>
        ${joinedAfter > 0 ? `<span style="font-size:9px;color:#6366f1;font-weight:800">Ø§Ù†Ø¶Ù… âž– ${joinedAfter} Ø­</span>` : ''}
      </div>
      <div class="student-summary-dots">${dotsHtml}</div>
      <span class="student-summary-stat stat-present">âœ… ${st.present}</span>
      ${lateCount2 ? `<span class="student-summary-stat" style="color:#d97706;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.2)">â° ${lateCount2}</span>` : ''}
      <span class="student-summary-stat stat-absent">âŒ ${st.absent}</span>
      ${absRate !== null ? `<span class="student-summary-stat" style="background:rgba(99,102,241,0.07);color:${rateColor};border:1px solid rgba(99,102,241,0.15);font-size:10px">${absRate}%</span>` : ''}
      ${_summaryEditMode ? `<button onclick="removeSummaryStudent('${st.id}')" style="padding:3px 8px;border-radius:7px;border:1px solid rgba(239,68,68,0.3);background:var(--danger-soft);color:var(--danger);font-size:10px;cursor:pointer;font-family:'Tajawal',sans-serif;font-weight:700;flex-shrink:0">Ø­Ø°Ù</button>` : ''}
    </div>
    ${isExpanded ? _buildStudentDetailPanel(st, dots) : ''}`;
}

// â”€â”€â”€ Ù„ÙˆØ­Ø© ØªÙØ§ØµÙŠÙ„ Ø§Ù„ØªÙ„Ù…ÙŠØ° (expand) â”€â”€â”€
function _buildStudentDetailPanel(st, dots) {
  const sessions = [];
  for (let i = 1; i <= 12; i++) {
    const d = dots[i-1];
    const status = d === 'late' ? 'â° Ù…ØªØ£Ø®Ø±' : d === true ? 'âœ… Ø­Ø§Ø¶Ø±' : d === false ? 'âŒ ØºØ§Ø¦Ø¨' : d === 'joined_late' ? 'âž– Ù„Ù… ÙŠÙ†Ø¶Ù… Ø¨Ø¹Ø¯' : 'â³ Ù„Ù… ØªÙØ³Ø¬ÙŽÙ‘Ù„';
    const bg = d === true || d === 'late' ? 'rgba(16,185,129,0.07)' : d === false ? 'rgba(239,68,68,0.06)' : 'rgba(0,0,0,0.03)';
    sessions.push(`<div style="padding:7px 12px;border-radius:10px;border:1px solid var(--border);background:${bg};display:flex;justify-content:space-between;align-items:center;font-size:12px">
      <span style="font-weight:800;color:var(--text-muted)">Ø­ ${i}</span>
      <span style="font-weight:800;color:var(--text)">${status}</span>
    </div>`);
  }
  const validSessions = st.present + st.absent;
  const rate = validSessions > 0 ? Math.round(st.present / validSessions * 100) : null;
  return `
    <div class="student-detail-panel">
      <div style="display:flex;gap:10px;margin-bottom:10px;flex-wrap:wrap">
        <div style="flex:1;min-width:120px;padding:10px 14px;border-radius:12px;background:var(--success-soft);border:1px solid rgba(16,185,129,0.2);text-align:center">
          <div style="font-size:20px;font-weight:900;color:var(--success)">${st.present}</div>
          <div style="font-size:11px;color:var(--success)">Ø­Ø§Ø¶Ø±</div>
        </div>
        <div style="flex:1;min-width:120px;padding:10px 14px;border-radius:12px;background:var(--danger-soft);border:1px solid rgba(239,68,68,0.15);text-align:center">
          <div style="font-size:20px;font-weight:900;color:var(--danger)">${st.absent}</div>
          <div style="font-size:11px;color:var(--danger)">ØºØ§Ø¦Ø¨</div>
        </div>
        ${rate !== null ? `<div style="flex:1;min-width:120px;padding:10px 14px;border-radius:12px;background:rgba(99,102,241,0.07);border:1px solid rgba(99,102,241,0.15);text-align:center">
          <div style="font-size:20px;font-weight:900;color:#4f46e5">${rate}%</div>
          <div style="font-size:11px;color:#4f46e5">Ù†Ø³Ø¨Ø© Ø§Ù„Ø­Ø¶ÙˆØ±</div>
        </div>` : ''}
        ${st.joinedAt ? `<div style="flex:1;min-width:140px;padding:10px 14px;border-radius:12px;background:var(--primary-light);border:1px solid var(--border-2);text-align:center">
          <div style="font-size:16px;font-weight:900;color:var(--primary)">Ø­ ${st.joinedAt}</div>
          <div style="font-size:11px;color:var(--primary)">Ø£ÙˆÙ„ Ø¯Ø®ÙˆÙ„ Ù„Ù„ÙÙˆØ¬</div>
        </div>` : ''}
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:6px">${sessions.join('')}</div>
    </div>`;
}

// â”€â”€â”€ ØªØ¨Ø¯ÙŠÙ„ Ø¹Ø±Ø¶ ØªÙØ§ØµÙŠÙ„ Ø§Ù„ØªÙ„Ù…ÙŠØ° â”€â”€â”€
window.toggleStudentSummaryDetail = (id) => {
  _summaryExpandedId = _summaryExpandedId === id ? null : id;
  _renderSummaryContent();
};

// â”€â”€â”€ ØªØ¨Ø¯ÙŠÙ„ Ø¯ÙˆØª Ø­Ø¶ÙˆØ± ÙÙŠ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â”€â”€â”€
window.toggleSummaryDot = (studentId, sessionIdx) => {
  if (!_summaryEditMode) return;
  const st = _summaryStudentStats[studentId];
  if (!st) return;

  if (!_summaryEdits[studentId]) {
    _summaryEdits[studentId] = { dots: [...st.dots] };
  }
  const current = _summaryEdits[studentId].dots[sessionIdx];
  // Ø¯ÙˆØ±Ø§Ù† Ø«Ù„Ø§Ø«ÙŠ ÙÙ‚Ø·: ØºØ§Ø¦Ø¨ (false) â†’ Ø­Ø§Ø¶Ø± (true) â†’ Ù…ØªØ£Ø®Ø± ('late') â†’ ØºØ§Ø¦Ø¨
  // Ø£ÙŠ Ø­Ø§Ù„Ø© Ø£Ø®Ø±Ù‰ (null / joined_late) ØªØ¨Ø¯Ø£ Ù…Ù† ØºØ§Ø¦Ø¨ Ù…Ø¨Ø§Ø´Ø±Ø©
  const cycle = { false: true, true: 'late', late: false };
  const key = (current === false) ? 'false' : (current === true) ? 'true' : (current === 'late') ? 'late' : null;
  _summaryEdits[studentId].dots[sessionIdx] = key ? cycle[key] : false;

  // Ø¥Ø¹Ø§Ø¯Ø© Ø­Ø³Ø§Ø¨ Ø§Ù„Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª Ø§Ù„Ù…Ø¹Ø¯Ù‘Ù„Ø©
  const newDots = _summaryEdits[studentId].dots;
  let present = 0, absent = 0;
  newDots.forEach(d => { if (d === true || d === 'late') present++; else if (d === false) absent++; });
  _summaryEdits[studentId].present = present;
  _summaryEdits[studentId].absent  = absent;
  _summaryStudentStats[studentId].present = present;
  _summaryStudentStats[studentId].absent  = absent;
  _summaryStudentStats[studentId].dots    = newDots;

  _renderSummaryContent();
};

// â”€â”€â”€ ØªØ¨Ø¯ÙŠÙ„ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â”€â”€â”€
window.toggleSummaryEditMode = () => {
  _summaryEditMode = !_summaryEditMode;
  const editBtn = document.getElementById('summary-edit-toggle-btn');
  const editBar = document.getElementById('summary-edit-bar');
  if (_summaryEditMode) {
    editBtn.innerHTML = 'âœ… Ø§Ù†ØªÙ‡ÙŠØª Ù…Ù† Ø§Ù„ØªØ¹Ø¯ÙŠÙ„';
    editBtn.style.background = 'linear-gradient(135deg,var(--success),#059669)';
    editBtn.style.color = 'white';
    editBtn.style.border = 'none';
    if (editBar) editBar.style.display = 'block';
    showToast('âœï¸ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ù…ÙØ¹Ù‘Ù„ â€” Ø§Ø¶ØºØ· Ø¹Ù„Ù‰ Ø£ÙŠ Ø¯ÙˆØª Ù„ØªØºÙŠÙŠØ± Ø­Ø§Ù„Ø© Ø§Ù„Ø­Ø¶ÙˆØ±');
  } else {
    editBtn.innerHTML = 'âœï¸ ØªØ¹Ø¯ÙŠÙ„';
    editBtn.style.background = 'var(--primary-light)';
    editBtn.style.color = 'var(--primary)';
    editBtn.style.border = '2px solid var(--primary)';
    if (editBar) editBar.style.display = 'none';
  }
  _renderSummaryContent();
};

// â”€â”€â”€ Ø¥Ø¶Ø§ÙØ© ØªÙ„Ù…ÙŠØ° Ø¬Ø¯ÙŠØ¯ Ù„Ù„Ù…Ù„Ø®Øµ â”€â”€â”€
window.summaryAddStudent = () => {
  const inp = document.getElementById('summary-add-student-inp');
  if (!inp) return;
  const name = inp.value.trim();
  if (!name) { showToast('âš ï¸ Ø£Ø¯Ø®Ù„ Ø§Ø³Ù… Ø§Ù„ØªÙ„Ù…ÙŠØ°', true); return; }
  const exists = Object.values(_summaryStudentStats).some(st => st.name.trim().toLowerCase() === name.toLowerCase());
  if (exists) { showToast('âš ï¸ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…ÙˆØ¬ÙˆØ¯ Ù…Ø³Ø¨Ù‚Ø§Ù‹', true); return; }
  const newId = 'manual_' + Date.now();
  _summaryStudentStats[newId] = { id: newId, name, present: 0, absent: 0, dots: Array(12).fill(null), source: 'manual', pack: '', joinedAt: null };
  inp.value = '';
  showToast(`âœ… ØªÙ…Øª Ø¥Ø¶Ø§ÙØ© ${name} Ù„Ù„Ù…Ù„Ø®Øµ`);
  _renderSummaryContent();
};

// â”€â”€â”€ Ø­Ø°Ù ØªÙ„Ù…ÙŠØ° Ù…Ù† Ø§Ù„Ù…Ù„Ø®Øµ â”€â”€â”€
window.removeSummaryStudent = async (id) => {
  if (!(await EPUI.confirm('Ø­Ø°Ù Ù‡Ø°Ø§ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…Ù† Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø±ØŸ', 'Ø­Ø°Ù Ù…Ù† Ø§Ù„Ù…Ù„Ø®Øµ', { danger: true }))) return;
  const name = _summaryStudentStats[id]?.name || 'Ø§Ù„ØªÙ„Ù…ÙŠØ°';
  delete _summaryStudentStats[id];
  if (_summaryEdits[id]) delete _summaryEdits[id];
  showToast(`ðŸ—‘ï¸ ØªÙ… Ø­Ø°Ù ${name} Ù…Ù† Ø§Ù„Ù…Ù„Ø®Øµ`);
  _renderSummaryContent();
};

// â”€â”€â”€ Ø­ÙØ¸ ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø§Ù„Ù…Ù„Ø®Øµ Ø¹Ù„Ù‰ Firestore â”€â”€â”€
window.saveSummaryEdits = async () => {
  if (!Object.keys(_summaryEdits).length) {
    showToast('Ù„Ø§ ØªÙˆØ¬Ø¯ ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ù„Ù„Ø­ÙØ¸');
    return;
  }
  try {
    const batch = writeBatch(db);
    // Ù†Ø¹Ø¯Ù‘Ù„ ÙƒÙ„ Ø­ØµØ© Ù…ÙØ¹Ø¯ÙŽÙ‘Ù„Ø© ÙÙŠ sessionAttendance
    const tid = currentAttTeacherId;
    if (!tid) { showToast('Ø®Ø·Ø£: Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø£Ø³ØªØ§Ø° Ù…Ø­Ø¯Ø¯', true); return; }

    // Ù†Ø¬Ù…Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø­Ø³Ø¨ Ø§Ù„Ø­ØµØ©
    const sessionEdits = {}; // { sessionNum_gi: { [studentId]: newStatus } }

    Object.entries(_summaryEdits).forEach(([studentId, edit]) => {
      (edit.dots || []).forEach((newVal, i) => {
        const sessionNum = i + 1;
        // Ù†Ø¨Ø­Ø« Ø¹Ù† Ø§Ù„ÙÙˆØ¬ Ø§Ù„ØµØ­ÙŠØ­ Ù„Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©
        Object.entries(_allRecordedSessionsByGroup).forEach(([giStr, sessions]) => {
          const gi = parseInt(giStr);
          const rec = sessions[sessionNum];
          if (!rec) return;
          const hasStudent = (rec.students||[]).some(s => s.id === studentId);
          if (!hasStudent) return;
          const key = `${sessionNum}_${gi}`;
          if (!sessionEdits[key]) sessionEdits[key] = { sessionNum, gi, students: [...(rec.students||[])] };
          // ØªØ­Ø¯ÙŠØ« Ø­Ø§Ù„Ø© Ø§Ù„ØªÙ„Ù…ÙŠØ° ÙÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø­ØµØ©
          const sidx = sessionEdits[key].students.findIndex(s => s.id === studentId);
          if (sidx !== -1) {
            sessionEdits[key].students[sidx] = {
              ...sessionEdits[key].students[sidx],
              present: newVal === true || newVal === 'late',
              late: newVal === 'late'
            };
          }
        });
      });
    });

    // Ù†Ø·Ø¨Ù‚ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø¹Ù„Ù‰ Firestore
    Object.entries(sessionEdits).forEach(([key, data]) => {
      const docRef = doc(db, 'sessionAttendance', `${tid}_g${data.gi}_session_${data.sessionNum}`);
      batch.update(docRef, { students: data.students, editedByAdmin: true, editedAt: serverTimestamp() });
    });

    await batch.commit();
    _summaryEdits = {};
    await addLog('âœï¸ ØªØ¹Ø¯ÙŠÙ„ Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø±', `ØªÙ… ØªØ¹Ø¯ÙŠÙ„ Ø­Ø¶ÙˆØ± ${Object.keys(_summaryEdits).length} ØªÙ„Ù…ÙŠØ°`, 'ðŸ“Š');
    showToast('âœ… ØªÙ… Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ø¨Ù†Ø¬Ø§Ø­');
    toggleSummaryEditMode(); // Ø¥ØºÙ„Ø§Ù‚ ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„
  } catch(e) {
    showToast('Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø­ÙØ¸: ' + e.message, true);
  }
};

// â”€â”€â”€ ÙÙ„ØªØ±Ø© Ø§Ù„Ù…Ù„Ø®Øµ Ø¨Ø§Ù„Ø¨Ø­Ø« â”€â”€â”€
window.filterSummaryRows = (query) => {
  _summarySearchQuery = query;
  _renderSummaryContent();
};

// â”€â”€â”€ ØªØ±ØªÙŠØ¨ Ø§Ù„Ù…Ù„Ø®Øµ â”€â”€â”€
window.sortSummary = (key, btn) => {
  _summarySortKey = key;
  document.querySelectorAll('.summary-sort-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  _renderSummaryContent();
};

// â”€â”€â”€ ØªØµØ¯ÙŠØ± Ù…Ù„Ø®Øµ Ø§Ù„Ø´Ù‡Ø± CSV â”€â”€â”€
window.exportSummaryCSV = () => {
  const rows = Object.values(_summaryStudentStats);
  if (!rows.length) { showToast('Ù„Ø§ ØªÙˆØ¬Ø¯ Ø¨ÙŠØ§Ù†Ø§Øª Ù„Ù„ØªØµØ¯ÙŠØ±', true); return; }
  const header = ['Ø§Ù„Ø§Ø³Ù…','Ø§Ù„Ù…ØµØ¯Ø±','Ø§Ù„Ø¨Ø§Ù‚Ø©','Ø£ÙˆÙ„ Ø­ØµØ©','Ø­Ø§Ø¶Ø±','ØºØ§Ø¦Ø¨','Ù…ØªØ£Ø®Ø±','Ù†Ø³Ø¨Ø© Ø§Ù„Ø­Ø¶ÙˆØ±','Ø­1','Ø­2','Ø­3','Ø­4','Ø­5','Ø­6','Ø­7','Ø­8','Ø­9','Ø­10','Ø­11','Ø­12'];
  const csvRows = [header.join(',')];
  rows.forEach(st => {
    const dots = _summaryEdits[st.id]?.dots || st.dots;
    const lateC = dots.filter(d=>d==='late').length;
    const validS = st.present + st.absent;
    const rate = validS > 0 ? Math.round(st.present/validS*100)+'%' : 'â€”';
    const dotVals = dots.map(d =>
      d === true ? 'Ø­Ø§Ø¶Ø±' : d === false ? 'ØºØ§Ø¦Ø¨' : d === 'late' ? 'Ù…ØªØ£Ø®Ø±' : d === 'joined_late' ? 'Ù„Ù… ÙŠÙ†Ø¶Ù…' : 'â€”'
    );
    const sourceLabel = st.source === 'sheet' ? 'Google Sheet' : st.source === 'ticket' ? 'ØªØ°ÙƒØ±Ø©' : 'ÙŠØ¯ÙˆÙŠ';
    csvRows.push([st.name, sourceLabel, st.pack||'â€”', st.joinedAt?`Ø­${st.joinedAt}`:'Ø­1', st.present, st.absent, lateC, rate, ...dotVals].join(','));
  });
  const blob = new Blob(['\uFEFF'+csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a'); a.href = url; a.download = 'summary_attendance.csv'; a.click();
  URL.revokeObjectURL(url);
  showToast('ðŸ“¥ ØªÙ… ØªØµØ¯ÙŠØ± Ù…Ù„Ø®Øµ Ø§Ù„Ø­Ø¶ÙˆØ± CSV');
};

window.closeSummaryModal = () => {
  document.getElementById('summary-modal').classList.remove('open');
};

// â”€â”€â”€ Ø­Ø§Ù„Ø© Ø±Ø§ØªØ¨ Ø§Ù„Ø£Ø³ØªØ§Ø° â”€â”€â”€
async function loadTeacherPaymentStatus() {
  if (!currentAttTeacherId) return;
  const monthKey = new Date().toISOString().slice(0, 7); // YYYY-MM
  try {
    const snap = await getDoc(doc(db, 'teacherPayments', `${currentAttTeacherId}_${monthKey}`));
    const isPaid = snap.exists() && snap.data().paid === true;
    updatePaymentUI(isPaid);
  } catch(e) { updatePaymentUI(false); }
}

function updatePaymentUI(isPaid) {
  const chip = document.getElementById('payment-chip');
  const btn  = document.getElementById('payment-toggle-btn');
  if (!chip || !btn) return;
  if (isPaid) {
    chip.className = 'payment-chip paid';
    chip.textContent = 'âœ… ØªÙ… Ø§Ù„ØµØ±Ù';
    btn.style.background = 'linear-gradient(135deg,var(--danger),#B91C1C)';
    btn.textContent = 'â†©ï¸ Ø¥Ù„ØºØ§Ø¡ Ø§Ù„ØµØ±Ù';
  } else {
    chip.className = 'payment-chip unpaid';
    chip.textContent = 'â³ Ù„Ù… ÙŠÙØµØ±Ù Ø¨Ø¹Ø¯';
    btn.style.background = 'linear-gradient(135deg,var(--success),#059669)';
    btn.textContent = 'âœ… ØªØ£ÙƒÙŠØ¯ Ø§Ù„ØµØ±Ù';
  }
}

window.toggleTeacherPayment = async () => {
  if (!currentAttTeacherId) return;
  const monthKey = new Date().toISOString().slice(0, 7);
  const docRef = doc(db, 'teacherPayments', `${currentAttTeacherId}_${monthKey}`);
  try {
    const snap = await getDoc(docRef);
    const isPaid = snap.exists() && snap.data().paid === true;
    await setDoc(docRef, {
      teacherId: currentAttTeacherId,
      month: monthKey,
      paid: !isPaid,
      updatedAt: serverTimestamp()
    });
    updatePaymentUI(!isPaid);
    const t = allTeachers.find(x => x.id === currentAttTeacherId) || currentTeacherData;
    await addLog(!isPaid ? 'ðŸ’° ØµØ±Ù Ø±Ø§ØªØ¨' : 'â†©ï¸ Ø¥Ù„ØºØ§Ø¡ ØµØ±Ù', `${t?.name || 'Ø£Ø³ØªØ§Ø°'} â€” ${monthKey}`, 'ðŸ’¸');
    showToast(!isPaid ? 'âœ… ØªÙ… ØªØ³Ø¬ÙŠÙ„ ØµØ±Ù Ø§Ù„Ø±Ø§ØªØ¨' : 'â†©ï¸ ØªÙ… Ø¥Ù„ØºØ§Ø¡ Ø§Ù„ØµØ±Ù');
  } catch(e) { showToast('Ø®Ø·Ø£: ' + e.message, true); }
};

// â”€â”€â”€ Welcome modal for teacher â”€â”€â”€
window.confirmTeacherPresence = () => {
  document.getElementById('welcome-modal').classList.remove('open');
  // Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© ØªØ¸Ù‡Ø± Ù…Ø¨Ø§Ø´Ø±Ø© ÙÙŠ Ø§Ù„ØµÙØ­Ø© â€” Ù„Ø§ Ø­Ø§Ø¬Ø© Ù„ÙØªØ­ modal
  // scrollToAttendance Ø¨Ø¹Ø¯ Ù„Ø­Ø¸Ø© Ù‚ØµÙŠØ±Ø©
  setTimeout(() => {
    const grid = document.getElementById('teachers-grid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 350);
};

// â”€â”€â”€ Admin log â”€â”€â”€
async function addLog(title, detail, icon) {
  const entry = { title, detail, icon, createdAt: serverTimestamp() };
  try { await addDoc(collection(db, 'adminLog'), entry); } catch(e) {}
}
function loadAdminLog() {
  onSnapshot(query(collection(db, 'adminLog'), orderBy('createdAt', 'desc')), snap => {
    const list = document.getElementById('admin-log-list');
    if (!snap.docs.length) {
      list.innerHTML = `<div style="text-align:center;padding:30px;color:var(--text-muted);font-size:13px">Ù„Ø§ ØªÙˆØ¬Ø¯ Ù†Ø´Ø§Ø·Ø§Øª Ø¨Ø¹Ø¯</div>`;
      return;
    }
    list.innerHTML = '';
    snap.docs.slice(0, 30).forEach(d => {
      const x = d.data();
      const dateStr = x.createdAt?.toDate ? x.createdAt.toDate().toLocaleString('ar-DZ') : '';
      const entry = document.createElement('div');
      entry.className = 'log-entry';
      entry.innerHTML = `
        <div class="log-icon-wrap" style="background:var(--primary-light)">${x.icon || 'ðŸ“Œ'}</div>
        <div class="log-content">
          <div class="log-title">${x.title}</div>
          <div class="log-meta">${x.detail} â€” ${dateStr}</div>
        </div>`;
      list.appendChild(entry);
    });
  });
}

// Initialize teachers when section is opened (lazy)
const _origSwitch = window.switchNavSection;
window.switchNavSection = (section) => {
  _origSwitch(section);
  // Ø³Ø¬Ù„ Ø§Ù„Ù†Ø´Ø§Ø·Ø§Øª Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† ÙÙ‚Ø·
  if (section === 'teachers' && !isTeacherMode) loadAdminLog();
};


/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ [Ø§Ù„Ø¬Ø²Ø¡ 2] Ù†Ø¸Ø§Ù… Ø§Ù„ØªÙˆØ§ØµÙ„ (Messaging) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
/* (Ø§Ù„Ø§Ø³ØªÙŠØ±Ø§Ø¯ Ù…ÙˆØ¬ÙˆØ¯ ÙÙŠ Ø£Ø¹Ù„Ù‰ Ø§Ù„Ù…Ù„Ù Ø¶Ù…Ù† Ø§Ù„Ø¬Ø²Ø¡ 1ØŒ Ù„Ø§ Ø­Ø§Ø¬Ø© Ù„ØªÙƒØ±Ø§Ø±Ù‡) */

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Ù†Ø¸Ø§Ù… Ø§Ù„ØªÙˆØ§ØµÙ„ â€” E-PLUS Academy
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Collections ÙÙŠ Firestore:
   â€¢ messages          â€” ÙƒÙ„ Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ (general + private)
     { roomId, text, senderId, senderName, isAdmin, sentAt }
   â€¢ msgRooms          â€” Ù…Ø¹Ù„ÙˆÙ…Ø§Øª Ø§Ù„ØºØ±Ù Ø§Ù„Ø®Ø§ØµØ©
     { id, participants:[], names:{}, lastMsg, lastAt }

   Ù‚ÙˆØ§Ø¹Ø¯ Firestore Ø§Ù„Ù…Ø·Ù„ÙˆØ¨Ø© (Ø£Ø¶ÙÙ‡Ø§ ÙÙŠ Firebase Console):
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   match /messages/{id} {
     allow read, write: if request.auth != null;
   }
   match /msgRooms/{id} {
     allow read, write: if request.auth != null;
   }
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

let _db;
try {
  const existingApp = getApps().find(a => a.name === '[DEFAULT]') || getApps()[0];
  if (existingApp) {
    _db = getFirestore(existingApp);
  } else {
    // fallback: ØªÙ‡ÙŠØ¦Ø© Firebase Ù…Ø³ØªÙ‚Ù„Ø© Ø¥Ø°Ø§ Ù„Ù… ÙŠÙƒÙ† Ø§Ù„Ù€ app Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ Ø¬Ø§Ù‡Ø²Ø§Ù‹ Ø¨Ø¹Ø¯
    const _fbApp = initializeApp({
      apiKey: "AIzaSyAMcplfO4veFVLtZZcyqfTJx9NGCit8gjo",
      authDomain: "eplus-center-39.firebaseapp.com",
      projectId: "eplus-center-39",
      storageBucket: "eplus-center-39.firebasestorage.app",
      messagingSenderId: "191532732034",
      appId: "1:191532732034:web:b11449a2f0595db5d02e9b"
    }, 'messaging');
    _db = getFirestore(_fbApp);
  }
} catch(e) {
  const fallbackApp = getApps().find(a => a.name === 'messaging') || getApps()[0];
  _db = fallbackApp ? getFirestore(fallbackApp) : null;
  if (!_db) console.warn('Messaging: Firebase not ready', e);
}

// â”€â”€â”€ State â”€â”€â”€
let _me = null;           // { uid, name, isAdmin }
let _room = null;         // 'general' | roomId
let _msgUnsub2 = null;
let _roomsUnsub = null;
let _localTeachers = [];  // ÙŠÙÙ…Ù„Ø£ Ù…Ù† allTeachers Ø§Ù„Ù…ÙˆØ¬ÙˆØ¯Ø©

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ØªÙ‡ÙŠØ¦Ø©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.initMessaging = (uid, name, isAdmin) => {
  if (!_db) return;
  _me = { uid, name, isAdmin };
  // Ø³Ø­Ø¨ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ù…Ù† Ø§Ù„Ù…ØªØºÙŠØ± Ø§Ù„Ø¹Ø§Ù… (Ù…ÙˆØ¬ÙˆØ¯ ÙÙŠ Ù†ÙØ³ Ø§Ù„ØµÙØ­Ø©)
  setTimeout(() => {
    _localTeachers = window.allTeachers || [];
  }, 1500);
  _renderRoomsList();
  // Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† Ù†ÙØªØ­ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø¹Ø§Ù…Ø© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
  if (isAdmin) _openRoom('general');
  // Ø²Ø± "Ù…Ø­Ø§Ø¯Ø«Ø© Ø¬Ø¯ÙŠØ¯Ø©" Ù„Ù„Ø£Ø¯Ù…ÙŠÙ† ÙÙ‚Ø·
  const nb = document.getElementById('msg-new-btn-wrap');
  if (nb) nb.style.display = isAdmin ? 'block' : 'none';
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ÙØªØ­/Ø¥ØºÙ„Ø§Ù‚ Modal
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.openMsgModal = () => {
  if (!_me) { window.showToast && showToast('â³ ÙŠØ±Ø¬Ù‰ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø±...', true); return; }
  // ØªØ­Ø¯ÙŠØ« Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ø¹Ù†Ø¯ ÙƒÙ„ ÙØªØ­
  _localTeachers = window.allTeachers || [];
  document.getElementById('msg-modal-bg').classList.add('open');
  // Ø¥Ø¹Ø§Ø¯Ø© ÙØªØ­ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø­Ø§Ù„ÙŠØ© Ø£Ùˆ Ø§Ù„Ø¹Ø§Ù…Ø©
  _openRoom(_room || 'general');
};
window.closeMsgModal = () => {
  document.getElementById('msg-modal-bg').classList.remove('open');
  if (_msgUnsub2) { _msgUnsub2(); _msgUnsub2 = null; }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„ØºØ±Ù ÙÙŠ Ø§Ù„Ø³Ø§ÙŠØ¯Ø¨Ø§Ø±
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function _renderRoomsList() {
  if (!_db || !_me) return;
  if (_roomsUnsub) { _roomsUnsub(); _roomsUnsub = null; }
  const listEl = document.getElementById('msg-private-list');
  if (!listEl) return;

  _roomsUnsub = onSnapshot(
    query(collection(_db, 'msgRooms'), orderBy('lastAt', 'desc')),
    snap => {
      const myRooms = snap.docs.filter(d => {
        const p = d.data().participants || [];
        const hidden = d.data().hiddenBy || {};
        return p.includes(_me.uid) && !hidden[_me.uid];
      });
      // Ø­Ø°Ù Ø§Ù„Ø¹Ù†Ø§ØµØ± Ø§Ù„Ù‚Ø¯ÙŠÙ…Ø©
      listEl.querySelectorAll('.msg-room-btn').forEach(e => e.remove());
      if (!myRooms.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:11px;color:var(--text-muted);padding:10px 4px;text-align:center';
        empty.textContent = 'Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…Ø­Ø§Ø¯Ø«Ø§Øª Ø®Ø§ØµØ© Ø¨Ø¹Ø¯';
        empty.id = 'msg-no-private';
        listEl.appendChild(empty);
        return;
      }
      document.getElementById('msg-no-private')?.remove();
      myRooms.forEach(d => {
        const data = d.data();
        const otherId = (data.participants || []).find(p => p !== _me.uid);
        const otherName = data.names?.[otherId] || 'Ø£Ø³ØªØ§Ø°';
        const btn = document.createElement('div');
        btn.className = 'msg-room-btn' + (_room === d.id ? ' active' : '');
        btn.id = 'msg-room-' + d.id;
        btn.onclick = () => _openRoom(d.id, otherName, data);
        const lastMsg = data.lastMsg ? data.lastMsg.substring(0, 30) + (data.lastMsg.length > 30 ? 'â€¦' : '') : 'Ù„Ø§ ØªÙˆØ¬Ø¯ Ø±Ø³Ø§Ø¦Ù„';
        btn.innerHTML = `
          <div class="msg-room-icon" style="background:var(--primary-light);color:var(--primary);font-weight:900;font-size:15px">${(otherName[0]||'ØŸ').toUpperCase()}</div>
          <div style="flex:1;min-width:0">
            <div class="msg-room-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${otherName}</div>
            <div class="msg-room-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${lastMsg}</div>
          </div>
          <button class="msg-room-delete-btn" title="Ø¥Ø®ÙØ§Ø¡ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø©" onclick="_hidePrivateRoom(event,'${d.id}','${otherName}')">ðŸ—‘ï¸</button>`;
        listEl.appendChild(btn);
      });
    },
    err => console.warn('msgRooms listen error:', err.code)
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ÙØªØ­ ØºØ±ÙØ©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
async function _openRoom(roomId, roomName, roomData) {
  if (!_db || !_me) return;
  _room = roomId;

  // ØªØ­Ø¯ÙŠØ« active
  document.querySelectorAll('.msg-room-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('msg-room-' + roomId)?.classList.add('active');
  document.getElementById('msg-room-general')?.classList.toggle('active', roomId === 'general');

  // ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø©
  let hName, hSub;
  if (roomId === 'general') {
    hName = 'ØºØ±ÙØ© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ø§Ù„Ø¹Ø§Ù…Ø©';
    hSub = 'Ù…Ø±Ø¦ÙŠØ© Ù„Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© ÙˆØ§Ù„Ø¥Ø¯Ø§Ø±Ø©';
  } else {
    const otherId = (roomData?.participants || []).find(p => p !== _me.uid);
    hName = roomName || roomData?.names?.[otherId] || 'Ù…Ø­Ø§Ø¯Ø«Ø© Ø®Ø§ØµØ©';
    hSub = 'Ù…Ø­Ø§Ø¯Ø«Ø© Ø®Ø§ØµØ© ðŸ”’';
  }

  const chatArea = document.getElementById('msg-chat-area');
  const initials = roomId === 'general' ? 'ðŸ‘¥' : (hName[0]||'ØŸ').toUpperCase();
  const clearBtnHtml = (roomId === 'general' && _me.isAdmin)
    ? `<button onclick="window._clearGeneralChat()" title="Ù…Ø³Ø­ Ø¬Ù…ÙŠØ¹ Ø±Ø³Ø§Ø¦Ù„ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø¹Ø§Ù…Ø©"
        style="padding:7px 14px;border-radius:11px;border:1.5px solid rgba(239,68,68,0.3);background:var(--danger-soft);color:#DC2626;font-size:12px;font-weight:800;cursor:pointer;font-family:'Tajawal',sans-serif;display:flex;align-items:center;gap:6px;transition:all 0.2s;flex-shrink:0"
        onmouseover="this.style.background='rgba(239,68,68,0.15)';this.style.borderColor='rgba(239,68,68,0.5)'"
        onmouseout="this.style.background='var(--danger-soft)';this.style.borderColor='rgba(239,68,68,0.3)'">
        ðŸ—‘ï¸ Ù…Ø³Ø­ Ø§Ù„Ø´Ø§Øª
      </button>`
    : '';
  chatArea.innerHTML = `
    <div class="msg-chat-header">
      <div class="msg-chat-avatar" style="${roomId==='general'?'font-size:20px':'font-size:16px;font-weight:900'}">${initials}</div>
      <div style="flex:1">
        <div class="msg-chat-name">${hName}</div>
        <div class="msg-chat-status">${hSub}</div>
      </div>
      ${clearBtnHtml}
    </div>
    <div class="msg-messages" id="msg-messages-list">
      <div class="msg-messages-watermark"><img src="images/education-plus-center-logo---b.png" alt="" draggable="false"></div>
      <div class="msg-empty"><div class="msg-empty-icon">ðŸ’¬</div><div style="font-size:13px">Ù„Ø§ ØªÙˆØ¬Ø¯ Ø±Ø³Ø§Ø¦Ù„ Ø¨Ø¹Ø¯</div></div>
    </div>
    <div class="msg-edit-banner" id="msg-edit-banner">
      <span>âœï¸</span>
      <span id="msg-edit-preview" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:220px"></span>
      <button class="msg-edit-cancel" onclick="window._cancelEdit()" title="Ø¥Ù„ØºØ§Ø¡ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„">âœ•</button>
    </div>
    <div class="msg-input-area">
      <label title="Ø¥Ø±ÙØ§Ù‚ Ù…Ù„Ù (PDF, Word, Excel, JPG, PNG)" style="padding:9px 12px;border-radius:12px;background:var(--primary-light);color:var(--primary);font-size:17px;cursor:pointer;flex-shrink:0;display:flex;align-items:center;border:1.5px solid var(--border-2);transition:all 0.2s" onmouseover="this.style.background='var(--border-2)'" onmouseout="this.style.background='var(--primary-light)'">
        ðŸ“Ž
        <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.webp" style="display:none" onchange="if(this.files[0])window._sendFile(this.files[0]);this.value=''">
      </label>
      <textarea class="msg-input" id="msg-text-inp" placeholder="Ø§ÙƒØªØ¨ Ø±Ø³Ø§Ù„ØªÙƒ Ù‡Ù†Ø§..." rows="1"
        onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();window.sendMsg()}"
        oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,120)+'px'"></textarea>
      <button class="msg-send-btn" id="msg-send-btn" onclick="window.sendMsg()">Ø¥Ø±Ø³Ø§Ù„ â†</button>
    </div>`;

  // Ø§Ù„Ø§Ø³ØªÙ…Ø§Ø¹ Ù„Ù„Ø±Ø³Ø§Ø¦Ù„
  if (_msgUnsub2) { _msgUnsub2(); _msgUnsub2 = null; }
  _msgUnsub2 = onSnapshot(
    query(collection(_db, 'messages'), where('roomId', '==', roomId), orderBy('sentAt', 'asc'), limit(200)),
    snap => _renderMessages(snap.docs),
    err => {
      console.warn('messages listen error:', err.code, err.message);
      const list = document.getElementById('msg-messages-list');
      if (list) list.innerHTML = `<div class="msg-empty" style="color:var(--danger)"><div style="font-size:32px">âš ï¸</div><div style="font-size:13px;font-weight:700">Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø§ØªØµØ§Ù„</div><div style="font-size:12px;margin-top:4px">ØªØ­Ù‚Ù‚ Ù…Ù† ØµÙ„Ø§Ø­ÙŠØ§Øª Firestore â€” Ø±Ø§Ø¬Ø¹ Ø§Ù„ØªØ¹Ù„ÙŠÙ…Ø§Øª Ø£Ø¯Ù†Ø§Ù‡</div></div>`;
    }
  );
}
window.openMsgRoom = (roomId, roomName, data) => _openRoom(roomId, roomName, data);

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø±Ø³Ù… Ø§Ù„Ø±Ø³Ø§Ø¦Ù„
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function _renderMessages(docs) {
  const list = document.getElementById('msg-messages-list');
  if (!list) return;
  // keep watermark
  const watermark = list.querySelector('.msg-messages-watermark');
  if (!docs.length) {
    list.innerHTML = `<div class="msg-empty"><div class="msg-empty-icon">ðŸ’¬</div><div style="font-size:13px">Ù„Ø§ ØªÙˆØ¬Ø¯ Ø±Ø³Ø§Ø¦Ù„ â€” Ø§Ø¨Ø¯Ø£ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø©!</div></div>`;
    if (watermark) list.insertBefore(watermark, list.firstChild);
    return;
  }
  let lastDate = '';
  list.innerHTML = '';
  if (watermark) list.appendChild(watermark);
  docs.forEach(d => {
    const m = d.data();
    const msgId = d.id;
    const isMine = m.senderId === _me?.uid;
    const dateObj = m.sentAt?.toDate ? m.sentAt.toDate() : new Date();
    const dateStr = dateObj.toLocaleDateString('ar-DZ', { weekday: 'long', day: 'numeric', month: 'long' });
    const timeStr = dateObj.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });

    if (dateStr !== lastDate) {
      lastDate = dateStr;
      const sep = document.createElement('div');
      sep.className = 'msg-date-sep';
      sep.textContent = dateStr;
      list.appendChild(sep);
    }

    const wrap = document.createElement('div');
    wrap.className = `msg-bubble ${isMine ? 'mine' : 'theirs'}`;
    wrap.dataset.msgId = msgId;
    const adminBadge = m.isAdmin && !isMine ? `<span style="font-size:9px;background:linear-gradient(135deg,var(--primary),#9333EA);color:white;padding:2px 6px;border-radius:99px;font-weight:800;margin-inline-start:4px">Ø¥Ø¯Ø§Ø±Ø©</span>` : '';

    // Ù…Ø­ØªÙˆÙ‰ Ø§Ù„Ø±Ø³Ø§Ù„Ø© â€” Ù†Øµ Ø£Ùˆ Ù…Ù„Ù
    let contentHtml = '';
    if (m.fileUrl) {
      const ext = (m.fileName || '').split('.').pop().toLowerCase();
      const isImg = ['jpg','jpeg','png','gif','webp'].includes(ext);
      if (isImg) {
        contentHtml = `<img src="${m.fileUrl}" alt="${m.fileName||'ØµÙˆØ±Ø©'}" style="max-width:220px;max-height:180px;border-radius:10px;display:block;margin-bottom:4px;cursor:zoom-in" onclick="_openImgLightbox(this.src)">`;
      } else {
        const fileEmoji = ext === 'pdf' ? 'ðŸ“„' : (ext === 'xlsx' || ext === 'xls') ? 'ðŸ“Š' : (ext === 'doc' || ext === 'docx') ? 'ðŸ“' : 'ðŸ“Ž';
        contentHtml = `<a href="${m.fileUrl}" target="_blank" style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,0.15);border-radius:10px;text-decoration:none;color:inherit;font-size:13px;font-weight:700;max-width:220px">${fileEmoji} <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.fileName||'Ù…Ù„Ù'}</span></a>`;
      }
      if (m.text) contentHtml += `<div style="margin-top:6px">${(m.text||'').replace(/\n/g,'<br>')}</div>`;
    } else {
      contentHtml = `${(m.text || '').replace(/\n/g,'<br>')}`;
      if (m.edited) contentHtml += ` <span style="font-size:9px;opacity:0.55;font-style:italic">(ØªÙ… Ø§Ù„ØªØ¹Ø¯ÙŠÙ„)</span>`;
    }

    // Ø²Ø± 3 Ù†Ù‚Ø§Ø· â€” ÙŠØ¸Ù‡Ø± Ø¹Ù†Ø¯ hover Ù„ÙƒÙ„ Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ (mine Ø£Ùˆ theirs Ø¥Ø°Ø§ Ø£Ø¯Ù…ÙŠÙ†)
    const canAct = isMine || (_me?.isAdmin === true);

    // Ø¨Ù†Ø§Ø¡ Ø²Ø± 3 Ù†Ù‚Ø§Ø·
    const dotWrap = document.createElement('div');
    dotWrap.className = 'msg-three-dot-wrap';

    const dotBtn = document.createElement('button');
    dotBtn.className = 'msg-three-dot';
    dotBtn.innerHTML = '&#8942;'; // â‹® Ø«Ù„Ø§Ø« Ù†Ù‚Ø§Ø· Ø¹Ù…ÙˆØ¯ÙŠØ©
    dotBtn.title = 'Ø®ÙŠØ§Ø±Ø§Øª';

    const menu = document.createElement('div');
    menu.className = 'msg-menu';
    menu.style.display = 'none';

    if (!m.fileUrl) {
      const editItem = document.createElement('div');
      editItem.className = 'msg-menu-item';
      editItem.innerHTML = 'âœï¸ ØªØ¹Ø¯ÙŠÙ„';
      editItem.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.style.display = 'none';
        window._editMsg && window._editMsg(msgId, m.text || '');
      });
      menu.appendChild(editItem);
    }

    const delItem = document.createElement('div');
    delItem.className = 'msg-menu-item danger';
    delItem.innerHTML = 'ðŸ—‘ï¸ Ø­Ø°Ù';
    delItem.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.style.display = 'none';
      window._deleteMsg && window._deleteMsg(msgId);
    });
    menu.appendChild(delItem);

    dotBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menu.style.display === 'block';
      document.querySelectorAll('.msg-menu').forEach(el => el.style.display = 'none');
      if (!isOpen) { menu.style.display = 'block'; menu.style.animation = 'menuPop 0.15s ease'; }
    });

    dotWrap.appendChild(dotBtn);
    dotWrap.appendChild(menu);

    // ØµÙ ÙŠØ­ØªÙˆÙŠ Ø§Ù„ÙÙ‚Ø§Ø¹Ø© + Ø§Ù„Ø²Ø± Ø¬Ù†Ø¨Ù‡Ø§
    const bubbleRow = document.createElement('div');
    bubbleRow.className = 'msg-bubble-row';

    const bubbleInner = document.createElement('div');
    bubbleInner.className = 'msg-bubble-inner';
    bubbleInner.innerHTML = contentHtml;

    if (isMine) {
      bubbleRow.appendChild(dotWrap);
      bubbleRow.appendChild(bubbleInner);
    } else {
      bubbleRow.appendChild(bubbleInner);
      if (canAct) bubbleRow.appendChild(dotWrap);
    }

    if (!isMine) {
      const senderDiv = document.createElement('div');
      senderDiv.className = 'msg-sender-name';
      senderDiv.innerHTML = `${m.senderName || 'Ù…Ø¬Ù‡ÙˆÙ„'}${adminBadge}`;
      wrap.appendChild(senderDiv);
    }

    wrap.appendChild(bubbleRow);

    const metaDiv = document.createElement('div');
    metaDiv.className = 'msg-meta';
    metaDiv.innerHTML = `${timeStr}${isMine ? ' <span style="color:#A5F3FC;font-size:11px">âœ“âœ“</span>' : ''}`;
    wrap.appendChild(metaDiv);

    list.appendChild(wrap);
  });
  list.scrollTop = list.scrollHeight;
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø­Ø°Ù Ø±Ø³Ø§Ù„Ø© â€” Ù†Ø§ÙØ°Ø© ØªØ£ÙƒÙŠØ¯ Ù…Ø®ØµØµØ©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._deleteMsg = (msgId) => {
  // Ø¥Ù†Ø´Ø§Ø¡ Ù†Ø§ÙØ°Ø© Ø§Ù„ØªØ£ÙƒÙŠØ¯
  const bg = document.createElement('div');
  bg.className = 'del-confirm-bg';
  bg.id = 'del-confirm-bg';
  bg.innerHTML = `
    <div class="del-confirm-box">
      <div class="del-confirm-icon">ðŸ—‘ï¸</div>
      <div class="del-confirm-title">Ø­Ø°Ù Ø§Ù„Ø±Ø³Ø§Ù„Ø©</div>
      <div class="del-confirm-sub">Ù‡Ù„ Ø£Ù†Øª Ù…ØªØ£ÙƒØ¯ Ù…Ù† Ø­Ø°Ù Ù‡Ø°Ù‡ Ø§Ù„Ø±Ø³Ø§Ù„Ø©ØŸ<br>Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ±Ø§Ø¬Ø¹ Ø¹Ù† Ù‡Ø°Ø§ Ø§Ù„Ø¥Ø¬Ø±Ø§Ø¡.</div>
      <div class="del-confirm-btns">
        <button class="del-confirm-cancel" id="del-cancel-btn">Ø¥Ù„ØºØ§Ø¡</button>
        <button class="del-confirm-ok" id="del-ok-btn">ðŸ—‘ï¸ Ø­Ø°Ù</button>
      </div>
    </div>`;
  document.body.appendChild(bg);

  const close = () => bg.remove();
  document.getElementById('del-cancel-btn').onclick = close;
  bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
  document.getElementById('del-ok-btn').onclick = async () => {
    close();
    try {
      await deleteDoc(doc(_db, 'messages', msgId));
    } catch(e) {
      window.showToast && showToast('âŒ ØªØ¹Ø°Ù‘Ø± Ø§Ù„Ø­Ø°Ù: ' + e.message, true);
    }
  };
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ØªØ¹Ø¯ÙŠÙ„ Ø±Ø³Ø§Ù„Ø© â€” Ø¹Ø¨Ø± Ø´Ø±ÙŠØ· Ø§Ù„ÙƒØªØ§Ø¨Ø©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
let _editingMsgId = null;

window._editMsg = (msgId, currentText) => {
  const decoded = currentText.replace(/&#39;/g,"'").replace(/<br>/g,'\n').replace(/<[^>]+>/g,'');
  const inp = document.getElementById('msg-text-inp');
  const banner = document.getElementById('msg-edit-banner');
  const preview = document.getElementById('msg-edit-preview');
  const sendBtn = document.getElementById('msg-send-btn');
  if (!inp || !banner) return;

  _editingMsgId = msgId;
  inp.value = decoded;
  inp.style.height = 'auto';
  inp.style.height = Math.min(inp.scrollHeight, 120) + 'px';
  inp.focus();

  if (preview) preview.textContent = decoded.length > 40 ? decoded.slice(0,40)+'â€¦' : decoded;
  banner.classList.add('visible');
  if (sendBtn) { sendBtn.textContent = 'âœï¸ ØªØ¹Ø¯ÙŠÙ„'; sendBtn.style.background = 'linear-gradient(135deg,#059669,#10B981)'; sendBtn.style.boxShadow = '0 4px 14px rgba(16,185,129,0.35)'; }
};

window._cancelEdit = () => {
  _editingMsgId = null;
  const inp = document.getElementById('msg-text-inp');
  const banner = document.getElementById('msg-edit-banner');
  const sendBtn = document.getElementById('msg-send-btn');
  if (inp) { inp.value = ''; inp.style.height = ''; }
  if (banner) banner.classList.remove('visible');
  if (sendBtn) { sendBtn.textContent = 'Ø¥Ø±Ø³Ø§Ù„ â†'; sendBtn.style.background = ''; sendBtn.style.boxShadow = ''; }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø±ÙØ¹ Ù…Ù„Ù ÙˆØ¥Ø±Ø³Ø§Ù„Ù‡
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._sendFile = async (file) => {
  if (!_db || !_me || !_room) return;
  // Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù†ÙˆØ¹ ÙˆØ§Ù„Ø­Ø¬Ù…
  const allowedTypes = ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','image/jpeg','image/png','image/jpg','image/gif','image/webp'];
  if (!allowedTypes.includes(file.type)) {
    window.showToast && showToast('âŒ Ù†ÙˆØ¹ Ø§Ù„Ù…Ù„Ù ØºÙŠØ± Ù…Ø¯Ø¹ÙˆÙ… â€” PDF, Word, Excel, JPG, PNG ÙÙ‚Ø·', true); return;
  }
  if (file.size > 5 * 1024 * 1024) {
    window.showToast && showToast('âŒ Ø­Ø¬Ù… Ø§Ù„Ù…Ù„Ù ÙŠØªØ¬Ø§ÙˆØ² 5MB', true); return;
  }
  // ØªØ­ÙˆÙŠÙ„ Ø§Ù„Ù…Ù„Ù Ø¥Ù„Ù‰ base64 ÙˆØªØ®Ø²ÙŠÙ†Ù‡ ÙÙŠ Firestore ÙƒÙ€ dataUrl
  const reader = new FileReader();
  reader.onload = async (ev) => {
    const dataUrl = ev.target.result;
    try {
      const msgDoc = {
        roomId: _room,
        text: '',
        fileName: file.name,
        fileUrl: dataUrl,
        fileType: file.type,
        senderId: _me.uid,
        senderName: _me.name,
        isAdmin: _me.isAdmin || false,
        sentAt: serverTimestamp()
      };
      await addDoc(collection(_db, 'messages'), msgDoc);
      if (_room !== 'general') {
        await updateDoc(doc(_db, 'msgRooms', _room), {
          lastMsg: `ðŸ“Ž ${file.name}`,
          lastAt: serverTimestamp()
        }).catch(() => {});
      }
      window.showToast && showToast(`ðŸ“Ž ØªÙ… Ø¥Ø±Ø³Ø§Ù„ ${file.name}`);
    } catch(e) {
      window.showToast && showToast('âŒ ÙØ´Ù„ Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ù…Ù„Ù: ' + e.message, true);
    }
  };
  reader.readAsDataURL(file);
};
window.sendMsg = async () => {
  if (!_db || !_me || !_room) return;
  const inp = document.getElementById('msg-text-inp');
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;

  // ÙˆØ¶Ø¹ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„
  if (_editingMsgId) {
    const editId = _editingMsgId;
    window._cancelEdit();
    updateDoc(doc(_db, 'messages', editId), { text, edited: true }).catch(e => {
      window.showToast && showToast('âŒ ØªØ¹Ø°Ù‘Ø± Ø§Ù„ØªØ¹Ø¯ÙŠÙ„: ' + e.message, true);
    });
    return;
  }

  inp.value = '';
  inp.style.height = '';
  try {
    await addDoc(collection(_db, 'messages'), {
      roomId: _room,
      text,
      senderId: _me.uid,
      senderName: _me.name,
      isAdmin: _me.isAdmin || false,
      sentAt: serverTimestamp()
    });
    // ØªØ­Ø¯ÙŠØ« Ø¢Ø®Ø± Ø±Ø³Ø§Ù„Ø© ÙÙŠ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø®Ø§ØµØ© + Ø¥Ø¸Ù‡Ø§Ø±Ù‡Ø§ Ù„Ùˆ ÙƒØ§Ù†Øª Ù…Ø®ÙÙŠØ©
    if (_room !== 'general') {
      await updateDoc(doc(_db, 'msgRooms', _room), {
        lastMsg: text,
        lastAt: serverTimestamp(),
        hiddenBy: {}
      }).catch(() => {});
    }
  } catch(e) {
    console.error('sendMsg error:', e.code, e.message);
    window.showToast && showToast('âŒ Ø®Ø·Ø£: ' + (e.code === 'permission-denied' ? 'Ø±Ø§Ø¬Ø¹ ØµÙ„Ø§Ø­ÙŠØ§Øª Firestore' : e.message), true);
  }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ÙØªØ­ picker Ø§Ø®ØªÙŠØ§Ø± Ø§Ù„Ø£Ø³ØªØ§Ø° (Ø£Ø¯Ù…ÙŠÙ†)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.openNewConvPicker = () => {
  const bg = document.getElementById('msg-new-conv-bg');
  bg.style.display = 'flex';
  const si = document.getElementById('msg-teacher-search');
  if (si) si.value = '';
  _buildTeacherPicker();
};
window.closeNewConvPicker = () => {
  document.getElementById('msg-new-conv-bg').style.display = 'none';
};

function _buildTeacherPicker() {
  window._buildTP = _buildTeacherPicker; // expose for inline oninput
  const list = document.getElementById('msg-teacher-picker-list');
  // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ù…Ù† Ø§Ù„Ù…ØªØºÙŠØ± Ø§Ù„Ø¹Ø§Ù…
  _localTeachers = window.allTeachers || [];
  if (!_localTeachers.length) {
    // Ø­Ø§ÙˆÙ„ ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ù…Ø¨Ø§Ø´Ø±Ø© Ù…Ù† Firestore Ø¥Ø°Ø§ ÙƒØ§Ù†Øª Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© ÙØ§Ø±ØºØ©
    list.innerHTML = `<div style="text-align:center;padding:28px;color:var(--text-muted)">
      <div style="font-size:36px;opacity:0.4;margin-bottom:8px">â³</div>
      <div style="font-weight:700">Ø¬Ø§Ø±ÙŠ ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©...</div>
    </div>`;
    getDocs(collection(_db, 'teachers')).then(snap => {
      _localTeachers = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      window.allTeachers = _localTeachers;
      _buildTeacherPicker();
    }).catch(() => {
      list.innerHTML = `<div style="text-align:center;padding:28px;color:var(--text-muted)">
        <div style="font-size:36px;opacity:0.4;margin-bottom:8px">ðŸ‘¨â€ðŸ«</div>
        <div style="font-weight:700">Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø£Ø³Ø§ØªØ°Ø© Ù…Ø³Ø¬Ù‘Ù„ÙˆÙ† Ø¨Ø¹Ø¯</div>
      </div>`;
    });
    return;
  }
  // ÙÙ„ØªØ±Ø© Ø§Ù„Ø¨Ø­Ø«
  const searchVal = (document.getElementById('msg-teacher-search')?.value || '').trim().toLowerCase();
  const filtered = searchVal
    ? _localTeachers.filter(t => t.name?.toLowerCase().includes(searchVal) || t.spec?.toLowerCase().includes(searchVal))
    : _localTeachers;

  list.innerHTML = '';
  if (!filtered.length) {
    list.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:13px">ðŸ” Ù„Ø§ ØªÙˆØ¬Ø¯ Ù†ØªØ§Ø¦Ø¬ Ù…Ø·Ø§Ø¨Ù‚Ø©</div>`;
    return;
  }
  filtered.forEach(t => {
    const card = document.createElement('div');
    card.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1.5px solid var(--border);background:white;cursor:pointer;transition:all 0.2s;margin-bottom:8px';
    card.onmouseenter = () => { card.style.borderColor = 'var(--primary)'; card.style.background = 'var(--primary-light)'; card.style.transform = 'translateY(-1px)'; };
    card.onmouseleave = () => { card.style.borderColor = 'var(--border)'; card.style.background = 'white'; card.style.transform = ''; };
    card.onclick = () => _startPrivateConv(t.id, t.name);

    const avatarHtml = t.photo
      ? `<img src="${t.photo}" style="width:44px;height:44px;border-radius:13px;object-fit:cover;flex-shrink:0" alt="${t.name}">`
      : `<div style="width:44px;height:44px;border-radius:13px;background:linear-gradient(135deg,var(--primary),#9333EA);display:flex;align-items:center;justify-content:center;color:white;font-weight:900;font-size:17px;flex-shrink:0">${(t.name||'?')[0]}</div>`;

    const todayName = ['Ø§Ù„Ø£Ø­Ø¯','Ø§Ù„Ø§Ø«Ù†ÙŠÙ†','Ø§Ù„Ø«Ù„Ø§Ø«Ø§Ø¡','Ø§Ù„Ø£Ø±Ø¨Ø¹Ø§Ø¡','Ø§Ù„Ø®Ù…ÙŠØ³','Ø§Ù„Ø¬Ù…Ø¹Ø©','Ø§Ù„Ø³Ø¨Øª'][new Date().getDay()];
    const isActive = (t.days||[]).includes(todayName);

    card.innerHTML = `
      ${avatarHtml}
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-size:14px;font-weight:800;color:var(--text)">${t.name}</span>
          ${isActive ? `<span style="font-size:10px;padding:2px 7px;border-radius:99px;background:var(--success-soft);color:var(--success);font-weight:800">â— Ø§Ù„ÙŠÙˆÙ…</span>` : ''}
        </div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px">ðŸŽ“ ${t.spec || 'â€”'}</div>
        <div style="font-size:11px;color:var(--primary);margin-top:1px;font-weight:600">ðŸ“… ${(t.days||[]).join('ØŒ ') || 'â€”'}</div>
      </div>
      <div style="padding:8px 14px;border-radius:10px;background:var(--primary-light);color:var(--primary);font-size:12px;font-weight:800;flex-shrink:0">Ø±Ø§Ø³Ù„ â†</div>`;
    list.appendChild(card);
  });
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø¨Ø¯Ø¡ Ù…Ø­Ø§Ø¯Ø«Ø© Ø®Ø§ØµØ©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
async function _startPrivateConv(teacherUid, teacherName) {
  if (!_db || !_me) return;
  closeNewConvPicker();

  // Ø§Ù„Ø¨Ø­Ø« Ø¹Ù† ØºØ±ÙØ© Ù…ÙˆØ¬ÙˆØ¯Ø©
  let roomId = null;
  try {
    const snap = await getDocs(collection(_db, 'msgRooms'));
    snap.docs.forEach(d => {
      const p = d.data().participants || [];
      if (p.includes(_me.uid) && p.includes(teacherUid)) roomId = d.id;
    });
  } catch(e) { console.warn('msgRooms read error:', e.code); }

  if (!roomId) {
    try {
      const newRoom = await addDoc(collection(_db, 'msgRooms'), {
        participants: [_me.uid, teacherUid],
        names: { [_me.uid]: _me.name, [teacherUid]: teacherName },
        lastMsg: '',
        lastAt: serverTimestamp(),
        createdAt: serverTimestamp()
      });
      roomId = newRoom.id;
    } catch(e) {
      console.error('create room error:', e.code);
      window.showToast && showToast('âŒ ØªØ¹Ø°Ù‘Ø± Ø¥Ù†Ø´Ø§Ø¡ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø© â€” ØªØ­Ù‚Ù‚ Ù…Ù† ØµÙ„Ø§Ø­ÙŠØ§Øª Firestore', true);
      return;
    }
  }

  const roomData = { participants: [_me.uid, teacherUid], names: { [_me.uid]: _me.name, [teacherUid]: teacherName } };
  _openRoom(roomId, teacherName, roomData);
}
window.startPrivateConv = _startPrivateConv;


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ù‚Ø§Ø¦Ù…Ø© 3 Ù†Ù‚Ø§Ø· â€” direct listeners (Ù…Ø¶Ø§ÙØ© Ø¹Ù†Ø¯ Ø¥Ù†Ø´Ø§Ø¡ Ø§Ù„Ø£Ø²Ø±Ø§Ø±)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„Ù‚ÙˆØ§Ø¦Ù… Ø¹Ù†Ø¯ Ø§Ù„Ø¶ØºØ· Ø®Ø§Ø±Ø¬Ù‡Ø§
document.addEventListener('click', (e) => {
  if (!e.target.closest('.msg-three-dot') && !e.target.closest('.msg-menu')) {
    document.querySelectorAll('.msg-menu').forEach(m => m.style.display = 'none');
  }
}, true);

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Lightbox Ù„Ù„ØµÙˆØ±
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._openImgLightbox = (src) => {
  const bg = document.createElement('div');
  bg.className = 'img-lightbox-bg';
  bg.onclick = () => bg.remove();
  const img = document.createElement('img');
  img.src = src;
  img.onclick = e => e.stopPropagation();
  const closeBtn = document.createElement('button');
  closeBtn.className = 'img-lightbox-close';
  closeBtn.textContent = 'âœ•';
  closeBtn.onclick = () => bg.remove();
  bg.appendChild(img);
  bg.appendChild(closeBtn);
  document.body.appendChild(bg);
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ù…Ø³Ø­ Ø§Ù„Ø´Ø§Øª Ø§Ù„Ø¹Ø§Ù… (Ø£Ø¯Ù…ÙŠÙ† ÙÙ‚Ø·)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._clearGeneralChat = async () => {
  if (!_db || !_me || !_me.isAdmin) return;
  const confirmed = await EPUI.confirm('âš ï¸ Ù‡Ù„ Ø£Ù†Øª Ù…ØªØ£ÙƒØ¯ Ù…Ù† Ù…Ø³Ø­ Ø¬Ù…ÙŠØ¹ Ø±Ø³Ø§Ø¦Ù„ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø¹Ø§Ù…Ø©ØŸ\nÙ‡Ø°Ø§ Ø§Ù„Ø¥Ø¬Ø±Ø§Ø¡ Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„ØªØ±Ø§Ø¬Ø¹ Ø¹Ù†Ù‡.', 'Ù…Ø³Ø­ Ø§Ù„Ø´Ø§Øª', { danger: true });
  if (!confirmed) return;

  const btn = document.querySelector('[onclick="window._clearGeneralChat()"]');
  if (btn) { btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ù…Ø³Ø­...'; }

  try {
    // Ø¬Ù„Ø¨ ÙƒÙ„ Ø§Ù„Ø±Ø³Ø§Ø¦Ù„ Ø§Ù„Ø¹Ø§Ù…Ø©
    const snap = await getDocs(
      query(collection(_db, 'messages'), where('roomId', '==', 'general'))
    );
    if (snap.empty) {
      window.showToast && showToast('ðŸ’¬ Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø¹Ø§Ù…Ø© ÙØ§Ø±ØºØ© Ø£ØµÙ„Ø§Ù‹');
      if (btn) { btn.disabled = false; btn.innerHTML = 'ðŸ—‘ï¸ Ù…Ø³Ø­ Ø§Ù„Ø´Ø§Øª'; }
      return;
    }
    // Ø­Ø°Ù Ø¨Ø§Ù„Ù€ batch (50 ÙÙŠ ÙƒÙ„ Ù…Ø±Ø© ÙƒØ­Ø¯ Ø£Ù‚ØµÙ‰ Ù„Ù€ Firestore)
    const batchSize = 50;
    const docs = snap.docs;
    for (let i = 0; i < docs.length; i += batchSize) {
      const batch = writeBatch(_db);
      docs.slice(i, i + batchSize).forEach(d => batch.delete(d.ref));
      await batch.commit();
    }
    window.showToast && showToast(`âœ… ØªÙ… Ù…Ø³Ø­ ${docs.length} Ø±Ø³Ø§Ù„Ø© Ù…Ù† Ø§Ù„ØºØ±ÙØ© Ø§Ù„Ø¹Ø§Ù…Ø©`);
  } catch(e) {
    window.showToast && showToast('âŒ Ø®Ø·Ø£ Ø£Ø«Ù†Ø§Ø¡ Ø§Ù„Ù…Ø³Ø­: ' + e.message, true);
    console.error('clearGeneralChat error:', e);
  }
  if (btn) { btn.disabled = false; btn.innerHTML = 'ðŸ—‘ï¸ Ù…Ø³Ø­ Ø§Ù„Ø´Ø§Øª'; }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Ø¥Ø®ÙØ§Ø¡ Ù…Ø­Ø§Ø¯Ø«Ø© Ø®Ø§ØµØ© Ù…Ù† Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._hidePrivateRoom = (e, roomId, roomName) => {
  e.stopPropagation();
  // Ù†Ø§ÙØ°Ø© ØªØ£ÙƒÙŠØ¯
  const bg = document.createElement('div');
  bg.className = 'del-confirm-bg';
  bg.innerHTML = `
    <div class="del-confirm-box">
      <div class="del-confirm-icon">ðŸ—‘ï¸</div>
      <div class="del-confirm-title">Ø¥Ø®ÙØ§Ø¡ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø©</div>
      <div class="del-confirm-sub">Ù‡Ù„ ØªØ±ÙŠØ¯ Ø¥Ø®ÙØ§Ø¡ Ù…Ø­Ø§Ø¯Ø«ØªÙƒ Ù…Ø¹ <strong>${roomName}</strong> Ù…Ù† Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©ØŸ<br><span style="font-size:11px;color:var(--text-muted)">Ø³ØªØ¸Ù‡Ø± Ù…Ø¬Ø¯Ø¯Ø§Ù‹ Ø¹Ù†Ø¯ Ù…Ø±Ø§Ø³Ù„ØªÙ‡ Ù…Ø±Ø© Ø£Ø®Ø±Ù‰.</span></div>
      <div class="del-confirm-btns">
        <button class="del-confirm-cancel" id="hpr-cancel">Ø¥Ù„ØºØ§Ø¡</button>
        <button class="del-confirm-ok" id="hpr-ok">ðŸ—‘ï¸ Ø¥Ø®ÙØ§Ø¡</button>
      </div>
    </div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  document.getElementById('hpr-cancel').onclick = close;
  bg.addEventListener('click', e => { if (e.target === bg) close(); });
  document.getElementById('hpr-ok').onclick = async () => {
    close();
    // Ù†Ø¶ÙŠÙ Ø§Ù„Ù€ uid ÙÙŠ hiddenBy Ø¨Ø¯ÙˆÙ† Ø­Ø°Ù Ø§Ù„ØºØ±ÙØ© â€” ÙŠØ´ÙˆÙÙ‡Ø§ Ø§Ù„Ø·Ø±Ù Ø§Ù„Ø¢Ø®Ø± Ø¨Ø¹Ø¯ÙŠÙ†
    try {
      await updateDoc(doc(_db, 'msgRooms', roomId), {
        [`hiddenBy.${_me.uid}`]: true
      });
      // Ù„Ùˆ ÙƒØ§Ù†Øª Ù…ÙØªÙˆØ­Ø©ØŒ Ù†ØºÙ„Ù‚Ù‡Ø§
      if (_room === roomId) {
        _room = null;
        document.getElementById('msg-chat-area').innerHTML = `
          <div class="msg-no-conv">
            <div class="msg-no-conv-icon">ðŸ’¬</div>
            <div style="font-size:14px;font-weight:700">Ø§Ø®ØªØ± Ù…Ø­Ø§Ø¯Ø«Ø© Ù„Ù„Ø¨Ø¯Ø¡</div>
            <div style="font-size:12px;color:var(--text-muted)">Ø£Ùˆ ØªØµÙÙ‘Ø­ ØºØ±ÙØ© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©</div>
          </div>`;
      }
      window.showToast && showToast('âœ… ØªÙ… Ø¥Ø®ÙØ§Ø¡ Ø§Ù„Ù…Ø­Ø§Ø¯Ø«Ø©');
    } catch(e) {
      window.showToast && showToast('âŒ ØªØ¹Ø°Ù‘Ø± Ø§Ù„Ø¥Ø®ÙØ§Ø¡: ' + e.message, true);
    }
  };
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// FINANCE MODULE
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

let _finTxs = [];      // ÙƒÙ„ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø§Øª Ù…Ø­Ù„ÙŠØ§Ù‹
let _finTreasury = 0;  // Ø§Ù„Ø±ØµÙŠØ¯ Ø§Ù„Ø§Ø¨ØªØ¯Ø§Ø¦ÙŠ Ù„Ù„Ø®Ø²ÙŠÙ†Ø©
let _finUnsubTx = null; // real-time listener

// Ø¯Ø§Ù„Ø© Ù…Ø³Ø§Ø¹Ø¯Ø©: Ø§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ db Ø§Ù„ØµØ­ÙŠØ­ (fallback Ù„Ù„Ù€ main db)
function getFinDb() { return _db || window._mainDb; }

// ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ù…Ù† Firestore â€” real-time
window.loadFinanceSection = async function loadFinanceSection() {
  const finDb = getFinDb();
  if (!finDb) { console.error('Finance: db not ready'); showToast && showToast('âŒ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ù‚Ø§Ø¹Ø¯Ø© Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª', true); return; }
  try {
    // ØªØ­Ù…ÙŠÙ„ Ø±ØµÙŠØ¯ Ø§Ù„Ø®Ø²ÙŠÙ†Ø©
    const tSnap = await getDoc(doc(finDb, 'settings', 'treasury'));
    _finTreasury = tSnap.exists() ? (tSnap.data().balance || 0) : 0;

    // Ø¥Ù„ØºØ§Ø¡ Ø§Ù„Ø§Ø³ØªÙ…Ø§Ø¹ Ø§Ù„Ø³Ø§Ø¨Ù‚ Ø¥Ù† ÙˆÙØ¬Ø¯
    if (_finUnsubTx) { _finUnsubTx(); _finUnsubTx = null; }

    // real-time listener â€” ÙŠØ¶Ù…Ù† Ø¸Ù‡ÙˆØ± ÙƒÙ„ ØªØ¹Ø¯ÙŠÙ„ ÙÙˆØ±Ø§Ù‹
    _finUnsubTx = onSnapshot(query(collection(finDb, 'financeTx'), orderBy('date','desc')), snap => {
      _finTxs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      renderFinanceKPIs();
      renderFinanceTable();
    }, e => {
      console.error('financeTx listener:', e);
      showToast && showToast('âŒ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ù‚Ø§Ø¹Ø¯Ø© Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ©', true);
    });
  } catch(e) {
    console.error('loadFinanceSection:', e);
    showToast && showToast('âŒ Ø®Ø·Ø£ ÙÙŠ ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ©', true);
  }
}

window.renderFinanceKPIs = function renderFinanceKPIs() {
  const totalExpense    = _finTxs.filter(t => t.type === 'expense').reduce((a,t) => a + (t.amount||0), 0);
  const totalSalary     = _finTxs.filter(t => t.type === 'salary' ).reduce((a,t) => a + (t.amount||0), 0);
  // Ø§Ù„Ø¥ÙŠØ±Ø§Ø¯Ø§Øª ØºÙŠØ± Ø§Ù„Ù…Ø®ÙŠÙ… Ø§Ù„ØµÙŠÙÙŠ (Ù…Ø¯Ø®Ù„Ø© ÙŠØ¯ÙˆÙŠØ§Ù‹)
  const manualIncome    = _finTxs.filter(t => t.type === 'income' && t.source !== 'summer_ticket').reduce((a,t) => a + (t.amount||0), 0);

  // â”€â”€ KPI ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø®ÙŠÙ… Ø§Ù„ØµÙŠÙÙŠ â”€â”€
  // Ø§Ù„Ù…ØµØ¯Ø± Ø§Ù„ÙˆØ­ÙŠØ¯ Ù„Ù„Ø­Ù‚ÙŠÙ‚Ø©: summerTickets Ù…Ø¨Ø§Ø´Ø±Ø© (window._allTicketsData)
  // ÙŠØ¶Ù…Ù† Ø§Ù„ØªØ·Ø§Ø¨Ù‚ Ø§Ù„ÙƒØ§Ù…Ù„ Ù…Ø¹ Ø£Ø±Ù‚Ø§Ù… ØµÙØ­Ø© Ø§Ù„Ù…Ø®ÙŠÙ… Ø§Ù„ØµÙŠÙÙŠ
  const allTickets = window._allTicketsData || [];
  const paidTickets = allTickets.filter(t => !t.deleted && t.status === 'paid' && Number(t.amount||0) > 0);
  const summerTotal = paidTickets.reduce((a,t) => a + Number(t.amount||0), 0);

  // Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„ÙƒÙ„ÙŠ Ù„Ù„Ø¥ÙŠØ±Ø§Ø¯Ø§Øª = Ø¥ÙŠØ±Ø§Ø¯Ø§Øª ÙŠØ¯ÙˆÙŠØ© + Ù…Ø®ÙŠÙ… ØµÙŠÙÙŠ (Ù…Ù† Ø§Ù„Ù…ØµØ¯Ø± Ø§Ù„ØµØ­ÙŠØ­)
  const totalIncome = manualIncome + summerTotal;
  const balance = _finTreasury + totalIncome - totalExpense - totalSalary;

  const fmt = n => n.toLocaleString('ar-DZ') + ' Ø¯Ø¬';
  document.getElementById('fin-treasury').textContent = fmt(balance);
  document.getElementById('fin-treasury').style.color = balance >= 0 ? '#059669' : '#DC2626';
  document.getElementById('fin-total-expense').textContent = fmt(totalExpense);
  document.getElementById('fin-total-income').textContent  = fmt(totalIncome);
  document.getElementById('fin-total-salary').textContent  = fmt(totalSalary);

  // Ù…Ø¬Ù…ÙˆØ¹Ø© Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹ Ø§Ù„Ù…ÙØ³Ø¬ÙŽÙ‘Ù„Ø© ÙÙŠ financeTx (Ù„Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ù…Ø§ ØªÙ… Ø§Ø³ØªÙŠØ±Ø§Ø¯Ù‡)
  const summerTxs = _finTxs.filter(t => t.type === 'income' && t.source === 'summer_ticket');
  const importedTicketIds = new Set(summerTxs.map(t => t.ticketId).filter(Boolean));
  const importedReceipts  = new Set(summerTxs.map(t => t.receipt).filter(Boolean));

  // Ø§Ù„ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø¯ÙÙˆØ¹Ø© ØºÙŠØ± Ø§Ù„Ù…Ø³ØªÙˆØ±Ø¯Ø© â€” Ù†ÙØ³ Ù…Ù†Ø·Ù‚ importSummerTicketsToFinance
  const pendingImport = paidTickets.filter(t => {
    if (t.id && importedTicketIds.has(t.id)) return false;
    if (t.receipt && importedReceipts.has(t.receipt)) return false;
    return true;
  });

  const registeredCount = paidTickets.filter(t => {
    if (t.id && importedTicketIds.has(t.id)) return true;
    if (t.receipt && importedReceipts.has(t.receipt)) return true;
    return false;
  }).length;

  const sumTotalEl  = document.getElementById('fin-summer-total');
  const sumMetaEl   = document.getElementById('fin-summer-meta');
  const importBtn   = document.getElementById('btn-import-summer');
  if (sumTotalEl)  sumTotalEl.textContent  = fmt(summerTotal);
  if (sumMetaEl)   sumMetaEl.textContent   = `${registeredCount} ØªØ°ÙƒØ±Ø© Ù…Ø³Ø¬Ù‘Ù„Ø© ÙƒÙ…Ø¯Ø®ÙˆÙ„ â€” ${pendingImport.length} Ø¨Ø§Ù†ØªØ¸Ø§Ø± Ø§Ù„Ø§Ø³ØªÙŠØ±Ø§Ø¯`;
  if (importBtn) {
    if (pendingImport.length > 0) {
      importBtn.style.opacity = '1';
      importBtn.style.pointerEvents = '';
      importBtn.innerHTML = `â˜€ï¸ Ø§Ø³ØªÙŠØ±Ø§Ø¯ ${pendingImport.length} ØªØ°ÙƒØ±Ø© ØºÙŠØ± Ù…Ø³Ø¬Ù‘Ù„Ø©`;
    } else {
      importBtn.style.opacity = '0.5';
      importBtn.style.pointerEvents = 'none';
      importBtn.innerHTML = `âœ… Ø¬Ù…ÙŠØ¹ Ø§Ù„ØªØ°Ø§ÙƒØ± Ù…Ø³Ø¬Ù‘Ù„Ø©`;
    }
  }
}

window.renderFinanceTable = function renderFinanceTable() {
  const filter = document.getElementById('fin-filter')?.value || '';
  let rows;
  if (filter === 'income_summer') {
    rows = _finTxs.filter(t => t.type === 'income' && t.source === 'summer_ticket');
  } else if (filter) {
    rows = _finTxs.filter(t => t.type === filter);
  } else {
    rows = _finTxs;
  }
  const body = document.getElementById('fin-tx-body');
  if (!body) return;

  if (!rows.length) {
    body.innerHTML = `<div class="finance-empty"><div style="font-size:40px;margin-bottom:10px">ðŸ“’</div><div style="font-weight:700">Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…Ø¹Ø§Ù…Ù„Ø§Øª</div></div>`;
    return;
  }

  const typeLabels = {
    expense: { label:'Ù…ØµØ±ÙˆÙ', icon:'ðŸ“¤' },
    income:  { label:'Ø¥ÙŠØ±Ø§Ø¯', icon:'ðŸ“¥' },
    salary:  { label:'Ø±Ø§ØªØ¨', icon:'ðŸ‘¨â€ðŸ«' }
  };

  body.innerHTML = rows.map(t => {
    const isSummerTicket = t.type === 'income' && t.source === 'summer_ticket';
    const info = isSummerTicket
      ? { label: 'ØªØ°ÙƒØ±Ø© Ù…Ø®ÙŠÙ…', icon: 'â˜€ï¸' }
      : (typeLabels[t.type] || { label: t.type, icon: 'ðŸ’°' });

    const dateStr = t.date
      ? new Date(t.date + 'T00:00:00').toLocaleDateString('ar-DZ', {day:'2-digit', month:'2-digit', year:'numeric'})
      : 'â€”';
    const amountColor = t.type === 'income' ? (isSummerTicket ? '#C2410C' : '#059669') : '#DC2626';
    const amountSign  = t.type === 'income' ? '+' : '-';

    const receiptBadge = t.receipt
      ? `<span style="font-size:10px;font-family:monospace;color:var(--primary);background:var(--primary-light);padding:2px 7px;border-radius:6px;display:inline-block;margin-top:3px">${t.receipt}</span>`
      : '';

    const rowBg = isSummerTicket
      ? 'background:linear-gradient(135deg,rgba(249,115,22,0.04),rgba(234,88,12,0.02));'
      : '';

    return `<div class="finance-tx-row" style="${rowBg}">
      <div style="font-size:12px;color:var(--text-muted);font-weight:700">${dateStr}</div>
      <div style="font-weight:700;color:var(--text)">
        ${t.desc || 'â€”'}
        ${t.teacher ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px">ðŸ‘¨â€ðŸ« ${t.teacher}</div>` : ''}
        ${receiptBadge}
      </div>
      <div>
        <span class="finance-tx-type ${t.type}${isSummerTicket ? ' summer-ticket' : ''}">${info.icon} ${info.label}</span>
      </div>
      <div style="font-weight:900;color:${amountColor}">${amountSign}${(t.amount||0).toLocaleString('ar-DZ')} Ø¯Ø¬</div>
      <div><button class="finance-tx-del" onclick="deleteFinanceTx('${t.id}')" title="Ø­Ø°Ù">ðŸ—‘ï¸</button></div>
    </div>`;
  }).join('');
}

// â”€â”€ ÙØªØ­ Modal Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© â”€â”€
window.openFinanceModal = (type) => {
  const titles = { expense: 'ðŸ“¤ Ø¥Ø¶Ø§ÙØ© Ù…ØµØ±ÙˆÙ', income: 'ðŸ“¥ Ø¥Ø¶Ø§ÙØ© Ø¥ÙŠØ±Ø§Ø¯', salary: 'ðŸ‘¨â€ðŸ« ØµØ±Ù Ø±Ø§ØªØ¨' };
  const icons  = { expense: 'ðŸ“¤', income: 'ðŸ“¥', salary: 'ðŸ‘¨â€ðŸ«' };
  document.getElementById('fin-modal-title').textContent = titles[type] || 'Ù…Ø¹Ø§Ù…Ù„Ø©';
  document.getElementById('fin-modal-icon').textContent = icons[type] || 'ðŸ’°';
  document.getElementById('fin-tx-type').value = type;
  document.getElementById('fin-tx-desc').value = '';
  document.getElementById('fin-tx-amount').value = '';
  document.getElementById('fin-tx-date').value = new Date().toISOString().split('T')[0];

  // Ø±Ø§ØªØ¨: Ø¹Ø±Ø¶ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©
  const teacherRow = document.getElementById('fin-teacher-row');
  const teacherSel = document.getElementById('fin-tx-teacher');
  if (type === 'salary') {
    teacherRow.style.display = 'block';
    const teachers = window._allTeachersCache || [];
    teacherSel.innerHTML = '<option value="">â€” Ø§Ø®ØªØ± Ø§Ù„Ø£Ø³ØªØ§Ø° â€”</option>' +
      teachers.map(t => `<option value="${t.name}">${t.name}</option>`).join('');
  } else {
    teacherRow.style.display = 'none';
  }

  document.getElementById('finance-tx-modal').classList.add('open');
};
window.closeFinanceModal = () => document.getElementById('finance-tx-modal').classList.remove('open');

// â”€â”€ Ø­ÙØ¸ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© â”€â”€
window.saveFinanceTx = async () => {
  const type   = document.getElementById('fin-tx-type').value;
  const desc   = document.getElementById('fin-tx-desc').value.trim();
  const amount = parseFloat(document.getElementById('fin-tx-amount').value) || 0;
  const date   = document.getElementById('fin-tx-date').value;
  const teacher = document.getElementById('fin-tx-teacher')?.value || '';

  if (!desc) return showToast && showToast('Ø£Ø¯Ø®Ù„ ÙˆØµÙØ§Ù‹ Ù„Ù„Ù…Ø¹Ø§Ù…Ù„Ø©', true);
  if (!amount || amount <= 0) return showToast && showToast('Ø£Ø¯Ø®Ù„ Ù…Ø¨Ù„ØºØ§Ù‹ ØµØ­ÙŠØ­Ø§Ù‹', true);
  if (!date) return showToast && showToast('Ø§Ø®ØªØ± Ø§Ù„ØªØ§Ø±ÙŠØ®', true);

  const btn = document.getElementById('fin-save-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø­ÙØ¸...';

  try {
    const tx = { type, desc, amount, date, createdAt: serverTimestamp() };
    if (teacher) tx.teacher = teacher;
    await addDoc(collection(getFinDb(), 'financeTx'), tx);
    // onSnapshot Ø³ÙŠØ­Ø¯Ù‘Ø« _finTxs ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
    closeFinanceModal();
    showToast && showToast('âœ… ØªÙ… Ø­ÙØ¸ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø©');
  } catch(e) {
    showToast && showToast('âŒ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø­ÙØ¸: ' + e.message, true);
  } finally {
    btn.disabled = false; btn.innerHTML = 'ðŸ’¾ Ø­ÙØ¸';
  }
};

// â”€â”€ Ø­Ø°Ù Ù…Ø¹Ø§Ù…Ù„Ø© â”€â”€
window.deleteFinanceTx = async (txId) => {
  if (!(await EPUI.confirm('Ø­Ø°Ù Ù‡Ø°Ù‡ Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø© Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹ØŸ', 'Ø­Ø°Ù Ù…Ø¹Ø§Ù…Ù„Ø©', { danger: true }))) return;
  try {
    await deleteDoc(doc(getFinDb(), 'financeTx', txId));
    // onSnapshot Ø³ÙŠØ­Ø¯Ù‘Ø« Ø§Ù„Ø¬Ø¯ÙˆÙ„ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹
    showToast && showToast('ðŸ—‘ï¸ ØªÙ… Ø§Ù„Ø­Ø°Ù');
  } catch(e) {
    showToast && showToast('âŒ Ø®Ø·Ø£: ' + e.message, true);
  }
};

// â”€â”€ Ø§Ø³ØªÙŠØ±Ø§Ø¯ ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø®ÙŠÙ… Ø§Ù„ØµÙŠÙÙŠ Ø§Ù„Ù…Ø¯ÙÙˆØ¹Ø© Ø¥Ù„Ù‰ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ© â”€â”€
window.importSummerTicketsToFinance = async () => {
  const finDb = getFinDb();
  if (!finDb) { showToast && showToast('âŒ Ø®Ø·Ø£ ÙÙŠ Ø§Ù„Ø§ØªØµØ§Ù„', true); return; }

  const allTickets = window._allTicketsData || [];
  if (!allTickets.length) { showToast && showToast('âš ï¸ Ù„Ø§ ØªÙˆØ¬Ø¯ ØªØ°Ø§ÙƒØ± Ø¨Ø¹Ø¯', true); return; }

  // â”€â”€ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø§Ù„ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…ÙØ³Ø¬ÙŽÙ‘Ù„Ø© Ù…Ø³Ø¨Ù‚Ø§Ù‹ Ø¨ÙƒÙ„Ø§ Ø§Ù„Ù…Ø±Ø¬Ø¹ÙŠÙ† (ticketId + receipt) â”€â”€
  const importedTicketIds = new Set(
    _finTxs
      .filter(t => t.type === 'income' && t.source === 'summer_ticket' && t.ticketId)
      .map(t => t.ticketId)
  );
  const importedReceipts = new Set(
    _finTxs
      .filter(t => t.type === 'income' && t.source === 'summer_ticket' && t.receipt)
      .map(t => t.receipt)
  );

  // â”€â”€ Ø§Ù„ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø¯ÙÙˆØ¹Ø© ØºÙŠØ± Ø§Ù„Ù…Ø³ØªÙˆØ±Ø¯Ø© Ø¨Ø¹Ø¯ â”€â”€
  // Ù†Ø¹ØªØ¨Ø± Ø§Ù„ØªØ°ÙƒØ±Ø© Ù…Ø³ØªÙˆØ±Ø¯Ø© Ø¥Ø°Ø§ ÙƒØ§Ù† ticketId Ù…ÙˆØ¬ÙˆØ¯Ø§Ù‹ ÙÙŠ Ø§Ù„Ø³Ø¬Ù„Ø§Øª
  // Ø£Ùˆ receipt Ù…ÙˆØ¬ÙˆØ¯ (Ù„Ù„ØªÙˆØ§ÙÙ‚ Ù…Ø¹ Ø§Ù„ØªØ°Ø§ÙƒØ± Ø§Ù„Ù‚Ø¯ÙŠÙ…Ø©)
  const toImport = allTickets.filter(t => {
    if (t.status !== 'paid') return false;
    if (Number(t.amount || 0) <= 0) return false;
    // Ø¥Ø°Ø§ ticket Ù…ÙˆØ¬ÙˆØ¯ Ø¨Ù€ ticketId â†’ ØªØ¬Ø§Ù‡Ù„
    if (t.id && importedTicketIds.has(t.id)) return false;
    // Ø¥Ø°Ø§ ticket Ù…ÙˆØ¬ÙˆØ¯ Ø¨Ù€ receipt (ØªØ°Ø§ÙƒØ± Ù‚Ø¯ÙŠÙ…Ø© Ø¨Ø¯ÙˆÙ† ticketId ÙÙŠ financeTx) â†’ ØªØ¬Ø§Ù‡Ù„
    if (t.receipt && importedReceipts.has(t.receipt)) return false;
    return true;
  });

  if (!toImport.length) {
    showToast && showToast('âœ… Ø¬Ù…ÙŠØ¹ Ø§Ù„ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø¯ÙÙˆØ¹Ø© Ù…Ø³Ø¬ÙŽÙ‘Ù„Ø© Ø¨Ø§Ù„ÙØ¹Ù„ ÙÙŠ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ©');
    return;
  }

  const confirmed = await EPUI.confirm(
    `â˜€ï¸ Ø³ÙŠØªÙ… Ø¥Ø¶Ø§ÙØ© ${toImport.length} ØªØ°ÙƒØ±Ø© ÙƒÙ…Ø¯Ø®ÙˆÙ„ ÙÙŠ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ©:\n` +
    toImport.slice(0, 5).map(t => `â€¢ ${t.name} â€” ${Number(t.amount).toLocaleString('ar-DZ')} Ø¯Ø¬`).join('\n') +
    (toImport.length > 5 ? `\n... Ùˆ${toImport.length - 5} ØªØ°Ø§ÙƒØ± Ø£Ø®Ø±Ù‰` : '') +
    '\n\nÙ‡Ù„ ØªØ±ÙŠØ¯ Ø§Ù„Ù…ØªØ§Ø¨Ø¹Ø©ØŸ',
    'Ø§Ø³ØªÙŠØ±Ø§Ø¯ ØªØ°Ø§ÙƒØ± Ø§Ù„Ù…Ø®ÙŠÙ…'
  );
  if (!confirmed) return;

  const btn = document.getElementById('btn-import-summer');
  if (btn) { btn.disabled = true; btn.innerHTML = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø§Ø³ØªÙŠØ±Ø§Ø¯...'; }

  let successCount = 0, errorCount = 0;
  const today = new Date().toISOString().split('T')[0];

  for (const ticket of toImport) {
    try {
      await addDoc(collection(finDb, 'financeTx'), {
        type: 'income',
        source: 'summer_ticket',
        desc: `â˜€ï¸ ØªØ°ÙƒØ±Ø© Ù…Ø®ÙŠÙ… â€” ${ticket.name}${ticket.pack ? ' (' + ticket.pack + ')' : ''}`,
        amount: Number(ticket.amount),
        date: ticket.date || today,
        receipt: ticket.receipt || '',
        ticketId: ticket.id || '',
        createdAt: serverTimestamp()
      });
      // ÙˆØ¶Ø¹ Ø¹Ù„Ø§Ù…Ø© financeSynced Ø¹Ù„Ù‰ Ø§Ù„ØªØ°ÙƒØ±Ø©
      if (ticket.id) {
        updateDoc(doc(finDb, 'summerTickets', ticket.id), { financeSynced: true }).catch(() => {});
      }
      successCount++;
    } catch(e) {
      console.error('Import error for', ticket.name, e.message);
      errorCount++;
    }
  }

  if (btn) { btn.disabled = false; }

  if (successCount > 0) {
    showToast && showToast(`âœ… ØªÙ… Ø§Ø³ØªÙŠØ±Ø§Ø¯ ${successCount} ØªØ°ÙƒØ±Ø© Ø¨Ù†Ø¬Ø§Ø­${errorCount > 0 ? ` â€” ${errorCount} ÙØ´Ù„Øª` : ''}`);
  } else {
    showToast && showToast('âŒ ÙØ´Ù„ Ø§Ù„Ø§Ø³ØªÙŠØ±Ø§Ø¯ â€” ØªØ­Ù‚Ù‚ Ù…Ù† ØµÙ„Ø§Ø­ÙŠØ§Øª Firebase', true);
  }
};

// â”€â”€ ØªØ¹Ø¯ÙŠÙ„ Ø±ØµÙŠØ¯ Ø§Ù„Ø®Ø²ÙŠÙ†Ø© â”€â”€
window.openTreasuryModal = () => {
  document.getElementById('treasury-amount').value = _finTreasury;
  document.getElementById('treasury-modal').classList.add('open');
};
window.closeTreasuryModal = () => document.getElementById('treasury-modal').classList.remove('open');

window.saveTreasuryBalance = async () => {
  const amount = parseFloat(document.getElementById('treasury-amount').value) || 0;
  try {
    await setDoc(doc(getFinDb(), 'settings', 'treasury'), { balance: amount, updatedAt: serverTimestamp() });
    _finTreasury = amount;
    renderFinanceKPIs();
    closeTreasuryModal();
    showToast && showToast('âœ… ØªÙ… ØªØ­Ø¯ÙŠØ« Ø±ØµÙŠØ¯ Ø§Ù„Ø®Ø²ÙŠÙ†Ø©');
  } catch(e) {
    showToast && showToast('âŒ Ø®Ø·Ø£: ' + e.message, true);
  }
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ØªØºÙŠÙŠØ± Ø¥ÙŠÙ…ÙŠÙ„/Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø§Ù„Ø£Ø³ØªØ§Ø° (Ø£Ø¯Ù…ÙŠÙ†)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.openChangeCredentialsModal = async (teacherId, teacherName) => {
  document.getElementById('cred-teacher-id').value = teacherId;
  document.getElementById('cred-teacher-name').textContent = teacherName;
  document.getElementById('cred-email').value = '';
  document.getElementById('cred-password').value = '';
  document.getElementById('cred-current-password').value = '';

  // ØªØ­Ù‚Ù‚ Ø¥Ø°Ø§ Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ù…Ø­ÙÙˆØ¸ ÙÙŠ Firestore
  const snap = await getDoc(doc(_db, 'teachers', teacherId));
  const hasPassword = snap.exists() && !!snap.data().password;
  const currentPwRow = document.getElementById('cred-current-password-row');
  currentPwRow.style.display = hasPassword ? 'none' : 'block';

  document.getElementById('change-cred-modal').classList.add('open');
};
window.closeChangeCredentialsModal = () => document.getElementById('change-cred-modal').classList.remove('open');

window.saveTeacherCredentials = async () => {
  const teacherId      = document.getElementById('cred-teacher-id').value;
  const newEmail       = document.getElementById('cred-email').value.trim();
  const newPassword    = document.getElementById('cred-password').value;
  const currentPwInput = document.getElementById('cred-current-password').value;

  if (!newEmail && !newPassword) return showToast && showToast('Ø£Ø¯Ø®Ù„ Ø¥ÙŠÙ…ÙŠÙ„ Ø£Ùˆ Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø¬Ø¯ÙŠØ¯', true);
  if (newEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) return showToast && showToast('Ø§Ù„Ø¥ÙŠÙ…ÙŠÙ„ ØºÙŠØ± ØµØ­ÙŠØ­', true);
  if (newPassword && newPassword.length < 6) return showToast && showToast('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ ÙŠØ¬Ø¨ Ø£Ù† ÙŠÙƒÙˆÙ† 6 Ø£Ø­Ø±Ù Ø¹Ù„Ù‰ Ø§Ù„Ø£Ù‚Ù„', true);

  const btn = document.getElementById('cred-save-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„ØªØ­Ø¯ÙŠØ«...';

  try {
    const apiKey = 'AIzaSyAMcplfO4veFVLtZZcyqfTJx9NGCit8gjo';

    // â”€â”€ 1: Ø¬ÙŠØ¨ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø° Ù…Ù† Firestore â”€â”€
    const teacherSnap = await getDoc(doc(_db, 'teachers', teacherId));
    if (!teacherSnap.exists()) throw new Error('Ù„Ù… ÙŠØªÙ… Ø§Ù„Ø¹Ø«ÙˆØ± Ø¹Ù„Ù‰ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ø³ØªØ§Ø°');
    const teacherData  = teacherSnap.data();
    const currentEmail = teacherData.email || '';

    // â”€â”€ 2: Ø­Ø¯Ø¯ Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø§Ù„Ø­Ø§Ù„ÙŠ (Ù…Ù† Firestore Ø£Ùˆ Ù…Ù† Ø­Ù‚Ù„ Ø§Ù„Ø¥Ø¯Ø®Ø§Ù„) â”€â”€
    let currentPassword = teacherData.password || '';
    if (!currentPassword) {
      // Ø§Ù„Ø£Ø³ØªØ§Ø° Ù‚Ø¯ÙŠÙ… â€” Ø§Ù„Ø£Ø¯Ù…ÙŠÙ† ÙŠØ¬Ø¨ Ø£Ù† ÙŠØ¯Ø®Ù„Ù‡ ÙŠØ¯ÙˆÙŠØ§Ù‹
      if (!currentPwInput) throw new Error('Ø£Ø¯Ø®Ù„ Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø§Ù„Ø­Ø§Ù„ÙŠ Ù„Ù„Ø£Ø³ØªØ§Ø° Ø£ÙˆÙ„Ø§Ù‹');
      currentPassword = currentPwInput;
    }

    if (!currentEmail) throw new Error('Ø§Ù„Ø¥ÙŠÙ…ÙŠÙ„ Ø§Ù„Ø­Ø§Ù„ÙŠ ØºÙŠØ± Ù…ÙˆØ¬ÙˆØ¯ ÙÙŠ Ù‚Ø§Ø¹Ø¯Ø© Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª');

    // â”€â”€ 3: Ø³Ø¬Ù‘Ù„ Ø¯Ø®ÙˆÙ„ Ø¨Ø­Ø³Ø§Ø¨ Ø§Ù„Ø£Ø³ØªØ§Ø° Ø¹Ø¨Ø± secondaryAuth â”€â”€
    const _secondaryAuth = window._secondaryAuth;
    const _signIn        = window._signInWithEmailAndPassword;
    const _signOutFn     = window._signOut;
    let credResult;
    try {
      credResult = await _signIn(_secondaryAuth, currentEmail, currentPassword);
    } catch(authErr) {
      await _signOutFn(_secondaryAuth).catch(()=>{});
      if (authErr.code === 'auth/invalid-credential' || authErr.code === 'auth/wrong-password') {
        throw new Error('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø§Ù„Ø­Ø§Ù„ÙŠ ØºÙŠØ± ØµØ­ÙŠØ­');
      }
      throw new Error('ÙØ´Ù„ Ø§Ù„ØªØ­Ù‚Ù‚: ' + authErr.message);
    }
    const idToken = await credResult.user.getIdToken();
    await _signOutFn(_secondaryAuth);

    // â”€â”€ 4: Ø¹Ø¯Ù‘Ù„ Ø§Ù„Ø¥ÙŠÙ…ÙŠÙ„/Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… idToken â”€â”€
    const updatePayload = { idToken, returnSecureToken: false };
    if (newEmail)    updatePayload.email    = newEmail;
    if (newPassword) updatePayload.password = newPassword;

    const r = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${apiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatePayload) }
    );
    const data = await r.json();
    if (data.error) {
      if (data.error.message?.includes('EMAIL_EXISTS'))  throw new Error('Ù‡Ø°Ø§ Ø§Ù„Ø¥ÙŠÙ…ÙŠÙ„ Ù…Ø³ØªØ®Ø¯Ù… Ù…Ù† Ø­Ø³Ø§Ø¨ Ø¢Ø®Ø±');
      if (data.error.message?.includes('INVALID_EMAIL')) throw new Error('Ø§Ù„Ø¥ÙŠÙ…ÙŠÙ„ ØºÙŠØ± ØµØ­ÙŠØ­');
      if (data.error.message?.includes('WEAK_PASSWORD')) throw new Error('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø¶Ø¹ÙŠÙØŒ Ø§Ø³ØªØ®Ø¯Ù… 6 Ø£Ø­Ø±Ù Ø£Ùˆ Ø£ÙƒØ«Ø±');
      throw new Error(data.error.message);
    }

    // â”€â”€ 5: Ø­Ø¯Ù‘Ø« Firestore Ø¨Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø¬Ø¯ÙŠØ¯Ø© (Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ø§Ø­ÙØ¸ Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯) â”€â”€
    const firestoreUpdate = { password: newPassword || currentPassword };
    if (newEmail)    firestoreUpdate.email    = newEmail;
    if (newPassword) firestoreUpdate.password = newPassword;
    await updateDoc(doc(_db, 'teachers', teacherId), firestoreUpdate);

    closeChangeCredentialsModal();
    showToast && showToast('âœ… ØªÙ… ØªØ­Ø¯ÙŠØ« Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø¨Ù†Ø¬Ø§Ø­');
  } catch(e) {
    showToast && showToast('âŒ ' + e.message, true);
  }
  btn.disabled = false; btn.innerHTML = 'ðŸ’¾ Ø­ÙØ¸ Ø§Ù„ØªØºÙŠÙŠØ±Ø§Øª';
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ØªØ¹Ø¯ÙŠÙ„ Ø§Ù„ØªØ°ÙƒØ±Ø©
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.openEditTicketModal = (ticketId) => {
  const _tickets = window._allTicketsData || [];
  const t = _tickets.find(x => x.id === ticketId);
  if (!t) return showToast && showToast('Ù„Ù… ÙŠØªÙ… Ø§Ù„Ø¹Ø«ÙˆØ± Ø¹Ù„Ù‰ Ø§Ù„ØªØ°ÙƒØ±Ø©', true);

  document.getElementById('et-id').value        = ticketId;
  document.getElementById('et-name').value      = t.name || '';
  document.getElementById('et-receipt').value   = t.receipt || '';
  document.getElementById('et-date').value      = t.date || '';
  document.getElementById('et-pack').value      = t.pack || '';
  document.getElementById('et-amount').value    = t.amount || 0;
  document.getElementById('et-remaining').value = t.remainingAmount || 0;
  document.getElementById('et-fullprice').value = t.fullPrice || 0;

  document.getElementById('edit-ticket-modal').classList.add('open');
};

window.closeEditTicketModal = () => document.getElementById('edit-ticket-modal').classList.remove('open');

window.saveEditTicket = async () => {
  const id = document.getElementById('et-id').value;
  if (!id) return;

  const name      = document.getElementById('et-name').value.trim();
  const receipt   = document.getElementById('et-receipt').value.trim();
  const date      = document.getElementById('et-date').value;
  const pack      = document.getElementById('et-pack').value.trim();
  const amount    = parseFloat(document.getElementById('et-amount').value) || 0;
  const remaining = parseFloat(document.getElementById('et-remaining').value) || 0;
  const fullPriceInput = parseFloat(document.getElementById('et-fullprice').value) || 0;
  const status    = 'paid';

  if (!name) return showToast && showToast('Ø£Ø¯Ø®Ù„ Ø§Ø³Ù… Ø§Ù„Ù…Ø´ØªØ±Ùƒ', true);

  // â”€â”€ Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† ØµØ­Ø© Ø§Ù„Ù…Ø¨Ø§Ù„Øº â”€â”€
  // fullPrice ÙŠØ¬Ø¨ Ø£Ù† ÙŠÙƒÙˆÙ† >= amount Ø¯Ø§Ø¦Ù…Ø§Ù‹
  const computedFullPrice = fullPriceInput > 0 ? fullPriceInput : (amount + remaining);
  if (computedFullPrice < amount) {
    return showToast && showToast('âš ï¸ Ø§Ù„Ø³Ø¹Ø± Ø§Ù„ÙƒØ§Ù…Ù„ Ù„Ù„Ø¨Ø§Ù‚Ø© Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø£Ù† ÙŠÙƒÙˆÙ† Ø£Ù‚Ù„ Ù…Ù† Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù…Ø¯ÙÙˆØ¹', true);
  }
  // Ø¥Ø¹Ø§Ø¯Ø© Ø­Ø³Ø§Ø¨ Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ù„Ù„ØªØ£ÙƒØ¯ Ù…Ù† Ø§Ù„Ø§ØªØ³Ø§Ù‚
  const finalRemaining = Math.max(0, computedFullPrice - amount);

  const btn = document.getElementById('et-save-btn');
  btn.disabled = true; btn.textContent = 'â³ Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø­ÙØ¸...';

  // â”€â”€ Ù†Ø¬ÙŠØ¨ Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ù‚Ø¯ÙŠÙ… Ù‚Ø¨Ù„ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ù„Ø­Ø³Ø§Ø¨ Ø§Ù„ÙØ±Ù‚ â”€â”€
  const _tickets = window._allTicketsData || [];
  const oldTicket = _tickets.find(x => x.id === id);
  const oldAmount = oldTicket ? Number(oldTicket.amount || 0) : 0;

  try {
    await updateDoc(doc(_db, 'summerTickets', id), {
      name, receipt, date, pack,
      amount,
      remainingAmount: finalRemaining,
      fullPrice: computedFullPrice,
      status
    });

    // â”€â”€ Ù…Ø²Ø§Ù…Ù†Ø© Ø§Ù„Ù…Ø¨Ù„Øº ÙÙŠ Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ© â€” ØªØ­Ø¯ÙŠØ« Ù…Ø¨Ø§Ø´Ø± Ù„Ø¶Ù…Ø§Ù† Ø§Ù„ØªØ·Ø§Ø¨Ù‚ Ù…Ø¹ Ø§Ù„Ù…Ø®ÙŠÙ… â”€â”€
    if (amount !== oldAmount) {
      try {
        const finDb = (typeof getFinDb === 'function' ? getFinDb() : null) || _db;
        if (finDb) {
          // Ø¬Ù„Ø¨ ÙƒÙ„ Ø³Ø¬Ù„Ø§Øª Ù‡Ø°Ù‡ Ø§Ù„ØªØ°ÙƒØ±Ø© Ø§Ù„Ù…Ø±ØªØ¨Ø·Ø© Ø¨Ù€ ticketId
          const txSnap = await getDocs(
            query(collection(finDb, 'financeTx'),
              where('source', '==', 'summer_ticket'),
              where('ticketId', '==', id)
            )
          );

          if (!txSnap.empty) {
            // ÙŠÙˆØ¬Ø¯ Ø³Ø¬Ù„ â€” Ù†Ø­Ø¯Ù‘Ø« Ø§Ù„Ø£ÙˆÙ„ Ø¨Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„Ø¬Ø¯ÙŠØ¯ Ø§Ù„ÙƒÙ„ÙŠ ÙˆÙ†Ø­Ø°Ù Ø£ÙŠ Ø³Ø¬Ù„Ø§Øª Ø²Ø§Ø¦Ø¯Ø©
            const txDocs = txSnap.docs;
            await updateDoc(txDocs[0].ref, {
              amount,
              desc: `â˜€ï¸ ØªØ°ÙƒØ±Ø© Ù…Ø®ÙŠÙ… â€” ${name} (${pack || 'â€”'})`,
              date: date || txDocs[0].data().date || new Date().toISOString().split('T')[0],
              receipt: receipt || ''
            });
            // Ø­Ø°Ù Ø§Ù„Ø³Ø¬Ù„Ø§Øª Ø§Ù„Ù…ÙƒØ±Ø±Ø© Ø§Ù„Ø²Ø§Ø¦Ø¯Ø©
            for (let i = 1; i < txDocs.length; i++) {
              await deleteDoc(txDocs[i].ref).catch(() => {});
            }
          } else {
            // Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø³Ø¬Ù„ â€” Ø£Ù†Ø´Ø¦ ÙˆØ§Ø­Ø¯Ø§Ù‹ Ø¨Ø§Ù„Ù…Ø¨Ù„Øº Ø§Ù„ÙƒÙ„ÙŠ Ø§Ù„Ø­Ø§Ù„ÙŠ
            await addDoc(collection(finDb, 'financeTx'), {
              type: 'income',
              source: 'summer_ticket',
              desc: `â˜€ï¸ ØªØ°ÙƒØ±Ø© Ù…Ø®ÙŠÙ… â€” ${name} (${pack || 'â€”'})`,
              amount,
              date: date || new Date().toISOString().split('T')[0],
              receipt: receipt || '',
              ticketId: id,
              createdAt: serverTimestamp()
            });
          }
        }
      } catch(finErr) {
        console.warn('financeTx sync error:', finErr.message);
      }
    }

    showToast && showToast('âœ… ØªÙ… ØªØ­Ø¯ÙŠØ« Ø§Ù„ØªØ°ÙƒØ±Ø©');
    closeEditTicketModal();
  } catch(e) {
    showToast && showToast('âŒ Ø®Ø·Ø£: ' + e.message, true);
  }
  btn.disabled = false; btn.innerHTML = 'ðŸ’¾ Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª';
};

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ [Ø§Ù„Ø¬Ø²Ø¡ 3] Ù†Ø¸Ø§Ù… Ø§Ù„Ø«ÙŠÙ…Ø§Øª + Ø§Ù„Ù„ØºØ© + ØªØ°Ø§ÙƒØ± Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//  THEME SYSTEM
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._currentLang = localStorage.getItem('eplus_lang') || 'ar';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = theme === 'dark' ? 'â˜€ï¸' : 'ðŸŒ™';
  localStorage.setItem('eplus_theme', theme);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//  i18n DICTIONARY â€” UI labels only (dynamic data stays as-is)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const I18N = {
  ar: {
    // sidebar
    ctrl_panel:'Ù„ÙˆØ­Ø© Ø§Ù„ØªØ­ÙƒÙ…',
    sys_admin:'Ù…Ø´Ø±Ù Ø§Ù„Ù†Ø¸Ø§Ù…',
    role_teacher:'ðŸ‘¨â€\u200DØªØ¹Ù„ÙŠÙ… Ø£Ø³ØªØ§Ø°',
    // nav sections
    main_menu:'Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©',
    events:'Ø§Ù„ÙØ¹Ø§Ù„ÙŠØ§Øª',
    teachers_mgmt:'Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©',
    communication:'Ø§Ù„ØªÙˆØ§ØµÙ„',
    finance:'Ø§Ù„Ù…Ø§Ù„ÙŠØ©',
    system:'Ø§Ù„Ù†Ø¸Ø§Ù…',
    // nav items
    stats_dashboard:'Ù„ÙˆØ­Ø© Ø§Ù„Ø¥Ø­ØµØ§Ø¦ÙŠØ§Øª',
    announcements:'Ø§Ù„Ø¥Ø¹Ù„Ø§Ù†Ø§Øª',
    summer_camp:'Ø§Ù„Ù…Ø®ÙŠÙ… Ø§Ù„ØµÙŠÙÙŠ',
    teachers_att:'Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© ÙˆØ§Ù„Ø­Ø¶ÙˆØ±',
    messages:'Ø§Ù„Ø±Ø³Ø§Ø¦Ù„',
    financial_res:'Ø§Ù„Ù…ÙˆØ§Ø±Ø¯ Ø§Ù„Ù…Ø§Ù„ÙŠØ©',
    settings:'Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª',
    visit_site:'Ø²ÙŠØ§Ø±Ø© Ø§Ù„Ù…ÙˆÙ‚Ø¹',
    // topbar
    logout:'ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø®Ø±ÙˆØ¬',
    logout_short:'ðŸšª Ø®Ø±ÙˆØ¬',
    main_site:'ðŸ  Ø§Ù„Ù…ÙˆÙ‚Ø¹ Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ',
    platform_status:'Ø­Ø§Ù„Ø© Ø§Ù„Ù…Ù†ØµØ©',
    greeting_prefix:'Ø£Ù‡Ù„Ø§Ù‹ØŒ',
  },
  fr: {
    ctrl_panel:'Tableau de bord',
    sys_admin:'Administrateur',
    role_teacher:'ðŸ‘¨â€\u200DØªØ¹Ù„ÙŠÙ… Professeur',
    main_menu:'Menu principal',
    events:'Ã‰vÃ©nements',
    teachers_mgmt:'Gestion des profs',
    communication:'Communication',
    finance:'Finance',
    system:'SystÃ¨me',
    stats_dashboard:'Statistiques',
    announcements:'Annonces',
    summer_camp:"Camp d'Ã©tÃ©",
    teachers_att:'Profs & PrÃ©sence',
    messages:'Messages',
    financial_res:'Ressources fin.',
    settings:'ParamÃ¨tres',
    visit_site:'Visiter le site',
    logout:'Se dÃ©connecter',
    logout_short:'ðŸšª Quitter',
    main_site:'ðŸ  Site principal',
    platform_status:'Ã‰tat de la plateforme',
    greeting_prefix:'Bonjour,',
  },
  en: {
    ctrl_panel:'Control Panel',
    sys_admin:'System Admin',
    role_teacher:'ðŸ‘¨â€\u200DØªØ¹Ù„ÙŠÙ… Teacher',
    main_menu:'Main Menu',
    events:'Events',
    teachers_mgmt:'Teachers Mgmt',
    communication:'Communication',
    finance:'Finance',
    system:'System',
    stats_dashboard:'Statistics',
    announcements:'Announcements',
    summer_camp:'Summer Camp',
    teachers_att:'Teachers & Attendance',
    messages:'Messages',
    financial_res:'Financial Resources',
    settings:'Settings',
    visit_site:'Visit Website',
    logout:'Log Out',
    logout_short:'ðŸšª Logout',
    main_site:'ðŸ  Main Website',
    platform_status:'Platform Status',
    greeting_prefix:'Hello,',
  }
};

// â”€â”€ t(key) â€” translate a key with current lang â”€â”€
function t(key) {
  const d = I18N[window._currentLang] || I18N.ar;
  return d[key] !== undefined ? d[key] : (I18N.ar[key] || key);
}

function applyLang(lang) {
  window._currentLang = lang;
  const isRtl = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

  // Translate all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });

  // Re-translate dynamic elements that JS overwrites
  const greetingEl = document.getElementById('topbar-greeting');
  if (greetingEl) {
    // Extract the name part (after the first space-comma or space)
    const stored = greetingEl.getAttribute('data-name') || '';
    if (stored) greetingEl.textContent = t('greeting_prefix') + ' ' + stored + ' ðŸ‘‹';
  }

  // Active lang button
  ['ar','fr','en'].forEach(l => {
    const btn = document.getElementById('lang-' + l);
    if (btn) btn.classList.toggle('active', l === lang);
  });

  localStorage.setItem('eplus_lang', lang);
}

function setLang(lang) { applyLang(lang); }

// â”€â”€ Patch: intercept greeting writes so we can re-translate them â”€â”€
// We monkey-patch the greeting element's textContent setter via a helper
window.setGreeting = function(name) {
  const el = document.getElementById('topbar-greeting');
  if (!el) return;
  el.setAttribute('data-name', name);
  el.textContent = t('greeting_prefix') + ' ' + name + ' ðŸ‘‹';
};

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//  INIT on page load
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
(function initPrefs() {
  const savedTheme = localStorage.getItem('eplus_theme') || 'light';
  const savedLang  = localStorage.getItem('eplus_lang')  || 'ar';
  applyTheme(savedTheme);
  // lang applied after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyLang(savedLang));
  } else {
    applyLang(savedLang);
  }
})();

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ===== STUDENTS OVERVIEW PANEL (Ù†Ø¸Ø±Ø© Ø¹Ø§Ù…Ø© Ø¹Ù„Ù‰ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°) =====
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window._sovTab = 'all';

window.setSovTab = function(tab, btn) {
  window._sovTab = tab;
  ['sov-tab-all','sov-tab-active','sov-tab-noticket'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });
  btn.classList.add('active');
  window.sovFilter();
};

function buildSovData() {
  const teachers = window.allTeachers || window._allTeachersCache || [];
  const tickets  = window.allTicketsData || window._allTicketsData || [];
  if (!teachers.length) return [];

  // â”€â”€ ØªØ·Ø¨ÙŠØ¹ Ø§Ù„Ø§Ø³Ù…: lowercase + ØªØ±ØªÙŠØ¨ Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø£Ø¨Ø¬Ø¯ÙŠØ§Ù‹ (ÙŠØ­Ù„ Ù…Ø´ÙƒÙ„Ø© "ÙØ§Ø±ÙˆÙ‚ ÙƒÙŠØ±" vs "ÙƒÙŠØ± ÙØ§Ø±ÙˆÙ‚")
  const normName = n => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const sortedNorm = n => normName(n).split(' ').sort().join(' ');

  // â”€â”€ Ù…Ø·Ø§Ø¨Ù‚Ø© Ø§Ù„ØªØ°ÙƒØ±Ø© Ø¨Ø§Ù„Ø§Ø³Ù… Ø§Ù„Ù…Ø±ØªÙ‘Ø¨ (ÙŠØªØ¬Ø§Ù‡Ù„ ØªØ±ØªÙŠØ¨ Ø§Ù„ÙƒÙ„Ù…Ø§Øª)
  const findTicket = name => {
    const sn = sortedNorm(name);
    // 1. ØªØ·Ø§Ø¨Ù‚ ØªØ§Ù… Ø¨Ø¹Ø¯ Ø§Ù„ØªØ±ØªÙŠØ¨
    let found = tickets.find(t => sortedNorm(t.name) === sn);
    if (found) return found;
    // 2. ØªØ·Ø§Ø¨Ù‚ Ø¬Ø²Ø¦ÙŠ (Ø§Ù„Ø§Ø³Ù… Ø¬Ø²Ø¡ Ù…Ù† Ø§Ø³Ù… Ø§Ù„ØªØ°ÙƒØ±Ø© Ø£Ùˆ Ø§Ù„Ø¹ÙƒØ³)
    found = tickets.find(t => {
      const tn = sortedNorm(t.name);
      return tn.includes(sn) || sn.includes(tn);
    });
    return found || null;
  };

  // â”€â”€ dedup Ø¨Ø§Ù„Ø§Ø³Ù… Ø§Ù„Ù…Ø±ØªÙ‘Ø¨ ÙÙ‚Ø· (ÙŠÙ…Ù†Ø¹ ØªÙƒØ±Ø§Ø± Ù†ÙØ³ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ø¹Ù†Ø¯ Ø£ÙƒØ«Ø± Ù…Ù† Ø£Ø³ØªØ§Ø°)
  const seenNames = new Set();   // dedup Ø¹Ø§Ù„Ù…ÙŠ Ø¨Ø§Ù„Ø§Ø³Ù… (Ø¨ØºØ¶ Ø§Ù„Ù†Ø¸Ø± Ø¹Ù† Ø§Ù„Ø£Ø³ØªØ§Ø°)
  const seenPerTeacher = new Set(); // dedup Ø¯Ø§Ø®Ù„ Ù†ÙØ³ Ø§Ù„Ø£Ø³ØªØ§Ø°

  const rows = [];

  for (const teacher of teachers) {
    const groups = teacher.groups || [];
    for (const stu of (teacher.students || [])) {
      if (!stu.name) continue;

      const sn = sortedNorm(stu.name);

      // Ù…Ù†Ø¹ Ø§Ù„ØªÙƒØ±Ø§Ø± Ø¯Ø§Ø®Ù„ Ù†ÙØ³ Ø§Ù„Ø£Ø³ØªØ§Ø°
      const teacherKey = sn + '|' + teacher.id;
      if (seenPerTeacher.has(teacherKey)) continue;
      seenPerTeacher.add(teacherKey);

      // Ø¥Ø°Ø§ Ø§Ù„ØªÙ„Ù…ÙŠØ° Ù…ÙˆØ¬ÙˆØ¯ Ø¹Ù†Ø¯ Ø£Ø³ØªØ§Ø° Ø¢Ø®Ø± Ø¨Ø§Ù„ÙØ¹Ù„ â€” Ù†ØªØ­Ù‚Ù‚ Ø¥Ø°Ø§ Ø¹Ù†Ø¯Ù‡ ØªØ°ÙƒØ±Ø©
      // Ø¥Ø°Ø§ Ø¹Ù†Ø¯Ù‡ ØªØ°ÙƒØ±Ø©: Ù†ÙƒØªÙÙŠ Ø¨Ø£ÙˆÙ„ Ù…Ø±Ø© Ø¸Ù‡Ø± ÙÙŠÙ‡Ø§
      // Ø¥Ø°Ø§ Ù…Ø§ Ø¹Ù†Ø¯Ù‡ ØªØ°ÙƒØ±Ø©: Ù†Ø¶ÙŠÙÙ‡ Ù„ÙƒÙ„ Ø£Ø³ØªØ§Ø° (Ù„Ø£Ù† Ù‚Ø¯ ÙŠÙƒÙˆÙ† Ø´Ø®Øµ Ù…Ø®ØªÙ„Ù)
      const ticket = findTicket(stu.name);
      if (ticket && seenNames.has(sn)) continue; // Ù†ÙØ³ Ø§Ù„Ø´Ø®Øµ Ø¹Ù†Ø¯ Ø£ÙƒØ«Ø± Ù…Ù† Ø£Ø³ØªØ§Ø° â€” ØªØ¬Ø§Ù‡Ù„ Ø§Ù„ØªÙƒØ±Ø§Ø±
      if (ticket) seenNames.add(sn);

      const groupNames = groups
        .filter(g => (g.students || []).some(gs => sortedNorm(gs) === sn))
        .map(g => g.name).join(', ') || 'â€”';

      let status, badgeClass, badgeLabel;
      if (!ticket) {
        status = 'noticket'; badgeClass = 'sov-no-ticket'; badgeLabel = 'â›” Ø¨Ø¯ÙˆÙ† ØªØ°ÙƒØ±Ø©';
      } else if (ticket.status === 'paid') {
        status = 'active'; badgeClass = 'sov-active'; badgeLabel = 'âœ… Ù…Ø¯ÙÙˆØ¹';
      } else {
        status = 'active'; badgeClass = 'sov-pending'; badgeLabel = 'â³ Ù…Ø¹Ù„Ù‘Ù‚';
      }

      rows.push({
        name: stu.name,
        teacherName: teacher.name,
        teacherId: teacher.id,
        groupNames,
        status, badgeClass, badgeLabel,
        pack: ticket?.pack || 'â€”',
        remaining: ticket ? (Number(ticket.remainingAmount) || 0) : null,
        receipt: ticket?.receipt || null
      });
    }
  }
  return rows;
}

window.populateSovTeacherFilter = function() {
  const sel = document.getElementById('sov-teacher-filter');
  if (!sel) return;
  const teachers = window.allTeachers || window._allTeachersCache || [];
  const current = sel.value;
  sel.innerHTML = '<option value="">ÙƒÙ„ Ø§Ù„Ø£Ø³Ø§ØªØ°Ø©</option>';
  teachers.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.name;
    if (t.id === current) opt.selected = true;
    sel.appendChild(opt);
  });
};

window.populateSovPackFilter = function() {
  const sel = document.getElementById('sov-pack-filter');
  if (!sel) return;
  const current = sel.value;
  const PACKS = [
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (5-10)',
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (5-10)',
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (11-14)',
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (11-14)',
    'Ø§Ù„Ø¨Ø§Ù‚Ø© Ø§Ù„Ø£Ø³Ø§Ø³ÙŠØ© (15-18)',
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ù†Ø®Ø¨Ø© (15-18)',
    'Ø¨Ø§Ù‚Ø© ØªØ­Ø¶ÙŠØ± Ø§Ù„Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§ (15-18)',
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ†',
    'Ø¨Ø§Ù‚Ø© Ø§Ù„Ø¨Ø§Ù„ØºÙŠÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©',
    'English Communication Class',
    'English for Specific Purposes',
    'IELTS Preparation',
    'ØªØ¹Ù„Ù… Ø§Ù„ØªØµÙˆÙŠØ± ÙˆØ§Ù„Ù…ÙˆÙ†ØªØ§Ø¬',
    'ØªØ­Ø³ÙŠÙ† Ø§Ù„Ø®Ø·',
    'Ø§Ù„Ø­Ø³Ø§Ø¨ Ø§Ù„Ø°Ù‡Ù†ÙŠ',
    'Ø§Ù„Ø¨Ø±Ù…Ø¬Ø©',
  ];
  sel.innerHTML = '<option value="">ÙƒÙ„ Ø§Ù„Ø¨Ø§Ù‚Ø§Øª</option>';
  PACKS.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    if (p === current) opt.selected = true;
    sel.appendChild(opt);
  });
};

window.sovFilter = function() {
  const searchVal     = (document.getElementById('sov-search-inp')?.value || '').trim().toLowerCase();
  const teacherFilter = document.getElementById('sov-teacher-filter')?.value || '';
  const packFilter    = document.getElementById('sov-pack-filter')?.value || '';
  const tab           = window._sovTab || 'all';
  const allRows       = buildSovData();

  // Update stat counters (always unfiltered)
  const sovActive    = document.getElementById('sov-stat-active');
  const sovNoTicket  = document.getElementById('sov-stat-no-ticket');
  const sovTotal     = document.getElementById('sov-stat-total');
  if (sovActive)   sovActive.textContent   = allRows.filter(r => r.status === 'active').length;
  if (sovNoTicket) sovNoTicket.textContent = allRows.filter(r => r.status === 'noticket').length;
  if (sovTotal)    sovTotal.textContent    = allRows.length;

  const filtered = allRows.filter(r => {
    if (tab === 'active'   && r.status !== 'active')   return false;
    if (tab === 'noticket' && r.status !== 'noticket') return false;
    if (teacherFilter && r.teacherId !== teacherFilter) return false;
    if (packFilter && r.pack !== packFilter) return false;
    if (searchVal && !r.name.toLowerCase().includes(searchVal)) return false;
    return true;
  });

  const tbody = document.getElementById('sov-tbody');
  const empty = document.getElementById('sov-empty');
  const table = document.getElementById('sov-table');
  if (!tbody) return;

  if (!filtered.length) {
    tbody.innerHTML = '';
    if (table) table.style.display = 'none';
    if (empty) empty.style.display = 'block';
    return;
  }
  if (table) table.style.display = '';
  if (empty) empty.style.display = 'none';

  tbody.innerHTML = filtered.map((r, i) => `
    <tr>
      <td style="color:var(--text-muted);font-size:11px">${i + 1}</td>
      <td style="font-weight:700;color:var(--text)">${r.name}</td>
      <td><span style="font-size:12px;background:var(--primary-light);color:var(--primary);padding:3px 10px;border-radius:99px;font-weight:700">${r.teacherName}</span></td>
      <td style="font-size:12px;color:var(--text-muted)">${r.groupNames}</td>
      <td><span class="sov-badge ${r.badgeClass}">${r.badgeLabel}</span></td>
      <td style="font-size:12px">${r.pack}</td>
      <td style="font-size:12px;font-weight:700;color:${r.remaining === null ? 'var(--text-muted)' : r.remaining > 0 ? 'var(--danger)' : 'var(--success)'}">
        ${r.remaining === null ? 'â€”' : r.remaining === 0 ? 'âœ“ Ù…ÙƒØªÙ…Ù„' : r.remaining.toLocaleString('ar-DZ') + ' Ø¯Ø¬'}
      </td>
      <td style="font-size:11px;font-family:monospace;color:var(--primary)">${r.receipt || 'â€”'}</td>
    </tr>`).join('');
};

// â”€â”€ Hook into renderTeachersGrid Ù„Ù„ØªØ­Ø¯ÙŠØ« Ø§Ù„ØªÙ„Ù‚Ø§Ø¦ÙŠ â”€â”€
(function _sovHookRender() {
  const _origRender = window.renderTeachersGrid;
  if (typeof _origRender === 'function') {
    window.renderTeachersGrid = function(teachers) {
      _origRender(teachers);
      window.populateSovTeacherFilter();
      window.populateSovPackFilter();
      window.sovFilter();
    };
  }
})();

// â”€â”€ Polling Ù„Ù„ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø£ÙˆÙ„ÙŠ (ÙŠØ´ØªØºÙ„ Ù…Ø±Ø© ÙˆØ§Ø­Ø¯Ø©) â”€â”€
(function _sovInitPoll() {
  const poll = setInterval(() => {
    const teachers = window.allTeachers || window._allTeachersCache;
    const tickets  = window.allTicketsData || window._allTicketsData;
    if (teachers && tickets) {
      clearInterval(poll);
      window.populateSovTeacherFilter();
      window.populateSovPackFilter();
      window.sovFilter();
    }
  }, 600);
})();
// ===== END STUDENTS OVERVIEW PANEL =====

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ðŸ” ÙØ­Øµ Ø´Ø§Ù…Ù„ â€” ÙŠÙ‚Ø§Ø±Ù† Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ° ÙÙŠ Ù‚ÙˆØ§Ø¦Ù… Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ø¹ Ø§Ù„ØªØ°Ø§ÙƒØ±
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
window.sovFullCheck = function() {
  const data = buildSovData();
  const withTicket = data.filter(r => r.status === "active");
  const withoutTicket = data.filter(r => r.status === "noticket");
  
  let report = "ðŸ“Š **ØªÙ‚Ø±ÙŠØ± ÙØ­Øµ Ø§Ù„ØªÙ„Ø§Ù…ÙŠØ°**\n\n";
  report += "âœ… " + withTicket.length + " ØªÙ„Ù…ÙŠØ° Ø¹Ù†Ø¯Ù‡Ù… ØªØ°ÙƒØ±Ø© (Ù…ÙØ¹Ù‘Ù„Ø©)\n";
  report += "â›” " + withoutTicket.length + " ØªÙ„Ù…ÙŠØ° Ø¨Ø¯ÙˆÙ† ØªØ°ÙƒØ±Ø©\n";
  report += "ðŸ“‹ " + data.length + " ØªÙ„Ù…ÙŠØ° Ø¥Ø¬Ù…Ø§Ù„Ø§Ù‹\n\n";
  
  if (withoutTicket.length > 0) {
    report += "â›” **ØªÙ„Ø§Ù…ÙŠØ° Ø¨Ø¯ÙˆÙ† ØªØ°Ø§ÙƒØ±:**\n";
    withoutTicket.forEach(function(r, i) {
      report += (i+1) + ". " + r.name + " â€” Ù…Ø¹ Ø§Ù„Ø£Ø³ØªØ§Ø°: " + r.teacherName + "\n";
    });
  }
  
  EPUI.alert(report, 'ðŸ“‹ ØªÙ‚Ø±ÙŠØ± Ø§Ù„ØªØ°Ø§ÙƒØ±');
  
  window._sovTab = "noticket";
  document.querySelectorAll("#sov-tab-all, #sov-tab-active, #sov-tab-noticket").forEach(function(b) { b.classList.remove("active"); });
  var noticketBtn = document.getElementById("sov-tab-noticket");
  if (noticketBtn) noticketBtn.classList.add("active");
  window.sovFilter();
  
  showToast("ðŸ” Ø§Ù„ÙØ­Øµ Ø§ÙƒØªÙ…Ù„ â€” " + withoutTicket.length + " Ø¨Ø¯ÙˆÙ† ØªØ°ÙƒØ±Ø© Ù…Ù† " + data.length + " ØªÙ„Ù…ÙŠØ°");
};


