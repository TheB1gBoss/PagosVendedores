// app.jsx — Pagos Vendedores · Empresa ↔ Socios (cierre mensual con arrastre)
const { useState, useRef, useEffect, useMemo } = React;

/* ----------------------------- Icons ----------------------------- */
function Diamond({ size = 30, stroke = 1.5 }) {
  return (
    <svg className="diamond" width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth={stroke} strokeLinejoin="round" strokeLinecap="round">
      <path d="M6 3 H18 L22 9 L12 22 L2 9 Z" />
      <path d="M2 9 H22" /><path d="M6 3 L9 9 L12 22" /><path d="M18 3 L15 9 L12 22" /><path d="M9 9 H15" />
    </svg>
  );
}
const IconPlus = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>);
const IconPencil = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>);
const IconTrash = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>);
const IconCheck = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>);
const IconUndo = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>);
const IconConfirm = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>);
const IconX = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>);
const IconDownload = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 11l5 4 5-4M5 21h14"/></svg>);
const IconImage = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="m21 15-5-5L5 21"/></svg>);
const IconPdf = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>);
const IconLock = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="11" width="17" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>);
const IconUnlock = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="11" width="17" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>);
const IconBack = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>);
const IconArrow = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>);
const IconUserPlus = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>);
const IconMoon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>);
const IconSun = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>);
const IconLogout = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>);
const IconHistory = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l3 2"/></svg>);
const GoogleG = () => (<svg className="g-ico" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>);

/* --------------------------- Formatting --------------------------- */
const fmtPlain = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });
const fmt = (n) => "$" + fmtPlain.format(Math.round(Math.abs(n)));
const today = () => new Date().toLocaleDateString("es-CL", { day: "2-digit", month: "long", year: "numeric" });
const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2));

const fmtDate = (ts) => ts ? new Date(ts).toLocaleDateString("es-CL", { day: "2-digit", month: "short" }) : "";
const fmtTime = (ts) => ts ? new Date(ts).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }) : "";
const fmtDateTime = (ts) => ts ? `${fmtDate(ts)}, ${fmtTime(ts)}` : "";
function relTime(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 45) return "recién";
  const m = Math.floor(s / 60); if (m < 1) return "hace segundos"; if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60); if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24); if (d === 1) return "ayer"; if (d < 7) return `hace ${d} días`;
  return fmtDate(ts);
}

/* ----------------------------- Meses ------------------------------ */
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const pad2 = (n) => String(n).padStart(2, "0");
const curMonthKey = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
const prevMonth = (key) => { const [y, m] = key.split("-").map(Number); const d = new Date(y, m - 2, 1); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
const dayKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
function dayLabel(dk) { const [y, m, d] = dk.split("-").map(Number); return `${d} de ${MESES[m - 1]} ${y}`; }
const nextMonth = (key) => { const [y, m] = key.split("-").map(Number); const d = new Date(y, m, 1); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
function monthLabel(key) {
  const [y, m] = key.split("-").map(Number);
  const name = MESES[(m - 1 + 12) % 12] || "";
  return `${name.charAt(0).toUpperCase() + name.slice(1)} ${y}`;
}

/* ----------------------------- Firebase --------------------------- */
const fb = (() => {
  try {
    const cfg = window.firebaseConfig;
    const configured = cfg && cfg.apiKey && !String(cfg.apiKey).startsWith("TU_");
    if (!window.firebase || !configured) return null;
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    return { auth: firebase.auth(), db: firebase.firestore() };
  } catch (e) { console.error("[Firebase] No se pudo inicializar:", e); return null; }
})();

function useAuth() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!fb);
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    if (!fb) return;
    // Completa el flujo de redirección de Google (usado en móvil) y captura errores.
    fb.auth.getRedirectResult().catch((e) => { console.error("[Auth] redirección:", e); setAuthError(translateAuthError(e)); });
    return fb.auth.onAuthStateChanged((u) => { setUser(u); setReady(true); });
  }, []);
  return { user, ready, authError };
}

// Acceso por usuario + contraseña → email sintético interno (hex, siempre válido).
const normalizeUsername = (u) => String(u).trim().replace(/\s+/g, " ");
function usernameToEmail(u) {
  const norm = normalizeUsername(u).toLowerCase();
  let hex = ""; for (const b of new TextEncoder().encode(norm)) hex += b.toString(16).padStart(2, "0");
  return "u" + hex + "@pagosvendedores.app";
}
const padPassword = (p) => { const s = String(p); return s.length >= 6 ? s : s.padEnd(6, "·"); };
async function signInWithUsername(username, password) {
  await fb.auth.signInWithEmailAndPassword(usernameToEmail(username), padPassword(password));
}
async function registerWithUsername(username, password) {
  const cred = await fb.auth.createUserWithEmailAndPassword(usernameToEmail(username), padPassword(password));
  if (cred && cred.user && cred.user.updateProfile) {
    try { await cred.user.updateProfile({ displayName: normalizeUsername(username) }); } catch (e) {}
  }
}

// Acceso con Google (opción sin contraseña). Usamos POPUP en todos los
// dispositivos: en GitHub Pages la redirección se rompe en móviles porque el
// navegador bloquea el almacenamiento entre el dominio de la app y el de
// Firebase, y la sesión no persiste (vuelve al login). El popup, al abrirlo el
// propio toque del usuario, sí funciona en móvil. Solo si el navegador bloquea
// el popup, caemos a redirección como último recurso.
async function signInWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  // Solo popup: la redirección se rompe en GitHub Pages (dominios cruzados).
  await fb.auth.signInWithPopup(provider);
}

// Liga un acceso usuario+contraseña a la cuenta actual (misma cuenta y datos).
// Sirve para entrar en navegadores donde el popup de Google falla (p. ej.
// Chrome en móvil): usuario/contraseña no usa popups ni dominios cruzados.
async function linkUsernamePassword(user, username, password) {
  const cred = firebase.auth.EmailAuthProvider.credential(usernameToEmail(username), padPassword(password));
  await user.linkWithCredential(cred);
  if (user.updateProfile) { try { await user.updateProfile({ displayName: normalizeUsername(username) }); } catch (e) {} }
}
const hasPasswordProvider = (user) => !!(user && user.providerData && user.providerData.some((p) => p.providerId === "password"));
function translateAuthError(e) {
  switch (e && e.code) {
    case "auth/invalid-credential": case "auth/wrong-password": case "auth/user-not-found":
      return "Usuario o contraseña incorrectos.";
    case "auth/email-already-in-use": return "Ese usuario ya está en uso. Elige otro (o inicia sesión con él).";
    case "auth/credential-already-in-use": return "Ese usuario ya está ligado a otra cuenta. Elige otro.";
    case "auth/provider-already-linked": return "Esta cuenta ya tiene acceso con usuario y contraseña.";
    case "auth/requires-recent-login": return "Por seguridad, vuelve a iniciar sesión con Google y reinténtalo.";
    case "auth/weak-password": return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/invalid-email": return "Usuario inválido. Usa solo letras y números.";
    case "auth/too-many-requests": return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
    case "auth/operation-not-allowed":
      return "Ese método de acceso no está habilitado en Firebase (Authentication → Sign-in method).";
    case "auth/unauthorized-domain":
      return "Este dominio no está autorizado en Firebase (Authentication → Settings → Dominios autorizados).";
    case "auth/account-exists-with-different-credential":
      return "Ya existe una cuenta con ese correo usando otro método de acceso.";
    case "auth/popup-closed-by-user": case "auth/cancelled-popup-request": return "";
    case "auth/network-request-failed": return "Sin conexión. Revisa tu internet e inténtalo de nuevo.";
    default: return e && e.message ? e.message : "No se pudo iniciar sesión.";
  }
}

/* --------------------------- Datos semilla ------------------------ */
const DAY = 86400000;
const SEED_PARTNERS = ["Cris", "Amanda", "Martín", "Jamin", "Jordan", "Valentina"].map((n, i) => ({ id: "p" + (i + 1), name: n }));

