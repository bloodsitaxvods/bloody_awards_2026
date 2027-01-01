/* =====================================================================
   BLOODY AWARDS 2026 - Núcleo compartido (panel.html y overlay.html)
   Aquí se configura todo lo que comparten los dos archivos.
   ===================================================================== */

/*CONFIG-BEGIN*/
// Proyecto de Firebase exclusivo del evento (separado de tu panel de BLOODSITAX).
// Si databaseURL queda vacío, todo funciona en modo local (solo en este navegador).
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAHgs8nepgnFGDmVBDrtOL37Nhm6m-QEwY",
  authDomain: "bloody-awards-2026.firebaseapp.com",
  databaseURL: "https://bloody-awards-2026-default-rtdb.firebaseio.com",
  projectId: "bloody-awards-2026",
  storageBucket: "bloody-awards-2026.firebasestorage.app",
  messagingSenderId: "998728134500",
  appId: "1:998728134500:web:16142f73416cd035cdd471"
};
// Nodo raíz del evento dentro de la base de datos
const RAIZ = 'bloodyawards2026';
// Canal de Twitch que se escucha para votos, globos, trivia y ruleta
const CANAL_TWITCH = 'bloodsitax';
// Página de GitHub donde se suben imágenes, sonidos y videos
const REPO_SUBIR = 'https://github.com/bloodsitaxvods/bloody_awards_2026/upload/main/';
/*CONFIG-END*/

const PARAMS = new URLSearchParams(location.search);
// ?local=1 -> funciona sin Firebase (panel y overlay en el mismo navegador)
const LOCAL = PARAMS.has('local') || !FIREBASE_CONFIG.databaseURL;
// ?prueba=1 -> sala de ensayo; sin nada -> sala en vivo
const SALA = PARAMS.has('prueba') ? 'ensayo' : 'envivo';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const limpiar = v => v === undefined ? null : JSON.parse(JSON.stringify(v));
const clonar = v => v === undefined || v === null ? null : JSON.parse(JSON.stringify(v));
// Aleatorio criptográfico (justo para sorteos)
function azar(n){ if(n <= 1) return 0; const a = new Uint32Array(1); const lim = Math.floor(0xFFFFFFFF / n) * n; do crypto.getRandomValues(a); while(a[0] >= lim); return a[0] % n; }
function barajar(arr){ const a = arr.slice(); for(let i = a.length - 1; i > 0; i--){ const j = azar(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Normaliza texto del chat: minúsculas, sin acentos, sin signos
function normalizar(t){ return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }

/* ---------- Base de datos: Firebase o local ---------- */
const LocalDB = {
  clave: 'ba26-' + SALA, arbol: {}, subs: [], canal: null, desfase: 0,
  iniciar(){
    try{ this.arbol = JSON.parse(localStorage.getItem(this.clave)) || {}; }catch{ this.arbol = {}; }
    this.canal = new BroadcastChannel(this.clave);
    this.canal.onmessage = e => { this.arbol = e.data.arbol || {}; this.avisar(e.data.ruta); };
  },
  leer(ruta){ return ruta ? ruta.split('/').reduce((o, k) => o == null ? undefined : o[k], this.arbol) : this.arbol; },
  poner(ruta, v){
    const ks = ruta.split('/'); let o = this.arbol;
    for(let i = 0; i < ks.length - 1; i++){ if(typeof o[ks[i]] !== 'object' || o[ks[i]] === null) o[ks[i]] = {}; o = o[ks[i]]; }
    if(v === null) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = v;
  },
  guardar(ruta){ try{ localStorage.setItem(this.clave, JSON.stringify(this.arbol)); }catch{} this.canal.postMessage({ ruta, arbol: this.arbol }); this.avisar(ruta); },
  avisar(ruta){ for(const s of this.subs.slice()) if(!ruta || s.ruta === ruta || s.ruta.startsWith(ruta + '/') || ruta.startsWith(s.ruta + '/')) s.cb(clonar(this.leer(s.ruta))); },
  on(ruta, cb){ const s = { ruta, cb }; this.subs.push(s); setTimeout(() => cb(clonar(this.leer(ruta))), 0); return () => { this.subs = this.subs.filter(x => x !== s); }; },
  once(ruta){ return Promise.resolve(clonar(this.leer(ruta))); },
  set(ruta, v){ this.poner(ruta, limpiar(v)); this.guardar(ruta); return Promise.resolve(); },
  update(ruta, obj){ for(const k in obj) this.poner(ruta ? ruta + '/' + k : k, limpiar(obj[k])); this.guardar(ruta); return Promise.resolve(); },
  // Escribe solo si está vacío; responde true a quien llegó primero
  tomar(ruta, v){ if(this.leer(ruta) != null) return Promise.resolve(false); return this.set(ruta, v).then(() => true); },
  conexion(cb){ cb(true); },
  ahora(){ return Date.now(); }
};
const FireDB = {
  db: null, base: null, desfase: 0,
  iniciar(){
    if(!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    this.db = firebase.database();
    this.base = this.db.ref(RAIZ + '/' + SALA);
    this.db.ref('.info/serverTimeOffset').on('value', s => { this.desfase = s.val() || 0; });
  },
  ref(ruta){ return ruta ? this.base.child(ruta) : this.base; },
  on(ruta, cb, err){ const r = this.ref(ruta); const h = s => cb(s.val()); r.on('value', h, e => { console.warn('Firebase', ruta, e.message); if(err) err(e); }); return () => r.off('value', h); },
  once(ruta){ return this.ref(ruta).once('value').then(s => s.val()); },
  set(ruta, v){ return this.ref(ruta).set(limpiar(v)); },
  update(ruta, obj){ const o = {}; for(const k in obj) o[k] = limpiar(obj[k]); return this.ref(ruta).update(o); },
  tomar(ruta, v){ return this.ref(ruta).transaction(x => x == null ? v : undefined).then(r => r.committed); },
  conexion(cb){ this.db.ref('.info/connected').on('value', s => cb(!!s.val())); },
  ahora(){ return Date.now() + this.desfase; }
};
const DB = LOCAL ? LocalDB : FireDB;
