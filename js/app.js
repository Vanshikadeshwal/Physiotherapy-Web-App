/* ============================================================
   PhysioAI — Shared App Utilities
   Built by Gunjan Malhotra
   ============================================================ */

/* Check login state on any page that needs it */
function requireLogin(){
  const u = JSON.parse(localStorage.getItem('pu')||'null');
  if(!u){ window.location.href = 'pages/login.html'; return null; }
  return u;
}

/* Toast notification */
function showToast(msg, type='i'){
  let wrap = document.getElementById('toastWrap');
  if(!wrap){ wrap = document.createElement('div'); wrap.id='toastWrap'; wrap.className='toast-wrap'; document.body.appendChild(wrap); }
  const el = document.createElement('div');
  el.className = 'toast toast-' + type;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}