function seedData(withDemo) {
  const month = curMonthKey();
  const ledgers = {};
  SEED_PARTNERS.forEach((p) => { ledgers[p.id] = { opening: 0, items: [] }; });
  if (withDemo) {
    ledgers["p1"] = { opening: 0, items: [
      { id: "s1", desc: "Mercadería entregada", amount: 120000, settled: false, createdAt: Date.now() - 4 * DAY },
      { id: "s2", desc: "Abono en efectivo",    amount: -50000, settled: false, createdAt: Date.now() - 1 * DAY },
    ] };
    ledgers["p2"] = { opening: -30000, items: [
      { id: "s3", desc: "Comisión ventas", amount: -15000, settled: false, createdAt: Date.now() - 2 * DAY },
    ] };
  }
  return { company: "Mi Empresa", partners: SEED_PARTNERS, openMonth: month,
           periods: { [month]: { closed: false, closedAt: null, ledgers } }, history: [] };
}

/* --------------------------- Helpers libro ------------------------ */
function partnerLedger(period, partnerId) {
  const pl = period && period.ledgers && period.ledgers[partnerId];
  return { opening: pl && pl.opening ? pl.opening : 0, items: pl && Array.isArray(pl.items) ? pl.items : [] };
}
function partnerNet(period, partnerId) {
  const { opening, items } = partnerLedger(period, partnerId);
  return opening + items.filter((i) => !i.settled).reduce((s, i) => s + i.amount, 0);
}
// Recalcula el saldo inicial (opening) de cada mes = neto del mes anterior, en
// orden cronológico. Así, al editar un mes reabierto, el arrastre de los meses
// siguientes se actualiza en cascada automáticamente. El primer mes conserva su
// saldo inicial (ancla, normalmente 0).
function recomputeOpenings(periods, partners) {
  const months = Object.keys(periods).sort();
  const out = {};
  months.forEach((mk) => { out[mk] = periods[mk]; });
  partners.forEach((p) => {
    let prevNet = null;
    months.forEach((mk, idx) => {
      const per = out[mk];
      const pl = partnerLedger(per, p.id);
      const opening = idx === 0 ? pl.opening : prevNet;
      out[mk] = { ...per, ledgers: { ...per.ledgers, [p.id]: { opening, items: pl.items } } };
      prevNet = opening + pl.items.filter((i) => !i.settled).reduce((s, i) => s + i.amount, 0);
    });
  });
  return out;
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showDiamond": true
}/*EDITMODE-END*/;

