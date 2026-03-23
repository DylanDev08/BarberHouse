import { useState, useEffect } from "react";

// ── Servicios con precios ────────────────────────────────────────────────────
const SERVICIOS = [
  { id: 1, nombre: "Corte clásico",         precio: 15000, icono: "✂", descripcion: "Tijera + máquina" },
  { id: 2, nombre: "Corte + Barba",         precio: 20000, icono: "🪒", descripcion: "Corte completo con arreglo de barba" },
  { id: 3, nombre: "Fade / Degradé",        precio: 18000, icono: "💈", descripcion: "Degradado lateral con máquina" },
  { id: 4, nombre: "Barba sola",            precio: 10000, icono: "🧔", descripcion: "Perfilado y arreglo de barba" },
  { id: 5, nombre: "Corte + Barba + Cejas", precio: 23000, icono: "👑", descripcion: "Servicio completo premium" },
  { id: 6, nombre: "Cejas",                 precio:  5000, icono: "〰", descripcion: "Depilación y diseño de cejas" },
];

// ── Mock Database ────────────────────────────────────────────────────────────
const ADMIN_CODE = "ADMIN2026"; // código secreto para registrarse como admin

let userStore = [
  { id: 1, nombre: "Admin", email: "admin@barberia.com", password: "1234", clienteNum: "ADMIN", role: "admin" },
  { id: 2, nombre: "Juan Pérez", email: "juan@mail.com", password: "1234", clienteNum: "C-002", role: "client" },
];

let appointmentsStore = [
  { id: 1001, userId: 2, clienteNum: "C-002", nombre: "Juan Pérez", barberoId: 1, barbero: 'Rodrigo "El Navaja"', dia: "Lunes",  horario: "10:00", servicioId: 1, servicio: "Corte clásico",  precio: 15000, estado: "confirmado" },
  { id: 1002, userId: 2, clienteNum: "C-002", nombre: "Rodrigo Salazár", barberoId: 2, barbero: "Matías Ríos",         dia: "Martes", horario: "14:00", servicioId: 2, servicio: "Corte + Barba", precio: 20000, estado: "confirmado" },
];

let nextClientNum = 3;

const BARBERS = [
  { id: 1, nombre: 'Rodrigo "El Navaja"', especialidad: "Fade & Degradé",     avatar: "R", color: "#c8a96e" },
  { id: 2, nombre: "Matías Ríos",         especialidad: "Barba & Diseño",      avatar: "M", color: "#a0522d" },
  { id: 3, nombre: "Lucas Pereyra",       especialidad: "Clásico & Pompadour", avatar: "L", color: "#5c8a6e" },
];

const HORARIOS = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00",
                  "14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00"];
const DIAS = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];

const OCCUPIED = {
  "1-Lunes":     ["09:00","10:00","14:30","16:00"],
  "1-Martes":    ["09:30","11:00","15:00"],
  "2-Lunes":     ["09:00","09:30","14:00","17:00"],
  "2-Miércoles": ["10:00","11:30","16:30"],
  "3-Viernes":   ["09:00","12:00","15:30"],
  "3-Sábado":    ["09:00","09:30","10:00","14:00"],
};