/* ------------------------------ App ------------------------------- */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const { user, ready, authError } = useAuth();

  const [theme, setTheme] = useState(() => localStorage.getItem("bc-theme") || "light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("bc-theme", theme);
  }, [theme]);

  const initRef = useRef(null);
  if (!initRef.current) initRef.current = seedData(!fb);
  const INIT = initRef.current;

  const [company, setCompany] = useState(INIT.company);
  const [partners, setPartners] = useState(INIT.partners);
  const [openMonth, setOpenMonth] = useState(INIT.openMonth);
  const [periods, setPeriods] = useState(INIT.periods);
  const [history, setHistory] = useState(INIT.history);
  const [loaded, setLoaded] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState(INIT.openMonth);
  const [view, setView] = useState({ screen: "overview", partnerId: null });
  const [showHistory, setShowHistory] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [showMove, setShowMove] = useState(false);

  // formulario de movimiento (en detalle)
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [side, setSide] = useState("empresa");
  const [newId, setNewId] = useState(null);
  const descRef = useRef(null);
  // edición de movimiento
  const [editId, setEditId] = useState(null);
  const [editDesc, setEditDesc] = useState("");
  const [editAmt, setEditAmt] = useState("");

  const skipSaveRef = useRef(false);
  const lastLocalEditRef = useRef(0);

  /* ---- Sincronización en vivo con Firestore ---- */
  useEffect(() => {
    if (!fb || !user) { setLoaded(false); return; }
    const ref = fb.db.collection("ledgers").doc(user.uid);
    const unsub = ref.onSnapshot((snap) => {
      if (snap.metadata.hasPendingWrites) return;
      if (!snap.exists) { setLoaded(true); return; }
      const data = snap.data();
      if (data.updatedAt && data.updatedAt < lastLocalEditRef.current) { setLoaded(true); return; }
      skipSaveRef.current = true;
      if (data.company) setCompany(data.company);
      if (Array.isArray(data.partners)) setPartners(data.partners);
      if (data.openMonth) setOpenMonth(data.openMonth);
      if (data.periods && typeof data.periods === "object") setPeriods(data.periods);
      setHistory(Array.isArray(data.history) ? data.history : []);
      setLoaded(true);
    }, (err) => { console.error("[Firestore] onSnapshot:", err); setLoaded(true); });
    return unsub;
  }, [user]);

  useEffect(() => {
    if (!fb || !user || !loaded) return;
    if (skipSaveRef.current) { skipSaveRef.current = false; return; }
    const stamp = lastLocalEditRef.current = Date.now();
    const h = setTimeout(() => {
      fb.db.collection("ledgers").doc(user.uid).set(
        { company, partners, openMonth, periods, history, updatedAt: stamp }, { merge: true }
      ).catch((e) => console.error("[Firestore] Error al guardar:", e));
    }, 600);
    return () => clearTimeout(h);
  }, [company, partners, openMonth, periods, history, user, loaded]);

  /* ---- Periodo activo ---- */
  const activeMonth = periods[selectedMonth] ? selectedMonth : openMonth;
  const period = periods[activeMonth] || { closed: false, ledgers: {} };
  const editable = !period.closed;
  const monthsList = Object.keys(periods).sort();

  /* ---- Historial ---- */
  function logEvent(type, text) {
    const entry = { id: uid(), ts: Date.now(), type, text, by: user ? (user.displayName || user.email || null) : null };
    setHistory((h) => [entry, ...h].slice(0, 300));
  }

  /* ---- Acciones de movimientos (sobre el periodo activo) ---- */
  function updateItems(partnerId, updater) {
    setPeriods((prev) => {
      const per = prev[activeMonth] || { closed: false, ledgers: {} };
      if (per.closed) return prev;
      const pl = partnerLedger(per, partnerId);
      const applied = { ...prev, [activeMonth]: { ...per, ledgers: { ...per.ledgers, [partnerId]: { opening: pl.opening, items: updater(pl.items) } } } };
      // Recalcula el arrastre hacia los meses siguientes (mantiene saldos correctos).
      return recomputeOpenings(applied, partners);
    });
  }
  const parseAmt = (v) => { const n = parseInt(String(v).replace(/[^\d]/g, ""), 10); return isNaN(n) ? 0 : n; };
  const canAdd = desc.trim().length > 0 && parseAmt(amount) > 0;
  const partnerOf = (id) => partners.find((p) => p.id === id);
  const sideName = (s, partnerName) => (s === "empresa" ? company : partnerName);

  function addMovement(partnerId) {
    if (!canAdd || !editable) return;
    const mag = parseAmt(amount);
    const d = desc.trim();
    const id = uid();
    updateItems(partnerId, (items) => [...items, { id, desc: d, amount: side === "empresa" ? mag : -mag, settled: false, createdAt: Date.now() }]);
    const pn = (partnerOf(partnerId) || {}).name || "socio";
    logEvent("add", `${pn} · "${d}" ${fmt(mag)} a favor de ${sideName(side, pn)}`);
    setNewId(id); setDesc(""); setAmount("");
    descRef.current && descRef.current.focus();
    setTimeout(() => setNewId(null), 400);
  }
  function removeMovement(partnerId, id) {
    let removed = null;
    updateItems(partnerId, (items) => items.filter((i) => { if (i.id === id) removed = i; return i.id !== id; }));
    const pn = (partnerOf(partnerId) || {}).name || "socio";
    if (removed) logEvent("delete", `${pn} · eliminó "${removed.desc}" ${fmt(removed.amount)}`);
  }
  function toggleSettled(partnerId, id) {
    let changed = null, willSettle = false;
    updateItems(partnerId, (items) => items.map((i) => {
      if (i.id !== id) return i;
      willSettle = !i.settled; changed = i;
      return { ...i, settled: !i.settled, settledAt: !i.settled ? Date.now() : null };
    }));
    const pn = (partnerOf(partnerId) || {}).name || "socio";
    if (changed) logEvent(willSettle ? "settle" : "reopen", `${pn} · ${willSettle ? "saldó" : "reabrió"} "${changed.desc}" ${fmt(changed.amount)}`);
  }
  // Quita el "saldado" de un movimiento en el mes activo (vuelve a sumar).
  function unsettle(partnerId, id) {
    const it = partnerLedger(period, partnerId).items.find((i) => i.id === id);
    if (!it || !it.settled) return;
    updateItems(partnerId, (items) => items.map((i) => i.id === id ? { ...i, settled: false, settledAt: null } : i));
    const pn = (partnerOf(partnerId) || {}).name || "socio";
    logEvent("reopen", `${pn} · quitó saldado "${it.desc}" ${fmt(it.amount)}`);
  }
  function startEdit(it) { setEditId(it.id); setEditDesc(it.desc); setEditAmt(String(Math.abs(it.amount))); }
  function saveEdit(partnerId, it) {
    const mag = parseAmt(editAmt);
    if (!editDesc.trim() || mag <= 0) { setEditId(null); return; }
    const sign = it.amount < 0 ? -1 : 1;
    const nd = editDesc.trim();
    updateItems(partnerId, (items) => items.map((i) => i.id === it.id ? { ...i, desc: nd, amount: mag * sign } : i));
    const pn = (partnerOf(partnerId) || {}).name || "socio";
    if (nd !== it.desc || mag !== Math.abs(it.amount)) logEvent("edit", `${pn} · editó "${it.desc}" → ahora ${fmt(mag)}`);
    setEditId(null);
  }

  /* ---- Socios ---- */
  function addPartner(name) {
    const n = name.trim(); if (!n) return;
    const id = uid();
    setPartners((prev) => [...prev, { id, name: n }]);
    setPeriods((prev) => {
      const per = prev[openMonth] || { closed: false, ledgers: {} };
      return { ...prev, [openMonth]: { ...per, ledgers: { ...per.ledgers, [id]: { opening: 0, items: [] } } } };
    });
    logEvent("partner", `Agregó al socio "${n}"`);
  }
  function removePartner(id) {
    const p = partnerOf(id); if (!p) return;
    if (!window.confirm(`¿Eliminar al socio "${p.name}"? Se quitará de la lista.`)) return;
    setPartners((prev) => prev.filter((x) => x.id !== id));
    logEvent("partner", `Eliminó al socio "${p.name}"`);
    if (view.screen === "detail" && view.partnerId === id) setView({ screen: "overview", partnerId: null });
  }
  function renamePartner(id, name) {
    const n = name.trim(); if (!n) return;
    const prevP = partnerOf(id);
    setPartners((prev) => prev.map((x) => x.id === id ? { ...x, name: n } : x));
    if (prevP && prevP.name !== n) logEvent("rename", `Renombró "${prevP.name}" → "${n}"`);
  }
  function renameCompany(name) {
    const n = name.trim() || "Empresa";
    if (n !== company) { setCompany(n); logEvent("rename", `Renombró la empresa → "${n}"`); }
  }

  /* ---- Cierre de mes (arrastra saldos) ---- */
  function closeMonth() {
    if (activeMonth !== openMonth || period.closed) return;
    if (!window.confirm(`¿Cerrar ${monthLabel(openMonth)}? Los saldos pendientes de cada socio pasarán como saldo inicial a ${monthLabel(nextMonth(openMonth))}.`)) return;
    const next = nextMonth(openMonth);
    setPeriods((prev) => {
      const cur = prev[openMonth];
      const withNext = { ...prev, [openMonth]: { ...cur, closed: true, closedAt: Date.now() }, [next]: { closed: false, closedAt: null, ledgers: {} } };
      return recomputeOpenings(withNext, partners); // llena los saldos iniciales del mes nuevo
    });
    setOpenMonth(next); setSelectedMonth(next);
    setView({ screen: "overview", partnerId: null });
    logEvent("close", `Cerró ${monthLabel(openMonth)} y abrió ${monthLabel(next)}`);
  }
  // Reabre un mes cerrado para poder editarlo (recalcula el arrastre en cascada).
  function reopenMonth(mk) {
    if (!periods[mk] || !periods[mk].closed) return;
    if (!window.confirm(`¿Reabrir ${monthLabel(mk)} para editar? Los saldos iniciales de los meses siguientes se recalcularán automáticamente al guardar los cambios.`)) return;
    setPeriods((prev) => {
      const per = prev[mk]; if (!per) return prev;
      return recomputeOpenings({ ...prev, [mk]: { ...per, closed: false } }, partners);
    });
    setSelectedMonth(mk);
    setView({ screen: "overview", partnerId: null });
    logEvent("close", `Reabrió ${monthLabel(mk)} para edición`);
  }
  // Vuelve a cerrar un mes reabierto (no crea un mes nuevo; solo lo bloquea).
  function reCloseMonth(mk) {
    if (!periods[mk] || periods[mk].closed) return;
    setPeriods((prev) => {
      const per = prev[mk]; if (!per) return prev;
      return recomputeOpenings({ ...prev, [mk]: { ...per, closed: true, closedAt: Date.now() } }, partners);
    });
    logEvent("close", `Volvió a cerrar ${monthLabel(mk)}`);
  }

  // Mueve los movimientos de ciertos días (según su fecha de registro) desde un
  // mes a otro. Útil si se anotaron en el mes equivocado. Si el mes destino no
  // existe se crea (cerrado si es anterior al mes abierto). Luego recalcula el
  // arrastre de saldos en cascada.
  function moveItemsByDay(fromMk, toMk, dayKeys) {
    if (!periods[fromMk] || fromMk === toMk || !dayKeys.length) return 0;
    const days = new Set(dayKeys);
    let count = 0;
    Object.values(periods[fromMk].ledgers || {}).forEach((pl) => {
      (pl && Array.isArray(pl.items) ? pl.items : []).forEach((i) => { if (i.createdAt && days.has(dayKey(i.createdAt))) count++; });
    });
    if (!count) return 0;
    setPeriods((prev) => {
      const src = prev[fromMk]; if (!src) return prev;
      const firstMk = Object.keys(prev).sort()[0];
      let dst = prev[toMk];
      if (!dst) {
        const ledgers = {};
        // Si el destino pasa a ser el primer mes, hereda el saldo inicial (ancla) del antiguo primer mes.
        if (toMk < firstMk) partners.forEach((p) => { ledgers[p.id] = { opening: partnerLedger(prev[firstMk], p.id).opening, items: [] }; });
        dst = { closed: toMk < openMonth, closedAt: toMk < openMonth ? Date.now() : null, ledgers };
      }
      const srcL = { ...src.ledgers }, dstL = { ...dst.ledgers };
      Object.keys(srcL).forEach((pid) => {
        const pl = partnerLedger(src, pid);
        const moved = pl.items.filter((i) => i.createdAt && days.has(dayKey(i.createdAt)));
        if (!moved.length) return;
        srcL[pid] = { opening: pl.opening, items: pl.items.filter((i) => !moved.includes(i)) };
        const dl = partnerLedger(dst, pid);
        dstL[pid] = { opening: dl.opening, items: [...dl.items, ...moved].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)) };
      });
      const next = { ...prev, [fromMk]: { ...src, ledgers: srcL }, [toMk]: { ...dst, ledgers: dstL } };
      if (toMk < firstMk) {
        // El antiguo primer mes ya no es ancla: su saldo inicial vendrá del nuevo mes.
        partners.forEach((p) => { const pl = partnerLedger(next[firstMk], p.id); next[firstMk] = { ...next[firstMk], ledgers: { ...next[firstMk].ledgers, [p.id]: { opening: 0, items: pl.items } } }; });
      }
      return recomputeOpenings(next, partners);
    });
    setView({ screen: "overview", partnerId: null });
    logEvent("edit", `Movió ${count} ${count === 1 ? "movimiento" : "movimientos"} (${dayKeys.map(dayLabel).join(", ")}) de ${monthLabel(fromMk)} a ${monthLabel(toMk)}`);
    return count;
  }

  /* ---- Navegación ---- */
  function openDetail(id) { setEditId(null); setDesc(""); setAmount(""); setSide("empresa"); setView({ screen: "detail", partnerId: id }); }
  function backToOverview() { setEditId(null); setView({ screen: "overview", partnerId: null }); }

  // Importa los datos de otra cuenta (por su UID) a la cuenta actual. Se usa
  // para recuperar datos que quedaron en otra cuenta (p. ej. cambiaste de
  // método de acceso). Requiere permiso de lectura sobre ese doc en Firestore.
  async function importFromUid(oldUid) {
    const id = String(oldUid || "").trim();
    if (!id) throw new Error("Pega el UID de la cuenta con tus datos.");
    if (user && id === user.uid) throw new Error("Ese es el UID de tu cuenta actual. Pega el de la OTRA cuenta.");
    const snap = await fb.db.collection("ledgers").doc(id).get();
    if (!snap.exists) throw new Error("No se encontraron datos en ese UID.");
    const data = snap.data();
    const empty = (!Array.isArray(data.partners) || !data.partners.length) && (!data.periods || !Object.keys(data.periods).length);
    if (empty) throw new Error("Esa cuenta no tiene datos para importar.");
    lastLocalEditRef.current = Date.now(); // marcar como edición local (se guardará en tu cuenta)
    if (data.company) setCompany(data.company);
    if (Array.isArray(data.partners)) setPartners(data.partners);
    if (data.openMonth) setOpenMonth(data.openMonth);
    if (data.periods) setPeriods(data.periods);
    setHistory(Array.isArray(data.history) ? data.history : []);
    setSelectedMonth(data.openMonth || curMonthKey());
    setView({ screen: "overview", partnerId: null });
    logEvent("partner", "Importó datos desde otra cuenta");
  }

  const themeToggle = (
    <button className="util-btn icon-only" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title={theme === "dark" ? "Modo claro" : "Modo oscuro"}>
      {theme === "dark" ? <IconSun /> : <IconMoon />}
    </button>
  );

  if (fb && !ready) return <FullScreenLoader />;
  if (fb && !user) return <LoginScreen themeToggle={themeToggle} showDiamond={t.showDiamond} authError={authError} />;

  return (
    <div className="app-screen">
      <div className="wrap">
        <div className="util-bar">
          {fb && user && <UserChip user={user} onClick={() => setShowAccount(true)} />}
          <button className="util-btn" onClick={() => setShowHistory(true)} title="Ver historial de actividad">
            <IconHistory /> <span className="util-label">Historial</span>
          </button>
          {themeToggle}
          {fb && user && (
            <button className="util-btn icon-only" onClick={() => fb.auth.signOut()} title="Cerrar sesión"><IconLogout /></button>
          )}
        </div>

        {!fb && (
          <div className="local-banner">
            <span className="lb-dot" />
            <span>Modo local — los datos no se guardan. Configura <code>firebase-config.js</code> para activar el inicio de sesión y el guardado en la nube.</span>
          </div>
        )}

        <CompanyHeader company={company} showDiamond={t.showDiamond} onRename={renameCompany} />

        <PeriodBar
          months={monthsList.map((k) => ({ key: k, closed: !!(periods[k] && periods[k].closed) }))}
          activeMonth={activeMonth} openMonth={openMonth} closed={period.closed}
          onSelect={setSelectedMonth} onClose={closeMonth}
          onReopen={() => reopenMonth(activeMonth)} onReclose={() => reCloseMonth(activeMonth)}
          onMove={() => setShowMove(true)} />

        {view.screen === "overview" ? (
          <Overview company={company} partners={partners} period={period} periods={periods}
                    activeMonth={activeMonth} editable={editable} onUnsettle={unsettle} onSelectMonth={setSelectedMonth}
                    onOpen={openDetail} onAddPartner={addPartner} onRemovePartner={removePartner} />
        ) : (
          <PartnerDetail
            company={company} partner={partnerOf(view.partnerId)} period={period} activeMonth={activeMonth}
            editable={editable} onBack={backToOverview} onRename={(n) => renamePartner(view.partnerId, n)}
            desc={desc} setDesc={setDesc} amount={amount} setAmount={setAmount} side={side} setSide={setSide}
            parseAmt={parseAmt} fmtPlain={fmtPlain} canAdd={canAdd} addMovement={() => addMovement(view.partnerId)}
            descRef={descRef} newId={newId}
            editId={editId} startEdit={startEdit} saveEdit={(it) => saveEdit(view.partnerId, it)} setEditId={setEditId}
            editDesc={editDesc} setEditDesc={setEditDesc} editAmt={editAmt} setEditAmt={setEditAmt}
            removeItem={(id) => removeMovement(view.partnerId, id)} toggleSettled={(id) => toggleSettled(view.partnerId, id)} />
        )}

        <TweaksPanel>
          <TweakSection label="Marca" />
          <TweakToggle label="Ícono diamante" value={t.showDiamond} onChange={(v) => setTweak("showDiamond", v)} />
        </TweaksPanel>

        {showHistory && <HistoryModal history={history} onClose={() => setShowHistory(false)} />}
        {showMove && editable && (
          <MoveModal period={period} activeMonth={activeMonth} months={monthsList}
                     onMove={(to, days) => moveItemsByDay(activeMonth, to, days)} onClose={() => setShowMove(false)} />
        )}
        {showAccount && fb && user && <AccountModal user={user} onImport={importFromUid} onClose={() => setShowAccount(false)} />}
      </div>
    </div>
  );
}

/* ------------------------- Company header ------------------------- */
function CompanyHeader({ company, showDiamond, onRename }) {
  const [editing, setEditing] = useState(false);
  return (
    <header className="topbar">
      {showDiamond && <Diamond size={32} />}
      {editing
        ? <input className="company-input" autoFocus defaultValue={company}
                 onBlur={(e) => { onRename(e.target.value); setEditing(false); }}
                 onKeyDown={(e) => { if (e.key === "Enter") { onRename(e.target.value); setEditing(false); } if (e.key === "Escape") setEditing(false); }} />
        : <h1 className="brand-title" title="Toca para renombrar la empresa" onClick={() => setEditing(true)}>{company}</h1>}
      <div className="brand-sub">Libro de saldos &amp; cuentas</div>
      <div className="brand-rule" />
    </header>
  );
}

/* --------------------------- Period bar --------------------------- */
function PeriodBar({ months, activeMonth, openMonth, closed, onSelect, onClose, onReopen, onReclose, onMove }) {
  const sorted = months.slice().sort((a, b) => (a.key < b.key ? 1 : -1));
  return (
    <div className="period-bar">
      <div className="period-left">
        <span className="period-eyebrow">Periodo</span>
        <div className="period-select-wrap">
          <select className="period-select" value={activeMonth} onChange={(e) => onSelect(e.target.value)}>
            {sorted.map((m) => (
              <option key={m.key} value={m.key}>{monthLabel(m.key)}{m.closed ? " · cerrado" : " · abierto"}</option>
            ))}
          </select>
        </div>
        {closed && <span className="period-badge">Cerrado</span>}
      </div>
      <div className="period-right">
      {!closed && (
        <button className="btn-close-month" onClick={onMove} title="Mover movimientos de este mes a otro mes">
          <IconArrow /> Mover a otro mes
        </button>
      )}
      {closed ? (
        <button className="btn-close-month" onClick={onReopen} title="Reabrir este mes para editar sus datos">
          <IconUnlock /> Reabrir mes
        </button>
      ) : activeMonth === openMonth ? (
        <button className="btn-close-month" onClick={onClose} title="Cerrar este mes y comenzar el siguiente">
          <IconLock /> Cerrar mes
        </button>
      ) : (
        <button className="btn-close-month" onClick={onReclose} title="Volver a cerrar este mes">
          <IconLock /> Volver a cerrar
        </button>
      )}
      </div>
    </div>
  );
}