const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/barberhouse.25/", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
  { name: "Facebook",  url: "#", svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { name: "TikTok",    url: "#", svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.97a8.24 8.24 0 0 0 4.82 1.54V7.07a4.85 4.85 0 0 1-1.05-.38z"/></svg> },
  { name: "WhatsApp",  url: "https://www.wa.link/57k1pg", svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg> },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function getAvailable(barberId, dia) {
  const key = `${barberId}-${dia}`;
  const occupied = OCCUPIED[key] || [];
  const booked = appointmentsStore
    .filter(a => a.barberoId === barberId && a.dia === dia && a.estado !== "cancelado")
    .map(a => a.horario);
  return HORARIOS.filter(h => !occupied.includes(h) && !booked.includes(h));
}

function fmtPrecio(p) {
  return `$${p.toLocaleString("es-AR")}`;
}

// ── CSS ──────────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --ink: #1a1209; --cream: #f5f0e8; --gold: #c8a96e; --gold-dark: #a8894e;
    --rust: #8b3a2a; --charcoal: #2d2416; --mid: #6b5e48; --light: #e8dfd0;
    --white: #fdfaf5; --green: #3d7a5a; --red: #c0392b;
  }
  body { font-family: 'DM Sans', sans-serif; background: var(--ink); color: var(--cream); min-height: 100vh; overflow-x: hidden; }

  /* AUTH */
  .auth-wrap { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }
  .auth-left { background: var(--charcoal); display: flex; align-items: center; justify-content: center; padding: 60px 40px; position: relative; overflow: hidden; }
  .auth-left::before { content:''; position:absolute; inset:0; background: repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(200,169,110,.04) 30px,rgba(200,169,110,.04) 31px); }
  .auth-left-inner { position:relative; text-align:center; max-width:360px; }
  .brand-scissor { font-size:64px; margin-bottom:20px; display:block; filter:drop-shadow(0 0 30px rgba(200,169,110,.4)); }
  .brand-name { font-family:'Playfair Display',serif; font-size:52px; font-weight:900; line-height:1; color:var(--gold); letter-spacing:-1px; }
  .brand-tagline { font-size:13px; letter-spacing:4px; text-transform:uppercase; color:var(--mid); margin-top:10px; }
  .brand-divider { width:60px; height:2px; background:var(--gold); margin:24px auto; opacity:.6; }
  .brand-desc { font-size:14px; color:var(--mid); line-height:1.7; }
  .auth-right { background:var(--white); display:flex; align-items:center; justify-content:center; padding:60px 40px; overflow-y:auto; }
  .auth-box { width:100%; max-width:420px; }
  .auth-tabs { display:flex; margin-bottom:28px; border-bottom:2px solid var(--light); }
  .auth-tab { flex:1; padding:12px; text-align:center; font-family:'Playfair Display',serif; font-size:16px; font-weight:700; color:var(--mid); cursor:pointer; border-bottom:3px solid transparent; margin-bottom:-2px; transition:all .2s; background:none; border-left:none; border-right:none; border-top:none; }
  .auth-tab.active { color:var(--ink); border-bottom-color:var(--gold); }
  .auth-form h2 { font-family:'Playfair Display',serif; font-size:26px; color:var(--ink); margin-bottom:4px; }
  .auth-form > p { font-size:13px; color:var(--mid); margin-bottom:22px; }
  .field { margin-bottom:16px; }
  .field label { display:block; font-size:11px; font-weight:500; letter-spacing:1.5px; text-transform:uppercase; color:var(--mid); margin-bottom:6px; }
  .field input { width:100%; padding:11px 14px; border:1.5px solid var(--light); background:var(--cream); color:var(--ink); font-family:'DM Sans',sans-serif; font-size:14px; border-radius:6px; outline:none; transition:border-color .2s; }
  .field input:focus { border-color:var(--gold); }
  .admin-code-hint { font-size:11px; color:var(--mid); margin-top:5px; font-style:italic; }
  .role-toggle { display:flex; gap:10px; margin-bottom:18px; }
  .role-btn { flex:1; padding:10px; border-radius:8px; border:1.5px solid var(--light); background:var(--cream); color:var(--mid); font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; text-align:center; }
  .role-btn.active-role { border-color:var(--gold); background:rgba(200,169,110,.12); color:var(--ink); font-weight:700; }
  .social-label { font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:var(--mid); text-align:center; margin:20px 0 12px; }
  .social-links { display:flex; justify-content:center; gap:14px; margin-bottom:24px; }
  .social-link { width:42px; height:42px; border-radius:50%; background:var(--cream); border:1.5px solid var(--light); display:flex; align-items:center; justify-content:center; color:var(--charcoal); text-decoration:none; transition:all .2s; cursor:pointer; }
  .social-link:hover { background:var(--gold); border-color:var(--gold); color:white; transform:translateY(-2px); box-shadow:0 6px 20px rgba(200,169,110,.35); }
  .social-link svg { width:20px; height:20px; }
  .btn-primary { width:100%; padding:13px; background:var(--ink); color:var(--gold); border:none; border-radius:6px; font-family:'Playfair Display',serif; font-size:16px; font-weight:700; cursor:pointer; transition:all .2s; }
  .btn-primary:hover { background:var(--charcoal); box-shadow:0 8px 24px rgba(26,18,9,.3); transform:translateY(-1px); }
  .error-msg { background:#fce8e6; color:var(--rust); padding:10px 14px; border-radius:6px; font-size:13px; margin-bottom:14px; border-left:3px solid var(--rust); }

  /* TOPBAR */
  .app-shell { min-height:100vh; background:var(--ink); }
  .topbar { background:var(--charcoal); border-bottom:1px solid rgba(200,169,110,.2); padding:0 40px; display:flex; align-items:center; justify-content:space-between; height:64px; position:sticky; top:0; z-index:100; }
  .topbar-brand { font-family:'Playfair Display',serif; font-size:22px; font-weight:900; color:var(--gold); display:flex; align-items:center; gap:10px; }
  .topbar-user { display:flex; align-items:center; gap:14px; font-size:14px; color:var(--mid); }
  .topbar-num { background:rgba(200,169,110,.15); color:var(--gold); padding:4px 12px; border-radius:20px; font-size:12px; font-weight:500; letter-spacing:1px; }
  .admin-badge { background:rgba(139,58,42,.2); color:#e07060; padding:4px 14px; border-radius:20px; font-size:11px; font-weight:700; letter-spacing:1px; border:1px solid rgba(139,58,42,.4); text-transform:uppercase; }
  .btn-logout { background:none; border:1px solid rgba(200,169,110,.3); color:var(--mid); padding:7px 16px; border-radius:6px; font-size:13px; cursor:pointer; transition:all .2s; }
  .btn-logout:hover { border-color:var(--gold); color:var(--gold); }
  .main-content { padding:40px; max-width:1200px; margin:0 auto; }
  .section-title { font-family:'Playfair Display',serif; font-size:32px; font-weight:900; color:var(--cream); margin-bottom:6px; }
  .section-sub { font-size:14px; color:var(--mid); margin-bottom:32px; }
  .nav-tabs { display:flex; gap:0; margin-bottom:40px; border-bottom:1px solid rgba(200,169,110,.15); }
  .nav-tab { padding:12px 28px; background:none; border:none; border-bottom:3px solid transparent; margin-bottom:-1px; font-family:'Playfair Display',serif; font-size:16px; color:var(--mid); cursor:pointer; transition:all .2s; }
  .nav-tab.active { color:var(--gold); border-bottom-color:var(--gold); }
  .nav-tab:hover { color:var(--cream); }

  /* SERVICIOS */
  .servicios-section { margin-bottom:40px; }
  .servicios-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
  .servicio-card { background:var(--charcoal); border:1.5px solid rgba(200,169,110,.12); border-radius:10px; padding:18px 20px; cursor:pointer; transition:all .2s; display:flex; align-items:center; gap:14px; position:relative; }
  .servicio-card:hover { border-color:rgba(200,169,110,.4); transform:translateY(-2px); }
  .servicio-card.selected-svc { border-color:var(--gold); background:rgba(200,169,110,.07); }
  .servicio-card.selected-svc::after { content:'✓'; position:absolute; top:10px; right:12px; color:var(--gold); font-weight:700; font-size:14px; }
  .svc-icono { font-size:26px; min-width:36px; text-align:center; }
  .svc-info { flex:1; }
  .svc-nombre { font-weight:600; color:var(--cream); font-size:14px; margin-bottom:3px; }
  .svc-desc { font-size:11px; color:var(--mid); }
  .svc-precio { font-family:'Playfair Display',serif; font-size:17px; font-weight:700; color:var(--gold); white-space:nowrap; }

  /* BARBERS */
  .barbers-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-bottom:32px; }
  .barber-card { background:var(--charcoal); border:1.5px solid rgba(200,169,110,.15); border-radius:12px; padding:24px; cursor:pointer; transition:all .25s; position:relative; overflow:hidden; }
  .barber-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--gold); transform:scaleX(0); transition:transform .25s; transform-origin:left; }
  .barber-card:hover,.barber-card.selected { border-color:rgba(200,169,110,.5); transform:translateY(-3px); box-shadow:0 12px 40px rgba(0,0,0,.4); }
  .barber-card:hover::before,.barber-card.selected::before { transform:scaleX(1); }
  .barber-avatar { width:56px; height:56px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'Playfair Display',serif; font-size:22px; font-weight:900; color:white; margin-bottom:16px; }
  .barber-name { font-family:'Playfair Display',serif; font-size:18px; font-weight:700; color:var(--cream); margin-bottom:4px; }
  .barber-spec { font-size:12px; color:var(--gold); letter-spacing:1px; text-transform:uppercase; }

  /* SCHEDULE */
  .schedule-container { background:var(--charcoal); border-radius:16px; padding:32px; border:1px solid rgba(200,169,110,.1); margin-bottom:32px; }
  .schedule-header { display:flex; align-items:center; gap:16px; margin-bottom:24px; }
  .schedule-header h3 { font-family:'Playfair Display',serif; font-size:20px; color:var(--cream); }
  .dias-tabs { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px; }
  .dia-tab { padding:8px 18px; border-radius:20px; border:1.5px solid rgba(200,169,110,.2); background:none; color:var(--mid); font-size:13px; cursor:pointer; transition:all .2s; }
  .dia-tab:hover { border-color:var(--gold); color:var(--cream); }
  .dia-tab.active { background:var(--gold); border-color:var(--gold); color:var(--ink); font-weight:600; }
  .slots-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(90px,1fr)); gap:10px; }
  .slot { padding:10px; text-align:center; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; border:1.5px solid; }
  .slot.available { background:rgba(200,169,110,.08); border-color:rgba(200,169,110,.25); color:var(--cream); }
  .slot.available:hover { background:rgba(200,169,110,.2); border-color:var(--gold); transform:scale(1.05); }
  .slot.taken { background:rgba(139,58,42,.1); border-color:rgba(139,58,42,.2); color:rgba(200,169,110,.3); cursor:not-allowed; text-decoration:line-through; }
  .slot.selected-slot { background:var(--gold); border-color:var(--gold); color:var(--ink); font-weight:700; }
  .legend { display:flex; gap:20px; margin-top:14px; }
  .legend-item { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--mid); }
  .legend-dot { width:10px; height:10px; border-radius:2px; }

  /* MODAL */
  .modal-overlay { position:fixed; inset:0; background:rgba(10,8,5,.88); display:flex; align-items:center; justify-content:center; z-index:200; backdrop-filter:blur(4px); }
  .modal { background:var(--white); border-radius:16px; padding:40px; width:90%; max-width:500px; position:relative; animation:slideUp .3s ease; max-height:90vh; overflow-y:auto; }
  @keyframes slideUp { from { transform:translateY(20px); opacity:0; } to { transform:translateY(0); opacity:1; } }
  .modal-close { position:absolute; top:16px; right:16px; background:none; border:none; font-size:24px; cursor:pointer; color:var(--mid); line-height:1; }
  .modal h3 { font-family:'Playfair Display',serif; font-size:24px; color:var(--ink); margin-bottom:4px; }
  .modal > p { font-size:13px; color:var(--mid); margin-bottom:22px; }
  .booking-summary { background:var(--cream); border-radius:10px; padding:20px; margin-bottom:20px; border-left:4px solid var(--gold); }
  .bs-row { display:flex; justify-content:space-between; align-items:center; padding:7px 0; border-bottom:1px solid rgba(200,169,110,.15); font-size:14px; }
  .bs-row:last-child { border-bottom:none; }
  .bs-label { font-weight:500; color:var(--mid); font-size:11px; letter-spacing:1px; text-transform:uppercase; }
  .bs-value { font-weight:600; color:var(--ink); text-align:right; }
  .bs-total { color:var(--rust); font-size:17px; font-family:'Playfair Display',serif; }

  /* APPOINTMENTS */
  .appts-list { display:grid; gap:14px; }
  .appt-card { background:var(--charcoal); border-radius:12px; padding:20px 24px; display:flex; align-items:center; gap:20px; border:1px solid rgba(200,169,110,.12); transition:border-color .2s; }
  .appt-card:hover { border-color:rgba(200,169,110,.3); }
  .appt-card.cancelado { opacity:.5; }
  .appt-num { background:rgba(200,169,110,.12); color:var(--gold); padding:10px 14px; border-radius:8px; font-family:'Playfair Display',serif; font-size:16px; font-weight:900; white-space:nowrap; min-width:80px; text-align:center; }
  .appt-info { flex:1; min-width:0; }
  .appt-name { font-family:'Playfair Display',serif; font-size:17px; color:var(--cream); margin-bottom:6px; }
  .appt-meta { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
  .appt-tag { font-size:12px; color:var(--mid); background:rgba(200,169,110,.06); padding:4px 10px; border-radius:20px; border:1px solid rgba(200,169,110,.15); white-space:nowrap; }
  .appt-tag span { color:var(--gold); font-weight:500; }
  .appt-precio { font-family:'Playfair Display',serif; font-size:16px; font-weight:700; color:var(--gold); white-space:nowrap; }
  .estado-badge { font-size:11px; padding:4px 10px; border-radius:20px; font-weight:600; letter-spacing:.5px; text-transform:uppercase; white-space:nowrap; }
  .estado-confirmado { background:rgba(61,122,90,.15); color:#5aad7f; border:1px solid rgba(61,122,90,.3); }
  .estado-cancelado { background:rgba(192,57,43,.12); color:#e07060; border:1px solid rgba(192,57,43,.3); }
  .btn-dismiss { background:none; border:1px solid rgba(192,57,43,.4); color:#e07060; padding:7px 14px; border-radius:6px; font-size:12px; cursor:pointer; transition:all .2s; white-space:nowrap; flex-shrink:0; }
  .btn-dismiss:hover { background:rgba(192,57,43,.12); border-color:#e07060; }

  /* ADMIN */
  .admin-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:40px; }
  .stat-card { background:var(--charcoal); border-radius:12px; padding:24px; border:1px solid rgba(200,169,110,.12); }
  .stat-num { font-family:'Playfair Display',serif; font-size:36px; font-weight:900; color:var(--gold); line-height:1; }
  .stat-label { font-size:12px; color:var(--mid); margin-top:6px; text-transform:uppercase; letter-spacing:1px; }
  .admin-filters { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:24px; align-items:center; }
  .filter-select { padding:8px 14px; background:var(--charcoal); border:1.5px solid rgba(200,169,110,.2); color:var(--cream); border-radius:8px; font-size:13px; cursor:pointer; outline:none; font-family:'DM Sans',sans-serif; }
  .filter-select:focus { border-color:var(--gold); }

  /* MISC */
  .empty-state { text-align:center; padding:60px 20px; color:var(--mid); }
  .empty-state-icon { font-size:48px; margin-bottom:16px; }
  .empty-state h4 { font-family:'Playfair Display',serif; font-size:20px; color:var(--cream); margin-bottom:8px; }
  .empty-state p { font-size:14px; }
  .success-badge { background:rgba(61,122,90,.15); color:#5aad7f; padding:10px 16px; border-radius:8px; font-size:13px; border:1px solid rgba(61,122,90,.3); margin-bottom:20px; }
  .confirm-btn-wrap { margin-top:20px; }

  @media (max-width:900px) {
    .auth-wrap { grid-template-columns:1fr; }
    .auth-left { display:none; }
    .barbers-grid,.servicios-grid,.admin-stats { grid-template-columns:1fr 1fr; }
    .main-content { padding:20px; }
    .topbar { padding:0 20px; }
  }
  @media (max-width:600px) {
    .barbers-grid,.servicios-grid,.admin-stats { grid-template-columns:1fr; }
    .appt-card { flex-wrap:wrap; }
  }
`;

// ── BookingModal ─────────────────────────────────────────────────────────────
function BookingModal({ user, barber, dia, horario, servicio, onClose, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Confirmar turno</h3>
        <p>Revisá los detalles antes de agendar</p>
        <div className="booking-summary">
          <div className="bs-row"><span className="bs-label">N° de cliente</span><span className="bs-value">{user.clienteNum}</span></div>
          <div className="bs-row"><span className="bs-label">Nombre</span><span className="bs-value">{user.nombre}</span></div>
          <div className="bs-row"><span className="bs-label">Día y horario</span><span className="bs-value">{dia} — {horario}</span></div>
          <div className="bs-row"><span className="bs-label">Barbero solicitado</span><span className="bs-value">{barber.nombre}</span></div>
          <div className="bs-row"><span className="bs-label">Servicio</span><span className="bs-value">{servicio.icono} {servicio.nombre}</span></div>
          <div className="bs-row"><span className="bs-label">Total a abonar</span><span className="bs-value bs-total">{fmtPrecio(servicio.precio)}</span></div>
        </div>
        <button className="btn-primary" onClick={onConfirm}>✓ Confirmar y agendar</button>
      </div>
    </div>
  );
}

// ── DismissModal ─────────────────────────────────────────────────────────────
function DismissModal({ appt, onClose, onConfirm }) {
  const [motivo, setMotivo] = useState("");
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Cancelar turno</h3>
        <p>Estás por cancelar el turno de <strong>{appt.nombre}</strong></p>
        <div className="booking-summary">
          <div className="bs-row"><span className="bs-label">Cliente</span><span className="bs-value">{appt.clienteNum} — {appt.nombre}</span></div>
          <div className="bs-row"><span className="bs-label">Día y hora</span><span className="bs-value">{appt.dia} — {appt.horario}</span></div>
          <div className="bs-row"><span className="bs-label">Barbero</span><span className="bs-value">{appt.barbero}</span></div>
          <div className="bs-row"><span className="bs-label">Servicio</span><span className="bs-value">{appt.servicio} — {fmtPrecio(appt.precio)}</span></div>
        </div>
        <div className="field">
          <label>Motivo de cancelación (opcional)</label>
          <input placeholder="Ej: Cliente no se presentó..." value={motivo} onChange={e => setMotivo(e.target.value)} />
        </div>
        <button className="btn-primary" style={{ background: "var(--rust)", color: "white" }} onClick={() => onConfirm(motivo)}>
          Confirmar cancelación
        </button>
      </div>
    </div>
  );
}

// ── AuthPage ─────────────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("client");
  const [form, setForm] = useState({ nombre: "", email: "", password: "", adminCode: "" });
  const [error, setError] = useState("");

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleLogin = () => {
    const u = userStore.find(u => u.email === form.email && u.password === form.password);
    if (!u) { setError("Correo o contraseña incorrectos."); return; }
    onLogin(u);
  };

  const handleRegister = () => {
    if (!form.nombre || !form.email || !form.password) { setError("Completá todos los campos."); return; }
    if (userStore.find(u => u.email === form.email)) { setError("El correo ya está registrado."); return; }
    if (role === "admin" && form.adminCode !== ADMIN_CODE) { setError("Código de administrador incorrecto."); return; }
    const nu = {
      id: Date.now(),
      nombre: form.nombre,
      email: form.email,
      password: form.password,
      clienteNum: role === "admin" ? "ADMIN" : `C-${String(nextClientNum++).padStart(3, "0")}`,
      role,
    };
    userStore.push(nu);
    onLogin(nu);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-left-inner">
          <span className="brand-scissor">✂</span>
          <div className="brand-name">Barber<br />House</div>
          <div className="brand-tagline">Est. 2018 · Santa Fe</div>
          <div className="brand-divider" />
          <p className="brand-desc">Reservá tu turno con los mejores barberos de la ciudad. Estilo, precisión y tradición en cada corte.</p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-box">
          <div className="auth-tabs">
            <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => { setTab("login"); setError(""); }}>Ingresar</button>
            <button className={`auth-tab ${tab === "register" ? "active" : ""}`} onClick={() => { setTab("register"); setError(""); }}>Registrarse</button>
          </div>
          <div className="auth-form">
            {tab === "login"
              ? <><h2>Bienvenido</h2><p>Ingresá para gestionar tus turnos</p></>
              : <><h2>Crear cuenta</h2><p>Registrate y sacá tu primer turno</p></>
            }
            {error && <div className="error-msg">{error}</div>}

            {tab === "register" && (
              <>
                <div className="field" style={{ marginBottom: 6 }}><label>Tipo de cuenta</label></div>
                <div className="role-toggle">
                  <div className={`role-btn ${role === "client" ? "active-role" : ""}`} onClick={() => setRole("client")}>👤 Cliente</div>
                  <div className={`role-btn ${role === "admin" ? "active-role" : ""}`} onClick={() => setRole("admin")}>🛡 Administrador</div>
                </div>
                <div className="field">
                  <label>Nombre completo</label>
                  <input placeholder="Juan Pérez" value={form.nombre} onChange={set("nombre")} />
                </div>
              </>
            )}

            <div className="field">
              <label>Correo electrónico</label>
              <input type="email" placeholder="ejemplo@mail.com" value={form.email} onChange={set("email")} />
            </div>
            <div className="field">
              <label>Contraseña</label>
              <input type="password" placeholder="••••••••" value={form.password} onChange={set("password")} />
            </div>

            {tab === "register" && role === "admin" && (
              <div className="field">
                <label>Código de administrador</label>
                <input type="password" placeholder="Código secreto..." value={form.adminCode} onChange={set("adminCode")} />
                <div className="admin-code-hint">Solicitá este código al dueño de la barbería</div>
              </div>
            )}

            <div className="social-label">Seguinos en redes</div>
            <div className="social-links">
              {SOCIALS.map(s => <a key={s.name} href={s.url} className="social-link" title={s.name}>{s.svg}</a>)}
            </div>
            <button className="btn-primary" onClick={tab === "login" ? handleLogin : handleRegister}>
              {tab === "login" ? "Ingresar al sistema" : role === "admin" ? "Crear cuenta admin" : "Crear mi cuenta"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AdminPanel ───────────────────────────────────────────────────────────────
function AdminPanel() {
  const [appts, setAppts] = useState([...appointmentsStore]);
  const [filterBarber, setFilterBarber] = useState("todos");
  const [filterDia, setFilterDia] = useState("todos");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [dismissTarget, setDismissTarget] = useState(null);

  const refresh = () => setAppts([...appointmentsStore]);

  const handleDismiss = motivo => {
    const idx = appointmentsStore.findIndex(a => a.id === dismissTarget.id);
    if (idx !== -1) { appointmentsStore[idx].estado = "cancelado"; appointmentsStore[idx].motivoCancelacion = motivo; }
    setDismissTarget(null);
    refresh();
  };

  const filtered = appts.filter(a =>
    (filterBarber === "todos" || a.barberoId === parseInt(filterBarber)) &&
    (filterDia === "todos" || a.dia === filterDia) &&
    (filterEstado === "todos" || a.estado === filterEstado)
  );

  const activos = appts.filter(a => a.estado === "confirmado").length;
  const cancelados = appts.filter(a => a.estado === "cancelado").length;
  const recaudacion = appts.filter(a => a.estado === "confirmado").reduce((s, a) => s + a.precio, 0);
  const clientes = new Set(appts.map(a => a.userId)).size;

  return (
    <div>
      <div className="section-title">Panel de Administración</div>
      <p className="section-sub">Gestioná todos los turnos de la barbería</p>

      <div className="admin-stats">
        <div className="stat-card"><div className="stat-num">{activos}</div><div className="stat-label">Turnos activos</div></div>
        <div className="stat-card"><div className="stat-num">{cancelados}</div><div className="stat-label">Cancelados</div></div>
        <div className="stat-card"><div className="stat-num">{clientes}</div><div className="stat-label">Clientes</div></div>
        <div className="stat-card"><div className="stat-num" style={{ fontSize: 22 }}>{fmtPrecio(recaudacion)}</div><div className="stat-label">Recaudación</div></div>
      </div>

      <div className="admin-filters">
        <select className="filter-select" value={filterBarber} onChange={e => setFilterBarber(e.target.value)}>
          <option value="todos">Todos los barberos</option>
          {BARBERS.map(b => <option key={b.id} value={b.id}>{b.nombre}</option>)}
        </select>
        <select className="filter-select" value={filterDia} onChange={e => setFilterDia(e.target.value)}>
          <option value="todos">Todos los días</option>
          {DIAS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select className="filter-select" value={filterEstado} onChange={e => setFilterEstado(e.target.value)}>
          <option value="todos">Todos los estados</option>
          <option value="confirmado">Confirmados</option>
          <option value="cancelado">Cancelados</option>
        </select>
        <span style={{ fontSize: 13, color: "var(--mid)" }}>{filtered.length} turno{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h4>Sin turnos</h4>
          <p>No hay turnos que coincidan con los filtros.</p>
        </div>
      ) : (
        <div className="appts-list">
          {filtered.map(a => (
            <div key={a.id} className={`appt-card ${a.estado === "cancelado" ? "cancelado" : ""}`}>
              <div className="appt-num">{a.clienteNum}</div>
              <div className="appt-info">
                <div className="appt-name">{a.nombre}</div>
                <div className="appt-meta">
                  <div className="appt-tag">📅 <span>{a.dia} — {a.horario}</span></div>
                  <div className="appt-tag">✂ <span>{a.barbero}</span></div>
                  <div className="appt-tag">💈 <span>{a.servicio}</span></div>
                  <span className={`estado-badge estado-${a.estado}`}>{a.estado}</span>
                  {a.motivoCancelacion && <div className="appt-tag" style={{ fontStyle:"italic", color:"var(--mid)" }}>"{a.motivoCancelacion}"</div>}
                </div>
              </div>
              <div className="appt-precio">{fmtPrecio(a.precio)}</div>
              {a.estado === "confirmado" && (
                <button className="btn-dismiss" onClick={() => setDismissTarget(a)}>Cancelar turno</button>
              )}
            </div>
          ))}
        </div>
      )}

      {dismissTarget && (
        <DismissModal appt={dismissTarget} onClose={() => setDismissTarget(null)} onConfirm={handleDismiss} />
      )}
    </div>
  );
}

// ── ClientPanel ──────────────────────────────────────────────────────────────
function ClientPanel({ user }) {
  const [activeTab, setActiveTab] = useState("reservar");
  const [selectedServicio, setSelectedServicio] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDia, setSelectedDia] = useState(DIAS[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [modal, setModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [myAppts, setMyAppts] = useState([]);

  useEffect(() => {
    setMyAppts(appointmentsStore.filter(a => a.userId === user.id));
  }, [activeTab]);

  const available = selectedBarber ? getAvailable(selectedBarber.id, selectedDia) : [];

  const handleConfirm = () => {
    const appt = {
      id: Date.now(),
      userId: user.id,
      clienteNum: user.clienteNum,
      nombre: user.nombre,
      barberoId: selectedBarber.id,
      barbero: selectedBarber.nombre,
      dia: selectedDia,
      horario: selectedSlot,
      servicioId: selectedServicio.id,
      servicio: selectedServicio.nombre,
      precio: selectedServicio.precio,
      estado: "confirmado",
    };
    appointmentsStore.push(appt);
    setModal(false);
    setSelectedSlot(null);
    setSuccessMsg(`✓ Turno agendado: ${selectedServicio.icono} ${selectedServicio.nombre} — ${selectedDia} ${selectedSlot} con ${selectedBarber.nombre}`);
    setTimeout(() => setSuccessMsg(""), 7000);
  };

  return (
    <>
      <div className="nav-tabs">
        <button className={`nav-tab ${activeTab === "reservar" ? "active" : ""}`} onClick={() => setActiveTab("reservar")}>Reservar turno</button>
        <button className={`nav-tab ${activeTab === "mis-turnos" ? "active" : ""}`} onClick={() => setActiveTab("mis-turnos")}>Mis turnos</button>
      </div>

      {activeTab === "reservar" && (
        <>
          {successMsg && <div className="success-badge">{successMsg}</div>}

          {/* PASO 1: Servicio */}
          <div className="servicios-section">
            <div className="section-title" style={{ fontSize: 22 }}>1. Elegí un servicio</div>
            <p className="section-sub" style={{ marginBottom: 16 }}>Seleccioná qué querés hacerte hoy</p>
            <div className="servicios-grid">
              {SERVICIOS.map(s => (
                <div
                  key={s.id}
                  className={`servicio-card ${selectedServicio?.id === s.id ? "selected-svc" : ""}`}
                  onClick={() => { setSelectedServicio(s); setSelectedBarber(null); setSelectedSlot(null); }}
                >
                  <div className="svc-icono">{s.icono}</div>
                  <div className="svc-info">
                    <div className="svc-nombre">{s.nombre}</div>
                    <div className="svc-desc">{s.descripcion}</div>
                  </div>
                  <div className="svc-precio">{fmtPrecio(s.precio)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PASO 2: Barbero */}
          {selectedServicio && (
            <>
              <div className="section-title" style={{ fontSize: 22 }}>2. Elegí un barbero</div>
              <p className="section-sub" style={{ marginBottom: 16 }}>¿Con quién querés atenderte?</p>
              <div className="barbers-grid">
                {BARBERS.map(b => (
                  <div
                    key={b.id}
                    className={`barber-card ${selectedBarber?.id === b.id ? "selected" : ""}`}
                    onClick={() => { setSelectedBarber(b); setSelectedSlot(null); }}
                  >
                    <div className="barber-avatar" style={{ background: b.color }}>{b.avatar}</div>
                    <div className="barber-name">{b.nombre}</div>
                    <div className="barber-spec">{b.especialidad}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* PASO 3: Horario */}
          {selectedBarber && (
            <>
              <div className="section-title" style={{ fontSize: 22, marginBottom: 6 }}>3. Elegí día y horario</div>
              <p className="section-sub" style={{ marginBottom: 16 }}>Los horarios tachados ya están ocupados</p>
              <div className="schedule-container">
                <div className="schedule-header">
                  <div className="barber-avatar" style={{ background: selectedBarber.color, width: 40, height: 40, fontSize: 15 }}>{selectedBarber.avatar}</div>
                  <h3>{selectedBarber.nombre}</h3>
                </div>
                <div className="dias-tabs">
                  {DIAS.map(d => (
                    <button key={d} className={`dia-tab ${selectedDia === d ? "active" : ""}`} onClick={() => { setSelectedDia(d); setSelectedSlot(null); }}>{d}</button>
                  ))}
                </div>
                <div className="slots-grid">
                  {HORARIOS.map(h => {
                    const isFree = available.includes(h);
                    return (
                      <div
                        key={h}
                        className={`slot ${isFree ? "available" : "taken"} ${selectedSlot === h ? "selected-slot" : ""}`}
                        onClick={() => isFree && setSelectedSlot(h)}
                      >{h}</div>
                    );
                  })}
                </div>
                <div className="legend">
                  <div className="legend-item"><div className="legend-dot" style={{ background: "rgba(200,169,110,.3)", border: "1.5px solid rgba(200,169,110,.5)" }} /><span>Disponible</span></div>
                  <div className="legend-item"><div className="legend-dot" style={{ background: "rgba(139,58,42,.2)", border: "1.5px solid rgba(139,58,42,.3)" }} /><span>Ocupado</span></div>
                </div>
                {selectedSlot && (
                  <div className="confirm-btn-wrap">
                    <button className="btn-primary" style={{ maxWidth: 320 }} onClick={() => setModal(true)}>
                      Confirmar — {selectedServicio.icono} {selectedServicio.nombre} · {selectedSlot} · {fmtPrecio(selectedServicio.precio)}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {!selectedServicio && (
            <div className="empty-state">
              <div className="empty-state-icon">💈</div>
              <h4>Empezá eligiendo un servicio</h4>
              <p>Seleccioná qué servicio querés para continuar con la reserva</p>
            </div>
          )}
        </>
      )}

      {activeTab === "mis-turnos" && (
        <>
          <div className="section-title">Mis turnos</div>
          <p className="section-sub">Todos tus turnos agendados</p>
          {myAppts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📅</div>
              <h4>Sin turnos aún</h4>
              <p>Cuando agendes un turno aparecerá aquí con todos los detalles.</p>
            </div>
          ) : (
            <div className="appts-list">
              {myAppts.map(a => (
                <div key={a.id} className={`appt-card ${a.estado === "cancelado" ? "cancelado" : ""}`}>
                  <div className="appt-num">{a.clienteNum}</div>
                  <div className="appt-info">
                    <div className="appt-name">{a.nombre}</div>
                    <div className="appt-meta">
                      <div className="appt-tag">📅 <span>{a.dia} — {a.horario}</span></div>
                      <div className="appt-tag">✂ <span>{a.barbero}</span></div>
                      <div className="appt-tag">💈 <span>{a.servicio}</span></div>
                      <span className={`estado-badge estado-${a.estado}`}>{a.estado}</span>
                    </div>
                  </div>
                  <div className="appt-precio">{fmtPrecio(a.precio)}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {modal && (
        <BookingModal
          user={user} barber={selectedBarber} dia={selectedDia}
          horario={selectedSlot} servicio={selectedServicio}
          onClose={() => setModal(false)} onConfirm={handleConfirm}
        />
      )}
    </>
  );
}

// ── AppShell ─────────────────────────────────────────────────────────────────
function AppShell({ user, onLogout }) {
  return (
    <div className="app-shell">
      <div className="topbar">
        <div className="topbar-brand"><span>✂</span> BarberHouse</div>
        <div className="topbar-user">
          {user.role === "admin"
            ? <span className="admin-badge">🛡 Admin</span>
            : <span className="topbar-num">{user.clienteNum}</span>
          }
          <span>{user.nombre}</span>
          <button className="btn-logout" onClick={onLogout}>Salir</button>
        </div>
      </div>
      <div className="main-content">
        {user.role === "admin" ? <AdminPanel /> : <ClientPanel user={user} />}
      </div>
    </div>
  );
}

// ── ROOT ─────────────────────────────────────────────────────────────────────
export default function BarberApp() {
  const [user, setUser] = useState(null);
  return (
    <>
      <style>{css}</style>
      {user ? <AppShell user={user} onLogout={() => setUser(null)} /> : <AuthPage onLogin={setUser} />}
    </>
  );
}