/* ----------------------------- Overview --------------------------- */
function Overview({ company, partners, period, periods, activeMonth, editable, onUnsettle, onSelectMonth, onOpen, onAddPartner, onRemovePartner }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [showSettled, setShowSettled] = useState(false);

  // Movimientos marcados como saldados (ya no suman en el total).
  const settled = [];
  partners.forEach((p) => partnerLedger(period, p.id).items.forEach((i) => { if (i.settled) settled.push({ ...i, partnerId: p.id, partnerName: p.name }); }));
  const otherMonths = Object.keys(periods || {}).filter((k) => k !== activeMonth).sort().reverse()
    .map((k) => ({ key: k, n: partners.reduce((s, p) => s + partnerLedger(periods[k], p.id).items.filter((i) => i.settled).length, 0) }))
    .filter((m) => m.n > 0);

  const rows = partners.map((p) => ({ ...p, net: partnerNet(period, p.id) }));
  const totalDebenAEmpresa = rows.filter((r) => r.net > 0).reduce((s, r) => s + r.net, 0);
  const totalEmpresaDebe = rows.filter((r) => r.net < 0).reduce((s, r) => s + Math.abs(r.net), 0);

  function submitAdd() { const n = name.trim(); if (!n) return; onAddPartner(n); setName(""); setAdding(false); }

  return (
    <React.Fragment>
      <div className="totals">
        <div className="total-card">
          <div className="total-lbl">Le deben a {company}</div>
          <div className="total-val num up">{fmt(totalDebenAEmpresa)}</div>
        </div>
        <div className="total-card">
          <div className="total-lbl">{company} debe</div>
          <div className="total-val num down">{fmt(totalEmpresaDebe)}</div>
        </div>
      </div>

      {(settled.length > 0 || otherMonths.length > 0) && (
        <div className="settled-alert">
          {settled.length > 0 && (
            <React.Fragment>
              <button className="settled-alert-head" onClick={() => setShowSettled((v) => !v)}>
                <span className="settled-dot" />
                <span className="settled-alert-text">
                  Hay <strong>{settled.length} {settled.length === 1 ? "movimiento saldado" : "movimientos saldados"}</strong> en este mes (no suman en el total)
                </span>
                <span className="settled-toggle">{showSettled ? "Ocultar" : "Ver"}</span>
              </button>
              {showSettled && (
                <div className="settled-list">
                  {settled.map((i) => (
                    <div className="settled-item" key={i.partnerId + i.id}>
                      <div className="settled-main">
                        <div className="settled-desc">{i.partnerName} · {i.desc}</div>
                        <div className="settled-meta num">{fmt(i.amount)}{i.settledAt ? ` · saldado ${fmtDate(i.settledAt)}` : ""}</div>
                      </div>
                      {editable && (
                        <button className="util-btn settled-undo" title="Quitar saldado (vuelve a sumar)"
                                onClick={() => onUnsettle(i.partnerId, i.id)}><IconUndo /> Quitar saldado</button>
                      )}
                    </div>
                  ))}
                  {!editable && <div className="settled-note">Este mes está cerrado. Usa "Reabrir mes" para poder quitar el saldado.</div>}
                </div>
              )}
            </React.Fragment>
          )}
          {otherMonths.length > 0 && (
            <div className="settled-others">
              {settled.length > 0 ? "También hay" : "Hay movimientos saldados en"}{settled.length > 0 ? " saldados en" : ""}:{" "}
              {otherMonths.map((m, idx) => (
                <React.Fragment key={m.key}>
                  {idx > 0 && ", "}
                  <button className="settled-link" onClick={() => onSelectMonth(m.key)}>{monthLabel(m.key)} ({m.n})</button>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="ov-head">
        <span className="ov-title">Socios</span>
        <span className="ov-count num">{partners.length}</span>
      </div>

      <div className="pcards">
        {rows.length === 0 && <div className="empty">Sin socios. Agrega el primero abajo.</div>}
        {rows.map((r) => {
          const tone = r.net > 0 ? "up" : r.net < 0 ? "down" : "flat";
          const label = r.net > 0 ? `Te debe` : r.net < 0 ? `Le debes` : "Al día";
          return (
            <div className="pcard" key={r.id} onClick={() => onOpen(r.id)}>
              <div className="pcard-main">
                <div className="pcard-name">{r.name}</div>
                <div className={"pcard-status " + tone}>{label}</div>
              </div>
              <div className={"pcard-amount num " + tone}>{r.net === 0 ? "—" : fmt(r.net)}</div>
              <button className="pcard-del icon-btn" title="Eliminar socio"
                      onClick={(e) => { e.stopPropagation(); onRemovePartner(r.id); }}><IconTrash /></button>
              <span className="pcard-arrow"><IconArrow /></span>
            </div>
          );
        })}
      </div>

      <div className="add-partner">
        {adding ? (
          <div className="add-partner-row">
            <input className="input" autoFocus placeholder="Nombre del socio" value={name}
                   onChange={(e) => setName(e.target.value)}
                   onKeyDown={(e) => { if (e.key === "Enter") submitAdd(); if (e.key === "Escape") { setName(""); setAdding(false); } }} />
            <button className="btn-add" onClick={submitAdd}><IconPlus /> Agregar</button>
            <button className="util-btn icon-only" onClick={() => { setName(""); setAdding(false); }} title="Cancelar"><IconX /></button>
          </div>
        ) : (
          <button className="util-btn add-partner-btn" onClick={() => setAdding(true)}><IconUserPlus /> Agregar socio</button>
        )}
      </div>
    </React.Fragment>
  );
}

/* -------------------------- Partner detail ------------------------ */
function PartnerDetail(props) {
  const { company, partner, period, activeMonth, editable, onBack, onRename,
    desc, setDesc, amount, setAmount, side, setSide, parseAmt, fmtPlain, canAdd, addMovement, descRef, newId,
    editId, startEdit, saveEdit, setEditId, editDesc, setEditDesc, editAmt, setEditAmt, removeItem, toggleSettled } = props;

  const [editingName, setEditingName] = useState(false);
  const [busy, setBusy] = useState("");

  if (!partner) return <div className="empty">Socio no encontrado.</div>;

  const pl = partnerLedger(period, partner.id);
  const empresaItems = pl.items.filter((i) => i.amount > 0);
  const socioItems = pl.items.filter((i) => i.amount < 0);
  const empresaTotal = empresaItems.filter((i) => !i.settled).reduce((s, i) => s + i.amount, 0);
  const socioTotal = socioItems.filter((i) => !i.settled).reduce((s, i) => s + Math.abs(i.amount), 0);
  const net = partnerNet(period, partner.id);
  const winner = net > 0 ? "empresa" : net < 0 ? "socio" : "even";

  const rowProps = { editId, startEdit, saveEdit, editDesc, setEditDesc, editAmt, setEditAmt, setEditId, removeItem, toggleSettled, newId, editable };

  async function doExport(kind) {
    setBusy(kind);
    try {
      const base = `Estado ${partner.name} ${monthLabel(activeMonth)}`.replace(/[\\/:*?"<>|]/g, "-");
      await exportStatement(kind, base);
    } finally { setBusy(""); }
  }

  return (
    <React.Fragment>
      <div className="detail-head">
        <button className="util-btn icon-only" onClick={onBack} title="Volver"><IconBack /></button>
        <div className="detail-name-wrap">
          <div className="detail-eyebrow">Cuenta con {company}</div>
          {editingName
            ? <input className="company-input small" autoFocus defaultValue={partner.name}
                     onBlur={(e) => { onRename(e.target.value); setEditingName(false); }}
                     onKeyDown={(e) => { if (e.key === "Enter") { onRename(e.target.value); setEditingName(false); } if (e.key === "Escape") setEditingName(false); }} />
            : <div className="detail-name" title="Toca para renombrar" onClick={() => setEditingName(true)}>{partner.name}</div>}
        </div>
        <div className="export-bar">
          <button className="util-btn" disabled={!!busy} onClick={() => doExport("png")} title="Descargar imagen">
            <IconImage /> <span className="util-label">{busy === "png" ? "…" : "Imagen"}</span>
          </button>
          <button className="util-btn" disabled={!!busy} onClick={() => doExport("pdf")} title="Descargar PDF">
            <IconPdf /> <span className="util-label">{busy === "pdf" ? "…" : "PDF"}</span>
          </button>
        </div>
      </div>

      {!editable && <div className="readonly-note">Mes cerrado · solo lectura. Cámbiate al mes abierto para editar.</div>}

      {pl.opening !== 0 && (
        <div className="opening-line">
          <span>Saldo del mes anterior</span>
          <span className="num">{fmt(pl.opening)} a favor de {pl.opening > 0 ? company : partner.name}</span>
        </div>
      )}

      {editable && (
        <div className="form-card">
          <div className="form-row">
            <div className="field grow">
              <label className="field-label">Descripción</label>
              <input ref={descRef} className="input" value={desc} placeholder="Ej. Mercadería, Abono, Comisión…"
                     onChange={(e) => setDesc(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addMovement()} />
            </div>
            <div className="field money-field">
              <label className="field-label">Monto</label>
              <div className="money-wrap">
                <span className="money-prefix">$</span>
                <input className="input num" inputMode="numeric"
                       value={amount === "" ? "" : fmtPlain.format(parseAmt(amount))} placeholder="0"
                       onChange={(e) => setAmount(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addMovement()} />
              </div>
            </div>
            <div className="field">
              <label className="field-label">A favor de</label>
              <div className="seg" role="tablist">
                <button className={"seg-btn" + (side === "empresa" ? " active" : "")} onClick={() => setSide("empresa")}>
                  <span className="seg-dot fill" />{company}
                </button>
                <button className={"seg-btn" + (side === "socio" ? " active" : "")} onClick={() => setSide("socio")}>
                  <span className="seg-dot hollow" />{partner.name}
                </button>
              </div>
            </div>
            <button className="btn-add" disabled={!canAdd} onClick={addMovement}><IconPlus /> Agregar</button>
          </div>
        </div>
      )}

      <div className="ledger">
        <Column side="empresa" eyebrow="A favor de" name={company} items={empresaItems} total={empresaTotal} {...rowProps} />
        <Column side="socio" eyebrow="A favor de" name={partner.name} items={socioItems} total={socioTotal} {...rowProps} />
      </div>

      <div className="result">
        <div className="result-inner">
          <div className="result-left">
            <div className="result-label">Resultado · {monthLabel(activeMonth)}</div>
            {winner === "even"
              ? <div className="result-name">Cuentas al día</div>
              : <div className="result-name"><span className={"result-tick " + winner} />A favor de {winner === "empresa" ? company : partner.name}</div>}
          </div>
          <div className="result-amount num"><span className="cur">$</span>{fmtPlain.format(Math.abs(net))}</div>
        </div>
      </div>

      {/* Documento off-screen para exportar imagen/PDF */}
      <div id="statement-capture" className="sd-capture">
        <StatementDoc company={company} partner={partner} monthKey={activeMonth} opening={pl.opening} items={pl.items} net={net} />
      </div>
    </React.Fragment>
  );
}

/* ----------------------------- Column ----------------------------- */
function Column(props) {
  const { side, eyebrow, name, items, total, editId, startEdit, saveEdit,
    editDesc, setEditDesc, editAmt, setEditAmt, setEditId, removeItem, toggleSettled, newId, editable } = props;
  const open = items.filter((i) => !i.settled).length;
  return (
    <section className="col">
      <div className={"col-head " + side}>
        <div className="col-name-wrap">
          <span className={"col-tick " + side} />
          <div>
            <div className="col-eyebrow">{eyebrow}</div>
            <div className="col-name col-name-static">{name}</div>
          </div>
        </div>
        <div className="col-count num">{open} ítem{open === 1 ? "" : "s"}</div>
      </div>
      <div className="col-body">
        {items.length === 0
          ? <div className="empty">Sin movimientos</div>
          : items.map((it) => (
            <Row key={it.id} it={it} side={side} isNew={it.id === newId} isEditing={editId === it.id} editable={editable}
                 {...{ startEdit, saveEdit, editDesc, setEditDesc, editAmt, setEditAmt, setEditId, removeItem, toggleSettled }} />
          ))}
      </div>
      <div className="col-foot">
        <span className="lbl">Subtotal</span>
        <span className={"subtotal num " + side}>{fmt(total)}</span>
      </div>
    </section>
  );
}

/* ------------------------------ Row ------------------------------- */
function Row(props) {
  const { it, side, isNew, isEditing, editable, startEdit, saveEdit,
    editDesc, setEditDesc, editAmt, setEditAmt, setEditId, removeItem, toggleSettled } = props;

  if (isEditing) {
    return (
      <div className="ledger-row">
        <div className="edit-fields">
          <input className="edit-input desc" autoFocus value={editDesc}
                 onChange={(e) => setEditDesc(e.target.value)}
                 onKeyDown={(e) => { if (e.key === "Enter") saveEdit(it); if (e.key === "Escape") setEditId(null); }} />
          <input className="edit-input amt num" inputMode="numeric" value={editAmt}
                 onChange={(e) => setEditAmt(e.target.value.replace(/[^\d]/g, ""))}
                 onKeyDown={(e) => { if (e.key === "Enter") saveEdit(it); if (e.key === "Escape") setEditId(null); }} />
        </div>
        <div className="row-actions" style={{ opacity: 1 }}>
          <button className="icon-btn is-on" title="Guardar" onClick={() => saveEdit(it)}><IconConfirm /></button>
          <button className="icon-btn" title="Cancelar" onClick={() => setEditId(null)}><IconX /></button>
        </div>
      </div>
    );
  }

  return (
    <div className={"ledger-row" + (it.settled ? " settled" : "") + (isNew ? " is-new" : "")}>
      <div className="row-main">
        <div className="row-desc">
          {it.desc}
          {it.settled && <span className="saldado-tag">Saldado</span>}
        </div>
        {(it.settled ? it.settledAt : it.createdAt) && (
          <div className="row-date num">{it.settled ? `Saldado · ${fmtDate(it.settledAt)}` : fmtDate(it.createdAt)}</div>
        )}
      </div>
      <span className={"row-amount num " + side}>{fmt(it.amount)}</span>
      {editable && (
        <div className="row-actions">
          {it.settled && (
            <button className="icon-btn is-on" title="Quitar saldado (vuelve a sumar)" onClick={() => toggleSettled(it.id)}>
              <IconUndo />
            </button>
          )}
          <button className="icon-btn" title="Editar" onClick={() => startEdit(it)}><IconPencil /></button>
          <button className="icon-btn" title="Eliminar" onClick={() => removeItem(it.id)}><IconTrash /></button>
        </div>
      )}
    </div>
  );
}

/* ----------------------- Statement (export) ----------------------- */
async function exportStatement(kind, fileBase) {
  const node = document.getElementById("statement-capture");
  const target = node && node.firstChild ? node.firstChild : node;
  if (!target || !window.html2canvas) {
    alert("No se pudo generar el respaldo. Revisa tu conexión e inténtalo de nuevo.");
    return;
  }
  const canvas = await window.html2canvas(target, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
  if (kind === "png") {
    const a = document.createElement("a");
    a.download = fileBase + ".png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  } else {
    if (!window.jspdf || !window.jspdf.jsPDF) { alert("No se pudo generar el PDF. Revisa tu conexión."); return; }
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 36;
    const pw = pdf.internal.pageSize.getWidth() - margin * 2;
    const ph = pdf.internal.pageSize.getHeight() - margin * 2;
    let w = pw, h = canvas.height * w / canvas.width;
    if (h > ph) { h = ph; w = canvas.width * h / canvas.height; }
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", margin + (pw - w) / 2, margin, w, h);
    pdf.save(fileBase + ".pdf");
  }
}

function StatementDoc({ company, partner, monthKey, opening, items, net }) {
  const active = items.filter((i) => !i.settled);
  const lines = [];
  if (opening !== 0) lines.push({ concept: "Saldo del mes anterior", date: "", e: opening > 0 ? opening : 0, s: opening < 0 ? -opening : 0 });
  active.forEach((i) => lines.push({ concept: i.desc, date: i.createdAt, e: i.amount > 0 ? i.amount : 0, s: i.amount < 0 ? -i.amount : 0 }));
  const eTotal = lines.reduce((s, l) => s + l.e, 0);
  const sTotal = lines.reduce((s, l) => s + l.s, 0);
  const note = net === 0 ? "No hay saldo pendiente entre las partes."
    : net > 0 ? `${partner.name} debe abonar este monto a ${company}.`
    : `${company} debe abonar este monto a ${partner.name}.`;

  return (
    <div className="sd">
      <div className="sd-head">
        <div className="sd-brand">
          <Diamond size={34} stroke={1.4} />
          <div>
            <div className="sd-title">{company}</div>
            <div className="sd-sub">Estado de cuenta · socio</div>
          </div>
        </div>
        <div className="sd-meta">
          <div className="sd-meta-row"><span>Socio</span><strong>{partner.name}</strong></div>
          <div className="sd-meta-row"><span>Periodo</span><strong>{monthLabel(monthKey)}</strong></div>
          <div className="sd-meta-row"><span>Emitido</span><strong>{today()}</strong></div>
        </div>
      </div>

      <div className="sd-section">Detalle de movimientos</div>
      <table className="sd-table">
        <thead>
          <tr><th className="n">#</th><th>Concepto</th><th className="r">A favor de {company}</th><th className="r">A favor de {partner.name}</th></tr>
        </thead>
        <tbody>
          {lines.map((l, idx) => (
            <tr key={idx}>
              <td className="n">{idx + 1}</td>
              <td className="desc">{l.concept}{l.date ? <span className="sd-date"> · {fmtDate(l.date)}</span> : null}</td>
              <td className="r">{l.e ? fmt(l.e) : "—"}</td>
              <td className="r">{l.s ? fmt(l.s) : "—"}</td>
            </tr>
          ))}
          {lines.length === 0 && <tr><td className="sd-note" colSpan="4">Sin movimientos en el periodo.</td></tr>}
        </tbody>
        <tfoot>
          <tr className="sd-sub-row"><td className="n"></td><td className="lbl">Subtotales</td><td className="r">{fmt(eTotal)}</td><td className="r">{fmt(sTotal)}</td></tr>
        </tfoot>
      </table>

      <div className="sd-net">
        <div>
          <div className="sd-net-lbl">Saldo del periodo</div>
          <div className="sd-net-name">{net === 0 ? "Cuentas al día" : "A favor de " + (net > 0 ? company : partner.name)}</div>
          <div className="sd-net-note">{note}</div>
        </div>
        <div className="sd-net-amount"><span className="cur">$</span>{fmtPlain.format(Math.abs(net))}</div>
      </div>

      <div className="sd-sign">
        <div className="s"><span className="line" /><span className="cap">{company}</span></div>
        <div className="s"><span className="line" /><span className="cap">{partner.name}</span></div>
      </div>
      <div className="sd-foot">Documento de respaldo generado con Pagos Vendedores · {today()}</div>
    </div>
  );
}

/* ------------------------- Auth screens --------------------------- */
function FullScreenLoader() {
  return (<div className="gate"><div className="spinner" /></div>);
}

function LoginScreen({ themeToggle, showDiamond, authError }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isRegister = mode === "register";

  async function submit(e) {
    if (e) e.preventDefault();
    setErr("");
    const u = username.trim();
    if (u.replace(/\s+/g, "").length < 2) { setErr("Escribe tu usuario."); return; }
    if (password.length < 1) { setErr("Escribe tu contraseña."); return; }
    setBusy(true);
    try {
      if (isRegister) await registerWithUsername(u, password);
      else await signInWithUsername(u, password);
    } catch (e2) {
      console.error("[Auth] Error al iniciar sesión:", e2);
      setErr(translateAuthError(e2));
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setErr(""); setBusy(true);
    try {
      await signInWithGoogle(); // en móvil redirige; con popup, onAuthStateChanged hace el resto
    } catch (e2) {
      console.error("[Auth] Error con Google:", e2);
      const m = translateAuthError(e2);
      if (m) setErr(m);
      setBusy(false);
    }
  }

  return (
    <div className="gate gate-auth">
      <div className="gate-theme">{themeToggle}</div>
      <div className="gate-card">
        {showDiamond && <Diamond size={40} stroke={1.4} />}
        <div className="gate-title">Pagos Vendedores</div>
        <div className="gate-sub">Libro de saldos &amp; cuentas</div>
        <div className="gate-rule" />
        <div className="gate-text">
          {isRegister ? "Crea tu cuenta para acceder a tu libro de saldos." : "Ingresa con tu cuenta de Google o con tu usuario y contraseña."}
        </div>
        <button type="button" className="gbtn" onClick={handleGoogle} disabled={busy}>
          <GoogleG /> Continuar con Google
        </button>
        <div className="gate-or">o</div>
        <form className="gate-form" onSubmit={submit}>
          <input className="input" type="text" placeholder="Usuario" value={username}
                 autoComplete="username" autoCorrect="off" spellCheck="false"
                 onChange={(e) => setUsername(e.target.value)} />
          <input className="input" type="password" placeholder="Contraseña" value={password}
                 autoComplete={isRegister ? "new-password" : "current-password"}
                 onChange={(e) => setPassword(e.target.value)} />
          <button className="btn-google" type="submit" disabled={busy}>
            {busy ? "Un momento…" : (isRegister ? "Crear cuenta" : "Iniciar sesión")}
          </button>
        </form>
        <div className="gate-err">{err || authError}</div>
        <button type="button" className="gate-switch" onClick={() => { setErr(""); setMode(isRegister ? "login" : "register"); }}>
          {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Crear una"}
        </button>
      </div>
    </div>
  );
}

function UserChip({ user, onClick }) {
  const [imgOk, setImgOk] = useState(true);
  const label = user.displayName || (user.email ? user.email.replace(/@pagosvendedores\.app$/, "") : "Cuenta");
  const initial = (label.trim()[0] || "?").toUpperCase();
  return (
    <button type="button" className="user-chip" title="Ver / configurar cuenta" onClick={onClick}>
      {user.photoURL && imgOk
        ? <img className="uc-avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer" onError={() => setImgOk(false)} />
        : <span className="uc-avatar fallback">{initial}</span>}
      <span className="uc-name">{label}</span>
    </button>
  );
}

/* ---------------------------- Account modal ----------------------- */
function AccountModal({ user, onImport, onClose }) {
  const linked = hasPasswordProvider(user);
  const [username, setUsername] = useState(user.displayName || "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const [impUid, setImpUid] = useState("");
  const [impBusy, setImpBusy] = useState(false);
  const [impErr, setImpErr] = useState("");
  const [impDone, setImpDone] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function doImport() {
    setImpErr(""); setImpDone(false);
    if (!impUid.trim()) { setImpErr("Pega el UID de la otra cuenta."); return; }
    if (!window.confirm("Esto REEMPLAZARÁ los datos de tu cuenta actual con los de la otra cuenta. ¿Continuar?")) return;
    setImpBusy(true);
    try { await onImport(impUid); setImpDone(true); }
    catch (e) {
      const msg = e && e.code === "permission-denied"
        ? "Sin permiso para leer esa cuenta. Cambia temporalmente las reglas de Firestore (ver instrucciones) y reintenta."
        : (e && e.message ? e.message : "No se pudo importar.");
      setImpErr(msg);
    } finally { setImpBusy(false); }
  }

  async function submit(e) {
    if (e) e.preventDefault();
    setErr("");
    const u = username.trim();
    if (u.replace(/\s+/g, "").length < 2) { setErr("Escribe un usuario."); return; }
    if (password.length < 1) { setErr("Escribe una contraseña."); return; }
    setBusy(true);
    try { await linkUsernamePassword(user, u, password); setDone(true); }
    catch (e2) { console.error("[Auth] Error al ligar acceso:", e2); setErr(translateAuthError(e2)); }
    finally { setBusy(false); }
  }

  const name = user.displayName || (user.email ? user.email.replace(/@pagosvendedores\.app$/, "") : "Cuenta");

  return (
    <div className="hist-overlay" onClick={onClose}>
      <div className="hist-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Tu cuenta">
        <div className="hist-head">
          <div>
            <div className="hist-title">Tu cuenta</div>
            <div className="hist-sub">{name}</div>
          </div>
          <button className="icon-btn" title="Cerrar" onClick={onClose}><IconX /></button>
        </div>
        <div className="hist-body acc-body">
          {(linked || done) ? (
            <div className="acc-note ok">✓ Ya tienes acceso con <strong>usuario y contraseña</strong> en esta cuenta. Puedes iniciar sesión con él en cualquier navegador (Chrome, Safari…), con los mismos datos.</div>
          ) : (
            <React.Fragment>
              <div className="acc-note">Agrega un <strong>usuario y contraseña</strong> a tu cuenta para poder entrar sin Google (útil si Google falla en Chrome del celular). Es la <strong>misma cuenta</strong> y los mismos datos.</div>
              <form className="acc-form" onSubmit={submit}>
                <input className="input" type="text" placeholder="Usuario" value={username}
                       autoComplete="username" autoCorrect="off" spellCheck="false" onChange={(e) => setUsername(e.target.value)} />
                <input className="input" type="password" placeholder="Contraseña" value={password}
                       autoComplete="new-password" onChange={(e) => setPassword(e.target.value)} />
                <button className="btn-google" type="submit" disabled={busy}>{busy ? "Guardando…" : "Guardar acceso"}</button>
              </form>
              <div className="gate-err">{err}</div>
            </React.Fragment>
          )}

          <div className="acc-sep" />

          <div className="acc-h">Importar datos desde otra cuenta</div>
          {impDone ? (
            <div className="acc-note ok">✓ ¡Datos importados! Ya deberías ver tu empresa, socios y meses en esta cuenta.</div>
          ) : (
            <React.Fragment>
              <div className="acc-note">¿Tus datos quedaron en otra cuenta? Pega su <strong>UID</strong> (Firebase → Authentication → Users) para traerlos aquí. Reemplaza los datos de esta cuenta.</div>
              <form className="acc-form" onSubmit={(e) => { e.preventDefault(); doImport(); }}>
                <input className="input" type="text" placeholder="UID de la otra cuenta" value={impUid}
                       autoCorrect="off" spellCheck="false" onChange={(e) => setImpUid(e.target.value)} />
                <button className="util-btn add-partner-btn" type="submit" disabled={impBusy}>{impBusy ? "Importando…" : "Importar datos"}</button>
              </form>
              <div className="gate-err">{impErr}</div>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------- Move modal --------------------------- */
function MoveModal({ period, activeMonth, months, onMove, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  // Días con movimientos en este mes (según la fecha de registro).
  const days = useMemo(() => {
    const m = {};
    Object.values((period && period.ledgers) || {}).forEach((pl) => {
      (pl && Array.isArray(pl.items) ? pl.items : []).forEach((i) => { if (i.createdAt) { const k = dayKey(i.createdAt); m[k] = (m[k] || 0) + 1; } });
    });
    return Object.keys(m).sort().map((k) => ({ key: k, count: m[k] }));
  }, [period]);
  const prev = prevMonth(activeMonth);
  const targets = Array.from(new Set([prev, ...months])).filter((k) => k !== activeMonth).sort().reverse();
  const [to, setTo] = useState(prev);
  const [sel, setSel] = useState([]);
  const [done, setDone] = useState("");
  const total = days.filter((d) => sel.includes(d.key)).reduce((s, d) => s + d.count, 0);

  function toggle(k) { setSel((s) => s.includes(k) ? s.filter((x) => x !== k) : [...s, k]); }
  function submit() {
    if (!sel.length) return;
    if (!window.confirm(`¿Mover ${total} ${total === 1 ? "movimiento" : "movimientos"} de ${monthLabel(activeMonth)} a ${monthLabel(to)}? Los saldos de los meses se recalcularán automáticamente.`)) return;
    const n = onMove(to, sel);
    setDone(`✓ Se movieron ${n} ${n === 1 ? "movimiento" : "movimientos"} a ${monthLabel(to)}.`);
    setSel([]);
  }

  return (
    <div className="hist-overlay" onClick={onClose}>
      <div className="hist-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Mover movimientos">
        <div className="hist-head">
          <div>
            <div className="hist-title">Mover a otro mes</div>
            <div className="hist-sub">Desde {monthLabel(activeMonth)}</div>
          </div>
          <button className="icon-btn" title="Cerrar" onClick={onClose}><IconX /></button>
        </div>
        <div className="hist-body acc-body">
          {done && <div className="acc-note ok">{done}</div>}
          <div className="acc-note">Elige los <strong>días de registro</strong> cuyos movimientos quieres mover (de todos los socios) y el mes al que pertenecen.</div>
          <div className="acc-h">Días con movimientos</div>
          {days.length === 0 ? (
            <div className="hist-empty">Este mes no tiene movimientos.</div>
          ) : (
            <div className="move-days">
              {days.map((d) => (
                <label key={d.key} className={"move-day" + (sel.includes(d.key) ? " on" : "")}>
                  <input type="checkbox" checked={sel.includes(d.key)} onChange={() => toggle(d.key)} />
                  <span className="move-day-label">{dayLabel(d.key)}</span>
                  <span className="move-day-count num">{d.count} {d.count === 1 ? "mov." : "movs."}</span>
                </label>
              ))}
            </div>
          )}
          <div className="acc-h">Mover a</div>
          <div className="period-select-wrap">
            <select className="period-select move-select" value={to} onChange={(e) => setTo(e.target.value)}>
              {targets.map((k) => (
                <option key={k} value={k}>{monthLabel(k)}{months.includes(k) ? "" : " · (nuevo)"}</option>
              ))}
            </select>
          </div>
          <button className="btn-google" type="button" disabled={!sel.length} onClick={submit}>
            {sel.length ? `Mover ${total} ${total === 1 ? "movimiento" : "movimientos"}` : "Selecciona al menos un día"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------- History modal ------------------------- */
function HistoryModal({ history, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const labels = { add: "Agregado", edit: "Editado", settle: "Saldado", reopen: "Reabierto", delete: "Eliminado", rename: "Renombrado", partner: "Socio", close: "Cierre" };
  return (
    <div className="hist-overlay" onClick={onClose}>
      <div className="hist-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Historial de actividad">
        <div className="hist-head">
          <div>
            <div className="hist-title">Historial</div>
            <div className="hist-sub">{history.length} {history.length === 1 ? "movimiento registrado" : "movimientos registrados"}</div>
          </div>
          <button className="icon-btn" title="Cerrar" onClick={onClose}><IconX /></button>
        </div>
        <div className="hist-body">
          {history.length === 0
            ? <div className="hist-empty">Aún no hay actividad. Cada acción quedará registrada aquí con su fecha y hora.</div>
            : history.map((e) => (
                <div className="hist-item" key={e.id}>
                  <span className={"hist-dot " + e.type} title={labels[e.type] || ""} />
                  <div className="hist-main">
                    <div className="hist-text">{e.text}</div>
                    <div className="hist-meta num">{relTime(e.ts)} · {fmtDateTime(e.ts)}{e.by ? " · " + e.by : ""}</div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
