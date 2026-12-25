'use strict';

// =============================================================================
// 1. BUILT-IN CRISP 5:4 PRODUCT ARTWORK (OPTIMIZED FOR 2-COLUMN MOBILE CARDS)
// =============================================================================
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Minimalist Studio Product Artwork — Zero Inner Text Clutter!
function makeProductSvg(title, badge, bg1, bg2, iconPath) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 375">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="44%" r="48%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="500" height="375" fill="url(#g)"/>
      <circle cx="250" cy="165" r="165" fill="url(#glow)"/>
      <rect x="166" y="76" width="168" height="168" rx="44" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.24)" stroke-width="1.8"/>
      <g transform="translate(190,100) scale(5)" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${iconPath}
      </g>
    </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Crisp ISO/IEC 15417 Code 128-B Scannable SVG Barcode for Physical Package Sticker
const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
  '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
  '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
  '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
  '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
  '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
  '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
  '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
  '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
  '114131','311141','411131','211412','211214','211232','2331112'
];

function makeBarcodeSvg(codeStr) {
  const raw = String(codeStr || 'ID-0001').replace(/[^\x20-\x7E]/g, '').trim() || 'ID-0001';
  const codes = [104];
  let checksum = 104;
  for (let i = 0; i < raw.length; i++) {
    const val = raw.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103, 106);

  const unit = 2;
  let x = 10 * unit;
  let bars = '';
  for (const code of codes) {
    const pat = CODE128_PATTERNS[code];
    for (let j = 0; j < pat.length; j++) {
      const w = Number(pat[j]) * unit;
      if (j % 2 === 0) {
        bars += `<rect x="${x}" y="3" width="${w}" height="40" fill="#000000"/>`;
      }
      x += w;
    }
  }
  const totalWidth = x + 10 * unit;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} 46" class="w-full h-12" shape-rendering="crispEdges"><rect width="${totalWidth}" height="46" fill="#FFFFFF"/>${bars}</svg>`;
}

const DEFAULT_IMAGES = {
  iphone: makeProductSvg('IPHONE 16 PRO MAX', 'OFFICIAL • 256GB', '#1E1B4B', '#4338CA',
    '<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M10 5h4"/><circle cx="12" cy="18" r="1"/>'),
  s24: makeProductSvg('GALAXY S24 ULTRA', 'TITANIUM • 512GB', '#0F172A', '#1E3A8A',
    '<rect width="12" height="20" x="6" y="2" rx="2"/><path d="M12 18h.01"/><path d="M9 5h6"/>'),
  amazon_box: makeProductSvg('KURD BID TECH BUNDLE', 'PREMIUM TECH EDITION', '#6D28D9', '#3B0764',
    '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'),
  airpods: makeProductSvg('AIRPODS PRO 2 USB-C', 'APPLE ORIGINAL', '#111827', '#374151',
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>'),
  ps5: makeProductSvg('PS5 SLIM 1TB BUNDLE', 'SONY GAMING', '#1D4ED8', '#1E1B4B',
    '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="4"/>'),
  airfryer: makeProductSvg('NINJA DUALZONE 8QT', 'HOME & KITCHEN', '#047857', '#064E3B',
    '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" x2="18" y1="17" y2="17"/>'),
  dyson: makeProductSvg('DYSON V15 DETECT', 'LASER CORDLESS', '#7C2D12', '#431407',
    '<path d="M12 2v12"/><circle cx="12" cy="18" r="4"/><path d="M8 6h8"/>'),
  watch: makeProductSvg('APPLE WATCH ULTRA 2', 'TITANIUM 49MM', '#B45309', '#78350F',
    '<circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/>'),
  anker: makeProductSvg('ANKER 737 140W 24K', 'FAST POWER BANK', '#0E7490', '#164E63',
    '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><polygon points="11 9 8 13 11 13 9 16 13 12 10 12 11 9"/>'),
  computers: makeProductSvg('LAPTOP & PC', 'COMPUTERS', '#1E293B', '#0F172A',
    '<rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/>'),
  appliances: makeProductSvg('HOME APPLIANCES', 'SMART TV & AC', '#0F766E', '#115E59',
    '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'),
  beauty: makeProductSvg('BEAUTY & PERFUME', 'ORIGINAL CARE', '#9D174D', '#831843',
    '<path d="M9 3h6v4H9z"/><rect width="12" height="14" x="6" y="7" rx="3"/><circle cx="12" cy="14" r="2"/>'),
  fashion: makeProductSvg('FASHION & SHOES', 'APPAREL', '#4338CA', '#312E81',
    '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>'),
  tools: makeProductSvg('AUTO & TOOLS', 'GARAGE GEAR', '#334155', '#1E293B',
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  kids: makeProductSvg('KIDS & TOYS', 'FAMILY FUN', '#D97706', '#B45309',
    '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/>'),
  sports: makeProductSvg('SPORTS & OUTDOOR', 'FITNESS', '#0284C7', '#0369A1',
    '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>')
};

// =============================================================================
// 2. STATE & PERSISTENCE (SEQUENTIAL PRODUCT IDs + 1,000 IQD MIN INCREMENT)
// =============================================================================
const KB_CFG = (typeof window !== 'undefined' && window.KURDBID_CONFIG) || {};
const STORAGE_KEY = 'kurd_bid_pro_v1';
const DEFAULT_ADMIN_ID_HASH = '3a0cca5dbcdae0629b0ad58c2ea5e520ceeaf85cd045249c6ef241f54b52aecb';
const DEFAULT_ADMIN_HASH = 'c344cc5e53cc42e39454263758bedfbc4c41a5d5f2ac834eab0cf03ee4ef2e5d';
const DEFAULT_SETTINGS_LOCK_HASH = '13e52c15d8d8f0463c23b21e4d09a83657d2da0ddce6871e4933eccd2fe9e383';
const LEGACY_WEAK_HASH = '59cc45914394f0808da1a18756c239282cd6ae79cb0d9cb2ed623923cd057c8a';
const LEGACY_ADMIN_HASHES = [
  LEGACY_WEAK_HASH,
  '8a121305436a7c4eb12d110e139c49736361da1b48a2f685ac2298a5c327beda'
];

const SUPABASE_URL = KB_CFG.supabaseUrl || 'https://bjvccvfbyvumypgvlnre.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = KB_CFG.supabasePublishableKey || 'sb_publishable_tatDHFrT1zeX4OpTlzUmZQ_D09hHpPv';
const DEFAULT_EMAILJS_PUBLIC_KEY = '';
const DEFAULT_EMAILJS_SERVICE_ID = '';
const DEFAULT_EMAILJS_TEMPLATE_ID = '';
const DEFAULT_GOOGLE_CLIENT_ID = KB_CFG.googleClientId || '169489254049-90p3vd75h7bj5nm31f82vhrdgfqr8lp8.apps.googleusercontent.com';
const DEFAULT_GOOGLE_SCRIPT_URL = KB_CFG.googleScriptUrl || 'https://script.google.com/macros/s/AKfycbyMWQfsnKj6fZhF7h6PzyFxshk0Ayyk6JwBLfQo6HZOu8H2u7BNG7kv5EEmTOSbMaz5xg/exec';
const supabaseClient = (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    })
  : null;

// Pure-JS SHA-256 (works synchronously across HTTP, HTTPS, file://, iOS & Android WebViews)
function sha256Hex(ascii) {
  const utf8 = unescape(encodeURIComponent(String(ascii)));
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const l = utf8.length * 8;
  const words = [];
  for (let i = 0; i < utf8.length; i++) {
    words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
  }
  words[l >> 5] |= 0x80 << (24 - (l % 32));
  words[(((l + 64) >> 9) << 4) + 15] = l;
  const W = new Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  for (let i = 0; i < words.length; i += 16) {
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      if (t < 16) W[t] = words[i + t] | 0;
      else {
        const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

function hashAdminId(secretId) {
  return sha256Hex('amz_id_salt_v1:' + String(secretId || ''));
}

function verifyAdminId(enteredId) {
  const targetIdHash = (state.settings && state.settings.adminIdHash) || DEFAULT_ADMIN_ID_HASH;
  return hashAdminId(enteredId) === targetIdHash;
}

function hashAdminSecret(secret) {
  return sha256Hex('amz_salt_v1:' + String(secret || ''));
}

function hashUserPassword(pass) {
  return sha256Hex('amz_usr_salt_v1:' + String(pass || ''));
}

function setLocalUserPassword(u, plainPass) {
  if (!u || !plainPass) return;
  u.passwordHash = hashUserPassword(plainPass);
  delete u.password;
}

function matchesLocalUserPassword(u, plainPass) {
  if (!u || !plainPass) return false;
  if (u.passwordHash) return u.passwordHash === hashUserPassword(plainPass);
  if (u.password) return u.password === plainPass;
  return false;
}

function hashSettingsLock(secret) {
  return sha256Hex('amz_cfg_lock_v1:' + String(secret || ''));
}

function verifySettingsLock(entered) {
  const target = (state.settings && state.settings.settingsLockHash) || DEFAULT_SETTINGS_LOCK_HASH;
  return hashSettingsLock(entered) === target;
}

function verifyAdminSecret(entered) {
  const targetHash = (state.settings && state.settings.adminPassHash) || DEFAULT_ADMIN_HASH;
  return hashAdminSecret(entered) === targetHash;
}

function createSeedState() {
  const now = Date.now();
  const MIN = 60 * 1000;
  return {
    lang: 'ku_ba',
    darkMode: false,
    lightDefaultV63: true,
    soundEnabled: true,
    systemNotifs: true,
    nextProductNum: 10,
    settings: {
      currency: KB_CFG.defaultCurrency || 'IQD',
      localDeliveryFee: Number(KB_CFG.defaultLocalDeliveryFee ?? 3000),
      deliveryFee: Number(KB_CFG.defaultOtherDeliveryFee ?? 5000),
      adminIdHash: DEFAULT_ADMIN_ID_HASH,
      adminPassHash: DEFAULT_ADMIN_HASH,
      settingsLockHash: DEFAULT_SETTINGS_LOCK_HASH,
      adminCloudToken: '',
      antiSnipe: true,
      emailjsPublicKey: DEFAULT_EMAILJS_PUBLIC_KEY,
      emailjsServiceId: DEFAULT_EMAILJS_SERVICE_ID,
      emailjsTemplateId: DEFAULT_EMAILJS_TEMPLATE_ID,
      googleClientId: DEFAULT_GOOGLE_CLIENT_ID,
      googleScriptUrl: DEFAULT_GOOGLE_SCRIPT_URL
    },
    currentUserId: null,
    guestMode: false,
    users: [
      {
        id: 'usr_owner',
        name: 'ئەدمین کورد بید',
        phone: '',
        passwordHash: DEFAULT_ADMIN_HASH,
        city: 'Duhok',
        address: 'دهۆک — جادا بارزان',
        role: 'admin',
        suspended: false,
        wishlist: [],
        alarms: [],
        createdAt: now - 86400000 * 15
      },
      {
        id: 'usr_1',
        name: 'کاروان دهۆکی',
        phone: '7501234567',
        passwordHash: hashUserPassword('123456'),
        city: 'Duhok',
        address: 'دهۆک — تاخێ ماڵتا، جادا سەرەکی',
        role: 'bidder',
        suspended: false,
        wishlist: ['auc_1', 'auc_2'],
        alarms: ['auc_7'],
        createdAt: now - 86400000 * 6
      },
      {
        id: 'usr_2',
        name: 'شێرزاد زاخۆیی',
        phone: '7519876543',
        passwordHash: hashUserPassword('123456'),
        city: 'Zakho',
        address: 'زاخۆ — سەنتەرێ باژێڕی',
        role: 'bidder',
        suspended: false,
        wishlist: [],
        alarms: [],
        createdAt: now - 86400000 * 4
      },
      {
        id: 'usr_3',
        name: 'ئاراس هەولێری',
        phone: '7504448899',
        passwordHash: hashUserPassword('123456'),
        city: 'Erbil',
        address: 'هەولێر — گەڕەکا بەختیاری',
        role: 'bidder',
        suspended: false,
        wishlist: [],
        alarms: [],
        createdAt: now - 86400000 * 2
      }
    ],
    auctions: [
      {
        id: 'auc_1',
        code: 'ID-0001',
        title: 'بۆکسێ کورد بید پرۆ — Kurd Bid Tech Bundle Box',
        category: 'amazon_box',
        condition: 'new',
        description: 'بۆکسێ فەرمی یێ کورد بید پڕ ژ کەلوپەلێن ئەلکترۆنی یێن نووی (سەماعە، پاوەربانک، کێبل و ئێکسسوارێن ئۆریجیناڵ). پشکنین ل بەر دەرگەهی پێش پارەدانا کاش.',
        image: DEFAULT_IMAGES.amazon_box,
        retailPrice: 160000,
        buyNowPrice: 0,
        startPrice: 25000,
        currentBid: 54000,
        minStep: 1000,
        watchers: 38,
        startsAt: now - 60 * MIN,
        endsAt: now + 19 * MIN,
        createdAt: now - 90 * MIN,
        bids: [
          { id: 'b1', userId: 'usr_3', userName: 'ئاراس هەولێری', amount: 51000, time: now - 24 * MIN },
          { id: 'b2', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 53000, time: now - 11 * MIN },
          { id: 'b3', userId: 'usr_2', userName: 'شێرزاد زاخۆیی', amount: 54000, time: now - 3 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_2',
        code: 'ID-0002',
        title: 'Apple AirPods Pro 2 (USB-C) — ئۆریجیناڵ',
        category: 'electronics',
        condition: 'new',
        description: 'سەماعا ئەپڵ ئێرپۆدز پرۆ ٢ ب دەرچوونا USB-C و سیستەمێ کەمکرنا دەنگێ دەوروبەر (ANC). نووی و مۆهرکری ژ شەریکێ.',
        image: DEFAULT_IMAGES.airpods,
        retailPrice: 340000,
        buyNowPrice: 0,
        startPrice: 100000,
        currentBid: 162000,
        minStep: 1000,
        watchers: 52,
        startsAt: now - 50 * MIN,
        endsAt: now + 48 * MIN,
        createdAt: now - 80 * MIN,
        bids: [
          { id: 'b4', userId: 'usr_3', userName: 'ئاراس هەولێری', amount: 159000, time: now - 25 * MIN },
          { id: 'b5', userId: 'usr_2', userName: 'شێرزاد زاخۆیی', amount: 161000, time: now - 9 * MIN },
          { id: 'b6', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 162000, time: now - 2 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_3',
        code: 'ID-0003',
        title: 'PlayStation 5 (PS5) Slim 1TB + DualSense',
        category: 'gaming',
        condition: 'open_box',
        description: 'ئامێرێ پلەیستەیشن ٥ سلێم ١ تێرابایت دگەل دەستێ ئۆریجیناڵ. بۆکس ڤەکرییە بۆ پشکنینێ، وەکی نووی بێ چ شوخت.',
        image: DEFAULT_IMAGES.ps5,
        retailPrice: 720000,
        buyNowPrice: 0,
        startPrice: 300000,
        currentBid: 421000,
        minStep: 1000,
        watchers: 67,
        startsAt: now - 35 * MIN,
        endsAt: now + 8 * MIN,
        createdAt: now - 70 * MIN,
        bids: [
          { id: 'b7', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 418000, time: now - 18 * MIN },
          { id: 'b8', userId: 'usr_3', userName: 'ئاراس هەولێری', amount: 420000, time: now - 12 * MIN },
          { id: 'b9', userId: 'usr_2', userName: 'شێرزاد زاخۆیی', amount: 421000, time: now - 6 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_4',
        code: 'ID-0004',
        title: 'Samsung Galaxy S24 Ultra 512GB Titanium',
        category: 'phones',
        condition: 'new',
        description: 'مۆبایلا سامسۆنگ گالاکسی S24 ئۆلترا ٥١٢ گێگابایت نووی ب گەرەنتیا فەرمی یا شەریکێ.',
        image: DEFAULT_IMAGES.s24,
        retailPrice: 1550000,
        buyNowPrice: 0,
        startPrice: 700000,
        currentBid: 892000,
        minStep: 1000,
        watchers: 84,
        startsAt: now - 40 * MIN,
        endsAt: now + 165 * MIN,
        createdAt: now - 65 * MIN,
        bids: [
          { id: 'b10', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 890000, time: now - 14 * MIN },
          { id: 'b11', userId: 'usr_3', userName: 'ئاراس هەولێری', amount: 892000, time: now - 7 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_5',
        code: 'ID-0005',
        title: 'Ninja Foodi DualZone Air Fryer 8QT — دوو حەوز',
        category: 'home',
        condition: 'open_box',
        description: 'ئێرفرایەرا نینجا ب دوو سەبەتەیێن جودا و قەبارێ مەزن 8QT. بکارهاتی (بۆکس ڤەکری) ب ڕەوشا زۆر پاقژ و ١٠٠٪ پشکنینکری.',
        image: DEFAULT_IMAGES.airfryer,
        retailPrice: 240000,
        buyNowPrice: 0,
        startPrice: 65000,
        currentBid: 78000,
        minStep: 1000,
        watchers: 23,
        startsAt: now - 20 * MIN,
        endsAt: now + 210 * MIN,
        createdAt: now - 40 * MIN,
        bids: [
          { id: 'b12', userId: 'usr_2', userName: 'شێرزاد زاخۆیی', amount: 77000, time: now - 15 * MIN },
          { id: 'b13', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 78000, time: now - 8 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_6',
        code: 'ID-0006',
        title: 'Dyson V15 Detect Cordless Vacuum — دایسۆن لێزەر',
        category: 'home',
        condition: 'used',
        description: 'گسکا کارەبایی یا بێ وایەر دایسۆن V15 ب تەکنەلۆجیا لێزەرێ و شاشا LCD. بکارهاتی ب ڕەوشا نایاب و تاقیکری.',
        image: DEFAULT_IMAGES.dyson,
        retailPrice: 820000,
        buyNowPrice: 0,
        startPrice: 220000,
        currentBid: 285000,
        minStep: 1000,
        watchers: 29,
        startsAt: now - 25 * MIN,
        endsAt: now + 290 * MIN,
        createdAt: now - 35 * MIN,
        bids: [
          { id: 'b14', userId: 'usr_3', userName: 'ئاراس هەولێری', amount: 284000, time: now - 20 * MIN },
          { id: 'b15', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 285000, time: now - 12 * MIN }
        ],
        autoBids: {}
      },
      {
        id: 'auc_7',
        code: 'ID-0007',
        title: 'iPhone 16 Pro Max 256GB — Desert Titanium',
        category: 'phones',
        condition: 'new',
        description: 'ئایفۆن ١٦ پرۆ ماکس ٢٥٦ گێگابایت نووی ب گەرەنتیا فەرمی یا شەریکێ. ئاگەهدارکرنێ چالاک بکە دا دەستپێکا مەزادێ ژ دەست نەدەی!',
        image: DEFAULT_IMAGES.iphone,
        retailPrice: 1850000,
        buyNowPrice: 0,
        startPrice: 850000,
        currentBid: 850000,
        minStep: 1000,
        watchers: 96,
        startsAt: now + 35 * MIN,
        endsAt: now + 185 * MIN,
        createdAt: now - 25 * MIN,
        bids: [],
        autoBids: {}
      },
      {
        id: 'auc_8',
        code: 'ID-0008',
        title: 'Apple Watch Ultra 2 Titanium 49mm',
        category: 'watches',
        condition: 'open_box',
        description: 'دەمژمێرا ئەپڵ ئۆلترا ٢ تیتانیۆم 49mm بۆکس ڤەکری. مەزادا تایبەت ب زوویی دێ دەستپێکەت.',
        image: DEFAULT_IMAGES.watch,
        retailPrice: 1150000,
        buyNowPrice: 0,
        startPrice: 480000,
        currentBid: 480000,
        minStep: 1000,
        watchers: 44,
        startsAt: now + 90 * MIN,
        endsAt: now + 240 * MIN,
        createdAt: now - 15 * MIN,
        bids: [],
        autoBids: {}
      },
      {
        id: 'auc_9',
        code: 'ID-0009',
        title: 'Anker 737 Power Bank 24,000mAh 140W',
        category: 'electronics',
        condition: 'new',
        description: 'پاوەربانکا ئانکەر ب هێزا ١٤٠ وات و شاشا دیجیتاڵ بۆ شەحنکرنا لاپتۆپ و مۆبایلان.',
        image: DEFAULT_IMAGES.anker,
        retailPrice: 185000,
        buyNowPrice: 0,
        startPrice: 50000,
        currentBid: 95000,
        minStep: 1000,
        watchers: 31,
        startsAt: now - 240 * MIN,
        endsAt: now - 18 * MIN,
        createdAt: now - 280 * MIN,
        bids: [
          { id: 'b16', userId: 'usr_2', userName: 'شێرزاد زاخۆیی', amount: 94000, time: now - 40 * MIN },
          { id: 'b17', userId: 'usr_1', userName: 'کاروان دهۆکی', amount: 95000, time: now - 25 * MIN }
        ],
        autoBids: {}
      }
    ],
    orders: [
      {
        id: 'ORD-1001',
        auctionId: 'auc_9',
        auctionCode: 'ID-0009',
        auctionTitle: 'Anker 737 Power Bank 24,000mAh 140W',
        winnerId: 'usr_1',
        winnerName: 'کاروان دهۆکی',
        winnerPhone: '7501234567',
        city: 'Duhok',
        address: 'دهۆک — تاخێ ماڵتا، جادا سەرەکی',
        notes: 'پشتی دەمژمێر ٥ ئێڤاری پەیوەندیێ بکەن',
        itemAmount: 95000,
        deliveryFee: 5000,
        totalCash: 100000,
        status: 'confirmed',
        createdAt: now - 12 * MIN
      }
    ],
    notifications: [
      {
        id: 'ntf_1',
        userId: 'usr_1',
        icon: 'outbid',
        text: 'شێرزاد زاخۆیی ل سەر بۆکسێ کورد بید پرۆ (ID-0001) زێدەتر کر: 54,000 د.ع',
        auctionId: 'auc_1',
        read: false,
        time: now - 3 * MIN
      },
      {
        id: 'ntf_2',
        userId: 'usr_1',
        icon: 'win',
        text: 'داخازا گەهاندنا کاش بۆ Anker 737 (ID-0009) هاتە پشتڕاستکرن!',
        auctionId: 'auc_9',
        read: false,
        time: now - 12 * MIN
      }
    ],
    supportThreads: {}
  };
}

const DELIVERY_FEE_PACK_BASE = 1000000000000;

function encodeDeliveryFees(localFee, otherFee) {
  const loc = Math.min(999999, Math.max(0, Math.round(Number(localFee) || 0)));
  const oth = Math.min(999999, Math.max(0, Math.round(Number(otherFee) || 0)));
  if (loc === oth) return oth;
  return DELIVERY_FEE_PACK_BASE + (loc * 1000000) + oth;
}

function decodeDeliveryFees(raw) {
  const n = Number(raw || 0);
  if (n >= DELIVERY_FEE_PACK_BASE) {
    const rem = n - DELIVERY_FEE_PACK_BASE;
    return { localFee: Math.floor(rem / 1000000), otherFee: rem % 1000000 };
  }
  const clean = Math.max(0, Math.round(n));
  return { localFee: clean, otherFee: clean };
}

function parseRawImageField(raw) {
  if (Array.isArray(raw)) {
    return raw.map(x => String(x || '').trim()).filter(Boolean).slice(0, 5);
  }
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (!s) return [];
    if (s.startsWith('[')) {
      try {
        const arr = JSON.parse(s);
        if (Array.isArray(arr)) {
          return arr.map(x => String(x || '').trim()).filter(Boolean).slice(0, 5);
        }
      } catch (e) {}
    }
    return [s];
  }
  return [];
}

function getAuctionImages(a) {
  if (!a) return [DEFAULT_IMAGES.amazon_box];
  const list = (Array.isArray(a.images) && a.images.length > 0)
    ? a.images.map(x => String(x || '').trim()).filter(Boolean)
    : parseRawImageField(a.image);
  return list.length > 0 ? list.slice(0, 5) : [DEFAULT_IMAGES.amazon_box];
}

function serializeAuctionImages(imgs) {
  const clean = (Array.isArray(imgs) ? imgs : []).map(x => String(x || '').trim()).filter(Boolean).slice(0, 5);
  if (clean.length === 0) return '';
  if (clean.length === 1) return clean[0];
  return JSON.stringify(clean);
}

let state = loadState();
let activeTab = 'home';
let homeCategory = 'all';
let myBidsFilter = 'all';
let savedSubTab = 'wishlist';
let adminSubTab = 'auctions';
const REVENUE_YEARS = [2027, 2028, 2029, 2030, 2031, 2032];
const KURDBID_CITY_OPTIONS = [
  { value: 'Duhok', label: 'دهۆک — Duhok' },
  { value: 'Zakho', label: 'زاخۆ — Zakho' },
  { value: 'Erbil', label: 'هەولێر — Erbil' },
  { value: 'Sulaymaniyah', label: 'سلێمانی — Sulaymaniyah' },
  { value: 'Akre', label: 'ئاکرێ — Akre' },
  { value: 'Amedi', label: 'ئامێدی — Amedi' },
  { value: 'Semel', label: 'سێمێل — Semel' },
  { value: 'Kirkuk', label: 'کەرکووک — Kirkuk' },
  { value: 'Mosul', label: 'موسڵ — Mosul' },
  { value: 'Baghdad', label: 'بەغدا — Baghdad' }
];
let adminRevFilter = 'all'; // 'all' | 'delivered'
let adminRevYear = REVENUE_YEARS.includes(new Date().getFullYear()) ? new Date().getFullYear() : REVENUE_YEARS[0];
let adminRevMonth = REVENUE_YEARS.includes(new Date().getFullYear()) ? (new Date().getMonth() + 1) : 1; // 1..12 or 0 for all 12 months
let selectedAdminSupportUid = null;
let openDetailAuctionId = null;
let lastRenderedDetailSig = '';
let detailGalleryIdx = 0;
let detailTouchStartX = 0;
let zoomGalleryImages = [];
let zoomGalleryIdx = 0;
let zoomScaled = false;
let zoomTouchStartX = 0;
let handlingPopState = false;
let deepLinkHandled = false;
let authMode = 'login';
let pendingOtp = null;
let pendingGoogleProfile = null;
let otpResendTimer = null;
let draftImage = '';
let draftImages = [];
let soundSynth = null;
let adminSessionUnlocked = false;
let adminSettingsUnlocked = false;
let adminFinanceUnlocked = false;
let settingsLockFailCount = 0;
let settingsLockUntil = 0;
let activeAdminHash = '';
let cloudDbReady = false;
let realtimeChannel = null;
let logoTapCount = 0;
let logoTapTimer = null;
let deferredInstallPrompt = null;
let heroSlideIndex = 0;
let heroTrackPos = 1;
let heroBuiltSig = '';
let heroSlideTimer = null;
let heroResetTimer = null;
let lastHomeGridSig = '';
const modalCloseTimers = {};
const popoverCloseTimers = {};
const triggeredAlarms = new Set();
const seenCloudNotifIds = new Set((state.notifications || []).map(n => n.id));

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.auctions)) {
      return createSeedState();
    }
    const rawSettings = parsed.settings || {};
    const hadHash = Boolean(rawSettings.adminPassHash);
    const hadPlain = Boolean(rawSettings.adminPassword);
    parsed.settings = Object.assign({
      currency: KB_CFG.defaultCurrency || 'IQD',
      localDeliveryFee: Number(KB_CFG.defaultLocalDeliveryFee ?? 3000),
      deliveryFee: Number(KB_CFG.defaultOtherDeliveryFee ?? 5000),
      adminIdHash: DEFAULT_ADMIN_ID_HASH,
      adminPassHash: DEFAULT_ADMIN_HASH,
      settingsLockHash: DEFAULT_SETTINGS_LOCK_HASH,
      adminCloudToken: '',
      antiSnipe: true,
      emailjsPublicKey: DEFAULT_EMAILJS_PUBLIC_KEY,
      emailjsServiceId: DEFAULT_EMAILJS_SERVICE_ID,
      emailjsTemplateId: DEFAULT_EMAILJS_TEMPLATE_ID,
      googleClientId: DEFAULT_GOOGLE_CLIENT_ID,
      googleScriptUrl: DEFAULT_GOOGLE_SCRIPT_URL
    }, rawSettings);
    if (Number(parsed.settings.deliveryFee) >= DELIVERY_FEE_PACK_BASE) {
      const dec = decodeDeliveryFees(parsed.settings.deliveryFee);
      parsed.settings.localDeliveryFee = dec.localFee;
      parsed.settings.deliveryFee = dec.otherFee;
    } else if (rawSettings.localDeliveryFee === undefined) {
      parsed.settings.localDeliveryFee = parsed.settings.currency === 'USD'
        ? Math.min(Number(parsed.settings.deliveryFee || 3), 3)
        : Math.min(Number(parsed.settings.deliveryFee || 5000), 3000);
    }
    if (parsed.systemNotifs === undefined) parsed.systemNotifs = true;
    if (!parsed.settings.googleClientId && DEFAULT_GOOGLE_CLIENT_ID) {
      parsed.settings.googleClientId = DEFAULT_GOOGLE_CLIENT_ID;
    }
    if (!parsed.settings.googleScriptUrl && DEFAULT_GOOGLE_SCRIPT_URL) {
      parsed.settings.googleScriptUrl = DEFAULT_GOOGLE_SCRIPT_URL;
    }
    if (!parsed.settings.adminIdHash) {
      parsed.settings.adminIdHash = DEFAULT_ADMIN_ID_HASH;
    }
    if (!parsed.settings.settingsLockHash) {
      parsed.settings.settingsLockHash = DEFAULT_SETTINGS_LOCK_HASH;
    }
    if (hadPlain) {
      const legacyHash = hashAdminSecret(rawSettings.adminPassword);
      if (!hadHash) {
        parsed.settings.adminPassHash = LEGACY_ADMIN_HASHES.includes(legacyHash) ? DEFAULT_ADMIN_HASH : legacyHash;
      }
      delete parsed.settings.adminPassword;
    }
    if (LEGACY_ADMIN_HASHES.includes(parsed.settings.adminPassHash)) {
      parsed.settings.adminPassHash = DEFAULT_ADMIN_HASH;
    }
    const ownerAcc = parsed.users.find(u => u.role === 'admin');
    if (ownerAcc) {
      ownerAcc.phone = '';
      delete ownerAcc.password;
      ownerAcc.passwordHash = parsed.settings.adminPassHash;
    }
    let migratedPlainUserPass = false;
    parsed.users.forEach(u => {
      if (u && u.role !== 'admin' && u.password) {
        u.passwordHash = hashUserPassword(u.password);
        delete u.password;
        migratedPlainUserPass = true;
      }
    });
    if (hadPlain || migratedPlainUserPass) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (e) {}
    }
    if (!Array.isArray(parsed.orders)) parsed.orders = [];
    if (!Array.isArray(parsed.notifications)) parsed.notifications = [];
    if (!parsed.supportThreads || typeof parsed.supportThreads !== 'object') parsed.supportThreads = {};
    delete parsed.supportThreads.guest_session;
    if (!parsed.nextProductNum) parsed.nextProductNum = parsed.auctions.length + 1;
    const seedImageById = {
      auc_1: DEFAULT_IMAGES.amazon_box,
      auc_2: DEFAULT_IMAGES.airpods,
      auc_3: DEFAULT_IMAGES.ps5,
      auc_4: DEFAULT_IMAGES.s24,
      auc_5: DEFAULT_IMAGES.airfryer,
      auc_6: DEFAULT_IMAGES.dyson,
      auc_7: DEFAULT_IMAGES.iphone,
      auc_8: DEFAULT_IMAGES.watch,
      auc_9: DEFAULT_IMAGES.anker
    };
    parsed.auctions.forEach((a, idx) => {
      a.buyNowPrice = 0;
      a.autoBids = {};
      if (!a.code) a.code = 'ID-' + String(idx + 1).padStart(4, '0');
      if (a.condition === 'sealed') a.condition = 'new';
      if (a.description && /\u{1F514}/u.test(a.description)) {
        a.description = a.description.replace(/\s*\(\u{1F514}\)\s*/gu, ' ');
      }
      if (seedImageById[a.id] && (!a.image || String(a.image).startsWith('data:image/svg+xml'))) {
        a.image = seedImageById[a.id];
      }
      const parsedImgs = Array.isArray(a.images) && a.images.length > 0
        ? a.images.filter(Boolean).slice(0, 5)
        : parseRawImageField(a.image);
      a.images = parsedImgs.length > 0 ? parsedImgs : [seedImageById[a.id] || DEFAULT_IMAGES.amazon_box];
      a.image = a.images[0];
      a.bids = normalizeBidsList(a.bids);
    });
    if (!parsed.lightDefaultV63) {
      parsed.darkMode = false;
      parsed.lightDefaultV63 = true;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (e) {}
    } else if (parsed.darkMode === undefined) {
      parsed.darkMode = false;
    }
    if (!window.KURDBID_I18N[parsed.lang]) parsed.lang = 'ku_ba';
    return parsed;
  } catch (e) {
    return createSeedState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    showToast('Storage quota full', 'error');
  }
}

// =============================================================================
// 3. HELPERS (i18n, Phone, Money, +1,000 IQD Step Rule, Conditions, Rivalry)
// =============================================================================
function t(key) {
  const dict = (window.KURDBID_I18N && window.KURDBID_I18N[state.lang]) || window.KURDBID_I18N.ku_ba;
  return dict[key] !== undefined ? dict[key] : (window.KURDBID_I18N.ku_ba[key] || key);
}

function normalizeDigits(str) {
  const ar = '٠١٢٣٤٥٦٧٨٩';
  const fa = '۰۱۲۳۴۵۶۷۸۹';
  return String(str == null ? '' : str)
    .replace(/[٠-٩]/g, d => String(ar.indexOf(d)))
    .replace(/[۰-۹]/g, d => String(fa.indexOf(d)));
}

function stripIraqPhone(raw) {
  let d = normalizeDigits(raw).replace(/\D/g, '');
  if (d.startsWith('00964')) d = d.slice(5);
  else if (d.startsWith('964')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  return d.slice(0, 10);
}

function formatIraqPhone(raw) {
  const d = stripIraqPhone(raw);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)} ${d.slice(3)}`;
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 10)}`;
}

function cleanIraqPhoneInput(el) {
  if (el) el.value = formatIraqPhone(el.value);
}

function isValidIraqPhone(raw) {
  return /^7\d{9}$/.test(stripIraqPhone(raw));
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  if (state.settings.currency === 'USD') {
    return `$${num.toLocaleString('en-US')}`;
  }
  const unit = state.lang === 'en' ? ' IQD' : ' د.ع';
  return `${Math.round(num).toLocaleString('en-US')}${unit}`;
}

function getDeliveryFeeForCity(city) {
  const isDuhok = String(city || 'Duhok').trim().toLowerCase() === 'duhok';
  if (isDuhok) {
    return Math.max(0, Number(state.settings.localDeliveryFee ?? state.settings.deliveryFee ?? 0));
  }
  return Math.max(0, Number(state.settings.deliveryFee ?? 0));
}

function getAuctionPhase(a) {
  const now = Date.now();
  if (a.startsAt && now < a.startsAt) return 'upcoming';
  if (now >= a.endsAt) return 'ended';
  return 'live';
}

function normalizeBidsList(bids) {
  if (!Array.isArray(bids)) return [];
  return bids
    .filter(b => b && typeof b === 'object')
    .slice()
    .sort((x, y) => (Number(x.amount) || 0) - (Number(y.amount) || 0) || (Number(x.time) || 0) - (Number(y.time) || 0));
}

function getLeadingBid(a) {
  if (!a || !Array.isArray(a.bids) || a.bids.length === 0) return null;
  let best = a.bids[0];
  for (let i = 1; i < a.bids.length; i++) {
    const b = a.bids[i];
    if (!b) continue;
    const amt = Number(b.amount) || 0;
    const bestAmt = Number(best?.amount) || 0;
    if (amt > bestAmt || (amt === bestAmt && (Number(b.time) || 0) >= (Number(best?.time) || 0))) {
      best = b;
    }
  }
  return best || null;
}

function findOrderForAuction(auctionId, includeCancelledFallback = true) {
  if (!auctionId || !Array.isArray(state.orders)) return null;
  const active = state.orders.find(o => o && o.auctionId === auctionId && o.status !== 'deleted' && o.status !== 'cancelled');
  if (active) return active;
  if (!includeCancelledFallback) return null;
  return state.orders.find(o => o && o.auctionId === auctionId && o.status !== 'deleted') || null;
}

// Strictly enforces minimum +1,000 IQD increment!
function getEffectiveStep(a) {
  const floor = state.settings.currency === 'IQD' ? 1000 : 1;
  return Math.max(floor, Number(a.minStep) || floor);
}

function getMinNextBid(a) {
  const step = getEffectiveStep(a);
  return a.bids && a.bids.length > 0 ? a.currentBid + step : a.startPrice;
}

// Unique top contenders sorted by their highest bid (for competitive rivalry view!)
function getTopContenders(a, limit = 3) {
  if (!a.bids || a.bids.length === 0) return [];
  const bestByUser = new Map();
  a.bids.forEach(b => {
    const prev = bestByUser.get(b.userId);
    if (!prev || b.amount >= prev.amount) {
      bestByUser.set(b.userId, {
        userId: b.userId,
        userName: b.userName,
        amount: b.amount,
        time: b.time,
        count: (prev ? prev.count : 0) + 1
      });
    } else {
      prev.count++;
    }
  });
  return Array.from(bestByUser.values())
    .sort((x, y) => y.amount - x.amount || y.time - x.time)
    .slice(0, limit);
}

function getUniqueBidderCount(a) {
  if (!a.bids || a.bids.length === 0) return 0;
  return new Set(a.bids.map(b => b.userId)).size;
}

function getConditionMeta(cond) {
  const map = {
    new: {
      label: t('condNew'),
      shortLabel: t('condNewShort'),
      cls: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      dotCls: 'bg-emerald-500',
      textCls: 'text-emerald-700',
      icon: 'ph-fill ph-sparkle text-emerald-600'
    },
    open_box: {
      label: t('condOpenBox'),
      shortLabel: t('condOpenBoxShort'),
      cls: 'bg-sky-100 text-sky-800 border-sky-300',
      dotCls: 'bg-sky-500',
      textCls: 'text-sky-800',
      icon: 'ph-fill ph-package text-sky-600'
    },
    used: {
      label: t('condUsed'),
      shortLabel: t('condUsedShort'),
      cls: 'bg-amber-100 text-amber-900 border-amber-300',
      dotCls: 'bg-amber-500',
      textCls: 'text-amber-800',
      icon: 'ph-fill ph-recycle text-amber-600'
    }
  };
  return map[cond] || map.new;
}

function applyThemeMode() {
  const isDark = Boolean(state.darkMode);
  document.documentElement.classList.toggle('dark', isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0B0F19' : '#6D28D9');
  ['headerThemeIcon', 'authThemeIcon'].forEach(id => {
    const ic = document.getElementById(id);
    if (ic) {
      ic.className = isDark
        ? 'ph-fill ph-sun text-amber-400 text-sm sm:text-base'
        : 'ph-fill ph-moon-stars text-brand-600 text-sm sm:text-base';
    }
  });
}

function toggleThemeMode() {
  state.darkMode = !state.darkMode;
  saveState();
  applyThemeMode();
  if (activeTab === 'profile') renderProfileView();
}

function getCountdownParts(targetTs) {
  const diff = Math.max(0, targetTs - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    diff,
    d: Math.floor(totalSec / 86400),
    h: Math.floor((totalSec % 86400) / 3600),
    m: Math.floor((totalSec % 3600) / 60),
    s: totalSec % 60
  };
}

function getTimerTier(phase, targetTs) {
  if (phase === 'ended') return 'ended';
  if (phase === 'upcoming') return 'upcoming';
  const rem = (Number(targetTs) || 0) - Date.now();
  if (rem <= 2 * 60000) return 'critical';
  if (rem <= 10 * 60000) return 'urgent';
  if (rem <= 30 * 60000) return 'soon';
  return 'live';
}

function getTimerProgressFrac(a, phase) {
  if (phase === 'ended') return 0;
  if (phase === 'upcoming') return 1;
  const start = Number(a.startsAt) || (Number(a.endsAt) - 3600000);
  const span = Math.max(60000, (Number(a.endsAt) || 0) - start);
  const rem = Math.max(0, (Number(a.endsAt) || 0) - Date.now());
  return Math.max(0.04, Math.min(1, rem / span));
}

function formatCompactCountdown(targetTs) {
  const { diff, d, h, m, s } = getCountdownParts(targetTs);
  if (diff === 0) return '00:00:00';
  const pad = n => String(n).padStart(2, '0');
  if (d > 0) {
    if (state.lang === 'en') return `${d}d ${pad(h)}:${pad(m)}:${pad(s)}`;
    return `\u200E${d} ${t('dayShort')}\u200E • ${pad(h)}:${pad(m)}:${pad(s)}`;
  }
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function formatTimeAgo(ts) {
  const sec = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h`;
  return `${Math.floor(hr / 24)}d`;
}

function getCurrentUser() {
  return state.users.find(u => u.id === state.currentUserId) || null;
}

function generateNextProductCode() {
  let maxNum = 0;
  state.auctions.forEach(a => {
    const m = String(a.code || '').match(/(\d+)/);
    if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
  });
  return 'ID-' + String(maxNum + 1).padStart(4, '0');
}

function fireSystemNotification(title, body, auctionId = null) {
  if (!state.systemNotifs || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const tag = 'kb_' + (auctionId || Date.now());
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then(reg => {
        if (reg && typeof reg.showNotification === 'function') {
          reg.showNotification(title, {
            body,
            icon: './assets/icons/icon-192.png',
            badge: './assets/icons/icon-192.png',
            tag,
            data: { auctionId }
          }).catch(() => {});
        } else {
          new Notification(title, { body, icon: './assets/icons/icon-192.png', tag });
        }
      }).catch(() => {});
    } else {
      new Notification(title, { body, icon: './assets/icons/icon-192.png', tag });
    }
  } catch (e) {}
}

async function toggleSystemNotifications() {
  if (!state.systemNotifs) {
    if (typeof Notification !== 'undefined') {
      if (Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      if (Notification.permission === 'denied') {
        state.systemNotifs = false;
        saveState();
        showToast(t('msgNotifBlocked'), 'error');
        if (activeTab === 'profile') renderProfileView();
        return;
      }
    }
    state.systemNotifs = true;
    saveState();
    showToast(t('msgNotifEnabled'), 'success');
  } else {
    state.systemNotifs = false;
    saveState();
  }
  if (activeTab === 'profile') renderProfileView();
}

function pushUserNotification(userId, icon, text, auctionId = null) {
  if (!userId) return;
  const id = 'ntf_' + Date.now() + '_' + Math.floor(Math.random() * 999);
  seenCloudNotifIds.add(id);
  state.notifications.unshift({
    id,
    userId,
    icon,
    text,
    auctionId,
    read: false,
    time: Date.now()
  });
  if (state.notifications.length > 80) state.notifications.length = 80;
  if (userId === state.currentUserId) {
    fireSystemNotification('Kurd Bid', text, auctionId);
  }
}

const KURDBID_CATEGORIES = [
  { id: 'all', key: 'catAll', icon: 'ph-fill ph-squares-four' },
  { id: 'phones', key: 'catPhones', icon: 'ph-fill ph-device-mobile' },
  { id: 'electronics', key: 'catElectronics', icon: 'ph-fill ph-headphones' },
  { id: 'computers', key: 'catComputers', icon: 'ph-fill ph-laptop' },
  { id: 'home', key: 'catHome', icon: 'ph-fill ph-cooking-pot' },
  { id: 'appliances', key: 'catAppliances', icon: 'ph-fill ph-television' },
  { id: 'gaming', key: 'catGaming', icon: 'ph-fill ph-game-controller' },
  { id: 'watches', key: 'catWatches', icon: 'ph-fill ph-watch' },
  { id: 'beauty', key: 'catBeauty', icon: 'ph-fill ph-sparkle' },
  { id: 'fashion', key: 'catFashion', icon: 'ph-fill ph-t-shirt' },
  { id: 'tools', key: 'catTools', icon: 'ph-fill ph-wrench' },
  { id: 'kids', key: 'catKids', icon: 'ph-fill ph-baby' },
  { id: 'sports', key: 'catSports', icon: 'ph-fill ph-barbell' },
  { id: 'amazon_box', key: 'catAmazonBox', icon: 'ph-fill ph-package' }
];

function getCategoryLabel(cat) {
  const found = KURDBID_CATEGORIES.find(c => c.id === cat);
  return t(found ? found.key : 'catAll');
}

function getOrderStatusMeta(status) {
  const map = {
    pending: { step: 1, label: t('statusPending'), cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    confirmed: { step: 2, label: t('statusConfirmed'), cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    delivering: { step: 3, label: t('statusDelivering'), cls: 'bg-purple-50 text-purple-700 border-purple-200' },
    delivered: { step: 4, label: t('statusDelivered'), cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    cancelled: { step: 0, label: t('statusCancelled'), cls: 'bg-rose-50 text-rose-700 border-rose-200' }
  };
  return map[status] || map.pending;
}

function playChime(kind = 'bid') {
  if (!state.soundEnabled || typeof Tone === 'undefined') return;
  try {
    Tone.start();
    if (!soundSynth) {
      soundSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sine' },
        envelope: { attack: 0.01, decay: 0.16, sustain: 0.04, release: 0.3 }
      }).toDestination();
      soundSynth.volume.value = -10;
    }
    const now = Tone.now();
    if (kind === 'win') {
      soundSynth.triggerAttackRelease('C5', '16n', now);
      soundSynth.triggerAttackRelease('E5', '16n', now + 0.08);
      soundSynth.triggerAttackRelease('G5', '8n', now + 0.16);
    } else if (kind === 'alarm') {
      soundSynth.triggerAttackRelease('A5', '16n', now);
      soundSynth.triggerAttackRelease('A5', '16n', now + 0.14);
    } else {
      soundSynth.triggerAttackRelease('E5', '16n', now);
      soundSynth.triggerAttackRelease('B5', '16n', now + 0.07);
    }
  } catch (e) {}
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  updateSoundIcon();
  if (state.soundEnabled) playChime('bid');
  if (activeTab === 'profile') renderProfileView();
}

function updateSoundIcon() {
  const icon = document.getElementById('soundToggleIcon');
  if (!icon) return;
  icon.className = state.soundEnabled
    ? 'ph-bold ph-speaker-high text-base text-brand-600'
    : 'ph-bold ph-speaker-slash text-base text-ink-400';
}

function showToast(msg, type = 'success') {
  const area = document.getElementById('toastArea');
  if (!area) return;
  const styles = {
    success: 'bg-ink-900 text-white border-ink-700',
    error: 'bg-rose-600 text-white border-rose-700',
    info: 'bg-brand-600 text-white border-brand-700',
    alarm: 'bg-amber-500 text-ink-900 border-amber-600'
  };
  const icons = {
    success: 'ph-fill ph-check-circle text-emerald-400',
    error: 'ph-fill ph-warning-circle text-white',
    info: 'ph-fill ph-info text-brand-200',
    alarm: 'ph-fill ph-bell-ringing text-ink-900'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto banner-in px-4 py-3 rounded-2xl border shadow-xl text-xs font-extrabold flex items-center gap-2 max-w-md ${styles[type] || styles.success}`;
  el.innerHTML = `<i class="${icons[type] || icons.success} text-base shrink-0"></i><span>${escapeHtml(msg)}</span>`;
  area.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3200);
}

function showIncomingSmsBanner(code, phoneLabel) {
  const area = document.getElementById('smsBannerArea');
  if (!area) return;
  area.innerHTML = '';
  const banner = document.createElement('div');
  banner.className = 'pointer-events-auto banner-in max-w-md w-full bg-white border-2 border-brand-600 rounded-2xl shadow-2xl p-3.5 flex items-center justify-between gap-3';
  banner.innerHTML = `
    <div class="flex items-center gap-2.5 min-w-0">
      <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
        <i class="ph-fill ph-chat-text text-xl"></i>
      </div>
      <div class="min-w-0">
        <div class="text-[11px] font-bold text-ink-600 truncate">${escapeHtml(t('smsIncomingTitle'))}</div>
        <div class="text-xs font-bold text-ink-900 flex items-center gap-1.5 flex-wrap">
          <span class="ltr-num text-ink-600">${escapeHtml(phoneLabel)}</span>
          <span class="px-2 py-0.5 rounded-lg bg-brand-600 text-white font-black tracking-widest ltr-num text-sm">${escapeHtml(code)}</span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
      <button type="button" onclick="autoFillOtp('${escapeHtml(code)}')"
        class="px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-extrabold transition">
        ${escapeHtml(t('autoFillBtn'))}
      </button>
      <button type="button" onclick="this.closest('.banner-in').remove()"
        class="w-7 h-7 rounded-lg text-ink-400 hover:text-ink-900 flex items-center justify-center">
        <i class="ph-bold ph-x"></i>
      </button>
    </div>
  `;
  area.appendChild(banner);
}

function autoFillOtp(code) {
  const inp = document.getElementById('otpCodeInput');
  if (inp) inp.value = String(code);
  const area = document.getElementById('smsBannerArea');
  if (area) area.innerHTML = '';
  verifyOtpSubmit();
}

// =============================================================================
// 4. LANGUAGE, POPOVER MOTION & 3-SECOND 120FPS SLIDING HERO CAROUSEL
// =============================================================================
function animateSubviewEnter(idOrEl) {
  const el = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
  if (!el) return;
  el.classList.remove('kb-subview-enter');
  void el.offsetWidth;
  el.classList.add('kb-subview-enter');
}

function animatePhotoSwap(imgEl) {
  if (!imgEl) return;
  imgEl.classList.remove('kb-photo-swap');
  void imgEl.offsetWidth;
  imgEl.classList.add('kb-photo-swap');
}

function openPopoverMenu(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (popoverCloseTimers[id]) {
    clearTimeout(popoverCloseTimers[id]);
    delete popoverCloseTimers[id];
  }
  el.classList.remove('hidden', 'kb-popover-leave', 'kb-popover-enter');
  void el.offsetWidth;
  el.classList.add('kb-popover-enter');
}

function closePopoverMenu(id, instant = false) {
  const el = document.getElementById(id);
  if (!el || el.classList.contains('hidden')) return;
  if (popoverCloseTimers[id]) {
    clearTimeout(popoverCloseTimers[id]);
    delete popoverCloseTimers[id];
  }
  if (instant) {
    el.classList.add('hidden');
    el.classList.remove('kb-popover-enter', 'kb-popover-leave');
    return;
  }
  if (el.classList.contains('kb-popover-leave')) return;
  el.classList.remove('kb-popover-enter');
  el.classList.add('kb-popover-leave');
  popoverCloseTimers[id] = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('kb-popover-leave');
    delete popoverCloseTimers[id];
  }, 130);
}

function togglePopoverMenu(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.classList.contains('hidden') || el.classList.contains('kb-popover-leave')) {
    openPopoverMenu(id);
  } else {
    closePopoverMenu(id);
  }
}

function toggleLangMenu(event) {
  event.stopPropagation();
  closePopoverMenu('homeCategoryMenu');
  closePopoverMenu('adminRevYearMenu');
  togglePopoverMenu('headerLangMenu');
}

function toggleAdminRevYearMenu(event) {
  if (event) event.stopPropagation();
  if (!adminSessionUnlocked || !adminFinanceUnlocked) return;
  closePopoverMenu('headerLangMenu');
  closePopoverMenu('homeCategoryMenu');
  togglePopoverMenu('adminRevYearMenu');
}

function selectAdminRevYear(year) {
  if (!adminSessionUnlocked || !adminFinanceUnlocked) return;
  closePopoverMenu('adminRevYearMenu');
  setAdminRevPeriod(year, adminRevMonth);
}

function selectLangFromMenu(lang) {
  closePopoverMenu('headerLangMenu');
  setLanguage(lang);
}

function setLanguage(lang) {
  if (!window.KURDBID_I18N[lang]) return;
  state.lang = lang;
  saveState();
  applyLanguage();
}

function applyLanguage() {
  const cfg = window.KURDBID_I18N[state.lang] || window.KURDBID_I18N.ku_ba;
  document.documentElement.dir = cfg.dir;
  document.documentElement.lang = cfg.langAttr;
  document.title = cfg.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (cfg[key] !== undefined) el.textContent = cfg[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (cfg[key] !== undefined) el.setAttribute('placeholder', cfg[key]);
  });

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    const active = btn.getAttribute('data-lang-btn') === state.lang;
    btn.className = active
      ? 'min-h-[36px] rounded-xl text-xs font-extrabold transition bg-brand-600 text-white shadow-sm'
      : 'min-h-[36px] rounded-xl text-xs font-extrabold transition text-ink-600 hover:bg-brand-50 hover:text-brand-700';
  });

  const langNames = { ku_ba: 'بادینی', ku_so: 'سۆرانی', ar: 'العربية', en: 'EN' };
  const lbl = document.getElementById('headerLangLabel');
  if (lbl) lbl.textContent = langNames[state.lang] || 'بادینی';

  heroBuiltSig = '';
  lastHomeGridSig = '';
  renderHeroSlide();
  if (!document.getElementById('mainApp').classList.contains('hidden')) {
    renderAllViews();
  }
}

function getHeroSlidesData() {
  let sub1 = t('slide1Sub');
  if (state.settings?.currency === 'USD') {
    sub1 = String(sub1).replace(/١,٠٠٠\s*د\.ع|1,000\s*IQD/g, '\u200E$1\u200E');
  }
  return [
    { tag: t('slide1Tag'), title: t('slide1Title'), sub: sub1, icon: 'ph-fill ph-gavel text-emerald-400' },
    { tag: t('slide2Tag'), title: t('slide2Title'), sub: t('slide2Sub'), icon: 'ph-fill ph-sticker text-amber-300' },
    { tag: t('slide3Tag'), title: t('slide3Title'), sub: t('slide3Sub'), icon: 'ph-fill ph-fire text-rose-300' }
  ];
}

function renderSingleHeroSlideMarkup(s, textDir) {
  return `
    <div dir="${textDir}" class="kb-hero-slide space-y-1.5 flex flex-col justify-center">
      <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold self-start">
        <i class="${s.icon}"></i>
        <span>${escapeHtml(s.tag)}</span>
      </div>
      <h1 class="font-display font-black text-xl sm:text-3xl leading-snug">${escapeHtml(s.title)}</h1>
      <p class="text-xs sm:text-sm text-white/80 leading-relaxed">${escapeHtml(s.sub)}</p>
    </div>`;
}

function updateHeroDotsState() {
  const dots = document.getElementById('heroDots');
  if (!dots) return;
  const activeIdx = ((heroSlideIndex % 3) + 3) % 3;
  const btns = dots.querySelectorAll('button');
  if (btns.length !== 3) {
    dots.innerHTML = [0, 1, 2].map(idx => `
      <button type="button" onclick="setHeroSlide(${idx})" aria-label="Slide ${idx + 1}"
        class="kb-hero-dot ${idx === activeIdx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'}"></button>
    `).join('');
    return;
  }
  btns.forEach((btn, idx) => {
    btn.className = `kb-hero-dot ${idx === activeIdx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'}`;
  });
}

function applyHeroTrackTransform(animate = true, dragOffsetPx = 0) {
  const track = document.getElementById('heroSlideTrack');
  if (!track) return;
  track.classList.toggle('no-anim', !animate);
  if (!animate) void track.offsetWidth;
  const basePct = -(heroTrackPos * 100);
  track.style.transform = dragOffsetPx
    ? `translate3d(calc(${basePct}% + ${dragOffsetPx}px), 0, 0)`
    : `translate3d(${basePct}%, 0, 0)`;
  updateHeroDotsState();
}

function renderHeroSlide() {
  const track = document.getElementById('heroSlideTrack');
  const dots = document.getElementById('heroDots');
  if (!track || !dots) return;

  const cfg = window.KURDBID_I18N[state.lang] || window.KURDBID_I18N.ku_ba;
  const sig = `${state.lang}::${state.settings?.currency || 'IQD'}`;
  if (heroBuiltSig !== sig || track.children.length !== 5) {
    const slides = getHeroSlidesData();
    const looped = [slides[2], slides[0], slides[1], slides[2], slides[0]];
    track.innerHTML = looped.map(s => renderSingleHeroSlideMarkup(s, cfg.dir)).join('');
    heroBuiltSig = sig;
    heroSlideIndex = ((heroSlideIndex % 3) + 3) % 3;
    heroTrackPos = heroSlideIndex + 1;
    applyHeroTrackTransform(false);
    return;
  }
  updateHeroDotsState();
}

function stepHeroCarousel(delta = 1) {
  renderHeroSlide();
  clearTimeout(heroResetTimer);
  if (heroTrackPos >= 4) {
    heroTrackPos = 1;
    applyHeroTrackTransform(false);
  } else if (heroTrackPos <= 0) {
    heroTrackPos = 3;
    applyHeroTrackTransform(false);
  }
  heroTrackPos += delta;
  heroSlideIndex = ((heroTrackPos - 1) % 3 + 3) % 3;
  applyHeroTrackTransform(true);

  if (heroTrackPos === 4 || heroTrackPos === 0) {
    const targetSnap = heroTrackPos === 4 ? 1 : 3;
    heroResetTimer = setTimeout(() => {
      heroTrackPos = targetSnap;
      applyHeroTrackTransform(false);
    }, 580);
  }
}

function setHeroSlide(idx) {
  renderHeroSlide();
  clearTimeout(heroResetTimer);
  if (heroTrackPos >= 4) {
    heroTrackPos = 1;
    applyHeroTrackTransform(false);
  } else if (heroTrackPos <= 0) {
    heroTrackPos = 3;
    applyHeroTrackTransform(false);
  }
  heroSlideIndex = ((idx % 3) + 3) % 3;
  heroTrackPos = heroSlideIndex + 1;
  applyHeroTrackTransform(true);
  restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    if (!document.hidden) {
      stepHeroCarousel(1);
    }
  }, 3000);
}

// =============================================================================
// 5. AUTHENTICATION FLOW
// =============================================================================
function showAuthAlert(msg) {
  const box = document.getElementById('authAlert');
  const txt = document.getElementById('authAlertText');
  if (!box || !txt) return;
  txt.textContent = msg;
  box.classList.remove('hidden');
}

function hideAuthAlert() {
  document.getElementById('authAlert')?.classList.add('hidden');
}

function togglePassVisibility(inputId, iconId) {
  const inp = document.getElementById(inputId);
  const ico = document.getElementById(iconId);
  if (!inp || !ico) return;
  const isPass = inp.type === 'password';
  inp.type = isPass ? 'text' : 'password';
  ico.className = isPass ? 'ph-bold ph-eye-slash text-base' : 'ph-bold ph-eye text-base';
}

function switchAuthMode(mode) {
  const changed = authMode !== mode;
  authMode = mode;
  hideAuthAlert();
  const loginEl = document.getElementById('loginForm');
  const signupEl = document.getElementById('signupForm');
  loginEl.classList.toggle('hidden', mode !== 'login');
  signupEl.classList.toggle('hidden', mode !== 'signup');
  if (changed) animateSubviewEnter(mode === 'login' ? loginEl : signupEl);
  document.getElementById('authTab-login').className = mode === 'login'
    ? 'min-h-[42px] rounded-xl font-display font-extrabold text-sm bg-brand-600 text-white shadow-sm transition'
    : 'min-h-[42px] rounded-xl font-display font-extrabold text-sm text-ink-600 hover:text-ink-900 transition';
  document.getElementById('authTab-signup').className = mode === 'signup'
    ? 'min-h-[42px] rounded-xl font-display font-extrabold text-sm bg-brand-600 text-white shadow-sm transition'
    : 'min-h-[42px] rounded-xl font-display font-extrabold text-sm text-ink-600 hover:text-ink-900 transition';
}

function showAuthStep(stepId) {
  hideAuthAlert();
  ['authMainStep', 'authOtpStep', 'authForgotStep', 'authResetStep', 'authGoogleCompleteStep'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const wasHidden = el.classList.contains('hidden');
    const show = id === stepId;
    el.classList.toggle('hidden', !show);
    if (show && wasHidden) animateSubviewEnter(el);
  });
}

function backToAuthMain() {
  pendingOtp = null;
  pendingGoogleProfile = null;
  const area = document.getElementById('smsBannerArea');
  if (area) area.innerHTML = '';
  showAuthStep('authMainStep');
}

function getGoogleClientId() {
  return String(state.settings?.googleClientId || DEFAULT_GOOGLE_CLIENT_ID || '').trim();
}

function hasGoogleClientIdConfigured() {
  return /\.apps\.googleusercontent\.com$/i.test(getGoogleClientId());
}

function startGoogleSignIn(purpose = 'login') {
  hideAuthAlert();
  if (!hasGoogleClientIdConfigured()) {
    return showAuthAlert(t('errGoogleNotConfigured'));
  }
  const cleanPath = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
  const redirectUri = window.location.origin + (cleanPath.endsWith('/') ? cleanPath : cleanPath + '/');
  const stateToken = 'kb_goog_' + Math.random().toString(36).slice(2, 12) + '_' + Date.now();
  try {
    sessionStorage.setItem('kurdbid_google_oauth', JSON.stringify({ state: stateToken, purpose }));
  } catch (e) {}
  const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth'
    + '?client_id=' + encodeURIComponent(getGoogleClientId())
    + '&redirect_uri=' + encodeURIComponent(redirectUri)
    + '&response_type=token'
    + '&scope=' + encodeURIComponent('openid email profile')
    + '&include_granted_scopes=true'
    + '&prompt=select_account'
    + '&state=' + encodeURIComponent(stateToken);
  window.location.href = authUrl;
}

function handleGoogleOAuthRedirectCallback() {
  const rawHash = window.location.hash || '';
  if (!rawHash.includes('access_token=')) return false;
  const params = new URLSearchParams(rawHash.replace(/^#/, ''));
  const retState = params.get('state') || '';
  if (!retState.startsWith('kb_goog_')) return false;
  const accessToken = params.get('access_token') || '';
  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
  if (!accessToken) return false;

  let purpose = 'login';
  try {
    const savedRaw = sessionStorage.getItem('kurdbid_google_oauth');
    sessionStorage.removeItem('kurdbid_google_oauth');
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved?.state && saved.state !== retState) {
        showAuthAlert(t('errGoogleFailed'));
        return true;
      }
      if (saved?.purpose) purpose = saved.purpose;
    }
  } catch (e) {}

  document.getElementById('authScreen')?.classList.remove('hidden');
  document.getElementById('mainApp')?.classList.add('hidden');

  (async () => {
    try {
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: 'Bearer ' + accessToken }
      });
      if (!res.ok) throw new Error('Google userinfo HTTP ' + res.status);
      const info = await res.json();
      const email = String(info?.email || '').trim().toLowerCase();
      const name = String(info?.name || '').trim();
      if (!email || !isValidEmail(email)) throw new Error('Missing Google email');

      let existing = null;
      if (supabaseClient) {
        const { data: found } = await safeRpc('amz_get_user_by_email', { p_email: email });
        if (found?.error === 'SUSPENDED') {
          showAuthAlert(t('errSuspended'));
          return;
        }
        if (found?.ok && found.user) {
          existing = upsertCloudUserLocally(found.user);
        }
      }
      if (!existing) {
        const localMatch = findUserByEmail(email);
        if (localMatch && localMatch.role !== 'admin') existing = localMatch;
      }

      if (existing) {
        if (existing.suspended) {
          showAuthAlert(t('errSuspended'));
          return;
        }
        existing.emailVerified = true;
        saveState();
        if (purpose === 'forgot') {
          pendingOtp = { mode: 'google_verified', purpose: 'forgot', email };
          showAuthStep('authResetStep');
          document.getElementById('resetNewPasswordInput')?.focus();
          return;
        }
        showToast(t('msgGoogleSignedIn'), 'success');
        completeSignIn(existing, 'home');
        return;
      }

      pendingGoogleProfile = {
        email,
        name: name || email.split('@')[0],
        sub: String(info?.sub || '')
      };
      const lbl = document.getElementById('googleVerifiedEmailLabel');
      if (lbl) lbl.textContent = email;
      const nameInp = document.getElementById('googleCompleteNameInput');
      if (nameInp) nameInp.value = pendingGoogleProfile.name;
      showAuthStep('authGoogleCompleteStep');
      document.getElementById('googleCompletePhoneInput')?.focus();
    } catch (err) {
      showAuthAlert(t('errGoogleFailed'));
    }
  })();

  return true;
}

async function handleGoogleCompleteSubmit(event) {
  event.preventDefault();
  hideAuthAlert();
  if (!pendingGoogleProfile?.email) return backToAuthMain();

  const email = pendingGoogleProfile.email;
  const name = document.getElementById('googleCompleteNameInput').value.trim();
  const city = document.getElementById('googleCompleteCityInput').value;
  const phoneClean = stripIraqPhone(document.getElementById('googleCompletePhoneInput').value);
  const address = document.getElementById('googleCompleteAddressInput').value.trim();
  const pass = document.getElementById('googleCompletePasswordInput').value;

  if (!name) {
    document.getElementById('googleCompleteNameInput')?.focus();
    return;
  }
  if (!isValidIraqPhone(phoneClean)) return showAuthAlert(t('errInvalidPhone'));
  if (pass.length < 6) return showAuthAlert(t('errPassShort'));
  if (findUserByPhone(phoneClean)) return showAuthAlert(t('errAccountExists'));

  setAuthLoading('googleCompleteSubmitBtn', true);
  try {
    if (supabaseClient) {
      const { data: chk } = await safeRpc('amz_check_user_exists', {
        p_email: email,
        p_phone: phoneClean
      });
      if (chk?.phoneTaken) return showAuthAlert(t('errAccountExists'));
      if (chk?.emailTaken) {
        const { data: found } = await safeRpc('amz_get_user_by_email', { p_email: email });
        if (found?.ok && found.user) {
          const merged = upsertCloudUserLocally(found.user, pass);
          pendingGoogleProfile = null;
          showToast(t('msgGoogleSignedIn'), 'success');
          completeSignIn(merged, 'home');
          return;
        }
      }
    }

    const newId = 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 900 + 100);
    let user = null;
    if (supabaseClient) {
      const { data: reg } = await safeRpc('amz_register_user', {
        p_id: newId,
        p_name: name,
        p_email: email,
        p_phone: phoneClean,
        p_password_hash: hashUserPassword(pass),
        p_city: city || 'Duhok',
        p_address: address,
        p_now: Date.now()
      });
      if (reg?.ok && reg.user) {
        user = upsertCloudUserLocally(reg.user, pass);
        broadcastLivePing('user');
      }
    }
    if (!user) {
      user = {
        id: newId,
        name,
        email,
        emailVerified: true,
        phone: phoneClean,
        passwordHash: hashUserPassword(pass),
        city: city || 'Duhok',
        address,
        role: 'bidder',
        suspended: false,
        wishlist: [],
        alarms: [],
        createdAt: Date.now()
      };
      state.users.push(user);
    } else {
      user.emailVerified = true;
    }
    saveState();
    pendingGoogleProfile = null;
    showToast(t('msgGoogleSignedIn'), 'success');
    completeSignIn(user, 'home');
  } finally {
    setAuthLoading('googleCompleteSubmitBtn', false);
  }
}

function findUserByPhone(raw) {
  const clean = stripIraqPhone(raw);
  if (!clean) return null;
  return state.users.find(u => stripIraqPhone(u.phone) === clean) || null;
}

function isValidEmail(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(str || '').trim());
}

function findUserByEmail(email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return null;
  return state.users.find(u => String(u.email || '').toLowerCase() === clean) || null;
}

function syncSupabaseUserToLocal(sbUser, extra = {}) {
  if (!sbUser) return null;
  const meta = sbUser.user_metadata || {};
  const email = String(sbUser.email || extra.email || '').trim().toLowerCase();
  const phoneClean = stripIraqPhone(meta.phone || extra.phone || '');
  let existing = state.users.find(u => u.supabaseId === sbUser.id)
    || (email ? findUserByEmail(email) : null)
    || (phoneClean && isValidIraqPhone(phoneClean) ? findUserByPhone(phoneClean) : null);

  if (existing && existing.role === 'admin') {
    existing = null;
  }

  if (existing) {
    existing.supabaseId = sbUser.id;
    if (email) existing.email = email;
    existing.emailVerified = true;
    if (meta.name || extra.name) existing.name = meta.name || extra.name;
    if (phoneClean && isValidIraqPhone(phoneClean)) existing.phone = phoneClean;
    if (meta.city || extra.city) existing.city = meta.city || extra.city;
    if (meta.address || extra.address) existing.address = meta.address || extra.address;
    saveState();
    return existing;
  }

  const fallbackName = meta.name || extra.name || (email ? email.split('@')[0] : 'مشتەری');
  const newUser = {
    id: 'usr_sb_' + String(sbUser.id).replace(/[^a-zA-Z0-9]/g, '').slice(0, 10),
    supabaseId: sbUser.id,
    name: fallbackName,
    email,
    emailVerified: true,
    phone: (phoneClean && isValidIraqPhone(phoneClean)) ? phoneClean : '7500000000',
    city: meta.city || extra.city || 'Duhok',
    address: meta.address || extra.address || '',
    role: 'bidder',
    suspended: false,
    wishlist: [],
    alarms: [],
    createdAt: Date.now()
  };
  state.users.push(newUser);
  saveState();
  return newUser;
}

function mapSupabaseAuthError(err) {
  const msg = String(err?.message || err || '').toLowerCase();
  if (msg.includes('rate limit') || msg.includes('security purposes')) return t('errRateLimit');
  if (msg.includes('already registered') || msg.includes('already been registered')) return t('errEmailExists');
  if (msg.includes('invalid login credentials')) return t('errWrongCredentials');
  if (msg.includes('token has expired') || msg.includes('otp') || msg.includes('invalid')) return t('errWrongOtp');
  if (msg.includes('user not found') || msg.includes('signups not allowed')) return t('errAccountNotFound');
  return err?.message || t('errWrongCredentials');
}

function setAuthLoading(btnId, isLoading) {
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = Boolean(isLoading);
}

function generateSecureOtp6() {
  if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return String(100000 + (arr[0] % 900000));
  }
  return String(Math.floor(100000 + Math.random() * 900000));
}

function hasGoogleScriptConfigured() {
  const url = String(state.settings?.googleScriptUrl || '').trim();
  return /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/i.test(url);
}

async function sendRealOtpViaGoogleScript(toEmail, toName, otpCode) {
  const url = String(state.settings?.googleScriptUrl || '').trim();
  const res = await fetch(url, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      to_email: toEmail,
      to_name: toName || toEmail.split('@')[0],
      otp_code: otpCode
    })
  });
  if (!res.ok) {
    throw new Error('Google Script HTTP ' + res.status);
  }
  const rawTxt = await res.text();
  let data = null;
  try {
    data = JSON.parse(rawTxt);
  } catch (e) {
    throw new Error('Google Script returned non-JSON response');
  }
  if (!data || data.ok !== true) {
    throw new Error(data?.error || 'Google Script Error');
  }
  return true;
}

function hasEmailJsConfigured() {
  const s = state.settings || {};
  return Boolean(
    String(s.emailjsPublicKey || '').trim()
    && String(s.emailjsServiceId || '').trim()
    && String(s.emailjsTemplateId || '').trim()
  );
}

async function sendRealOtpViaEmailJs(toEmail, toName, otpCode) {
  const s = state.settings || {};
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lib_version: '4.4.1',
      service_id: String(s.emailjsServiceId).trim(),
      template_id: String(s.emailjsTemplateId).trim(),
      user_id: String(s.emailjsPublicKey).trim(),
      template_params: {
        to_email: toEmail,
        to_name: toName || toEmail.split('@')[0],
        otp_code: otpCode,
        passcode: otpCode
      }
    })
  });
  if (!res.ok) {
    const errTxt = await res.text().catch(() => 'EmailJS Error');
    throw new Error(errTxt || 'EmailJS Error');
  }
  return true;
}

function isSmtpDeliveryError(err) {
  const m = String(err?.message || err || '').toLowerCase();
  return m.includes('error sending')
    || m.includes('confirmation email')
    || m.includes('magic link email')
    || m.includes('recovery email')
    || m.includes('smtp')
    || m.includes('unexpected_failure');
}

function openDirectCodeOtpScreen(purpose, email, payload, showSimulatedBanner) {
  const code = generateSecureOtp6();
  pendingOtp = {
    mode: 'direct_code',
    purpose,
    code,
    email,
    targetLabel: email,
    payload,
    showSimulatedBanner: Boolean(showSimulatedBanner)
  };
  document.getElementById('otpTargetLabel').textContent = email;
  const inp = document.getElementById('otpCodeInput');
  if (inp) inp.value = '';
  const area = document.getElementById('smsBannerArea');
  if (area) area.innerHTML = '';
  showAuthStep('authOtpStep');
  if (showSimulatedBanner) {
    showIncomingSmsBanner(code, email);
  }
  startResendTimer();
  inp?.focus();
  return code;
}

async function dispatchOtpWithSmartFallback(purpose, supabaseType, email, toName, supabaseTriggerFn, payload) {
  // 1. Highest Priority: Google Apps Script Native GmailApp (100% Free -> Lands straight in Primary Inbox!)
  if (hasGoogleScriptConfigured()) {
    const code = generateSecureOtp6();
    await sendRealOtpViaGoogleScript(email, toName, code);
    pendingOtp = {
      mode: 'direct_code',
      purpose,
      code,
      email,
      targetLabel: email,
      payload,
      viaGoogleScript: true
    };
    document.getElementById('otpTargetLabel').textContent = email;
    const inp = document.getElementById('otpCodeInput');
    if (inp) inp.value = '';
    const area = document.getElementById('smsBannerArea');
    if (area) area.innerHTML = '';
    showAuthStep('authOtpStep');
    startResendTimer();
    inp?.focus();
    showToast(t('msgOtpSent'), 'info');
    return true;
  }

  // 2. Second Priority: EmailJS 1-Click Gmail Relay when configured
  if (hasEmailJsConfigured()) {
    const code = generateSecureOtp6();
    await sendRealOtpViaEmailJs(email, toName, code);
    pendingOtp = {
      mode: 'direct_code',
      purpose,
      code,
      email,
      targetLabel: email,
      payload,
      viaEmailJs: true
    };
    document.getElementById('otpTargetLabel').textContent = email;
    const inp = document.getElementById('otpCodeInput');
    if (inp) inp.value = '';
    const area = document.getElementById('smsBannerArea');
    if (area) area.innerHTML = '';
    showAuthStep('authOtpStep');
    startResendTimer();
    inp?.focus();
    showToast(t('msgOtpSent'), 'info');
    return true;
  }

  // 2. Try Supabase Auth Email Delivery
  if (supabaseClient && typeof supabaseTriggerFn === 'function') {
    const { data, error } = await supabaseTriggerFn();
    if (!error) {
      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0 && purpose === 'signup') {
        showAuthAlert(t('errEmailExists'));
        return false;
      }
      if (data?.session && data?.user && purpose === 'signup') {
        const user = syncSupabaseUserToLocal(data.user, payload || {});
        if ( payload?.password && user) {
          setLocalUserPassword(user, payload.password);
          saveState();
        }
        completeSignIn(user, 'home');
        return true;
      }
      openSupabaseOtpScreen(purpose, supabaseType, email, payload);
      showToast(t('msgOtpSent'), 'info');
      return true;
    }

    // 3. Graceful Automatic Fallback if Supabase Custom SMTP throws "Error sending confirmation email"
    if (isSmtpDeliveryError(error)) {
      openDirectCodeOtpScreen(purpose, email, payload, true);
      return true;
    }

    showAuthAlert(mapSupabaseAuthError(error));
    return false;
  }

  // 4. Local Direct OTP Fallback if offline
  openDirectCodeOtpScreen(purpose, email, payload, true);
  return true;
}

async function verifyAdminVaultAgainstCloud(enteredId, enteredPass) {
  const cleanId = String(enteredId || '').trim();
  const cleanPass = String(enteredPass || '');
  if (!cleanId || !cleanPass) return false;

  const candIdHash = hashAdminId(cleanId);
  const candPassHash = hashAdminSecret(cleanPass);
  const combinedToken = `${candIdHash}:${candPassHash}`;

  if (supabaseClient) {
    const { data: vCombined, error: errComb } = await safeRpc('amz_admin_verify', { p_admin_hash: combinedToken });
    if (!errComb && vCombined === true) {
      activeAdminHash = combinedToken;
      state.settings.adminIdHash = candIdHash;
      state.settings.adminPassHash = candPassHash;
      state.settings.adminCloudToken = combinedToken;
      saveState();
      return true;
    }
    if (!errComb && vCombined === false) {
      if (candIdHash === (state.settings.adminIdHash || DEFAULT_ADMIN_ID_HASH) || candIdHash === DEFAULT_ADMIN_ID_HASH) {
        const { data: vLegacy, error: errLeg } = await safeRpc('amz_admin_verify', { p_admin_hash: candPassHash });
        if (!errLeg && vLegacy === true) {
          activeAdminHash = candPassHash;
          state.settings.adminIdHash = candIdHash;
          state.settings.adminPassHash = candPassHash;
          state.settings.adminCloudToken = candPassHash;
          saveState();
          return true;
        }
      }
      return false;
    }
  }

  if (verifyAdminId(cleanId) && verifyAdminSecret(cleanPass)) {
    activeAdminHash = state.settings.adminCloudToken || candPassHash;
    return true;
  }
  return false;
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  hideAuthAlert();
  const rawAdminCandidate = document.getElementById('loginIdInput').value.trim();
  const rawId = normalizeDigits(rawAdminCandidate).trim();
  const pass = document.getElementById('loginPasswordInput').value;

  // Case 0: Hidden Dual-Code Cryptographic Admin Vault (Supports live cloud Code 1 + Code 2 rotation!)
  const looksLikeAdminCode = verifyAdminId(rawAdminCandidate) || (!rawId.includes('@') && !isValidIraqPhone(rawId));
  if (looksLikeAdminCode) {
    const now = Date.now();
    if (now < adminLockUntil) {
      const waitSec = Math.ceil((adminLockUntil - now) / 1000);
      return showAuthAlert(`${t('errWrongCredentials')} (${waitSec}s)`);
    }
    const adminOk = await verifyAdminVaultAgainstCloud(rawAdminCandidate, pass);
    if (adminOk) {
      adminFailCount = 0;
      const owner = state.users.find(u => u.role === 'admin') || state.users[0];
      completeSignIn(owner, 'admin');
      refreshCloudAdminBundle();
      return;
    }
    if (verifyAdminId(rawAdminCandidate)) {
      adminFailCount++;
      if (adminFailCount >= 5) {
        adminLockUntil = Date.now() + 60000;
        adminFailCount = 0;
      }
      return showAuthAlert(t('errWrongCredentials'));
    }
  }

  // Case 1: Email Login (Cloud PostgreSQL + Supabase Auth + Local Support)
  if (rawId.includes('@')) {
    const email = rawId.toLowerCase();
    if (!isValidEmail(email)) return showAuthAlert(t('errInvalidEmail'));

    if (cloudDbReady && supabaseClient) {
      setAuthLoading('loginSubmitBtn', true);
      try {
        const { data: rpcRes } = await supabaseClient.rpc('amz_login_user', {
          p_identifier: email,
          p_password_hash: hashUserPassword(pass)
        });
        if (rpcRes?.ok && rpcRes.user) {
          const merged = upsertCloudUserLocally(rpcRes.user, pass);
          completeSignIn(merged, 'home');
          return;
        }
        if (rpcRes?.error === 'SUSPENDED') return showAuthAlert(t('errSuspended'));
      } finally {
        setAuthLoading('loginSubmitBtn', false);
      }
    }

    const localEmailUser = findUserByEmail(email);

    if (supabaseClient) {
      setAuthLoading('loginSubmitBtn', true);
      try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
        if (!error && data?.user) {
          const user = syncSupabaseUserToLocal(data.user, { email });
          if (user?.suspended) return showAuthAlert(t('errSuspended'));
          if (user) completeSignIn(user, 'home');
          return;
        }
        if (localEmailUser && matchesLocalUserPassword(localEmailUser, pass)) {
          if (localEmailUser.suspended) return showAuthAlert(t('errSuspended'));
          completeSignIn(localEmailUser, 'home');
          return;
        }
        const em = String(error?.message || '').toLowerCase();
        if (em.includes('email not confirmed')) {
          await dispatchOtpWithSmartFallback(
            'signup',
            'signup',
            email,
            localEmailUser?.name || '',
            () => supabaseClient.auth.resend({ type: 'signup', email }),
            { email, password: pass }
          );
          return;
        }
        return showAuthAlert(mapSupabaseAuthError(error));
      } finally {
        setAuthLoading('loginSubmitBtn', false);
      }
    }

    if (localEmailUser && matchesLocalUserPassword(localEmailUser, pass)) {
      if (localEmailUser.suspended) return showAuthAlert(t('errSuspended'));
      completeSignIn(localEmailUser, 'home');
      return;
    }
    return showAuthAlert(t('errWrongCredentials'));
  }

  // Case 2: Iraq Mobile Number (+964) — Cloud User, Linked Supabase User, or Local User
  if (!isValidIraqPhone(rawId)) return showAuthAlert(t('errInvalidPhone'));
  const cleanPhone = stripIraqPhone(rawId);
  let user = findUserByPhone(cleanPhone);
  if (user && user.role === 'admin') user = null;

  if (cloudDbReady && supabaseClient) {
    setAuthLoading('loginSubmitBtn', true);
    try {
      const { data: rpcRes } = await supabaseClient.rpc('amz_login_user', {
        p_identifier: cleanPhone,
        p_password_hash: hashUserPassword(pass)
      });
      if (rpcRes?.ok && rpcRes.user) {
        const merged = upsertCloudUserLocally(rpcRes.user, pass);
        completeSignIn(merged, 'home');
        return;
      }
      if (rpcRes?.error === 'SUSPENDED') return showAuthAlert(t('errSuspended'));
    } finally {
      setAuthLoading('loginSubmitBtn', false);
    }
  }

  if (!user) return showAuthAlert(t('errWrongCredentials'));
  if (user.suspended) return showAuthAlert(t('errSuspended'));

  if (user.email && supabaseClient) {
    setAuthLoading('loginSubmitBtn', true);
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email: user.email, password: pass });
      if (!error && data?.user) {
        const synced = syncSupabaseUserToLocal(data.user, { email: user.email });
        completeSignIn(synced || user, 'home');
        return;
      }
    } finally {
      setAuthLoading('loginSubmitBtn', false);
    }
  }

  if (!matchesLocalUserPassword(user, pass)) return showAuthAlert(t('errWrongCredentials'));
  completeSignIn(user, 'home');
}

async function handleEmailOtpLoginRequest() {
  hideAuthAlert();
  const rawId = normalizeDigits(document.getElementById('loginIdInput').value).trim();
  let email = '';
  if (rawId.includes('@')) {
    email = rawId.toLowerCase();
  } else if (isValidIraqPhone(rawId)) {
    email = findUserByPhone(rawId)?.email || '';
  }
  if (!isValidEmail(email)) {
    document.getElementById('loginIdInput')?.focus();
    return showAuthAlert(t('errInvalidEmail'));
  }

  let localUser = findUserByEmail(email);
  if (!localUser && cloudDbReady && supabaseClient) {
    const { data: found } = await supabaseClient.rpc('amz_get_user_by_email', { p_email: email });
    if (found?.ok && found.user) {
      if (isDeletedUserRecord(found.user)) {
        return showAuthAlert(t('errAccountNotFound'));
      }
      localUser = upsertCloudUserLocally(found.user);
    } else if (found?.error === 'SUSPENDED') {
      return showAuthAlert(t('errSuspended'));
    }
  }
  if ((hasGoogleScriptConfigured() || hasEmailJsConfigured()) && !localUser) {
    return showAuthAlert(t('errAccountNotFound'));
  }
  setAuthLoading('emailOtpLoginBtn', true);
  try {
    await dispatchOtpWithSmartFallback(
      'email_otp_login',
      'email',
      email,
      localUser?.name || '',
      () => supabaseClient.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: window.location.origin + window.location.pathname
        }
      }),
      { email, userId: localUser?.id || null }
    );
  } catch (err) {
    showAuthAlert(mapSupabaseAuthError(err));
  } finally {
    setAuthLoading('emailOtpLoginBtn', false);
  }
}

async function handleSignupSubmit(event) {
  event.preventDefault();
  hideAuthAlert();
  const name = document.getElementById('signupNameInput').value.trim();
  const email = document.getElementById('signupEmailInput').value.trim().toLowerCase();
  const city = document.getElementById('signupCityInput').value;
  const address = document.getElementById('signupAddressInput').value.trim();
  const phoneClean = stripIraqPhone(document.getElementById('signupPhoneInput').value);
  const pass = document.getElementById('signupPasswordInput').value;
  const confirm = document.getElementById('signupConfirmInput').value;
  const agreed = document.getElementById('signupTermsCheck').checked;

  if (!isValidEmail(email)) return showAuthAlert(t('errInvalidEmail'));
  if (!isValidIraqPhone(phoneClean)) return showAuthAlert(t('errInvalidPhone'));
  if (pass.length < 6) return showAuthAlert(t('errPassShort'));
  if (pass !== confirm) return showAuthAlert(t('errPassMismatch'));
  if (!agreed) return showAuthAlert(t('errAgreeTerms'));
  if (findUserByEmail(email)) return showAuthAlert(t('errEmailExists'));
  if (findUserByPhone(phoneClean)) return showAuthAlert(t('errAccountExists'));

  if (cloudDbReady && supabaseClient) {
    const { data: chk } = await supabaseClient.rpc('amz_check_user_exists', {
      p_email: email,
      p_phone: phoneClean
    });
    if (chk?.emailTaken) return showAuthAlert(t('errEmailExists'));
    if (chk?.phoneTaken) return showAuthAlert(t('errAccountExists'));
  }

  const payload = {
    name,
    email,
    city,
    address,
    phone: phoneClean,
    password: pass
  };

  setAuthLoading('signupSubmitBtn', true);
  try {
    const sent = await dispatchOtpWithSmartFallback(
      'signup',
      'signup',
      email,
      name,
      supabaseClient ? () => supabaseClient.auth.signUp({
        email,
        password: pass,
        options: {
          data: { name, phone: phoneClean, city, address },
          emailRedirectTo: window.location.origin + window.location.pathname
        }
      }) : null,
      payload
    );
    if (!sent) return;
  } catch (err) {
    showAuthAlert(mapSupabaseAuthError(err));
  } finally {
    setAuthLoading('signupSubmitBtn', false);
  }
}

function startForgotPassword() {
  showAuthStep('authForgotStep');
  const loginVal = document.getElementById('loginIdInput')?.value.trim() || '';
  const forgotInp = document.getElementById('forgotEmailInput');
  if (forgotInp && loginVal.includes('@')) forgotInp.value = loginVal;
  forgotInp?.focus();
}

async function handleForgotRequest(event) {
  event.preventDefault();
  hideAuthAlert();
  const email = document.getElementById('forgotEmailInput').value.trim().toLowerCase();
  if (!isValidEmail(email)) return showAuthAlert(t('errInvalidEmail'));
  const localUser = findUserByEmail(email);

  setAuthLoading('forgotSubmitBtn', true);
  try {
    await dispatchOtpWithSmartFallback(
      'forgot',
      'recovery',
      email,
      localUser?.name || '',
      () => supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      }),
      { email, userId: localUser?.id || null }
    );
  } catch (err) {
    showAuthAlert(mapSupabaseAuthError(err));
  } finally {
    setAuthLoading('forgotSubmitBtn', false);
  }
}

function openSupabaseOtpScreen(purpose, supabaseType, email, payload) {
  pendingOtp = { mode: 'supabase', purpose, supabaseType, email, targetLabel: email, payload };
  document.getElementById('otpTargetLabel').textContent = email;
  const inp = document.getElementById('otpCodeInput');
  if (inp) inp.value = '';
  const area = document.getElementById('smsBannerArea');
  if (area) area.innerHTML = '';
  showAuthStep('authOtpStep');
  startResendTimer();
  inp?.focus();
}

function startResendTimer() {
  const btn = document.getElementById('resendOtpBtn');
  if (!btn) return;
  clearInterval(otpResendTimer);
  let sec = 30;
  btn.disabled = true;
  btn.textContent = `${t('resendBtn')} (${sec}s)`;
  otpResendTimer = setInterval(() => {
    sec--;
    if (sec <= 0) {
      clearInterval(otpResendTimer);
      btn.disabled = false;
      btn.textContent = t('resendBtn');
    } else {
      btn.textContent = `${t('resendBtn')} (${sec}s)`;
    }
  }, 1000);
}

async function resendCurrentOtp() {
  if (!pendingOtp) return;
  hideAuthAlert();
  const btn = document.getElementById('resendOtpBtn');
  if (btn) btn.disabled = true;
  try {
    if (pendingOtp.mode === 'direct_code') {
      const nextCode = generateSecureOtp6();
      pendingOtp.code = nextCode;
      if (pendingOtp.viaGoogleScript && hasGoogleScriptConfigured()) {
        await sendRealOtpViaGoogleScript(pendingOtp.email, pendingOtp.payload?.name || '', nextCode);
        showToast(t('msgOtpSent'), 'info');
      } else if (pendingOtp.viaEmailJs && hasEmailJsConfigured()) {
        await sendRealOtpViaEmailJs(pendingOtp.email, pendingOtp.payload?.name || '', nextCode);
        showToast(t('msgOtpSent'), 'info');
      } else {
        showIncomingSmsBanner(nextCode, pendingOtp.targetLabel);
      }
      startResendTimer();
      return;
    }

    if (!supabaseClient) return;
    let res;
    if (pendingOtp.purpose === 'signup') {
      res = await supabaseClient.auth.resend({ type: 'signup', email: pendingOtp.email });
    } else if (pendingOtp.purpose === 'email_otp_login') {
      res = await supabaseClient.auth.signInWithOtp({
        email: pendingOtp.email,
        options: { shouldCreateUser: false }
      });
    } else if (pendingOtp.purpose === 'forgot') {
      res = await supabaseClient.auth.resetPasswordForEmail(pendingOtp.email);
    }
    if (res?.error) {
      if (isSmtpDeliveryError(res.error)) {
        openDirectCodeOtpScreen(pendingOtp.purpose, pendingOtp.email, pendingOtp.payload, true);
        return;
      }
      if (btn) btn.disabled = false;
      return showAuthAlert(mapSupabaseAuthError(res.error));
    }
    showToast(t('msgOtpSent'), 'info');
    startResendTimer();
  } catch (err) {
    if (btn) btn.disabled = false;
    showAuthAlert(mapSupabaseAuthError(err));
  }
}

async function verifyOtpSubmit() {
  hideAuthAlert();
  if (!pendingOtp) return;
  const entered = normalizeDigits(document.getElementById('otpCodeInput')?.value || '')
    .replace(/\D/g, '')
    .trim();

  if (entered.length < 6) return showAuthAlert(t('errWrongOtp'));

  // Path A: Direct 6-digit OTP (EmailJS Real Gmail OR Instant Built-In Fallback)
  if (pendingOtp.mode === 'direct_code') {
    if (entered !== pendingOtp.code) return showAuthAlert(t('errWrongOtp'));
    const area = document.getElementById('smsBannerArea');
    if (area) area.innerHTML = '';

    if (pendingOtp.purpose === 'forgot') {
      showAuthStep('authResetStep');
      document.getElementById('resetNewPasswordInput')?.focus();
      return;
    }

    if (pendingOtp.purpose === 'email_otp_login') {
      let existing = findUserByEmail(pendingOtp.email);
      if (!existing && cloudDbReady && supabaseClient) {
        const { data: found } = await supabaseClient.rpc('amz_get_user_by_email', { p_email: pendingOtp.email });
        if (found?.ok && found.user) existing = upsertCloudUserLocally(found.user);
      }
      pendingOtp = null;
      if (!existing) return showAuthAlert(t('errAccountNotFound'));
      if (existing.suspended) return showAuthAlert(t('errSuspended'));
      completeSignIn(existing, 'home');
      return;
    }

    const p = pendingOtp.payload || {};
    const newId = 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 900 + 100);
    let user = findUserByEmail(pendingOtp.email);
    if (cloudDbReady && supabaseClient) {
      const { data: reg } = await supabaseClient.rpc('amz_register_user', {
        p_id: user?.id || newId,
        p_name: p.name || pendingOtp.email.split('@')[0],
        p_email: pendingOtp.email,
        p_phone: p.phone || '7500000000',
        p_password_hash: hashUserPassword(p.password || ''),
        p_city: p.city || 'Duhok',
        p_address: p.address || '',
        p_now: Date.now()
      });
      if (reg?.ok && reg.user) {
        user = upsertCloudUserLocally(reg.user, p.password);
        broadcastLivePing('user');
      }
    }
    if (!user) {
      user = {
        id: newId,
        name: p.name || pendingOtp.email.split('@')[0],
        email: pendingOtp.email,
        emailVerified: true,
        phone: p.phone || '7500000000',
        passwordHash: hashUserPassword(p.password || ''),
        city: p.city || 'Duhok',
        address: p.address || '',
        role: 'bidder',
        suspended: false,
        wishlist: [],
        alarms: [],
        createdAt: Date.now()
      };
      state.users.push(user);
    } else {
      user.emailVerified = true;
      if (p.password) setLocalUserPassword(user, p.password);
    }
    saveState();
    pendingOtp = null;
    showToast(t('msgEmailVerified'), 'success');
    completeSignIn(user, 'home');
    return;
  }

  // Path B: Supabase Auth OTP Verification
  if (!supabaseClient) return;
  setAuthLoading('verifyOtpBtn', true);
  try {
    let { data, error } = await supabaseClient.auth.verifyOtp({
      email: pendingOtp.email,
      token: entered,
      type: pendingOtp.supabaseType
    });

    if (error && pendingOtp.supabaseType === 'email') {
      const retry = await supabaseClient.auth.verifyOtp({
        email: pendingOtp.email,
        token: entered,
        type: 'signup'
      });
      if (!retry.error) {
        data = retry.data;
        error = null;
      }
    }

    if (error) return showAuthAlert(mapSupabaseAuthError(error));

    if (pendingOtp.purpose === 'forgot') {
      showAuthStep('authResetStep');
      document.getElementById('resetNewPasswordInput')?.focus();
      return;
    }

    const p = pendingOtp.payload || {};
    const user = syncSupabaseUserToLocal(data?.user, p);
    if (user && p.password) {
      setLocalUserPassword(user, p.password);
      saveState();
    }
    pendingOtp = null;
    showToast(t('msgEmailVerified'), 'success');
    if (user) completeSignIn(user, 'home');
  } finally {
    setAuthLoading('verifyOtpBtn', false);
  }
}

async function handleResetPasswordSubmit(event) {
  event.preventDefault();
  hideAuthAlert();
  const nextPass = document.getElementById('resetNewPasswordInput').value;
  if (nextPass.length < 6) return showAuthAlert(t('errPassShort'));

  if (pendingOtp?.mode === 'direct_code' || pendingOtp?.mode === 'google_verified') {
    if (cloudDbReady && supabaseClient && pendingOtp.email) {
      const { data: rst } = await supabaseClient.rpc('amz_reset_password_by_email', {
        p_email: pendingOtp.email,
        p_new_hash: hashUserPassword(nextPass)
      });
      if (rst?.ok && rst.user) {
        const merged = upsertCloudUserLocally(rst.user, nextPass);
        pendingOtp = null;
        showToast(t('msgPassUpdated'), 'success');
        completeSignIn(merged, 'home');
        return;
      }
    }
    const localUser = findUserByEmail(pendingOtp.email);
    if (localUser) {
      setLocalUserPassword(localUser, nextPass);
      saveState();
      pendingOtp = null;
      showToast(t('msgPassUpdated'), 'success');
      completeSignIn(localUser, 'home');
      return;
    }
  }

  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.updateUser({ password: nextPass });
    if (error) return showAuthAlert(mapSupabaseAuthError(error));
    const user = syncSupabaseUserToLocal(data?.user, pendingOtp?.payload || {});
    if (user) {
      setLocalUserPassword(user, nextPass);
      saveState();
    }
    pendingOtp = null;
    showToast(t('msgPassUpdated'), 'success');
    if (user) completeSignIn(user, 'home');
  }
}

function enterGuestMode() {
  state.currentUserId = null;
  state.guestMode = true;
  adminSessionUnlocked = false;
  adminSettingsUnlocked = false;
  adminFinanceUnlocked = false;
  saveState();
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  switchTab('home');
}

function openAuthFromGuest(mode = 'login') {
  ['auctionDetailModal', 'supportChatModal', 'notificationsModal'].forEach(id => closeModal(id, true));
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  backToAuthMain();
  switchAuthMode(mode);
}

function isDeletedUserRecord(u) {
  return Boolean(!u || u.deleted || String(u.name || '').trim() === 'Deleted User');
}

function completeSignIn(user, targetTab = 'home') {
  if (isDeletedUserRecord(user)) {
    showAuthAlert(t('errAccountNotFound'));
    return;
  }
  state.currentUserId = user.id;
  state.guestMode = false;
  adminSessionUnlocked = user.role === 'admin';
  adminSettingsUnlocked = false;
  adminFinanceUnlocked = false;
  if (user.role === 'admin' && !activeAdminHash) {
    activeAdminHash = state.settings.adminCloudToken || state.settings.adminPassHash || DEFAULT_ADMIN_HASH;
  }
  saveState();
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  showToast(`${t('msgWelcome')} ${user.name}`, 'success');
  switchTab(targetTab);
  if (cloudDbReady) {
    if (user.role === 'admin') refreshCloudAdminBundle();
    else refreshCloudUserBundle();
  }
}

function logoutUser() {
  if (supabaseClient) {
    supabaseClient.auth.signOut().catch(() => {});
  }
  state.currentUserId = null;
  state.guestMode = false;
  state.supportThreads = {};
  adminSessionUnlocked = false;
  adminSettingsUnlocked = false;
  adminFinanceUnlocked = false;
  activeAdminHash = '';
  saveState();
  ['imageZoomModal', 'deleteAccountModal', 'legalModal', 'auctionDetailModal', 'supportChatModal', 'notificationsModal', 'cashReceiptModal', 'stickerPrintModal', 'adminAuctionModal'].forEach(id => closeModal(id, true));
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  backToAuthMain();
}

function requireSignedInUser() {
  const user = getCurrentUser();
  if (!user) {
    showToast(t('guestSignInPrompt'), 'info');
    openAuthFromGuest('login');
    return null;
  }
  if (user.suspended) {
    showToast(t('errSuspended'), 'error');
    return null;
  }
  return user;
}

// =============================================================================
// 6. COMPLETELY HIDDEN ADMIN ACCESS (5-TAP LOGO OR CTRL+SHIFT+A)
// =============================================================================
function handleSecretLogoTap() {
  logoTapCount++;
  clearTimeout(logoTapTimer);
  if (logoTapCount >= 5) {
    logoTapCount = 0;
    openSecretGateModal();
    return;
  }
  logoTapTimer = setTimeout(() => {
    logoTapCount = 0;
  }, 2200);
}

function openSecretGateModal() {
  if (adminSessionUnlocked) {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    switchTab('admin');
    return;
  }
  const err = document.getElementById('secretGateError');
  const idInp = document.getElementById('secretGateIdInput');
  const inp = document.getElementById('secretGateInput');
  if (err) err.classList.add('hidden');
  if (idInp) idInp.value = '';
  if (inp) inp.value = '';
  openModalWithHistory('secretGateModal');
  setTimeout(() => (idInp || inp)?.focus(), 50);
}

let adminFailCount = 0;
let adminLockUntil = 0;

async function handleSecretGateSubmit(event) {
  event.preventDefault();
  const err = document.getElementById('secretGateError');
  const now = Date.now();
  if (now < adminLockUntil) {
    const waitSec = Math.ceil((adminLockUntil - now) / 1000);
    err.textContent = `${t('errWrongAdminPass')} (${waitSec}s)`;
    err.classList.remove('hidden');
    return;
  }
  const enteredId = (document.getElementById('secretGateIdInput')?.value || '').trim();
  const entered = document.getElementById('secretGateInput').value;
  const vaultValid = await verifyAdminVaultAgainstCloud(enteredId, entered);
  if (!vaultValid) {
    adminFailCount++;
    if (adminFailCount >= 5) {
      adminLockUntil = Date.now() + 60000;
      adminFailCount = 0;
    }
    err.textContent = t('errWrongAdminPass');
    err.classList.remove('hidden');
    return;
  }
  adminFailCount = 0;
  closeModal('secretGateModal');
  adminSessionUnlocked = true;
  if (!getCurrentUser()) {
    const owner = state.users.find(u => u.role === 'admin') || state.users[0];
    state.currentUserId = owner.id;
    state.guestMode = false;
    saveState();
  }
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  switchTab('admin');
  if (cloudDbReady) refreshCloudAdminBundle();
}

function toggleAdminWorkspace() {
  if (!adminSessionUnlocked) return;
  switchTab(activeTab === 'admin' ? 'home' : 'admin');
}

const ALL_MODAL_IDS = [
  'imageZoomModal',
  'deleteAccountModal',
  'legalModal',
  'secretGateModal',
  'stickerPrintModal',
  'installAppModal',
  'adminAuctionModal',
  'cashReceiptModal',
  'supportChatModal',
  'notificationsModal',
  'auctionDetailModal'
];

function getTopOpenModalId() {
  for (const id of ALL_MODAL_IDS) {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden') && !el.classList.contains('kb-modal-leave')) return id;
  }
  return null;
}

function openModalWithHistory(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (modalCloseTimers[id]) {
    clearTimeout(modalCloseTimers[id]);
    delete modalCloseTimers[id];
  }
  const wasClosed = el.classList.contains('hidden') || el.classList.contains('kb-modal-leave');
  el.classList.remove('hidden', 'kb-modal-leave', 'kb-modal-enter');
  el.scrollTop = 0;
  const sheetChild = el.firstElementChild;
  if (sheetChild && wasClosed) sheetChild.scrollTop = 0;
  void el.offsetWidth;
  el.classList.add('kb-modal-enter');
  if (wasClosed && !handlingPopState) {
    try {
      window.history.pushState({ kbModal: id }, '');
    } catch (e) {}
  }
}

function closeModal(id, instant = false) {
  const el = document.getElementById(id);
  if (id === 'auctionDetailModal') {
    openDetailAuctionId = null;
    lastRenderedDetailSig = '';
  }
  if (id === 'imageZoomModal') {
    zoomScaled = false;
    document.querySelectorAll('#imageZoomTrack .is-zoomed').forEach(img => img.classList.remove('is-zoomed'));
  }
  if (!el || el.classList.contains('hidden')) return;
  if (modalCloseTimers[id]) {
    clearTimeout(modalCloseTimers[id]);
    delete modalCloseTimers[id];
  }
  if (instant) {
    el.classList.add('hidden');
    el.classList.remove('kb-modal-enter', 'kb-modal-leave');
    return;
  }
  if (el.classList.contains('kb-modal-leave')) return;
  el.classList.remove('kb-modal-enter');
  el.classList.add('kb-modal-leave');
  modalCloseTimers[id] = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('kb-modal-leave');
    delete modalCloseTimers[id];
  }, 190);
}

function openLegalModal() {
  openModalWithHistory('legalModal');
}

function reportAuctionItem(auctionId) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  showToast(t('msgItemReported'), 'info');
}

function isNativeCapacitorShell() {
  const portNum = Number(window.location.port || 0);
  return Boolean(
    window.location.protocol === 'capacitor:'
    || (portNum >= 45820 && portNum <= 45835)
    || (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
  );
}

function openDeleteAccountModal() {
  const user = requireSignedInUser();
  if (!user || user.role === 'admin') return;
  openModalWithHistory('deleteAccountModal');
}

async function confirmDeleteMyAccount() {
  const user = getCurrentUser();
  if (!user || user.role === 'admin') return;
  const uid = user.id;
  closeModal('deleteAccountModal');

  if (supabaseClient) {
    await safeRpc('amz_delete_my_account', { p_user_id: uid });
    await safeRpc('amz_update_user_profile', {
      p_user_id: uid,
      p_name: 'Deleted User',
      p_city: 'Duhok',
      p_address: '',
      p_wishlist: [],
      p_alarms: []
    });
  }

  state.users = state.users.filter(u => u.id !== uid);
  state.notifications = state.notifications.filter(n => n.userId !== uid);
  delete state.supportThreads[uid];
  logoutUser();
  showToast(t('msgAccountDeleted'), 'info');
}

// =============================================================================
// 7. NAVIGATION & MASTER RENDER
// =============================================================================
function handleHeaderAuthAction() {
  if (!getCurrentUser()) openAuthFromGuest('login');
  else switchTab('profile');
}

function switchTab(tab) {
  if (tab === 'admin' && !adminSessionUnlocked) {
    switchTab('home');
    return;
  }
  const prevTab = activeTab;
  activeTab = tab;
  if (tab !== 'admin') {
    adminSettingsUnlocked = false;
    adminFinanceUnlocked = false;
  }

  if (prevTab === 'home' && tab !== 'home' && !handlingPopState) {
    try {
      window.history.pushState({ kbTab: tab }, '');
    } catch (e) {}
  }

  ['home', 'bids', 'wins', 'saved', 'profile', 'admin'].forEach(v => {
    const sec = document.getElementById(`view-${v}`);
    if (!sec) return;
    const isTarget = v === tab;
    sec.classList.toggle('hidden', !isTarget);
    if (isTarget && prevTab !== tab) {
      sec.classList.remove('kb-view-enter');
      void sec.offsetWidth;
      sec.classList.add('kb-view-enter');
    }
  });

  document.getElementById('mobileBottomNav')?.classList.toggle('hidden', tab === 'admin');

  document.querySelectorAll('[data-nav-tab]').forEach(btn => {
    const active = btn.getAttribute('data-nav-tab') === tab;
    btn.className = active
      ? 'px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition bg-brand-600 text-white shadow-sm'
      : 'px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition text-ink-600 hover:text-ink-900 hover:bg-white';
    const ico = btn.querySelector('i');
    if (ico) {
      ico.className = ico.className.replace(/\bph-(fill|bold)\b/, active ? 'ph-fill' : 'ph-bold');
    }
  });

  document.querySelectorAll('[data-mobile-tab]').forEach(btn => {
    const active = btn.getAttribute('data-mobile-tab') === tab;
    btn.className = active
      ? 'flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-extrabold transition text-brand-600 bg-brand-50/90 relative'
      : 'flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition text-ink-600 relative';
    const ico = btn.querySelector('i');
    if (ico) {
      ico.className = ico.className.replace(/\bph-(fill|bold)\b/, active ? 'ph-fill' : 'ph-bold');
    }
  });

  renderAllViews();
  if (prevTab !== tab) window.scrollTo(0, 0);
}

function renderAllViews() {
  const user = getCurrentUser();
  updateSoundIcon();

  document.getElementById('secretAdminSessionBtn')?.classList.toggle('hidden', !adminSessionUnlocked);

  const avatar = document.getElementById('headerUserAvatar');
  const uname = document.getElementById('headerUserName');
  if (avatar && uname) {
    if (user) {
      avatar.textContent = (user.name || 'U').charAt(0).toUpperCase();
      uname.textContent = user.name;
    } else {
      avatar.textContent = '?';
      uname.textContent = t('loginTab');
    }
  }

  const unreadCnt = user ? state.notifications.filter(n => n.userId === user.id && !n.read).length : 0;
  const notifBadge = document.getElementById('notifBadgeCount');
  if (notifBadge) {
    notifBadge.textContent = unreadCnt > 9 ? '9+' : unreadCnt;
    notifBadge.classList.toggle('hidden', unreadCnt === 0);
  }

  const adminPendingSupportCnt = Object.entries(state.supportThreads || {}).filter(([uid, msgs]) => {
    if (uid === 'guest_session' || !Array.isArray(msgs) || msgs.length === 0) return false;
    return msgs[msgs.length - 1]?.sender === 'user';
  }).length;
  const userUnreadSupportCnt = user && user.role !== 'admin'
    ? state.notifications.filter(n => n.userId === user.id && !n.read && n.icon === 'support').length
    : 0;
  const supHeadBadge = document.getElementById('supportHeaderBadge');
  if (supHeadBadge) {
    const cnt = adminSessionUnlocked ? adminPendingSupportCnt : userUnreadSupportCnt;
    supHeadBadge.textContent = cnt > 9 ? '9+' : cnt;
    supHeadBadge.classList.toggle('hidden', cnt === 0);
  }
  const admSupTabBadge = document.getElementById('adminSupportTabBadge');
  if (admSupTabBadge) {
    admSupTabBadge.textContent = adminPendingSupportCnt;
    admSupTabBadge.classList.toggle('hidden', adminPendingSupportCnt === 0);
  }

  const myBidCount = user
    ? state.auctions.filter(a => getAuctionPhase(a) === 'live' && a.bids.some(b => b.userId === user.id)).length
    : 0;
  const myWinsCount = user
    ? state.auctions.filter(a => getAuctionPhase(a) === 'ended' && getLeadingBid(a)?.userId === user.id).length
    : 0;

  ['desktopBidsBadge', 'mobileBidsBadge'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = myBidCount;
    el.classList.toggle('hidden', myBidCount === 0);
  });
  ['desktopWinsBadge', 'mobileWinsBadge'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = myWinsCount;
    el.classList.toggle('hidden', myWinsCount === 0);
  });

  const liveEl = document.getElementById('heroLiveCount');
  if (liveEl) liveEl.textContent = state.auctions.filter(a => getAuctionPhase(a) === 'live').length;
  const totalEl = document.getElementById('heroTotalItemsCount');
  if (totalEl) totalEl.textContent = state.auctions.filter(a => getAuctionPhase(a) !== 'ended').length;

  renderHeroSlide();
  renderHomeCategoryPills();
  if (activeTab === 'home') renderHomeView();
  if (activeTab === 'bids') renderMyBidsView();
  if (activeTab === 'wins') renderWinsView();
  if (activeTab === 'saved') renderSavedView();
  if (activeTab === 'profile') renderProfileView(true);
  if (activeTab === 'admin' && adminSessionUnlocked) renderAdminView(true);
  if (openDetailAuctionId) {
    const openAuc = state.auctions.find(x => x.id === openDetailAuctionId);
    if (openAuc) {
      const ord = findOrderForAuction(openAuc.id, false);
      const sig = [
        openAuc.id,
        openAuc.currentBid,
        openAuc.retailPrice || 0,
        openAuc.description || '',
        openAuc.bids.length,
        getLeadingBid(openAuc)?.id || '',
        getAuctionPhase(openAuc),
        openAuc.title,
        getAuctionImages(openAuc).join('|'),
        ord ? `${ord.id}:${ord.status}` : '',
        user ? `${user.id}:${(user.wishlist || []).includes(openAuc.id)}:${(user.alarms || []).includes(openAuc.id)}` : 'guest',
        state.lang,
        state.settings.currency,
        state.settings.localDeliveryFee,
        state.settings.deliveryFee,
        adminSessionUnlocked
      ].join('::');
      if (sig !== lastRenderedDetailSig) {
        renderAuctionDetail(openDetailAuctionId);
      }
    } else {
      closeModal('auctionDetailModal');
    }
  }
}

// =============================================================================
// 8. HOME & 2-COLUMN MOBILE CARDS (ID + CONDITION + DUAL PRICE + NAMED RIVALRY)
// =============================================================================
function toggleHomeCategoryMenu(event) {
  event.stopPropagation();
  closePopoverMenu('headerLangMenu');
  togglePopoverMenu('homeCategoryMenu');
}

function renderHomeCategoryPills() {
  const activeMeta = KURDBID_CATEGORIES.find(c => c.id === homeCategory) || KURDBID_CATEGORIES[0];
  const btn = document.getElementById('homeCategoryDropdownBtn');
  const btnIcon = document.getElementById('homeCategoryBtnIcon');
  const btnLbl = document.getElementById('homeCategoryBtnLabel');
  if (btn && btnIcon && btnLbl) {
    btnIcon.className = `${activeMeta.icon} ${homeCategory === 'all' ? 'text-brand-600' : 'text-brand-700'} text-sm shrink-0`;
    btnLbl.textContent = t(activeMeta.key);
    btn.className = homeCategory === 'all'
      ? 'kb-search-pill h-[46px] px-3.5 sm:px-4 rounded-2xl hover:border-brand-300 text-xs font-extrabold text-ink-900 flex items-center justify-center gap-1.5 transition'
      : 'h-[46px] px-3.5 sm:px-4 rounded-2xl bg-brand-50 border border-brand-300 shadow-sm text-xs font-extrabold text-brand-700 flex items-center justify-center gap-1.5 transition';
  }

  const menu = document.getElementById('homeCategoryMenu');
  if (!menu) return;
  menu.innerHTML = KURDBID_CATEGORIES.map(c => {
    const active = c.id === homeCategory;
    return `
      <button type="button" onclick="selectHomeCategory('${c.id}')"
        class="w-full px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-between gap-2 transition ${active ? 'bg-brand-50 text-brand-700' : 'text-ink-800 hover:bg-[#F8FAFC]'}">
        <span class="flex items-center gap-2.5 min-w-0">
          <i class="${c.icon} ${active ? 'text-brand-600' : 'text-ink-500'} text-base shrink-0"></i>
          <span class="truncate">${escapeHtml(t(c.key))}</span>
        </span>
        ${active ? '<i class="ph-bold ph-check text-brand-600 text-xs shrink-0"></i>' : ''}
      </button>`;
  }).join('');
}

function selectHomeCategory(cat) {
  const changed = homeCategory !== cat;
  homeCategory = cat;
  closePopoverMenu('homeCategoryMenu');
  lastHomeGridSig = '';
  renderHomeCategoryPills();
  renderHomeView();
  if (changed) animateSubviewEnter('homeAuctionsGrid');
}

function isAuctionWinner(a, user) {
  if (!a || !user) return false;
  const lead = getLeadingBid(a);
  return Boolean(lead && lead.userId === user.id);
}

function canUserViewEndedAuction(a, user) {
  if (!a) return false;
  if (getAuctionPhase(a) !== 'ended') return true;
  if (adminSessionUnlocked || user?.role === 'admin') return true;
  return isAuctionWinner(a, user);
}

function clearHomeSearch() {
  const inp = document.getElementById('homeSearchInput');
  if (!inp) return;
  inp.value = '';
  renderHomeView();
  inp.focus();
}

function renderEmptyStateCard(iconClass, messageText, extraColSpan = '') {
  return `
    <div class="${extraColSpan} bb-card py-12 px-6 text-center space-y-3">
      <div class="w-14 h-14 mx-auto rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center text-2xl shadow-sm">
        <i class="${iconClass}"></i>
      </div>
      <p class="font-display text-sm font-extrabold text-ink-700">${escapeHtml(messageText)}</p>
    </div>`;
}

function renderHomeView() {
  const user = getCurrentUser();
  const rawSearch = document.getElementById('homeSearchInput')?.value || '';
  const query = rawSearch.trim().toLowerCase();
  const clrBtn = document.getElementById('homeSearchClearBtn');
  if (clrBtn) {
    clrBtn.classList.toggle('hidden', rawSearch.length === 0);
    clrBtn.classList.toggle('flex', rawSearch.length > 0);
  }
  const statusFilter = document.getElementById('homeStatusFilter')?.value || 'all';
  const condFilter = document.getElementById('homeConditionFilter')?.value || 'all';
  const sortBy = document.getElementById('homeSortSelect')?.value || 'ending';

  // Public storefront NEVER shows ended auctions — ended items only appear privately to their winner!
  const matchesFilters = a => {
    if (getAuctionPhase(a) === 'ended') return false;
    if (homeCategory !== 'all' && a.category !== homeCategory) return false;
    if (condFilter !== 'all' && a.condition !== condFilter) return false;
    if (query) {
      const hay = `${a.title} ${a.code || ''} ${a.description} ${getCategoryLabel(a.category)}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  };

  const liveMatches = state.auctions.filter(a => getAuctionPhase(a) === 'live' && matchesFilters(a));
  const upcomingItems = state.auctions.filter(a => getAuctionPhase(a) === 'upcoming' && matchesFilters(a));
  const hasLiveMatches = liveMatches.length > 0;

  const upcomingStrip = document.getElementById('upcomingStripSection');
  const upcomingRow = document.getElementById('upcomingCardsRow');

  let mainList = state.auctions.filter(a => {
    if (!matchesFilters(a)) return false;
    const phase = getAuctionPhase(a);
    if (statusFilter === 'all' && !query) return hasLiveMatches ? phase === 'live' : phase === 'upcoming';
    if (statusFilter === 'live') return phase === 'live';
    if (statusFilter === 'upcoming') return phase === 'upcoming';
    return phase !== 'ended';
  });

  mainList.sort((a, b) => {
    const pa = getAuctionPhase(a);
    const pb = getAuctionPhase(b);
    if (sortBy === 'ending') {
      const rank = { live: 0, upcoming: 1 };
      if (rank[pa] !== rank[pb]) return (rank[pa] ?? 9) - (rank[pb] ?? 9);
      return (pa === 'upcoming' ? a.startsAt : a.endsAt) - (pb === 'upcoming' ? b.startsAt : b.endsAt);
    }
    if (sortBy === 'newest') return b.createdAt - a.createdAt;
    if (sortBy === 'priceAsc') return a.currentBid - b.currentBid;
    if (sortBy === 'priceDesc') return b.currentBid - a.currentBid;
    if (sortBy === 'mostBids') return b.bids.length - a.bids.length;
    return 0;
  });

  const headingText = homeCategory !== 'all'
    ? getCategoryLabel(homeCategory)
    : (statusFilter === 'upcoming' || (statusFilter === 'all' && !query && !hasLiveMatches && upcomingItems.length > 0)
        ? t('secUpcoming')
        : (statusFilter === 'all' && !query ? t('secLiveNow') : t('secAllAuctions')));

  const heading = document.getElementById('homeGridHeading');
  if (heading && heading.textContent !== headingText) {
    heading.textContent = headingText;
  }

  const grid = document.getElementById('homeAuctionsGrid');
  if (!grid) return;

  const showUpcoming = statusFilter === 'all' && !query && hasLiveMatches && upcomingItems.length > 0;
  const itemSig = a => [
    a.id,
    a.currentBid,
    a.retailPrice || 0,
    a.description || '',
    a.bids.length,
    getLeadingBid(a)?.userId || '',
    getAuctionPhase(a),
    a.title,
    a.condition,
    getAuctionImages(a).length,
    user ? `${(user.wishlist || []).includes(a.id)}:${(user.alarms || []).includes(a.id)}` : '0:0'
  ].join('|');

  const nextHomeSig = [
    state.lang,
    state.settings.currency,
    homeCategory,
    query,
    headingText,
    showUpcoming ? upcomingItems.map(itemSig).join(';') : 'no-up',
    mainList.map(itemSig).join(';')
  ].join('::');

  if (nextHomeSig === lastHomeGridSig) return;
  lastHomeGridSig = nextHomeSig;

  if (showUpcoming) {
    upcomingStrip.classList.remove('hidden');
    upcomingRow.innerHTML = upcomingItems.map(a => renderAuctionCard(a, user)).join('');
  } else {
    upcomingStrip.classList.add('hidden');
  }

  if (mainList.length === 0) {
    grid.innerHTML = renderEmptyStateCard(query ? 'ph-bold ph-magnifying-glass' : 'ph-duotone ph-gavel', t('emptyAuctions'), 'col-span-full');
    return;
  }
  grid.innerHTML = mainList.map(a => renderAuctionCard(a, user)).join('');
}

// Exact 4-State Countdown Color System:
// Upcoming (دەمێ ئاگەهداریێ) -> Simple Neutral (is-upcoming, ZERO Blue!)
// Live Started (> 10m)       -> Crisp Emerald Green (is-live)
// 10m down to > 3m           -> Vivid Orange (is-warning)
// <= 3m down to 0s           -> Urgent Crimson Red (is-urgent)
function getLiveTimerColorClass(phase, targetTs) {
  if (phase === 'upcoming') return 'is-upcoming';
  if (phase !== 'live') return '';
  const remMs = Math.max(0, (Number(targetTs) || 0) - Date.now());
  if (remMs <= 3 * 60000) return 'is-urgent';
  if (remMs <= 10 * 60000) return 'is-warning';
  return 'is-live';
}

const cardPhotoIdxMap = new Map();
let suppressCardClickUntil = 0;

function handleEditorialCardTap(event, auctionId) {
  if (Date.now() < suppressCardClickUntil) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  openAuctionDetail(auctionId);
}

function setCardPhotoIndex(auctionId, nextIdx) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  const imgs = getAuctionImages(a);
  if (imgs.length <= 1) return;
  const clamped = Math.max(0, Math.min(imgs.length - 1, nextIdx));
  cardPhotoIdxMap.set(auctionId, clamped);

  document.querySelectorAll(`[data-card-gallery="${auctionId}"]`).forEach(gal => {
    const track = gal.querySelector('.kb-card-photo-track');
    if (track) {
      track.classList.remove('is-dragging');
      track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;
    }
    const card = gal.closest('.kb-editorial-card');
    if (card) {
      const amb = card.querySelector('.kb-editorial-ambient');
      if (amb && amb.getAttribute('src') !== imgs[clamped]) {
        amb.setAttribute('src', imgs[clamped]);
      }
      card.querySelectorAll('[data-card-dot]').forEach(dot => {
        const active = Number(dot.getAttribute('data-card-dot')) === clamped;
        dot.className = `${active ? 'w-3.5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40'} rounded-full transition-all duration-200`;
      });
    }
  });
}

function renderKurdBidTimerSquares(a, phase, targetTs) {
  if (phase === 'ended') {
    return `<span class="px-3 py-1 rounded-full bg-[#F1F5F9] text-ink-500 text-xs font-extrabold">${escapeHtml(t('endedBadge'))}</span>`;
  }
  const parts = getCountdownParts(targetTs);
  const pad2 = n => String(n).padStart(2, '0');
  const cls = getLiveTimerColorClass(phase, targetTs);
  const showDays = parts.d > 0;

  // Exactly 3 clean rounded squares: Days | Hours | Min when d > 0, or Hours | Min | Sec when d == 0!
  return `
    <div dir="ltr" data-bb-timer="${a.id}" data-mode="${showDays ? 'dhm' : 'hms'}" class="bb-time-group ${cls}">
      <div class="bb-time-col">
        <div class="bb-time-sq" data-slot="1">${showDays ? parts.d : pad2(parts.h)}</div>
        <span class="bb-time-lbl" data-lbl="1">${escapeHtml(showDays ? t('dayShort') : t('hrShort'))}</span>
      </div>
      <div class="bb-time-col">
        <div class="bb-time-sq" data-slot="2">${showDays ? pad2(parts.h) : pad2(parts.m)}</div>
        <span class="bb-time-lbl" data-lbl="2">${escapeHtml(showDays ? t('hrShort') : t('minShort'))}</span>
      </div>
      <div class="bb-time-col">
        <div class="bb-time-sq" data-slot="3">${showDays ? pad2(parts.m) : pad2(parts.s)}</div>
        <span class="bb-time-lbl" data-lbl="3">${escapeHtml(showDays ? t('minShort') : t('secShort'))}</span>
      </div>
    </div>`;
}

// Full-Bleed Progressive-Blur Editorial 2-Column Item Card (v64):
// Unobstructed photo melting seamlessly into color-adaptive glass + Item Name + Dark Price Pill + 10m/3m Timer + White Pill Bid CTA!
function renderAuctionCard(a, user) {
  const phase = getAuctionPhase(a);
  const lead = getLeadingBid(a);
  const isWinning = user && lead && lead.userId === user.id;
  const hasBid = user && a.bids.some(b => b.userId === user.id);
  const targetTs = phase === 'upcoming' ? a.startsAt : a.endsAt;
  const imgs = getAuctionImages(a);

  let statusPill = '';
  if (phase === 'live' && isWinning) {
    statusPill = `<span class="px-2 py-0.5 rounded-full bg-emerald-500/95 text-white text-[10px] font-extrabold shrink-0 shadow-sm">${escapeHtml(t('winningBadge'))}</span>`;
  } else if (phase === 'live' && hasBid) {
    statusPill = `<span class="px-2 py-0.5 rounded-full bg-rose-500/95 text-white text-[10px] font-extrabold shrink-0 shadow-sm">${escapeHtml(t('outbidBadge'))}</span>`;
  } else if (phase === 'ended' && isWinning) {
    statusPill = `<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shrink-0 shadow-sm">${escapeHtml(t('wonBadge'))}</span>`;
  }

  const multiCardPhotos = imgs.length > 1;
  const curCardIdx = multiCardPhotos ? Math.min(imgs.length - 1, Math.max(0, cardPhotoIdxMap.get(a.id) || 0)) : 0;
  const dotCount = multiCardPhotos ? Math.min(imgs.length, 5) : 3;
  const dotsHtml = Array.from({ length: dotCount }, (_, i) =>
    `<span data-card-dot="${i}" class="${i === curCardIdx ? (multiCardPhotos ? 'w-3.5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/95') : 'w-1.5 h-1.5 bg-white/40'} rounded-full transition-all duration-200"></span>`
  ).join('');

  const timerHtml = phase === 'ended'
    ? `<span class="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold">${escapeHtml(t('endedBadge'))}</span>`
    : renderKurdBidTimerSquares(a, phase, targetTs);

  let btnLabel = t('bidNowBtn');
  if (phase === 'upcoming') btnLabel = t('setAlarmBtn');
  else if (phase === 'ended') btnLabel = t('wonBadge');

  const topPhotoStageHtml = multiCardPhotos
    ? `<div dir="ltr" data-card-gallery="${a.id}" data-count="${imgs.length}" class="kb-editorial-photo-top kb-card-gallery">
         <div class="kb-card-photo-track" style="transform: translate3d(-${curCardIdx * 100}%, 0, 0);">
           ${imgs.map(src => `
             <div class="kb-card-photo-slide">
               <img src="${escapeHtml(src)}" alt="${escapeHtml(a.title)}"
                 class="w-full h-full object-cover object-center pointer-events-none select-none"
                 draggable="false" loading="lazy" decoding="async" />
             </div>`).join('')}
         </div>
       </div>`
    : `<div class="kb-editorial-photo-top">
         <img src="${escapeHtml(imgs[0])}" alt="${escapeHtml(a.title)}"
           class="w-full h-full object-cover object-center pointer-events-none select-none"
           draggable="false" loading="lazy" decoding="async" />
       </div>`;

  return `
    <article onclick="handleEditorialCardTap(event, '${a.id}')"
      class="group kb-editorial-card h-[318px] sm:h-[358px] flex flex-col justify-end cursor-pointer select-none">
      <img src="${escapeHtml(imgs[curCardIdx])}" alt="" aria-hidden="true" class="kb-editorial-ambient" loading="lazy" decoding="async" />
      ${topPhotoStageHtml}
      <div class="kb-editorial-scrim"></div>

      <div class="relative z-10 p-3 sm:p-4 flex flex-col gap-2">
        <div dir="ltr" class="flex items-center justify-center gap-1 pb-0.5" aria-hidden="true">${dotsHtml}</div>

        <h3 dir="auto" class="w-full font-display font-extrabold text-[13.5px] sm:text-[15.5px] text-white truncate leading-snug tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
          ${escapeHtml(a.title)}
        </h3>

        <div class="flex items-center justify-between gap-1.5">
          <span class="px-2.5 py-0.5 rounded-full bg-black/45 border border-white/15 text-white font-display font-black text-xs sm:text-[13.5px] ltr-num shadow-sm">
            ${escapeHtml(formatMoney(a.currentBid))}
          </span>
          ${statusPill}
        </div>

        <div class="kb-card-timer pt-0.5">${timerHtml}</div>

        <button type="button" onclick="event.stopPropagation(); openAuctionDetail('${a.id}', ${phase === 'live'})"
          class="kb-editorial-btn w-full h-[36px] sm:h-[40px] px-3 rounded-full font-display font-extrabold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 transition mt-0.5">
          <span>${escapeHtml(btnLabel)}</span>
        </button>
      </div>
    </article>
  `;
}

// =============================================================================
// 9. BIDDING (+1,000 IQD FLOOR), AUTO-BID, BUY NOW CASH, WISHLIST & ALARMS
// =============================================================================
function toggleWishlist(auctionId) {
  const user = requireSignedInUser();
  if (!user) return;
  if (!Array.isArray(user.wishlist)) user.wishlist = [];
  const idx = user.wishlist.indexOf(auctionId);
  if (idx >= 0) user.wishlist.splice(idx, 1);
  else user.wishlist.push(auctionId);
  saveState();
  syncCloudUserProfile(user);
  renderAllViews();
}

function toggleAlarm(auctionId) {
  const user = requireSignedInUser();
  if (!user) return;
  if (!Array.isArray(user.alarms)) user.alarms = [];
  const idx = user.alarms.indexOf(auctionId);
  if (idx >= 0) {
    user.alarms.splice(idx, 1);
    showToast(t('msgAlarmOff'), 'info');
  } else {
    user.alarms.push(auctionId);
    playChime('alarm');
    showToast(t('msgAlarmOn'), 'alarm');
  }
  saveState();
  syncCloudUserProfile(user);
  renderAllViews();
}

let bidInFlight = false;

async function placeBid(auctionId, rawAmount) {
  if (bidInFlight) return;
  const user = requireSignedInUser();
  if (!user) return;
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;

  const phase = getAuctionPhase(a);
  if (phase === 'upcoming') return showToast(t('errAuctionNotStarted'), 'info');
  if (phase === 'ended') {
    showToast(t('errAuctionEnded'), 'error');
    renderAllViews();
    return;
  }

  const prevLead = getLeadingBid(a);
  if (prevLead && prevLead.userId === user.id) {
    return showToast(t('errAlreadyHighest'), 'info');
  }

  const amount = Math.round(Number(normalizeDigits(rawAmount)));
  const minReq = getMinNextBid(a);
  if (!Number.isFinite(amount) || amount < minReq) {
    return showToast(`${t('errBidTooLow')} ${formatMoney(minReq)}`, 'error');
  }
  if (amount > 1000000000) {
    return showToast(t('errBidTooHigh'), 'error');
  }

  bidInFlight = true;
  const submitBtn = document.getElementById('detailBidSubmitBtn');
  if (submitBtn) submitBtn.disabled = true;
  try {
    if (cloudDbReady && supabaseClient) {
      const nowTs = Date.now();
      const { data: res, error } = await supabaseClient.rpc('amz_place_bid', {
        p_auction_id: auctionId,
        p_user_id: user.id,
        p_user_name: user.name,
        p_amount: amount,
        p_now: nowTs
      });
      if (!error && res) {
        if (!res.ok) {
          await refreshCloudAuctions();
          if (res.error === 'ALREADY_HIGHEST') return showToast(t('errAlreadyHighest'), 'info');
          if (res.error === 'ENDED') return showToast(t('errAuctionEnded'), 'error');
          if (res.error === 'SUSPENDED') return showToast(t('errSuspended'), 'error');
          if (res.error === 'BID_TOO_LOW') return showToast(`${t('errBidTooLow')} ${formatMoney(res.minReq || minReq)}`, 'error');
          return;
        }
        a.currentBid = amount;
        a.bids.push({
          id: 'bid_' + nowTs,
          userId: user.id,
          userName: user.name,
          amount,
          time: nowTs
        });
        if (res.extended) a.endsAt = nowTs + 30000;
        saveState();
        renderAllViews();
        await refreshCloudAuctions();
        broadcastLivePing('auctions');
        if (res.notifiedUserId) {
          broadcastLivePing('notif', res.notifiedUserId);
        }
        playChime('bid');
        showToast(res.extended ? `${t('msgBidSuccess')} ${t('msgExtendedSnipe')}` : t('msgBidSuccess'), 'success');
        return;
      }
    }

    a.currentBid = amount;
    a.bids.push({
      id: 'bid_' + Date.now(),
      userId: user.id,
      userName: user.name,
      amount,
      time: Date.now()
    });

    if (prevLead && prevLead.userId !== user.id) {
      pushUserNotification(prevLead.userId, 'outbid', `${user.name} • ${a.title} (${a.code}): ${formatMoney(amount)}`, a.id);
    }

    runAutoBidEngine(a);

    let extended = false;
    if (state.settings.antiSnipe && (a.endsAt - Date.now()) < 30000) {
      a.endsAt = Date.now() + 30000;
      extended = true;
    }

    saveState();
    playChime('bid');
    showToast(extended ? `${t('msgBidSuccess')} ${t('msgExtendedSnipe')}` : t('msgBidSuccess'), 'success');
    renderAllViews();
  } finally {
    bidInFlight = false;
    const btnNow = document.getElementById('detailBidSubmitBtn');
    if (btnNow) btnNow.disabled = false;
  }
}

function runAutoBidEngine() {
  return;
}

async function handleSetAutoBid(event) {
  if (event && event.preventDefault) event.preventDefault();
}

function clearAutoBid() {
  return;
}

async function handleBuyNowCash() {
  return;
}

function shareAuction(auctionId) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  const isLocalOrNative = window.location.protocol === 'capacitor:'
    || window.location.hostname === 'localhost'
    || window.location.hostname === '127.0.0.1';
  const cleanPath = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
  const baseUrl = isLocalOrNative
    ? `${String(KB_CFG.liveWebUrl || 'https://kurdbid-app.pages.dev').replace(/\/+$/, '')}/`
    : (window.location.origin + cleanPath);
  const shareUrl = `${baseUrl}?item=${encodeURIComponent(a.code || a.id)}`;
  const text = `[${a.code}] ${a.title} — ${formatMoney(a.currentBid)} | Kurd Bid`;
  if (navigator.share) {
    navigator.share({ title: a.title, text, url: shareUrl }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(`${text}\n${shareUrl}`).catch(() => {});
    showToast(t('shareCopiedMsg'), 'info');
  } else {
    showToast(t('shareCopiedMsg'), 'info');
  }
}

// =============================================================================
// 10. SIMPLE KURD BID ITEM SHEET (MULTI-PHOTO + STEPPER + 1 LIST + ZOOM)
// =============================================================================
function openAuctionDetail(auctionId, highlightBid = false) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  if (!canUserViewEndedAuction(a, getCurrentUser())) {
    showToast(t('errAuctionEnded'), 'info');
    return;
  }
  if (openDetailAuctionId !== auctionId) {
    detailGalleryIdx = cardPhotoIdxMap.get(auctionId) || 0;
  }
  openDetailAuctionId = auctionId;
  lastRenderedDetailSig = '';
  renderAuctionDetail(auctionId);
  openModalWithHistory('auctionDetailModal');
  if (highlightBid) {
    const bidWrap = document.getElementById('detailBidActionWrap');
    if (bidWrap) {
      bidWrap.classList.remove('bid-flash');
      void bidWrap.offsetWidth;
      bidWrap.classList.add('bid-flash');
    }
  }
}

function selectDetailPhoto(auctionId, idx, clampOnly = false) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  const imgs = getAuctionImages(a);
  if (!imgs.length) return;
  const nextIdx = clampOnly
    ? Math.max(0, Math.min(imgs.length - 1, idx))
    : ((idx % imgs.length) + imgs.length) % imgs.length;
  detailGalleryIdx = nextIdx;
  cardPhotoIdxMap.set(auctionId, detailGalleryIdx);

  const track = document.getElementById('detailPhotoTrack');
  if (track) {
    track.classList.remove('is-dragging');
    track.style.transform = `translate3d(-${detailGalleryIdx * 100}%, 0, 0)`;
  }
  const counterEl = document.getElementById('detailPhotoCounter');
  if (counterEl) counterEl.textContent = `${detailGalleryIdx + 1} / ${imgs.length}`;
  document.querySelectorAll('[data-detail-dot]').forEach(dot => {
    const active = Number(dot.getAttribute('data-detail-dot')) === detailGalleryIdx;
    dot.className = `h-1.5 rounded-full transition-all duration-200 ${active ? 'w-4 bg-white' : 'w-1.5 bg-white/45'}`;
  });
  document.querySelectorAll('[data-detail-thumb]').forEach(btn => {
    const active = Number(btn.getAttribute('data-detail-thumb')) === detailGalleryIdx;
    btn.className = active
      ? 'w-14 h-14 rounded-xl overflow-hidden border-2 border-brand-600 shadow-sm shrink-0 transition'
      : 'w-14 h-14 rounded-xl overflow-hidden border border-[#EAECF2] opacity-65 hover:opacity-100 shrink-0 transition';
  });
  setCardPhotoIndex(auctionId, detailGalleryIdx);
}

function stepDetailPhoto(auctionId, delta) {
  selectDetailPhoto(auctionId, detailGalleryIdx + delta, false);
}

function openImageZoomModal(auctionId, startIdx = null) {
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  zoomGalleryImages = getAuctionImages(a);
  const idx = startIdx !== null ? startIdx : detailGalleryIdx;
  zoomGalleryIdx = Math.max(0, Math.min(zoomGalleryImages.length - 1, Number(idx) || 0));
  zoomScaled = false;
  renderZoomModalState(true);
  openModalWithHistory('imageZoomModal');
}

function renderZoomModalState(rebuildSlides = false) {
  const track = document.getElementById('imageZoomTrack');
  const cnt = document.getElementById('imageZoomCounter');
  const prevBtn = document.getElementById('imageZoomPrevBtn');
  const nextBtn = document.getElementById('imageZoomNextBtn');
  const dots = document.getElementById('imageZoomDots');
  if (!track || !zoomGalleryImages.length) return;

  if (rebuildSlides || track.children.length !== zoomGalleryImages.length) {
    track.innerHTML = zoomGalleryImages.map((src, i) => `
      <div class="kb-zoom-slide">
        <img data-zoom-slide-img="${i}" src="${escapeHtml(src)}" alt=""
          class="kb-zoom-img max-w-full max-h-[78vh] object-contain rounded-2xl shadow-2xl cursor-zoom-in select-none pointer-events-none"
          draggable="false" decoding="async" />
      </div>`).join('');
  }

  track.classList.remove('is-dragging');
  track.style.transform = `translate3d(-${zoomGalleryIdx * 100}%, 0, 0)`;

  track.querySelectorAll('[data-zoom-slide-img]').forEach(imgEl => {
    const isCur = Number(imgEl.getAttribute('data-zoom-slide-img')) === zoomGalleryIdx;
    imgEl.classList.toggle('is-zoomed', isCur && zoomScaled);
  });

  if (cnt) cnt.textContent = `${zoomGalleryIdx + 1} / ${zoomGalleryImages.length}`;

  const multi = zoomGalleryImages.length > 1;
  if (prevBtn) {
    prevBtn.classList.toggle('hidden', !multi);
    prevBtn.classList.toggle('flex', multi);
  }
  if (nextBtn) {
    nextBtn.classList.toggle('hidden', !multi);
    nextBtn.classList.toggle('flex', multi);
  }
  if (dots) {
    dots.innerHTML = multi
      ? zoomGalleryImages.map((_, i) => `
          <button type="button" onclick="setZoomGalleryIndex(${i})"
            class="h-2 rounded-full transition-all ${i === zoomGalleryIdx ? 'w-6 bg-white' : 'w-2 bg-white/40'}"></button>`).join('')
      : '';
  }
}

function setZoomGalleryIndex(idx, clampOnly = false) {
  if (!zoomGalleryImages.length) return;
  const nextIdx = clampOnly
    ? Math.max(0, Math.min(zoomGalleryImages.length - 1, idx))
    : ((idx % zoomGalleryImages.length) + zoomGalleryImages.length) % zoomGalleryImages.length;
  zoomGalleryIdx = nextIdx;
  zoomScaled = false;
  renderZoomModalState(false);
  if (openDetailAuctionId) selectDetailPhoto(openDetailAuctionId, zoomGalleryIdx, true);
}

function stepZoomGallery(delta) {
  setZoomGalleryIndex(zoomGalleryIdx + delta, false);
}

function toggleZoomScale(event) {
  if (event && event.target && event.target.closest('button')) return;
  zoomScaled = !zoomScaled;
  const activeImg = document.querySelector(`#imageZoomTrack [data-zoom-slide-img="${zoomGalleryIdx}"]`);
  if (activeImg) activeImg.classList.toggle('is-zoomed', zoomScaled);
}

function adminRemoveFakeBid(auctionId, bidId) {
  if (!adminSessionUnlocked) return;
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a || !Array.isArray(a.bids)) return;
  if (!confirm(t('confirmRemoveBid'))) return;
  a.bids = a.bids.filter(b => String(b.id) !== String(bidId));
  a.bids.sort((x, y) => (Number(x.amount) || 0) - (Number(y.amount) || 0) || (Number(x.time) || 0) - (Number(y.time) || 0));
  a.currentBid = a.bids.length > 0
    ? Math.max(...a.bids.map(b => Number(b.amount) || 0))
    : a.startPrice;
  lastRenderedDetailSig = '';
  saveState();
  syncCloudAdminUpsertAuction(a);
  showToast(t('msgBidRemoved'), 'success');
  renderAllViews();
}

function updateCheckoutCityFee(auctionId) {
  const a = state.auctions.find(x => x.id === auctionId);
  const citySel = document.getElementById('checkoutCityInput');
  if (!a || !citySel) return;
  const fee = getDeliveryFeeForCity(citySel.value);
  const total = a.currentBid + fee;
  const feeEl = document.getElementById('checkoutFeeVal');
  const totEl = document.getElementById('checkoutTotalVal');
  const btnEl = document.getElementById('checkoutSubmitBtn');
  if (feeEl) feeEl.textContent = formatMoney(fee);
  if (totEl) totEl.textContent = formatMoney(total);
  if (btnEl) btnEl.textContent = `${t('confirmCashOrderBtn')} (${formatMoney(total)})`;
}

function adjustCustomBid(auctionId, deltaSteps) {
  const a = state.auctions.find(x => x.id === auctionId);
  const inp = document.getElementById('customBidInput');
  if (!a || !inp) return;
  const step = getEffectiveStep(a);
  const minNext = getMinNextBid(a);
  const curr = Math.round(Number(normalizeDigits(inp.value))) || minNext;
  const nextVal = Math.max(minNext, curr + deltaSteps * step);
  inp.value = nextVal;
}

function renderAuctionDetail(auctionId) {
  const box = document.getElementById('auctionDetailBody');
  const a = state.auctions.find(x => x.id === auctionId);
  if (!box || !a) return;

  const user = getCurrentUser();
  if (!canUserViewEndedAuction(a, user)) {
    closeModal('auctionDetailModal');
    return;
  }
  const phase = getAuctionPhase(a);
  const lead = getLeadingBid(a);
  const isLeadingNow = user && phase === 'live' && lead && lead.userId === user.id;
  const isWinner = user && phase === 'ended' && lead && lead.userId === user.id;
  const isAlarmed = user && (user.alarms || []).includes(a.id);
  const isWished = user && (user.wishlist || []).includes(a.id);
  const existingOrder = findOrderForAuction(a.id, false);
  const step = getEffectiveStep(a);
  const minNext = getMinNextBid(a);
  const cond = getConditionMeta(a.condition);
  const targetTs = phase === 'upcoming' ? a.startsAt : a.endsAt;
  const countdownText = phase === 'ended' ? t('endedBadge') : formatCompactCountdown(targetTs);
  const detailTier = getTimerTier(phase, targetTs);
  const cdParts = getCountdownParts(targetTs);
  const pad2 = n => String(n).padStart(2, '0');
  const imgs = getAuctionImages(a);
  if (detailGalleryIdx >= imgs.length) detailGalleryIdx = 0;
  const userCity = user?.city || 'Duhok';
  const deliveryFee = getDeliveryFeeForCity(userCity);
  const totalCash = a.currentBid + deliveryFee;

  lastRenderedDetailSig = [
    a.id,
    a.currentBid,
    a.retailPrice || 0,
    a.description || '',
    a.bids.length,
    lead?.id || '',
    phase,
    a.title,
    imgs.join('|'),
    existingOrder ? `${existingOrder.id}:${existingOrder.status}` : '',
    user ? `${user.id}:${isWished}:${isAlarmed}` : 'guest',
    state.lang,
    state.settings.currency,
    state.settings.localDeliveryFee,
    state.settings.deliveryFee,
    adminSessionUnlocked
  ].join('::');

  const historyHtml = a.bids.length === 0
    ? `<div class="py-4 px-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-ink-600 text-center">${escapeHtml(t('noBidsYet'))}</div>`
    : [...a.bids].reverse().slice(0, 15).map((b, idx) => `
      <div class="flex items-center justify-between gap-2 py-2.5 px-3 rounded-2xl ${idx === 0 ? 'bg-brand-50/80 border border-brand-200 bid-flash' : 'bg-[#F8FAFC]'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 h-7 rounded-xl ${idx === 0 ? 'bg-amber-100 border border-amber-300 text-amber-600' : 'bg-white border border-[#E2E8F0] text-ink-600'} flex items-center justify-center text-xs font-black shrink-0">
            ${idx === 0 ? '<i class="ph-fill ph-crown text-sm"></i>' : (a.bids.length - idx)}
          </span>
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-ink-900 truncate">${escapeHtml(b.userName)}</div>
            <div class="text-[10px] text-ink-400 ltr-num">${formatTimeAgo(b.time)}</div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <div class="font-display font-black text-xs sm:text-sm ${idx === 0 ? 'text-brand-700' : 'text-ink-700'} ltr-num">${escapeHtml(formatMoney(b.amount))}</div>
          ${adminSessionUnlocked ? `
            <button type="button" onclick="adminRemoveFakeBid('${a.id}', '${escapeHtml(b.id)}')" title="${escapeHtml(t('removeFakeBidTip'))}"
              class="w-7 h-7 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 transition">
              <i class="ph-bold ph-trash text-xs"></i>
            </button>` : ''}
        </div>
      </div>`).join('');

  let actionArea = '';
  if (phase === 'upcoming') {
    actionArea = `
      <button type="button" onclick="toggleAlarm('${a.id}')"
        class="w-full h-[48px] rounded-2xl ${isAlarmed ? 'bg-amber-500 text-ink-900' : 'bg-ink-900 hover:bg-ink-800 text-white'} font-extrabold text-sm flex items-center justify-center gap-2 transition">
        <i class="${isAlarmed ? 'ph-fill ph-bell-ringing' : 'ph-bold ph-bell'} text-lg"></i>
        <span>${escapeHtml(isAlarmed ? t('alarmActiveBtn') : t('setAlarmBtn'))}</span>
      </button>`;
  } else if (phase === 'ended') {
    if (isWinner) {
      if (existingOrder) {
        const st = getOrderStatusMeta(existingOrder.status);
        actionArea = `
          <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="font-display font-black text-sm text-emerald-800 flex items-center gap-1.5"><i class="ph-fill ph-check-circle text-lg"></i> ${escapeHtml(t('orderConfirmedMsg'))}</span>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-black border ${st.cls}">${escapeHtml(st.label)}</span>
            </div>
            <div class="text-xs text-emerald-900 font-semibold">${escapeHtml(existingOrder.city)} — ${escapeHtml(existingOrder.address)}</div>
            <div class="flex items-center justify-between pt-2 border-t border-emerald-200 text-xs font-black text-emerald-900">
              <span>${escapeHtml(t('totalCashLabel'))}</span>
              <span class="ltr-num">${escapeHtml(formatMoney(existingOrder.totalCash))}</span>
            </div>
            <button type="button" onclick="openCashReceipt('${existingOrder.id}')"
              class="w-full h-10 rounded-xl bg-white border border-emerald-300 text-emerald-800 font-extrabold text-xs flex items-center justify-center gap-1.5">
              <i class="ph-bold ph-receipt"></i> ${escapeHtml(t('viewReceiptBtn'))}
            </button>
          </div>`;
      } else {
        actionArea = `
          <form onsubmit="handleConfirmCashOrder(event, '${a.id}')" class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
            <div class="font-display font-black text-sm text-emerald-800 flex items-center gap-1.5">
              <i class="ph-fill ph-trophy text-lg"></i> ${escapeHtml(t('wonBadge'))} — ${escapeHtml(t('confirmCashDeliveryTitle'))}
            </div>
            <div class="p-3 rounded-xl bg-white border border-emerald-200 space-y-1 text-xs">
              <div class="flex justify-between"><span class="text-ink-600">${escapeHtml(t('currentBidLabel'))}</span><strong class="ltr-num">${escapeHtml(formatMoney(a.currentBid))}</strong></div>
              <div class="flex justify-between"><span class="text-ink-600">${escapeHtml(t('deliveryFeeLabel'))}</span><strong id="checkoutFeeVal" class="ltr-num">${escapeHtml(formatMoney(deliveryFee))}</strong></div>
              <div class="flex justify-between pt-1 border-t border-[#F1F5F9] font-black text-emerald-700"><span>${escapeHtml(t('totalCashLabel'))}</span><span id="checkoutTotalVal" class="ltr-num">${escapeHtml(formatMoney(totalCash))}</span></div>
            </div>
            <select id="checkoutCityInput" onchange="updateCheckoutCityFee('${escapeHtml(a.id)}')"
              class="w-full h-[42px] px-3.5 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-ink-900 focus:border-emerald-600 cursor-pointer">
              ${KURDBID_CITY_OPTIONS.map(c =>
                `<option value="${c.value}" ${userCity === c.value ? 'selected' : ''}>${c.label}</option>`
              ).join('')}
            </select>
            <input id="checkoutAddressInput" type="text" required value="${escapeHtml(user.address || '')}"
              placeholder="${escapeHtml(t('addressPlaceholder'))}"
              class="w-full h-[42px] px-3.5 rounded-xl bg-white border border-emerald-200 text-xs font-semibold focus:border-emerald-600" />
            <input id="checkoutNotesInput" type="text" placeholder="${escapeHtml(t('deliveryNotesPlaceholder'))}"
              class="w-full h-[40px] px-3.5 rounded-xl bg-white border border-emerald-200 text-xs font-medium focus:border-emerald-600" />
            <button id="checkoutSubmitBtn" type="submit" class="w-full h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition">
              ${escapeHtml(t('confirmCashOrderBtn'))} (${escapeHtml(formatMoney(totalCash))})
            </button>
          </form>`;
      }
    } else {
      actionArea = `
        <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-center space-y-0.5">
          <div class="font-display font-black text-sm text-ink-900">${escapeHtml(t('endedBadge'))}</div>
          <div class="text-xs text-ink-600">${lead ? `${escapeHtml(t('highestBidder'))}: <strong>${escapeHtml(lead.userName)}</strong>` : escapeHtml(t('noBidsYet'))}</div>
        </div>`;
    }
  } else if (isLeadingNow) {
    actionArea = `
      <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center flex items-center justify-center gap-2 text-emerald-800 font-display font-black text-sm">
        <i class="ph-fill ph-seal-check text-lg text-emerald-600"></i>
        <span>${escapeHtml(t('winningBadge'))} (${escapeHtml(formatMoney(a.currentBid))})</span>
      </div>`;
  } else {
    actionArea = `
      <form onsubmit="handleCustomBidSubmit(event, '${a.id}')" class="space-y-2.5">
        <div dir="ltr" class="flex items-center gap-2">
          <button type="button" onclick="adjustCustomBid('${a.id}', -1)"
            class="w-12 h-12 rounded-2xl bg-[#F4F5F9] hover:bg-slate-200/70 border border-[#E2E8F0] text-ink-900 font-black text-xl flex items-center justify-center shrink-0 transition active:scale-95" aria-label="Decrease">−</button>
          <input id="customBidInput" type="number" dir="ltr" min="${minNext}" step="${step}" value="${minNext}"
            class="flex-1 min-w-0 h-12 px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white text-base sm:text-lg font-black tabular-nums text-center text-ink-900" />
          <button type="button" onclick="adjustCustomBid('${a.id}', 1)"
            class="w-12 h-12 rounded-2xl bg-brand-50 hover:bg-brand-100 border border-brand-200 text-brand-700 font-black text-xl flex items-center justify-center shrink-0 transition active:scale-95" aria-label="Increase">+</button>
        </div>

        <button id="detailBidSubmitBtn" type="submit"
          class="w-full h-[50px] px-5 rounded-2xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] disabled:opacity-60 text-white font-display font-black text-sm flex items-center justify-center gap-2 transition">
          <i class="ph-fill ph-gavel text-base"></i>
          <span>${escapeHtml(t('bidNowBtn'))}</span>
        </button>

        <div class="text-center text-[11px] font-bold text-ink-400">
          ${escapeHtml(String(t('minStepRuleNote') || '').split(':')[0])}: <span class="ltr-num">+${escapeHtml(formatMoney(step))}</span>
        </div>
      </form>`;
  }

  box.innerHTML = `
    <div id="detailStickyHeader" class="sticky top-0 z-10 bb-glass px-4 pt-3 pb-2.5 border-b border-[#EAECF2] select-none">
      <div class="kb-sheet-grabber"></div>
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold inline-flex items-center gap-1.5 shrink-0 ${cond.cls}">
            <span class="w-1.5 h-1.5 rounded-full ${cond.dotCls}"></span>
            <span>${escapeHtml(cond.shortLabel)}</span>
          </span>
          <span class="text-[11px] font-bold text-ink-400 ltr-num truncate">${escapeHtml(a.code || a.id)}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${phase !== 'ended' ? `
            <button type="button" onclick="toggleAlarm('${a.id}')" class="w-9 h-9 rounded-xl bg-[#F4F5F9] hover:bg-amber-50 flex items-center justify-center transition" aria-label="Alarm">
              <i class="${isAlarmed ? 'ph-fill ph-bell-ringing text-amber-500' : 'ph-bold ph-bell text-ink-700'} text-sm sm:text-base"></i>
            </button>` : ''}
          <button type="button" onclick="toggleWishlist('${a.id}')" class="w-9 h-9 rounded-xl bg-[#F4F5F9] hover:bg-rose-50 flex items-center justify-center transition" aria-label="Wishlist">
            <i class="${isWished ? 'ph-fill ph-heart text-rose-500' : 'ph-bold ph-heart text-ink-700'} text-sm sm:text-base"></i>
          </button>
          <button type="button" onclick="shareAuction('${a.id}')" class="w-9 h-9 rounded-xl bg-[#F4F5F9] hover:bg-brand-50 flex items-center justify-center text-ink-700 transition" aria-label="Share">
            <i class="ph-bold ph-share-network text-sm sm:text-base"></i>
          </button>
          <button type="button" onclick="reportAuctionItem('${a.id}')" class="w-9 h-9 rounded-xl bg-[#F4F5F9] hover:bg-rose-50 flex items-center justify-center text-ink-500 hover:text-rose-600 transition" title="${escapeHtml(t('reportItemBtn'))}" aria-label="Report">
            <i class="ph-bold ph-flag text-sm sm:text-base"></i>
          </button>
          <button type="button" id="detailCloseBtn" onclick="closeModal('auctionDetailModal')" class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-ink-900 hover:bg-ink-700 text-white shadow-sm flex items-center justify-center transition shrink-0" aria-label="Close">
            <i class="ph-bold ph-x text-base sm:text-lg"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="p-4 sm:p-5 space-y-4">
      <!-- 1. 120fps Multi-Photo Swipeable Horizontal Slider (Touch + Mouse) + Tap-to-Zoom -->
      <div class="space-y-2">
        <div id="detailPhotoViewport" dir="ltr" data-detail-gallery="${a.id}" data-count="${imgs.length}"
          class="kb-gallery-viewport rounded-2xl overflow-hidden border border-[#EAECF2] bg-[#F8FAFC] aspect-[16/10] relative select-none">
          <div id="detailPhotoTrack" class="kb-gallery-track" style="transform: translate3d(-${detailGalleryIdx * 100}%, 0, 0);">
            ${imgs.map(src => `
              <div class="kb-gallery-slide">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(a.title)}"
                  class="w-full h-full object-cover pointer-events-none select-none" draggable="false" decoding="async" />
              </div>`).join('')}
          </div>

          <button type="button" onclick="event.stopPropagation(); openImageZoomModal('${a.id}')" aria-label="Zoom"
            class="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-xl bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition">
            <i class="ph-bold ph-arrows-out-simple text-sm"></i>
          </button>

          ${imgs.length > 1 ? `
            <button type="button" onclick="event.stopPropagation(); stepDetailPhoto('${a.id}', -1)" aria-label="Previous photo"
              class="absolute top-1/2 -translate-y-1/2 left-2.5 z-10 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition">
              <i class="ph-bold ph-caret-left text-sm"></i>
            </button>
            <button type="button" onclick="event.stopPropagation(); stepDetailPhoto('${a.id}', 1)" aria-label="Next photo"
              class="absolute top-1/2 -translate-y-1/2 right-2.5 z-10 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition">
              <i class="ph-bold ph-caret-right text-sm"></i>
            </button>
            <div id="detailPhotoDots" class="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 px-2.5 py-1 rounded-full bg-black/45 flex items-center gap-1.5 pointer-events-none">
              ${imgs.map((_, i) => `<span data-detail-dot="${i}" class="h-1.5 rounded-full transition-all duration-200 ${i === detailGalleryIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/45'}"></span>`).join('')}
            </div>
            <span id="detailPhotoCounter" class="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-extrabold ltr-num pointer-events-none">
              ${detailGalleryIdx + 1} / ${imgs.length}
            </span>` : ''}
        </div>

        ${imgs.length > 1 ? `
          <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            ${imgs.map((src, idx) => `
              <button type="button" data-detail-thumb="${idx}" onclick="selectDetailPhoto('${a.id}', ${idx})"
                class="${idx === detailGalleryIdx ? 'w-14 h-14 rounded-xl overflow-hidden border-2 border-brand-600 shadow-sm shrink-0 transition' : 'w-14 h-14 rounded-xl overflow-hidden border border-[#EAECF2] opacity-65 hover:opacity-100 shrink-0 transition'}">
                <img src="${escapeHtml(src)}" alt="" class="w-full h-full object-cover pointer-events-none" draggable="false" loading="lazy" />
              </button>`).join('')}
          </div>` : ''}
      </div>

      <!-- 2. Clean Kurd Bid Title Row -->
      <div class="flex items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
        <h2 class="font-display font-black text-base sm:text-lg text-ink-900 leading-snug">${escapeHtml(a.title)}</h2>
      </div>

      <!-- 3. Eye-Catching Current Auction Price + 3 Clean Timer Squares -->
      <div class="kb-detail-price-card p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3.5">
        <div class="space-y-0.5">
          <span class="block text-[11px] font-bold text-ink-500">${escapeHtml(t('currentBidLabel'))}</span>
          <span class="kb-price-main font-display font-black text-2xl sm:text-[26px] tracking-tight ltr-num block leading-tight">${escapeHtml(formatMoney(a.currentBid))}</span>
        </div>

        <div class="flex flex-col items-end">
          ${renderKurdBidTimerSquares(a, phase, targetTs)}
        </div>
      </div>

      <!-- 4. Simple Kurd Bid Stepper + 1-Tap Bid Button (Where Real Bids Happen Inside Item!) -->
      <div id="detailBidActionWrap" class="rounded-2xl transition">
        ${actionArea}
      </div>

      <!-- 5. Item Information Section (نرخێ دروست + Product ID + Condition + Product Details) -->
      <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#EAECF2] space-y-2.5 text-xs">
        <div class="font-display font-extrabold text-xs text-ink-900 flex items-center gap-1.5 pb-1.5 border-b border-[#E8ECF2]">
          <i class="ph-fill ph-info text-brand-600 text-sm"></i>
          <span>${escapeHtml(t('productDetailsTitle'))}</span>
        </div>
        ${Number(a.retailPrice || 0) > 0 ? `
        <div class="flex items-center justify-between text-ink-600">
          <span class="font-bold text-ink-700">${escapeHtml(t('realPriceLabel'))}</span>
          <strong class="kb-real-strike text-sm font-black ltr-num">${escapeHtml(formatMoney(a.retailPrice))}</strong>
        </div>` : ''}
        <div class="flex items-center justify-between text-ink-600">
          <span class="font-semibold">Product ID</span>
          <strong class="text-ink-900 ltr-num">${escapeHtml(a.code || a.id)}</strong>
        </div>
        <div class="flex items-center justify-between text-ink-600">
          <span class="font-semibold">${escapeHtml(t('conditionLabel'))}</span>
          <strong class="text-ink-900">${escapeHtml(cond.label)}</strong>
        </div>
        ${lead ? `
        <div class="flex items-center justify-between text-ink-600">
          <span class="font-semibold">${escapeHtml(t('highestBidder'))}</span>
          <strong class="text-ink-900">${escapeHtml(lead.userName)}</strong>
        </div>` : ''}
        <div class="pt-2 border-t border-[#E8ECF2]">
          <p class="text-xs text-ink-600 leading-relaxed whitespace-pre-line">${escapeHtml((a.description || '').trim() || cond.label)}</p>
        </div>
      </div>

      <!-- 6. Single Clean Bid List (Zero Duplication!) -->
      <div class="space-y-2 pt-2 border-t border-[#F1F5F9]">
        <div class="flex items-center justify-between">
          <h3 class="font-display font-extrabold text-xs sm:text-sm text-ink-800">${escapeHtml(t('bidsCountWord'))}</h3>
          <span class="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-black ltr-num">${a.bids.length}</span>
        </div>
        <div class="space-y-1.5 max-h-56 overflow-y-auto pe-0.5">${historyHtml}</div>
      </div>
    </div>
  `;
}

function handleCustomBidSubmit(event, auctionId) {
  event.preventDefault();
  placeBid(auctionId, document.getElementById('customBidInput')?.value);
}

function handleConfirmCashOrder(event, auctionId) {
  event.preventDefault();
  const user = requireSignedInUser();
  if (!user) return;
  const a = state.auctions.find(x => x.id === auctionId);
  if (!a) return;
  if (state.orders.some(o => o.auctionId === a.id && o.status !== 'cancelled' && o.status !== 'deleted')) {
    renderAllViews();
    return;
  }
  const selectedCity = document.getElementById('checkoutCityInput')?.value || user.city || 'Duhok';
  const address = document.getElementById('checkoutAddressInput').value.trim();
  const notes = document.getElementById('checkoutNotesInput').value.trim();
  if (!address) return;

  const fee = getDeliveryFeeForCity(selectedCity);
  const newOrder = {
    id: 'ORD-' + Math.floor(1002 + Math.random() * 8990),
    auctionId: a.id,
    auctionCode: a.code || a.id,
    auctionTitle: a.title,
    winnerId: user.id,
    winnerName: user.name,
    winnerPhone: user.phone,
    city: selectedCity,
    address,
    notes,
    itemAmount: a.currentBid,
    deliveryFee: fee,
    totalCash: a.currentBid + fee,
    status: 'pending',
    createdAt: Date.now()
  };
  state.orders.unshift(newOrder);
  user.city = selectedCity;
  user.address = address;
  pushUserNotification(user.id, 'win', `${t('orderConfirmedMsg')} (${a.code})`, a.id);
  saveState();
  syncCloudUserProfile(user);
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_create_order', { p_order: newOrder })
      .then(() => broadcastLivePing('order'));
  }
  playChime('win');
  showToast(t('orderConfirmedMsg'), 'success');
  renderAllViews();
}

function openCashReceipt(orderId) {
  const o = state.orders.find(x => x.id === orderId);
  const box = document.getElementById('cashReceiptBody');
  if (!o || !box) return;
  const st = getOrderStatusMeta(o.status);
  box.innerHTML = `
    <div class="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
      <div class="flex items-center gap-2">
        <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg"><i class="ph-bold ph-receipt"></i></div>
        <div>
          <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('receiptModalTitle'))}</h3>
          <span class="text-[11px] font-bold text-ink-400 ltr-num">${escapeHtml(o.id)} • ${escapeHtml(o.auctionCode || '')}</span>
        </div>
      </div>
      <button type="button" onclick="closeModal('cashReceiptModal')" class="w-9 h-9 rounded-xl bg-[#F8FAFC] text-ink-700 flex items-center justify-center shrink-0" aria-label="Close"><i class="ph-bold ph-x text-base"></i></button>
    </div>
    <div class="space-y-2 text-xs">
      <div class="font-extrabold text-ink-900">${escapeHtml(o.auctionTitle)}</div>
      <div class="flex justify-between text-ink-600"><span>${escapeHtml(t('productIdLabel'))}</span><strong class="text-ink-900 ltr-num">${escapeHtml(o.auctionCode || '—')}</strong></div>
      <div class="flex justify-between text-ink-600"><span>${escapeHtml(t('fullNameLabel'))}</span><strong class="text-ink-900">${escapeHtml(o.winnerName)}</strong></div>
      <div class="flex justify-between text-ink-600"><span>${escapeHtml(t('phoneLabel'))}</span><strong class="text-ink-900 ltr-num">+964 ${escapeHtml(formatIraqPhone(o.winnerPhone))}</strong></div>
      <div class="flex justify-between text-ink-600"><span>${escapeHtml(t('cityLabel'))}</span><strong class="text-ink-900">${escapeHtml(o.city)}</strong></div>
      <div class="text-ink-600 pt-1">${escapeHtml(o.address)}</div>
    </div>
    <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5 text-xs">
      <div class="flex justify-between"><span>${escapeHtml(t('currentBidLabel'))}</span><strong class="ltr-num">${escapeHtml(formatMoney(o.itemAmount))}</strong></div>
      <div class="flex justify-between"><span>${escapeHtml(t('deliveryFeeLabel'))}</span><strong class="ltr-num">${escapeHtml(formatMoney(o.deliveryFee))}</strong></div>
      <div class="flex justify-between pt-1.5 border-t border-[#E2E8F0] font-black text-sm text-emerald-700">
        <span>${escapeHtml(t('totalCashLabel'))}</span>
        <span class="ltr-num">${escapeHtml(formatMoney(o.totalCash))}</span>
      </div>
    </div>
    <div class="flex items-center justify-between">
      <span class="px-3 py-1 rounded-full text-[11px] font-extrabold border ${st.cls}">${escapeHtml(st.label)}</span>
      <span class="text-[11px] font-extrabold text-emerald-700 flex items-center gap-1"><i class="ph-fill ph-money"></i> ${escapeHtml(t('cashOnlyBadge'))}</span>
    </div>
  `;
  openModalWithHistory('cashReceiptModal');
}

// =============================================================================
// 11. PRINTABLE PRODUCT & DELIVERY STICKER GENERATOR (FOR OWNER!)
// =============================================================================
function openProductSticker(auctionId, orderId = null) {
  const card = document.getElementById('printableStickerCard');
  if (!card) return;
  const order = orderId
    ? state.orders.find(o => o && o.id === orderId && o.status !== 'deleted')
    : findOrderForAuction(auctionId, true);
  const a = state.auctions.find(x => x.id === auctionId) || (order ? {
    id: order.auctionId || auctionId,
    code: order.auctionCode || 'ID-0001',
    title: order.auctionTitle || '',
    condition: 'new',
    currentBid: order.itemAmount || 0,
    startPrice: order.itemAmount || 0,
    endsAt: Date.now() - 1000,
    bids: []
  } : null);
  if (!a) return;

  const lead = getLeadingBid(a);
  const winnerUser = lead ? state.users.find(u => u.id === lead.userId) : null;
  const cond = getConditionMeta(a.condition);
  const fee = getDeliveryFeeForCity(order?.city || winnerUser?.city || 'Duhok');

  const customerBlock = order
    ? `
      <div class="border-t-2 border-dashed border-ink-900 pt-2.5 space-y-1 text-xs">
        <div class="flex justify-between"><span class="font-bold">${escapeHtml(t('fullNameLabel'))}:</span><strong>${escapeHtml(order.winnerName)}</strong></div>
        <div class="flex justify-between"><span class="font-bold">Tel:</span><strong class="ltr-num">+964 ${escapeHtml(formatIraqPhone(order.winnerPhone))}</strong></div>
        <div class="font-bold">${escapeHtml(order.city)} — ${escapeHtml(order.address)}</div>
        ${order.notes ? `<div class="text-[11px] italic">${escapeHtml(order.notes)}</div>` : ''}
      </div>
      <div class="rounded-xl bg-ink-900 text-white p-3 text-center space-y-0.5">
        <div class="text-[10px] font-bold uppercase tracking-wider opacity-85">${escapeHtml(t('stickerCodBoxLabel'))}</div>
        <div class="font-display font-black text-xl ltr-num">${escapeHtml(formatMoney(order.totalCash))}</div>
      </div>`
    : (getAuctionPhase(a) === 'ended' && lead
      ? `
        <div class="border-t-2 border-dashed border-ink-900 pt-2.5 space-y-1 text-xs">
          <div class="flex justify-between"><span class="font-bold">${escapeHtml(t('highestBidder'))}:</span><strong>${escapeHtml(winnerUser ? winnerUser.name : lead.userName)}</strong></div>
          ${winnerUser ? `<div class="flex justify-between"><span class="font-bold">Tel:</span><strong class="ltr-num">+964 ${escapeHtml(formatIraqPhone(winnerUser.phone))}</strong></div>` : ''}
          ${winnerUser ? `<div class="font-bold">${escapeHtml(winnerUser.city || '')} — ${escapeHtml(winnerUser.address || '')}</div>` : ''}
        </div>
        <div class="rounded-xl bg-ink-900 text-white p-3 text-center space-y-0.5">
          <div class="text-[10px] font-bold uppercase tracking-wider opacity-85">${escapeHtml(t('stickerCodBoxLabel'))}</div>
          <div class="font-display font-black text-xl ltr-num">${escapeHtml(formatMoney(a.currentBid + fee))}</div>
        </div>`
      : `
        <div class="rounded-xl border border-ink-900 p-2.5 text-center text-xs font-extrabold">
          ${escapeHtml(t('stickerWarehouseNote'))}
        </div>`);

  card.innerHTML = `
    <div class="flex items-center justify-between border-b-2 border-ink-900 pb-2">
      <div>
        <div class="font-display font-black text-base tracking-tight">KURD BID</div>
        <div class="text-[10px] font-bold">${escapeHtml(t('cashGuaranteeShort'))}</div>
      </div>
      <div class="px-3 py-1 rounded-lg bg-ink-900 text-white font-black text-base ltr-num">
        ${escapeHtml(a.code)}
      </div>
    </div>

    <div class="py-1 text-center">
      ${makeBarcodeSvg(a.code)}
      <div class="text-[11px] font-black tracking-widest ltr-num mt-0.5">${escapeHtml(a.code)}</div>
    </div>

    <div class="space-y-1.5 text-xs">
      <div class="font-display font-black text-sm leading-snug">${escapeHtml(a.title)}</div>
      <div class="flex items-center justify-between gap-2">
        <span class="px-2 py-0.5 rounded border border-ink-900 font-extrabold text-[11px]">${escapeHtml(cond.label)}</span>
        <span class="font-bold ltr-num">${escapeHtml(formatMoney(a.currentBid || a.startPrice || 0))}</span>
      </div>
    </div>

    ${customerBlock}
  `;

  openModalWithHistory('stickerPrintModal');
}

// =============================================================================
// 12. NOTIFICATIONS, MY BIDS (2-COL), WINS & SAVED (2-COL)
// =============================================================================
function openNotificationsModal() {
  const user = requireSignedInUser();
  if (!user) return;
  renderNotificationsList();
  openModalWithHistory('notificationsModal');
}

function markAllNotificationsRead() {
  const user = getCurrentUser();
  if (!user) return;
  state.notifications.forEach(n => {
    if (n.userId === user.id) n.read = true;
  });
  saveState();
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_mark_notifs_read', { p_user_id: user.id, p_notif_id: null });
  }
  renderNotificationsList();
  renderAllViews();
}

function renderNotificationsList() {
  const user = getCurrentUser();
  const list = document.getElementById('notificationsList');
  if (!user || !list) return;
  const items = state.notifications.filter(n => {
    if (n.userId !== user.id) return false;
    if (!n.auctionId) return true;
    const auc = state.auctions.find(a => a.id === n.auctionId);
    return !auc || canUserViewEndedAuction(auc, user);
  });
  if (items.length === 0) {
    list.innerHTML = `<div class="bb-card p-8 text-center text-xs font-bold text-ink-600">${escapeHtml(t('emptyNotifs'))}</div>`;
    return;
  }
  const iconMap = {
    outbid: 'ph-fill ph-arrow-circle-up text-rose-500 bg-rose-50',
    win: 'ph-fill ph-trophy text-emerald-600 bg-emerald-50',
    alarm: 'ph-fill ph-bell-ringing text-amber-600 bg-amber-50',
    support: 'ph-fill ph-headset text-brand-600 bg-brand-50'
  };
  list.innerHTML = items.map(n => `
    <div onclick="handleNotificationClick('${n.id}', '${n.auctionId || ''}')"
      class="bb-card p-3.5 flex items-start gap-3 cursor-pointer ${n.read ? 'opacity-75' : 'border-brand-300 bg-brand-50/30'}">
      <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconMap[n.icon] || iconMap.alarm}">
        <i class="${(iconMap[n.icon] || iconMap.alarm).split(' ').slice(0, 2).join(' ')} text-lg"></i>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-xs font-bold text-ink-900 leading-snug">${escapeHtml(n.text)}</p>
        <span class="text-[10px] text-ink-400 ltr-num">${formatTimeAgo(n.time)}</span>
      </div>
      ${!n.read ? `<span class="w-2 h-2 rounded-full bg-brand-600 mt-1.5 shrink-0"></span>` : ''}
    </div>
  `).join('');
}

function handleNotificationClick(notifId, auctionId) {
  const user = getCurrentUser();
  const n = state.notifications.find(x => x.id === notifId);
  if (n) n.read = true;
  saveState();
  if (cloudDbReady && supabaseClient && user) {
    safeRpc('amz_mark_notifs_read', { p_user_id: user.id, p_notif_id: notifId });
  }
  closeModal('notificationsModal');
  renderAllViews();
  if (n && n.icon === 'support') {
    openSupportModal();
    return;
  }
  if (auctionId && state.auctions.some(a => a.id === auctionId)) {
    openAuctionDetail(auctionId);
  }
}

function setMyBidsFilter(f) {
  const changed = myBidsFilter !== f;
  myBidsFilter = f;
  renderMyBidsView();
  if (changed) animateSubviewEnter('myBidsBody');
}

function renderMyBidsView() {
  const user = getCurrentUser();
  const box = document.getElementById('myBidsBody');
  if (!box) return;

  document.querySelectorAll('[data-bids-filter]').forEach(btn => {
    const active = btn.getAttribute('data-bids-filter') === myBidsFilter;
    btn.className = active
      ? 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition bg-brand-600 text-white shadow-sm'
      : 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition text-ink-600 hover:text-ink-900';
  });

  if (!user) {
    box.innerHTML = renderGuestPromptCard();
    return;
  }

  // Only show active live auctions OR auctions this user WON — ended items lost by this user disappear completely!
  let list = state.auctions.filter(a => a.bids.some(b => b.userId === user.id) && canUserViewEndedAuction(a, user));
  if (myBidsFilter === 'winning') list = list.filter(a => getLeadingBid(a)?.userId === user.id);
  else if (myBidsFilter === 'outbid') list = list.filter(a => getAuctionPhase(a) === 'live' && getLeadingBid(a)?.userId !== user.id);

  if (list.length === 0) {
    box.innerHTML = renderEmptyStateCard('ph-duotone ph-gavel', t('emptyMyBids'));
    return;
  }
  box.innerHTML = `<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">${list.map(a => renderAuctionCard(a, user)).join('')}</div>`;
}

function renderWinsView() {
  const user = getCurrentUser();
  const box = document.getElementById('winsBody');
  if (!box) return;
  if (!user) {
    box.innerHTML = renderGuestPromptCard();
    return;
  }

  const wonList = state.auctions.filter(a => getAuctionPhase(a) === 'ended' && getLeadingBid(a)?.userId === user.id);
  if (wonList.length === 0) {
    box.innerHTML = renderEmptyStateCard('ph-duotone ph-trophy', t('emptyWins'));
    return;
  }

  box.innerHTML = wonList.map(a => {
    const order = findOrderForAuction(a.id, true);
    const activeOrder = order && order.status !== 'cancelled' ? order : null;
    const st = order ? getOrderStatusMeta(order.status) : null;
    const fee = getDeliveryFeeForCity(user.city || 'Duhok');
    const steps = [t('statusPending'), t('statusConfirmed'), t('statusDelivering'), t('statusDelivered')];
    const coverImg = getAuctionImages(a)[0];

    return `
      <div class="bb-card p-4 sm:p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div class="flex items-center gap-3 cursor-pointer min-w-0" onclick="openAuctionDetail('${a.id}')">
            <img src="${escapeHtml(coverImg)}" alt="" class="w-16 h-16 rounded-2xl object-cover border border-[#E8ECF2] shrink-0" />
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black">${escapeHtml(t('wonBadge'))}</span>
                <span class="px-2 py-0.5 rounded-md bg-ink-900 text-white text-[10px] font-black ltr-num">${escapeHtml(a.code)}</span>
              </div>
              <h3 class="font-display font-black text-sm sm:text-base text-ink-900 mt-0.5 truncate hover:text-brand-600 transition">${escapeHtml(a.title)}</h3>
              <div class="text-xs font-black text-brand-700 ltr-num mt-0.5">
                ${escapeHtml(formatMoney(activeOrder ? activeOrder.totalCash : a.currentBid + fee))}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            ${activeOrder ? `<button type="button" onclick="openCashReceipt('${activeOrder.id}')" class="h-9 px-3 rounded-xl bg-[#F8FAFC] hover:bg-brand-50 border border-[#E2E8F0] text-ink-800 text-xs font-extrabold flex items-center gap-1"><i class="ph-bold ph-receipt"></i> ${escapeHtml(t('viewReceiptBtn'))}</button>` : ''}
            ${st ? `<span class="inline-block px-3 py-1.5 rounded-xl text-xs font-extrabold border ${st.cls}">${escapeHtml(st.label)}</span>` : ''}
            ${!activeOrder ? `<button type="button" onclick="openAuctionDetail('${a.id}')" class="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition">${escapeHtml(t('confirmCashOrderBtn'))}</button>` : ''}
          </div>
        </div>

        ${activeOrder ? `
          <div class="pt-3 border-t border-[#F1F5F9] space-y-2">
            <div class="flex items-center gap-1.5">
              ${steps.map((_, idx) => {
                const active = st.step >= idx + 1;
                return `
                  <div class="flex items-center ${idx < steps.length - 1 ? 'flex-1' : ''} gap-1.5">
                    <div class="w-6 h-6 rounded-full ${active ? 'bg-emerald-500 text-white' : 'bg-[#E2E8F0] text-ink-400'} flex items-center justify-center text-[11px] font-black shrink-0">
                      ${active ? '<i class="ph-bold ph-check"></i>' : idx + 1}
                    </div>
                    ${idx < steps.length - 1 ? `<div class="step-line ${st.step > idx + 1 ? 'bg-emerald-500' : 'bg-[#E2E8F0]'}"></div>` : ''}
                  </div>`;
              }).join('')}
            </div>
            <div class="grid grid-cols-4 gap-1 text-[10px] font-bold text-ink-600">
              ${steps.map((lbl, idx) => `<div class="${idx === 3 ? 'text-end' : idx === 0 ? 'text-start' : 'text-center'} ${st.step >= idx + 1 ? 'text-emerald-700' : ''} truncate">${escapeHtml(lbl)}</div>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }).join('');
}

function setSavedSubTab(tab) {
  const changed = savedSubTab !== tab;
  savedSubTab = tab;
  renderSavedView();
  if (changed) animateSubviewEnter('savedBody');
}

function renderSavedView() {
  const user = getCurrentUser();
  const box = document.getElementById('savedBody');
  if (!box) return;

  document.querySelectorAll('[data-saved-tab]').forEach(btn => {
    const active = btn.getAttribute('data-saved-tab') === savedSubTab;
    btn.className = active
      ? 'px-4 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-brand-600 text-white shadow-sm'
      : 'px-4 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 text-ink-600 hover:text-ink-900';
  });

  if (!user) {
    box.innerHTML = renderGuestPromptCard();
    return;
  }

  const ids = savedSubTab === 'wishlist' ? (user.wishlist || []) : (user.alarms || []);
  const list = state.auctions.filter(a => {
    if (!ids.includes(a.id)) return false;
    if (savedSubTab === 'alarms') return getAuctionPhase(a) !== 'ended';
    return canUserViewEndedAuction(a, user);
  });
  if (list.length === 0) {
    box.innerHTML = renderEmptyStateCard(
      savedSubTab === 'wishlist' ? 'ph-duotone ph-heart' : 'ph-duotone ph-bell-ringing',
      savedSubTab === 'wishlist' ? t('emptyWishlist') : t('emptyAlarms')
    );
    return;
  }
  box.innerHTML = `<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">${list.map(a => renderAuctionCard(a, user)).join('')}</div>`;
}

function renderGuestPromptCard() {
  return `
    <div class="bb-card p-8 text-center space-y-4">
      <div class="w-14 h-14 mx-auto rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center text-3xl">
        <i class="ph-bold ph-user-circle"></i>
      </div>
      <p class="text-sm font-bold text-ink-700">${escapeHtml(t('guestSignInPrompt'))}</p>
      <button type="button" onclick="openAuthFromGuest('login')"
        class="h-[46px] px-6 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm transition">
        ${escapeHtml(t('loginRegisterBtn'))}
      </button>
    </div>`;
}

// =============================================================================
// 13. PROFILE & LIVE SUPPORT CHAT
// =============================================================================
function captureContainerFormDrafts(container) {
  if (!container) return null;
  const activeEl = document.activeElement;
  const focusedId = (activeEl && container.contains(activeEl) && activeEl.id) ? activeEl.id : null;
  const selStart = (focusedId && typeof activeEl.selectionStart === 'number') ? activeEl.selectionStart : null;
  const selEnd = (focusedId && typeof activeEl.selectionEnd === 'number') ? activeEl.selectionEnd : null;
  const yearMenu = document.getElementById('adminRevYearMenu');
  const yearMenuOpen = Boolean(yearMenu && !yearMenu.classList.contains('hidden'));
  if (!focusedId && !yearMenuOpen) return null;
  const values = {};
  container.querySelectorAll('input[id], textarea[id], select[id]').forEach(el => {
    values[el.id] = el.type === 'checkbox' ? el.checked : el.value;
  });
  return { focusedId, selStart, selEnd, values, yearMenuOpen };
}

function restoreContainerFormDrafts(container, snap) {
  if (!container || !snap) return;
  Object.keys(snap.values).forEach(id => {
    const el = document.getElementById(id);
    if (!el || !container.contains(el)) return;
    if (el.type === 'checkbox') el.checked = Boolean(snap.values[id]);
    else el.value = snap.values[id];
  });
  if (snap.yearMenuOpen) {
    const ym = document.getElementById('adminRevYearMenu');
    if (ym) ym.classList.remove('hidden');
  }
  if (snap.focusedId) {
    const fEl = document.getElementById(snap.focusedId);
    if (fEl && container.contains(fEl)) {
      try { fEl.focus({ preventScroll: true }); } catch (e) { fEl.focus(); }
      try {
        if (snap.selStart !== null && typeof fEl.setSelectionRange === 'function') {
          fEl.setSelectionRange(snap.selStart, snap.selEnd);
        }
      } catch (e) {}
    }
  }
}

function renderProfileView(preserveDrafts = false) {
  const user = getCurrentUser();
  const box = document.getElementById('profileDynamicContent');
  if (!box) return;
  const draftSnap = preserveDrafts ? captureContainerFormDrafts(box) : null;

  if (!user) {
    box.innerHTML = `
      ${renderGuestPromptCard()}
      <div class="bb-card p-5 flex items-center justify-between gap-4">
        <div class="space-y-0.5">
          <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('supportCardTitle'))}</h3>
          <p class="text-xs text-ink-600">${escapeHtml(t('supportCardSub'))}</p>
        </div>
        <button type="button" onclick="openSupportModal()" class="h-[42px] px-4 rounded-xl bg-brand-600 text-white font-extrabold text-xs shrink-0">${escapeHtml(t('openSupportBtn'))}</button>
      </div>
      <div class="bb-card p-4 flex items-center justify-between gap-3">
        <button type="button" onclick="openLegalModal()" class="w-full flex items-center justify-between text-xs font-extrabold text-ink-700 hover:text-brand-600 transition">
          <span class="flex items-center gap-2"><i class="ph-fill ph-shield-check text-brand-600 text-base"></i> ${escapeHtml(t('legalBtnLabel'))}</span>
          <i class="ph-bold ph-caret-left rtl:rotate-0 ltr:rotate-180 text-ink-400"></i>
        </button>
      </div>`;
    return;
  }

  const bidsCnt = state.auctions.filter(a => a.bids.some(b => b.userId === user.id) && canUserViewEndedAuction(a, user)).length;
  const winsCnt = state.auctions.filter(a => getAuctionPhase(a) === 'ended' && getLeadingBid(a)?.userId === user.id).length;
  const alarmsCnt = state.auctions.filter(a => (user.alarms || []).includes(a.id) && getAuctionPhase(a) !== 'ended').length;

  box.innerHTML = `
    <div class="bb-card p-5 sm:p-6 space-y-4">
      <div class="flex items-center gap-3.5">
        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 text-white font-display font-black text-2xl flex items-center justify-center shadow-sm shrink-0">
          ${escapeHtml((user.name || 'U').charAt(0).toUpperCase())}
        </div>
        <div class="min-w-0">
          <h2 class="font-display font-black text-lg sm:text-xl text-ink-900 truncate">${escapeHtml(user.name)}</h2>
          ${user.phone ? `<div class="text-xs font-bold text-ink-600 ltr-num">+964 ${escapeHtml(formatIraqPhone(user.phone))}</div>` : ''}
          ${user.email ? `<div class="text-xs font-semibold text-brand-700 ltr-num truncate mt-0.5">${escapeHtml(user.email)}</div>` : ''}
          <div class="flex items-center gap-1.5 flex-wrap mt-1">
            ${user.email ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-extrabold border border-brand-200">
              <i class="ph-fill ph-seal-check"></i> ${escapeHtml(t('emailVerifiedBadge'))}
            </span>` : ''}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 pt-2 border-t border-[#F1F5F9]">
        <div class="p-2.5 rounded-2xl bg-[#F8FAFC] text-center">
          <div class="font-display font-black text-lg text-brand-700 ltr-num">${bidsCnt}</div>
          <div class="text-[11px] font-bold text-ink-600">${escapeHtml(t('statMyBidsCount'))}</div>
        </div>
        <div class="p-2.5 rounded-2xl bg-[#F8FAFC] text-center">
          <div class="font-display font-black text-lg text-emerald-600 ltr-num">${winsCnt}</div>
          <div class="text-[11px] font-bold text-ink-600">${escapeHtml(t('statMyWinsCount'))}</div>
        </div>
        <div class="p-2.5 rounded-2xl bg-[#F8FAFC] text-center">
          <div class="font-display font-black text-lg text-amber-600 ltr-num">${alarmsCnt}</div>
          <div class="text-[11px] font-bold text-ink-600">${escapeHtml(t('statMyAlarmsCount'))}</div>
        </div>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
        <span class="text-xs font-extrabold text-ink-800 flex items-center gap-2">
          <i class="ph-fill ${state.darkMode ? 'ph-moon-stars text-brand-600' : 'ph-sun text-amber-500'} text-base"></i>
          ${escapeHtml(t('nightModeLabel'))}
        </span>
        <button type="button" onclick="toggleThemeMode()"
          class="w-11 h-6 rounded-full transition relative ${state.darkMode ? 'bg-brand-600' : 'bg-[#CBD5E1]'}">
          <span class="w-5 h-5 rounded-full bg-white shadow absolute top-0.5 transition-all ${state.darkMode ? 'end-0.5' : 'start-0.5'}"></span>
        </button>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
        <span class="text-xs font-extrabold text-ink-800 flex items-center gap-2">
          <i class="ph-bold ${state.soundEnabled ? 'ph-speaker-high text-brand-600' : 'ph-speaker-slash text-ink-400'} text-base"></i>
          ${escapeHtml(t('soundPrefLabel'))}
        </span>
        <button type="button" onclick="toggleSound()"
          class="w-11 h-6 rounded-full transition relative ${state.soundEnabled ? 'bg-brand-600' : 'bg-[#CBD5E1]'}">
          <span class="w-5 h-5 rounded-full bg-white shadow absolute top-0.5 transition-all ${state.soundEnabled ? 'end-0.5' : 'start-0.5'}"></span>
        </button>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
        <span class="text-xs font-extrabold text-ink-800 flex items-center gap-2">
          <i class="ph-fill ${state.systemNotifs ? 'ph-bell-ringing text-brand-600' : 'ph-bell-slash text-ink-400'} text-base"></i>
          ${escapeHtml(t('systemNotifLabel'))}
        </span>
        <button type="button" onclick="toggleSystemNotifications()"
          class="w-11 h-6 rounded-full transition relative ${state.systemNotifs ? 'bg-brand-600' : 'bg-[#CBD5E1]'}">
          <span class="w-5 h-5 rounded-full bg-white shadow absolute top-0.5 transition-all ${state.systemNotifs ? 'end-0.5' : 'start-0.5'}"></span>
        </button>
      </div>
    </div>

    <div class="bb-card kb-support-banner p-4 sm:p-5 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-2xl bg-brand-600 text-white flex items-center justify-center text-lg shrink-0">
          <i class="ph-fill ph-headset"></i>
        </div>
        <div class="min-w-0">
          <h3 class="font-display font-black text-xs sm:text-sm text-ink-900 truncate">${escapeHtml(t('supportCardTitle'))}</h3>
          <p class="text-[11px] text-ink-600 line-clamp-1">${escapeHtml(t('supportCardSub'))}</p>
        </div>
      </div>
      <button type="button" onclick="openSupportModal()"
        class="h-10 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shrink-0 transition">
        ${escapeHtml(t('openSupportBtn'))}
      </button>
    </div>

    <div class="bb-card p-5 sm:p-6 space-y-4">
      <h3 class="font-display font-black text-sm sm:text-base text-ink-900">${escapeHtml(t('editInfoTitle'))}</h3>
      <form onsubmit="handleProfileSave(event)" class="space-y-3.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-ink-700 mb-1">${escapeHtml(t('fullNameLabel'))}</label>
            <input id="profName" type="text" required value="${escapeHtml(user.name)}"
              class="w-full h-[44px] px-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white focus:border-brand-600 text-sm font-medium" />
          </div>
          <div>
            <label class="block text-xs font-bold text-ink-700 mb-1">${escapeHtml(t('cityLabel'))}</label>
            <select id="profCity" class="w-full h-[44px] px-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-semibold focus:border-brand-600 cursor-pointer">
              ${KURDBID_CITY_OPTIONS.map(c =>
                `<option value="${c.value}" ${user.city === c.value ? 'selected' : ''}>${c.label}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-ink-700 mb-1">${escapeHtml(t('addressLabel'))}</label>
          <input id="profAddress" type="text" required value="${escapeHtml(user.address || '')}"
            class="w-full h-[44px] px-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white focus:border-brand-600 text-sm font-medium" />
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button type="submit" class="h-[44px] px-5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs transition flex items-center gap-2">
            <i class="ph-bold ph-floppy-disk"></i> ${escapeHtml(t('saveChangesBtn'))}
          </button>
          <button type="button" onclick="logoutUser()" class="h-[44px] px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-xs transition flex items-center gap-1.5">
            <i class="ph-bold ph-sign-out"></i> ${escapeHtml(t('logoutBtn'))}
          </button>
        </div>
      </form>
    </div>

    ${user.role !== 'admin' ? `
    <div class="bb-card p-5 sm:p-6 space-y-3.5">
      <h3 class="font-display font-black text-sm sm:text-base text-ink-900">${escapeHtml(t('changePassTitle'))}</h3>
      <form onsubmit="handleUserPassChange(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input id="profCurPass" type="password" dir="ltr" required placeholder="${escapeHtml(t('currentPassPlaceholder'))}"
          class="w-full h-[44px] px-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:border-brand-600 text-left" />
        <input id="profNewPass" type="password" dir="ltr" required minlength="6" placeholder="${escapeHtml(t('newPassPlaceholder'))}"
          class="w-full h-[44px] px-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:border-brand-600 text-left" />
        <div class="sm:col-span-2">
          <button type="submit" class="h-[42px] px-5 rounded-2xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs transition">
            ${escapeHtml(t('updatePassBtn'))}
          </button>
        </div>
      </form>
    </div>` : ''}

    <div class="bb-card p-5 sm:p-6 space-y-3">
      <button type="button" onclick="openLegalModal()"
        class="w-full h-[44px] px-4 rounded-2xl bg-[#F8FAFC] hover:bg-brand-50 border border-[#E2E8F0] text-ink-800 font-extrabold text-xs flex items-center justify-between transition">
        <span class="flex items-center gap-2">
          <i class="ph-fill ph-shield-check text-brand-600 text-base"></i>
          <span>${escapeHtml(t('legalBtnLabel'))}</span>
        </span>
        <i class="ph-bold ph-caret-left rtl:rotate-0 ltr:rotate-180 text-ink-400"></i>
      </button>

      ${user.role !== 'admin' ? `
        <button type="button" onclick="openDeleteAccountModal()"
          class="w-full h-[44px] px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-extrabold text-xs flex items-center justify-center gap-2 transition">
          <i class="ph-bold ph-trash text-sm"></i>
          <span>${escapeHtml(t('deleteAccountBtn'))}</span>
        </button>` : ''}
    </div>
  `;
  if (draftSnap) restoreContainerFormDrafts(box, draftSnap);
}

function handleProfileSave(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) return;
  user.name = document.getElementById('profName').value.trim() || user.name;
  user.city = document.getElementById('profCity').value;
  user.address = document.getElementById('profAddress').value.trim();
  saveState();
  syncCloudUserProfile(user);
  showToast(t('msgSaved'), 'success');
  renderAllViews();
}

async function handleUserPassChange(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user || user.role === 'admin') return;
  const cur = document.getElementById('profCurPass').value;
  const next = document.getElementById('profNewPass').value;
  if (next.length < 6) return showToast(t('errPassShort'), 'error');

  if (cloudDbReady && supabaseClient) {
    const { data: ok } = await supabaseClient.rpc('amz_change_user_password', {
      p_user_id: user.id,
      p_old_hash: hashUserPassword(cur),
      p_new_hash: hashUserPassword(next)
    });
    if (ok === false && !matchesLocalUserPassword(user, cur)) {
      return showToast(t('errWrongCredentials'), 'error');
    }
  } else if (!matchesLocalUserPassword(user, cur)) {
    return showToast(t('errWrongCredentials'), 'error');
  }
  setLocalUserPassword(user, next);
  saveState();
  event.target.reset();
  showToast(t('msgPassUpdated'), 'success');
}

function getSupportThreadId() {
  const u = getCurrentUser();
  return u && u.role !== 'admin' ? u.id : null;
}

function openSupportModal() {
  const curr = getCurrentUser();
  if (adminSessionUnlocked || curr?.role === 'admin') {
    adminSubTab = 'support';
    switchTab('admin');
    refreshCloudAdminBundle();
    return;
  }
  const user = requireSignedInUser();
  if (!user) return;

  const tag = document.getElementById('supportCustomerAccountTag');
  if (tag) tag.innerHTML = `${escapeHtml(user.name)} • <span class="ltr-num">+964 ${escapeHtml(formatIraqPhone(user.phone))}</span>`;

  let markedSupportNotif = false;
  state.notifications.forEach(n => {
    if (n.userId === user.id && n.icon === 'support' && !n.read) {
      n.read = true;
      markedSupportNotif = true;
      if (cloudDbReady && supabaseClient) {
        safeRpc('amz_mark_notifs_read', { p_user_id: user.id, p_notif_id: n.id });
      }
    }
  });

  const tid = user.id;
  if (!Array.isArray(state.supportThreads[tid])) {
    state.supportThreads[tid] = [];
  }
  if (markedSupportNotif) {
    saveState();
    renderAllViews();
  }
  renderSupportMessages();
  openModalWithHistory('supportChatModal');
  refreshCloudUserBundle();
  setTimeout(() => document.getElementById('supportMessageInput')?.focus(), 50);
}

function renderSupportMessages() {
  const list = document.getElementById('supportMessagesList');
  if (!list) return;
  const tid = getSupportThreadId();
  const rawMsgs = (tid && Array.isArray(state.supportThreads[tid])) ? state.supportThreads[tid] : [];
  const welcomeCard = `
    <div class="flex justify-start">
      <div class="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed bg-white border border-[#E8ECF2] text-ink-900 rounded-bs-sm">
        <div>${escapeHtml(t('supportWelcomeMsg'))}</div>
      </div>
    </div>`;
  list.innerHTML = welcomeCard + rawMsgs.map(m => {
    const isMe = m.sender === 'user';
    return `
      <div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
        <div class="max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed ${isMe ? 'bg-brand-600 text-white rounded-be-sm' : 'bg-white border border-[#E8ECF2] text-ink-900 rounded-bs-sm'}">
          <div>${escapeHtml(m.text)}</div>
          <div class="text-[9px] mt-1 opacity-65 ltr-num">${formatTimeAgo(m.time)}</div>
        </div>
      </div>`;
  }).join('');
  list.scrollTop = list.scrollHeight;
}

function handleSupportSend(event) {
  event.preventDefault();
  const user = requireSignedInUser();
  if (!user) return;
  const inp = document.getElementById('supportMessageInput');
  const text = inp.value.trim();
  if (!text) return;
  const tid = user.id;
  if (!Array.isArray(state.supportThreads[tid])) state.supportThreads[tid] = [];
  const msgObj = { id: 'm_' + Date.now() + '_' + Math.floor(Math.random() * 900 + 100), sender: 'user', text, time: Date.now() };
  state.supportThreads[tid].push(msgObj);
  inp.value = '';
  saveState();
  renderSupportMessages();

  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_send_support_msg', {
      p_id: msgObj.id,
      p_thread_id: tid,
      p_text: msgObj.text,
      p_time: msgObj.time
    }).then(() => broadcastLivePing('support'));
    return;
  }

  setTimeout(() => {
    state.supportThreads[tid].push({
      id: 'm_' + (Date.now() + 1),
      sender: 'agent',
      text: t('supportAutoReply'),
      time: Date.now()
    });
    saveState();
    renderSupportMessages();
  }, 650);
}

function selectAdminSupportThread(uid) {
  selectedAdminSupportUid = uid;
  renderAdminView();
  setTimeout(() => {
    const sc = document.getElementById('adminSupportChatScroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
    document.getElementById('adminSupportReplyInput')?.focus();
  }, 30);
}

function adminOpenDirectChat(uid) {
  if (!uid) return;
  if (!Array.isArray(state.supportThreads[uid])) state.supportThreads[uid] = [];
  selectedAdminSupportUid = uid;
  adminSubTab = 'support';
  renderAdminView();
  setTimeout(() => document.getElementById('adminSupportReplyInput')?.focus(), 50);
}

// =============================================================================
// 14. HIDDEN ADMIN CONSOLE (WITH PRODUCT ID COUNTER & STICKER PRINTING!)
// =============================================================================
function setAdminTab(tab) {
  const changed = adminSubTab !== tab;
  if (tab !== 'settings') {
    adminSettingsUnlocked = false;
  }
  if (tab !== 'finance') {
    adminFinanceUnlocked = false;
    closePopoverMenu('adminRevYearMenu');
  }
  adminSubTab = tab;
  renderAdminView();
  if (changed) animateSubviewEnter('adminTabBody');
  if (tab === 'settings' && !adminSettingsUnlocked) {
    setTimeout(() => document.getElementById('adminSettingsUnlockInput')?.focus(), 50);
  } else if (tab === 'finance' && !adminFinanceUnlocked) {
    setTimeout(() => document.getElementById('adminFinanceUnlockInput')?.focus(), 50);
  }
}

function handleUnlockAdminFinance(event) {
  event.preventDefault();
  const errBox = document.getElementById('adminFinanceLockError');
  const now = Date.now();
  if (now < settingsLockUntil) {
    const waitSec = Math.ceil((settingsLockUntil - now) / 1000);
    if (errBox) {
      errBox.textContent = `${t('errFinanceLocked')} (${waitSec}s)`;
      errBox.classList.remove('hidden');
    }
    return;
  }
  const entered = document.getElementById('adminFinanceUnlockInput')?.value || '';
  if (!verifySettingsLock(entered)) {
    settingsLockFailCount++;
    if (settingsLockFailCount >= 5) {
      settingsLockUntil = Date.now() + 60000;
      settingsLockFailCount = 0;
    }
    if (errBox) {
      errBox.textContent = t('errFinanceLocked');
      errBox.classList.remove('hidden');
    }
    return;
  }
  settingsLockFailCount = 0;
  adminFinanceUnlocked = true;
  renderAdminView();
  animateSubviewEnter('adminTabBody');
}

function lockAdminFinanceNow() {
  adminFinanceUnlocked = false;
  closePopoverMenu('adminRevYearMenu');
  renderAdminView();
}

function handleUnlockAdminSettings(event) {
  event.preventDefault();
  const errBox = document.getElementById('adminSettingsLockError');
  const now = Date.now();
  if (now < settingsLockUntil) {
    const waitSec = Math.ceil((settingsLockUntil - now) / 1000);
    if (errBox) {
      errBox.textContent = `${t('errSettingsLocked')} (${waitSec}s)`;
      errBox.classList.remove('hidden');
    }
    return;
  }
  const entered = document.getElementById('adminSettingsUnlockInput')?.value || '';
  if (!verifySettingsLock(entered)) {
    settingsLockFailCount++;
    if (settingsLockFailCount >= 5) {
      settingsLockUntil = Date.now() + 60000;
      settingsLockFailCount = 0;
    }
    if (errBox) {
      errBox.textContent = t('errSettingsLocked');
      errBox.classList.remove('hidden');
    }
    return;
  }
  settingsLockFailCount = 0;
  adminSettingsUnlocked = true;
  renderAdminView();
  animateSubviewEnter('adminTabBody');
}

function lockAdminSettingsNow() {
  adminSettingsUnlocked = false;
  renderAdminView();
}

function adminUpdateSettingsLockPass(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) {
    return showToast(t('errSettingsLocked'), 'error');
  }
  const oldVal = document.getElementById('adminOldSettingsLockInput')?.value || '';
  const newVal = (document.getElementById('adminNewSettingsLockInput')?.value || '').trim();
  if (!verifySettingsLock(oldVal)) {
    return showToast(t('errSettingsLocked'), 'error');
  }
  if (newVal.length < 6) {
    return showToast(t('errPassShort'), 'error');
  }
  state.settings.settingsLockHash = hashSettingsLock(newVal);
  saveState();
  event.target.reset();
  showToast(t('msgPassUpdated'), 'success');
}

function setAdminRevFilter(mode) {
  if (!adminSessionUnlocked || !adminFinanceUnlocked) return showToast(t('errFinanceLocked'), 'error');
  adminRevFilter = mode === 'delivered' ? 'delivered' : 'all';
  renderAdminView();
}

function setAdminRevPeriod(year, month) {
  if (!adminSessionUnlocked || !adminFinanceUnlocked) return showToast(t('errFinanceLocked'), 'error');
  if (year !== null && year !== undefined) {
    const yNum = Number(year);
    adminRevYear = REVENUE_YEARS.includes(yNum) ? yNum : REVENUE_YEARS[0];
  }
  if (month !== null && month !== undefined) {
    const mNum = Number(month);
    adminRevMonth = (Number.isFinite(mNum) && mNum >= 0 && mNum <= 12) ? mNum : 1;
  }
  renderAdminView();
}

function getFilteredRevenueOrders() {
  return (state.orders || []).filter(o => {
    if (!o || o.status === 'cancelled' || o.status === 'deleted') return false;
    if (adminRevFilter === 'delivered' && o.status !== 'delivered') return false;
    return true;
  });
}

function sumOrderBucket(list) {
  let count = 0;
  let itemsNet = 0;
  let deliverySum = 0;
  let totalCash = 0;
  for (const o of list) {
    const del = Number(o.deliveryFee) || 0;
    const itm = Number(o.itemAmount ?? ((Number(o.totalCash) || 0) - del)) || 0;
    const tot = Number(o.totalCash) || (itm + del);
    count++;
    itemsNet += itm;
    deliverySum += del;
    totalCash += tot;
  }
  return { count, itemsNet, deliverySum, totalCash };
}

function formatLocalIsoDate(ts) {
  const d = new Date(Number(ts) || Date.now());
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function renderAdminView(preserveDrafts = false) {
  const kpi = document.getElementById('adminKpiGrid');
  const revStrip = document.getElementById('adminRevenueStrip');
  const body = document.getElementById('adminTabBody');
  if (!kpi || !body) return;
  const adminDraftSnap = (preserveDrafts && (adminSubTab === 'finance' || adminSubTab === 'settings'))
    ? captureContainerFormDrafts(body)
    : null;

  const totalProducts = state.auctions.length;
  const liveCnt = state.auctions.filter(a => getAuctionPhase(a) === 'live').length;
  const validOrders = getFilteredRevenueOrders();
  const allStats = sumOrderBucket(validOrders);
  const pendingCnt = state.orders.filter(o => o.status === 'pending').length;

  const nowDt = new Date();
  const todayStart = new Date(nowDt.getFullYear(), nowDt.getMonth(), nowDt.getDate()).getTime();
  const weekStart = todayStart - 6 * 86400000;
  const monthStart = new Date(nowDt.getFullYear(), nowDt.getMonth(), 1).getTime();

  const dailyStats = sumOrderBucket(validOrders.filter(o => Number(o.createdAt || 0) >= todayStart));
  const weeklyStats = sumOrderBucket(validOrders.filter(o => Number(o.createdAt || 0) >= weekStart));
  const monthlyStats = sumOrderBucket(validOrders.filter(o => {
    const d = new Date(Number(o.createdAt) || 0);
    return d.getFullYear() === nowDt.getFullYear() && d.getMonth() === nowDt.getMonth() && Number(o.createdAt || 0) >= monthStart;
  }));

  const kpiSalesDisplay = adminFinanceUnlocked
    ? `<div class="font-display font-black text-lg sm:text-xl text-emerald-600 mt-1 ltr-num truncate">${escapeHtml(formatMoney(allStats.totalCash))}</div>`
    : `<div class="font-display font-black text-base sm:text-lg text-ink-400 mt-1.5 inline-flex items-center gap-1.5"><i class="ph-fill ph-lock-key text-brand-600 text-base"></i><span class="ltr-num tracking-widest">••••••</span></div>`;

  kpi.innerHTML = `
    <div class="bb-card p-4"><div class="text-xs font-bold text-ink-600">${escapeHtml(t('kpiTotalProducts'))}</div><div class="font-display font-black text-2xl text-ink-900 mt-1 ltr-num">${totalProducts}</div></div>
    <div class="bb-card p-4"><div class="text-xs font-bold text-ink-600">${escapeHtml(t('kpiLive'))}</div><div class="font-display font-black text-2xl text-brand-700 mt-1 ltr-num">${liveCnt}</div></div>
    <div class="bb-card p-4 cursor-pointer hover:border-brand-300 transition" onclick="setAdminTab('finance')"><div class="text-xs font-bold text-ink-600">${escapeHtml(t('kpiSales'))}</div>${kpiSalesDisplay}</div>
    <div class="bb-card p-4"><div class="text-xs font-bold text-ink-600">${escapeHtml(t('kpiPending'))}</div><div class="font-display font-black text-2xl text-amber-600 mt-1 ltr-num">${pendingCnt}</div></div>
  `;

  if (revStrip) {
    if (!adminFinanceUnlocked || adminSubTab !== 'finance') {
      revStrip.innerHTML = '';
    } else {
      revStrip.innerHTML = `
      <div class="bb-card p-4 sm:p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <i class="ph-fill ph-coins text-base"></i>
            </div>
            <h3 class="font-display font-black text-xs sm:text-sm text-ink-900">${escapeHtml(t('revStripTitle'))}</h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <div class="inline-flex p-0.5 rounded-xl bg-[#F4F5F9] border border-[#E2E8F0]">
              <button type="button" onclick="setAdminRevFilter('all')"
                class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${adminRevFilter === 'all' ? 'bg-ink-900 text-white shadow-sm' : 'text-ink-600 hover:text-ink-900'}">
                ${escapeHtml(t('revFilterAll'))}
              </button>
              <button type="button" onclick="setAdminRevFilter('delivered')"
                class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${adminRevFilter === 'delivered' ? 'bg-emerald-600 text-white shadow-sm' : 'text-ink-600 hover:text-ink-900'}">
                ${escapeHtml(t('revFilterDelivered'))}
              </button>
            </div>
            ${adminSubTab !== 'finance' ? `
              <button type="button" onclick="setAdminTab('finance')"
                class="px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 border border-brand-200 text-brand-700 text-[11px] font-extrabold inline-flex items-center gap-1 transition">
                <i class="ph-bold ph-calendar-blank text-xs"></i>
                <span>${escapeHtml(t('revDetailsBtn'))}</span>
              </button>` : ''}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div onclick="setAdminTab('finance')" class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-brand-300 cursor-pointer transition space-y-1">
            <div class="flex items-center justify-between text-xs font-extrabold text-ink-600">
              <span class="inline-flex items-center gap-1.5"><i class="ph-fill ph-sun text-amber-500 text-sm"></i> ${escapeHtml(t('revDailyLabel'))}</span>
              <span class="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[10px] font-black text-ink-700 ltr-num">${dailyStats.count} ${escapeHtml(t('revOrdersCountWord'))}</span>
            </div>
            <div class="font-display font-black text-xl text-ink-900 ltr-num">${escapeHtml(formatMoney(dailyStats.totalCash))}</div>
            <div class="text-[11px] font-bold text-ink-500 flex items-center justify-between">
              <span>${escapeHtml(t('revNetItemsLabel'))}:</span>
              <span class="ltr-num font-extrabold text-emerald-700">${escapeHtml(formatMoney(dailyStats.itemsNet))}</span>
            </div>
          </div>

          <div onclick="setAdminTab('finance')" class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-brand-300 cursor-pointer transition space-y-1">
            <div class="flex items-center justify-between text-xs font-extrabold text-ink-600">
              <span class="inline-flex items-center gap-1.5"><i class="ph-fill ph-calendar-check text-brand-600 text-sm"></i> ${escapeHtml(t('revWeeklyLabel'))}</span>
              <span class="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[10px] font-black text-ink-700 ltr-num">${weeklyStats.count} ${escapeHtml(t('revOrdersCountWord'))}</span>
            </div>
            <div class="font-display font-black text-xl text-brand-700 ltr-num">${escapeHtml(formatMoney(weeklyStats.totalCash))}</div>
            <div class="text-[11px] font-bold text-ink-500 flex items-center justify-between">
              <span>${escapeHtml(t('revNetItemsLabel'))}:</span>
              <span class="ltr-num font-extrabold text-emerald-700">${escapeHtml(formatMoney(weeklyStats.itemsNet))}</span>
            </div>
          </div>

          <div onclick="setAdminTab('finance')" class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-brand-300 cursor-pointer transition space-y-1">
            <div class="flex items-center justify-between text-xs font-extrabold text-ink-600">
              <span class="inline-flex items-center gap-1.5"><i class="ph-fill ph-chart-line-up text-emerald-600 text-sm"></i> ${escapeHtml(t('revMonthlyLabel'))}</span>
              <span class="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[10px] font-black text-ink-700 ltr-num">${monthlyStats.count} ${escapeHtml(t('revOrdersCountWord'))}</span>
            </div>
            <div class="font-display font-black text-xl text-emerald-600 ltr-num">${escapeHtml(formatMoney(monthlyStats.totalCash))}</div>
            <div class="text-[11px] font-bold text-ink-500 flex items-center justify-between">
              <span>${escapeHtml(t('revNetItemsLabel'))}:</span>
              <span class="ltr-num font-extrabold text-emerald-700">${escapeHtml(formatMoney(monthlyStats.itemsNet))}</span>
            </div>
          </div>
        </div>
      </div>
    `;
    }
  }

  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    const tabName = btn.getAttribute('data-admin-tab');
    const active = tabName === adminSubTab;
    btn.className = active
      ? 'px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 border transition bg-ink-900 text-white border-ink-900 shadow-sm'
      : 'px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 border transition bg-white text-ink-700 border-[#E8ECF2] hover:bg-brand-50';
    if (tabName === 'settings') {
      const ico = btn.querySelector('i');
      if (ico) {
        ico.className = adminSettingsUnlocked
          ? 'ph-bold ph-lock-key-open text-sm text-emerald-500'
          : 'ph-bold ph-lock-key text-sm';
      }
    } else if (tabName === 'finance') {
      const ico = btn.querySelector('i');
      if (ico) {
        ico.className = adminFinanceUnlocked
          ? 'ph-bold ph-lock-key-open text-sm text-emerald-500'
          : 'ph-bold ph-lock-key text-sm';
      }
    }
  });

  if (adminSubTab === 'auctions') {
    body.innerHTML = state.auctions.map(a => {
      const phase = getAuctionPhase(a);
      const lead = getLeadingBid(a);
      const cond = getConditionMeta(a.condition);
      const imgs = getAuctionImages(a);
      const pillCls = phase === 'live' ? 'bg-emerald-100 text-emerald-700' : phase === 'upcoming' ? 'bg-amber-100 text-amber-800' : 'bg-ink-900 text-white';
      const pillTxt = phase === 'live' ? t('liveBadge') : phase === 'upcoming' ? t('upcomingBadge') : t('endedBadge');
      return `
        <div class="bb-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          <div class="flex items-center gap-3 min-w-0">
            <div class="relative shrink-0 cursor-pointer" onclick="openAuctionDetail('${a.id}')">
              <img src="${escapeHtml(imgs[0])}" alt="" class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-[#E8ECF2]" />
              ${imgs.length > 1 ? `<span class="absolute -bottom-1 -end-1 px-1.5 py-0.5 rounded-full bg-ink-900 text-white text-[9px] font-black ltr-num">${imgs.length}</span>` : ''}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="px-2 py-0.5 rounded-md bg-ink-900 text-white text-[10px] font-black ltr-num">${escapeHtml(a.code)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${pillCls}">${escapeHtml(pillTxt)}</span>
                <span class="px-2 py-0.5 rounded-md border text-[10px] font-extrabold ${cond.cls}">${escapeHtml(cond.label)}</span>
                ${phase !== 'ended' ? `<span class="text-[11px] font-bold text-ink-600 ltr-num" data-cd-id="${a.id}">${formatCompactCountdown(phase === 'upcoming' ? a.startsAt : a.endsAt)}</span>` : ''}
              </div>
              <h3 onclick="openAuctionDetail('${a.id}')" class="font-display font-black text-sm text-ink-900 truncate mt-1 cursor-pointer hover:text-brand-600 transition">${escapeHtml(a.title)}</h3>
              <div class="text-xs text-ink-600 flex items-center gap-3 flex-wrap mt-0.5">
                <strong class="text-brand-700 ltr-num">${escapeHtml(formatMoney(a.currentBid))}</strong>
                ${Number(a.retailPrice || 0) > 0 ? `<span class="kb-real-strike text-[11px] font-extrabold ltr-num">${escapeHtml(formatMoney(a.retailPrice))}</span>` : ''}
                <span>${a.bids.length} ${escapeHtml(t('bidsCountWord'))}</span>
                ${lead ? `<span>(${escapeHtml(lead.userName)})</span>` : ''}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap shrink-0">
            <button type="button" onclick="openAuctionDetail('${a.id}')" class="px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-brand-50 border border-[#E2E8F0] text-brand-700 text-xs font-extrabold flex items-center gap-1 transition">
              <i class="ph-bold ph-list-bullets"></i> <span class="ltr-num">${a.bids.length}</span> ${escapeHtml(t('bidsCountWord'))}
            </button>
            <button type="button" onclick="openProductSticker('${a.id}')" class="px-3 py-2 rounded-xl bg-ink-900 hover:bg-ink-700 text-white text-xs font-extrabold flex items-center gap-1 transition">
              <i class="ph-bold ph-sticker"></i> ${escapeHtml(t('stickerBtn'))}
            </button>
            ${phase === 'upcoming' ? `<button type="button" onclick="adminStartNow('${a.id}')" class="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold transition">${escapeHtml(t('startNowBtn'))}</button>` : ''}
            <button type="button" onclick="adminExtendAuction('${a.id}', 10)" class="px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-extrabold transition">${escapeHtml(t('extendBtn'))}</button>
            <button type="button" onclick="adminExtendAuction('${a.id}', 1440)" class="px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-extrabold transition">${escapeHtml(t('extendDayBtn'))}</button>
            ${phase === 'live' ? `<button type="button" onclick="adminEndNow('${a.id}')" class="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-extrabold transition">${escapeHtml(t('endNowBtn'))}</button>` : ''}
            <button type="button" onclick="openAdminAuctionForm('${a.id}')" class="px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-brand-50 border border-[#E2E8F0] text-ink-800 text-xs font-extrabold transition">${escapeHtml(t('editBtn'))}</button>
            <button type="button" onclick="adminDeleteAuction('${a.id}')" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold transition">${escapeHtml(t('deleteBtn'))}</button>
          </div>
        </div>`;
    }).join('');
  } else if (adminSubTab === 'orders') {
    const visibleOrders = state.orders.filter(o => o && o.status !== 'deleted');
    if (visibleOrders.length === 0) {
      body.innerHTML = `<div class="bb-card p-8 text-center text-xs sm:text-sm font-bold text-ink-500">${escapeHtml(t('revNoOrdersPeriod'))}</div>`;
      return;
    }
    body.innerHTML = visibleOrders.map(o => {
      const st = getOrderStatusMeta(o.status);
      return `
        <div class="bb-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded-md bg-ink-900 text-white text-[10px] font-black ltr-num">${escapeHtml(o.auctionCode || o.id)}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black border ${st.cls}">${escapeHtml(st.label)}</span>
              <span class="font-display font-black text-sm text-emerald-700 ltr-num">${escapeHtml(formatMoney(o.totalCash))}</span>
              <span class="text-[11px] font-bold text-ink-400 ltr-num">(${escapeHtml(formatMoney(o.itemAmount))} + ${escapeHtml(formatMoney(o.deliveryFee))})</span>
            </div>
            <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(o.auctionTitle)}</h3>
            <div class="text-xs text-ink-600 flex items-center gap-3 flex-wrap">
              <span class="font-bold text-ink-800"><i class="ph-bold ph-user"></i> ${escapeHtml(o.winnerName)}</span>
              <a href="tel:+964${escapeHtml(stripIraqPhone(o.winnerPhone))}" class="ltr-num text-brand-700 font-extrabold hover:underline"><i class="ph-bold ph-phone"></i> +964 ${escapeHtml(formatIraqPhone(o.winnerPhone))}</a>
              <span><i class="ph-bold ph-map-pin"></i> ${escapeHtml(o.city)} — ${escapeHtml(o.address)}</span>
            </div>
            ${o.notes ? `<p class="text-[11px] text-ink-400">${escapeHtml(o.notes)}</p>` : ''}
          </div>
          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            <button type="button" onclick="openCustomerWhatsAppForOrder('${escapeHtml(o.id)}')" class="h-[40px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition shadow-sm">
              <i class="ph-fill ph-whatsapp-logo text-base"></i> WhatsApp
            </button>
            <button type="button" onclick="openProductSticker('${escapeHtml(o.auctionId)}', '${escapeHtml(o.id)}')" class="h-[40px] px-3.5 rounded-xl bg-ink-900 hover:bg-ink-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition">
              <i class="ph-bold ph-printer"></i> ${escapeHtml(t('stickerBtn'))}
            </button>
            <select onchange="adminUpdateOrderStatus('${escapeHtml(o.id)}', this.value)"
              class="h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-extrabold text-ink-900 cursor-pointer">
              <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>${escapeHtml(t('statusPending'))}</option>
              <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>${escapeHtml(t('statusConfirmed'))}</option>
              <option value="delivering" ${o.status === 'delivering' ? 'selected' : ''}>${escapeHtml(t('statusDelivering'))}</option>
              <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>${escapeHtml(t('statusDelivered'))}</option>
              <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>${escapeHtml(t('statusCancelled'))}</option>
            </select>
            <button type="button" onclick="adminDeleteOrder('${escapeHtml(o.id)}')" title="${escapeHtml(t('deleteBtn'))}"
              class="h-[40px] w-[40px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center transition">
              <i class="ph-bold ph-trash text-sm"></i>
            </button>
          </div>
        </div>`;
    }).join('');
  } else if (adminSubTab === 'finance') {
    if (!adminFinanceUnlocked) {
      body.innerHTML = `
        <div class="bb-card max-w-md mx-auto p-6 sm:p-7 space-y-4">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center text-2xl shadow-sm">
              <i class="ph-fill ph-lock-key"></i>
            </div>
            <h3 class="font-display font-black text-base text-ink-900">${escapeHtml(t('financeLockTitle'))}</h3>
            <p class="text-xs text-ink-600 leading-relaxed">${escapeHtml(t('financeLockSub'))}</p>
          </div>
          <div id="adminFinanceLockError"
            class="hidden p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold text-center"></div>
          <form onsubmit="handleUnlockAdminFinance(event)" class="space-y-3">
            <div dir="ltr" class="relative">
              <i class="ph-bold ph-key absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-600 text-base"></i>
              <input id="adminFinanceUnlockInput" type="password" dir="ltr" required autocomplete="off"
                placeholder="${escapeHtml(t('financeLockPlaceholder'))}"
                class="w-full h-[46px] pl-10 pr-10 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white focus:border-brand-600 text-sm font-bold text-left" />
              <button type="button" onclick="togglePassVisibility('adminFinanceUnlockInput', 'adminFinanceUnlockEye')"
                class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl text-ink-400 hover:text-ink-900 flex items-center justify-center">
                <i id="adminFinanceUnlockEye" class="ph-bold ph-eye text-base"></i>
              </button>
            </div>
            <button type="submit"
              class="w-full h-[46px] rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition">
              <i class="ph-bold ph-lock-key-open text-base"></i>
              <span>${escapeHtml(t('financeUnlockBtn'))}</span>
            </button>
          </form>
        </div>`;
      return;
    }

    const yearChoices = REVENUE_YEARS;
    if (!yearChoices.includes(adminRevYear)) adminRevYear = yearChoices[0];
    const yearOrders = validOrders.filter(o => new Date(Number(o.createdAt) || 0).getFullYear() === adminRevYear);
    const yearStats = sumOrderBucket(yearOrders);

    const monthPillsHtml = [
      `<button type="button" onclick="setAdminRevPeriod(${adminRevYear}, 0)"
        class="px-3 py-2 rounded-xl text-xs font-extrabold border transition whitespace-nowrap ${adminRevMonth === 0 ? 'bg-ink-900 text-white border-ink-900' : 'bg-[#F8FAFC] text-ink-700 border-[#E2E8F0] hover:bg-brand-50'}">
        ${escapeHtml(t('revAnnualLabel'))} (<span class="ltr-num">${adminRevYear}</span>)
      </button>`
    ].concat(
      Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        const mCnt = yearOrders.filter(o => (new Date(Number(o.createdAt) || 0).getMonth() + 1) === m).length;
        const active = adminRevMonth === m;
        return `<button type="button" onclick="setAdminRevPeriod(${adminRevYear}, ${m})"
          class="px-3 py-2 rounded-xl text-xs font-extrabold border transition whitespace-nowrap inline-flex items-center gap-1.5 ${active ? 'bg-brand-600 text-white border-brand-600 shadow-sm' : 'bg-[#F8FAFC] text-ink-700 border-[#E2E8F0] hover:bg-brand-50'}">
          <span>${escapeHtml(t('revMonthWord'))} <span class="ltr-num">${m}</span></span>
          ${mCnt > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-black ltr-num ${active ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'}">${mCnt}</span>` : ''}
        </button>`;
      })
    ).join('');

    let detailSectionHtml = '';
    if (adminRevMonth === 0) {
      const monthRows = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        const st = sumOrderBucket(yearOrders.filter(o => (new Date(Number(o.createdAt) || 0).getMonth() + 1) === m));
        return `
          <div onclick="setAdminRevPeriod(${adminRevYear}, ${m})" class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-brand-300 cursor-pointer transition flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-xl bg-brand-50 text-brand-700 font-black text-xs flex items-center justify-center ltr-num">${m}</span>
              <div>
                <div class="font-display font-black text-xs sm:text-sm text-ink-900">${escapeHtml(t('revMonthWord'))} <span class="ltr-num">${m}</span></div>
                <div class="text-[11px] font-bold text-ink-500"><span class="ltr-num">${st.count}</span> ${escapeHtml(t('revOrdersCountWord'))}</div>
              </div>
            </div>
            <div class="text-end">
              <div class="font-display font-black text-sm sm:text-base ${st.totalCash > 0 ? 'text-emerald-600' : 'text-ink-400'} ltr-num">${escapeHtml(formatMoney(st.totalCash))}</div>
              <div class="text-[11px] font-bold text-ink-500">${escapeHtml(t('revNetItemsLabel'))}: <span class="ltr-num font-extrabold">${escapeHtml(formatMoney(st.itemsNet))}</span></div>
            </div>
          </div>`;
      }).join('');

      detailSectionHtml = `
        <div class="bb-card p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('revAllMonthsTitle'))}</h3>
            <div class="text-xs font-extrabold text-emerald-700 ltr-num">${escapeHtml(formatMoney(yearStats.totalCash))}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">${monthRows}</div>
        </div>`;
    } else {
      const mOrders = yearOrders.filter(o => (new Date(Number(o.createdAt) || 0).getMonth() + 1) === adminRevMonth);
      const mStats = sumOrderBucket(mOrders);

      const weekBuckets = [1, 2, 3, 4, 5].map(w => {
        const wList = mOrders.filter(o => {
          const day = new Date(Number(o.createdAt) || 0).getDate();
          const wk = day <= 7 ? 1 : day <= 14 ? 2 : day <= 21 ? 3 : day <= 28 ? 4 : 5;
          return wk === w;
        });
        const st = sumOrderBucket(wList);
        const rangeTxt = w === 1 ? '1-7' : w === 2 ? '8-14' : w === 3 ? '15-21' : w === 4 ? '22-28' : '29-31';
        return `
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2">
            <div>
              <div class="font-display font-black text-xs sm:text-sm text-ink-900">${escapeHtml(t('revWeekWord'))} <span class="ltr-num">${w}</span> <span class="text-[10px] font-bold text-ink-400 ltr-num">(${rangeTxt})</span></div>
              <div class="text-[11px] font-bold text-ink-500"><span class="ltr-num">${st.count}</span> ${escapeHtml(t('revOrdersCountWord'))} • ${escapeHtml(t('revDeliverySumLabel'))}: <span class="ltr-num">${escapeHtml(formatMoney(st.deliverySum))}</span></div>
            </div>
            <div class="text-end">
              <div class="font-display font-black text-sm sm:text-base ${st.totalCash > 0 ? 'text-brand-700' : 'text-ink-400'} ltr-num">${escapeHtml(formatMoney(st.totalCash))}</div>
              <div class="text-[11px] font-bold text-emerald-700">${escapeHtml(t('revNetItemsLabel'))}: <span class="ltr-num font-extrabold">${escapeHtml(formatMoney(st.itemsNet))}</span></div>
            </div>
          </div>`;
      }).join('');

      const byDayMap = new Map();
      mOrders.forEach(o => {
        const key = formatLocalIsoDate(o.createdAt);
        if (!byDayMap.has(key)) byDayMap.set(key, []);
        byDayMap.get(key).push(o);
      });
      const sortedDays = Array.from(byDayMap.keys()).sort().reverse();
      const dayRowsHtml = sortedDays.length === 0
        ? `<div class="p-6 text-center text-xs font-bold text-ink-500">${escapeHtml(t('revNoOrdersPeriod'))}</div>`
        : sortedDays.map(dayKey => {
            const st = sumOrderBucket(byDayMap.get(dayKey));
            return `
              <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center"><i class="ph-bold ph-calendar-blank text-sm"></i></div>
                  <div>
                    <div class="font-display font-black text-xs sm:text-sm text-ink-900 ltr-num">${escapeHtml(dayKey)}</div>
                    <div class="text-[11px] font-bold text-ink-500"><span class="ltr-num">${st.count}</span> ${escapeHtml(t('revOrdersCountWord'))}</div>
                  </div>
                </div>
                <div class="text-end">
                  <div class="font-display font-black text-sm sm:text-base text-emerald-600 ltr-num">${escapeHtml(formatMoney(st.totalCash))}</div>
                  <div class="text-[11px] font-bold text-ink-500">${escapeHtml(t('revNetItemsLabel'))}: <span class="ltr-num font-extrabold text-ink-800">${escapeHtml(formatMoney(st.itemsNet))}</span></div>
                </div>
              </div>`;
          }).join('');

      detailSectionHtml = `
        <div class="bb-card p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap border-b border-[#F1F5F9] pb-3">
            <div>
              <h3 class="font-display font-black text-sm sm:text-base text-ink-900">${escapeHtml(t('revMonthWord'))} <span class="ltr-num">${adminRevMonth}</span> (<span class="ltr-num">${adminRevYear}</span>)</h3>
              <p class="text-[11px] font-bold text-ink-500"><span class="ltr-num">${mStats.count}</span> ${escapeHtml(t('revOrdersCountWord'))} • ${escapeHtml(t('revNetItemsLabel'))}: <span class="ltr-num font-extrabold text-emerald-700">${escapeHtml(formatMoney(mStats.itemsNet))}</span> • ${escapeHtml(t('revDeliverySumLabel'))}: <span class="ltr-num">${escapeHtml(formatMoney(mStats.deliverySum))}</span></p>
            </div>
            <div class="font-display font-black text-lg sm:text-xl text-emerald-600 ltr-num">${escapeHtml(formatMoney(mStats.totalCash))}</div>
          </div>
          <h4 class="font-display font-extrabold text-xs text-ink-700 pt-1">${escapeHtml(t('revWeeklySectionTitle'))}</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">${weekBuckets}</div>
        </div>

        <div class="bb-card p-4 sm:p-5 space-y-3">
          <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('revDailySectionTitle'))}</h3>
          <div class="space-y-2">${dayRowsHtml}</div>
        </div>`;
    }

    body.innerHTML = `
      <div class="flex items-center justify-end">
        <button type="button" onclick="lockAdminFinanceNow()"
          class="h-[38px] px-4 rounded-xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs flex items-center gap-1.5 transition shadow-sm">
          <i class="ph-bold ph-lock-key text-sm"></i>
          <span>${escapeHtml(t('financeLockNowBtn'))}</span>
        </button>
      </div>
      <div class="bb-card p-4 space-y-3 relative z-20">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-2">
            <i class="ph-fill ph-calendar text-brand-600 text-base"></i>
            <span class="font-display font-black text-xs sm:text-sm text-ink-900">${escapeHtml(t('revDetailsBtn'))}</span>
          </div>
          <div class="relative shrink-0" id="adminRevYearWrap">
            <button type="button" id="adminRevYearBtn" dir="ltr" aria-haspopup="listbox" aria-label="Year"
              onclick="toggleAdminRevYearMenu(event)"
              class="h-[38px] min-w-[106px] px-3.5 rounded-xl bg-[#F8FAFC] hover:bg-brand-50 border border-[#E2E8F0] hover:border-brand-300 text-xs font-extrabold text-ink-900 tabular-nums inline-flex items-center justify-between gap-2.5 cursor-pointer transition shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <span id="adminRevYearLabel">${adminRevYear}</span>
              <i class="ph-bold ph-caret-down text-[11px] text-ink-500 shrink-0"></i>
            </button>
            <div id="adminRevYearMenu" role="listbox"
              class="hidden absolute top-full mt-1.5 end-0 w-[124px] rounded-2xl bg-white border border-[#E8ECF2] shadow-xl p-1 z-50 space-y-0.5">
              ${yearChoices.map(y => `
                <button type="button" role="option" aria-selected="${y === adminRevYear}" dir="ltr"
                  onclick="selectAdminRevYear(${y})"
                  class="w-full px-3 py-2 rounded-xl text-xs font-extrabold tabular-nums flex items-center justify-between transition ${y === adminRevYear ? 'bg-brand-50 text-brand-700' : 'text-ink-800 hover:bg-[#F8FAFC]'}">
                  <span>${y}</span>
                  ${y === adminRevYear ? '<i class="ph-bold ph-check text-brand-600 text-xs"></i>' : ''}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">${monthPillsHtml}</div>
      </div>
      ${detailSectionHtml}
    `;
  } else if (adminSubTab === 'users') {
    body.innerHTML = state.users.filter(u => u.role !== 'admin' && !isDeletedUserRecord(u)).map(u => {
      const bids = state.auctions.filter(a => a.bids.some(b => b.userId === u.id)).length;
      return `
        <div class="bb-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 font-black flex items-center justify-center">${escapeHtml((u.name || 'U').charAt(0).toUpperCase())}</div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-display font-black text-sm text-ink-900">${escapeHtml(u.name)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${u.suspended ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">${escapeHtml(u.suspended ? t('suspendedBadge') : t('activeBadge'))}</span>
              </div>
              <div class="text-xs text-ink-600 flex items-center gap-3 flex-wrap mt-0.5">
                <span class="ltr-num">+964 ${escapeHtml(formatIraqPhone(u.phone))}</span>
                <span>${escapeHtml(u.city || 'Duhok')}</span>
                <span>${bids} ${escapeHtml(t('bidsCountWord'))}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            <button type="button" onclick="adminOpenDirectChat('${u.id}')"
              class="px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-extrabold flex items-center gap-1 transition">
              <i class="ph-bold ph-chats-circle text-sm"></i> ${escapeHtml(t('openSupportBtn'))}
            </button>
            <button type="button" onclick="openCustomerWhatsAppDirect('${escapeHtml(u.id)}')"
              class="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold flex items-center gap-1 transition">
              <i class="ph-fill ph-whatsapp-logo text-sm"></i> WhatsApp
            </button>
            <button type="button" onclick="adminToggleSuspend('${u.id}')"
              class="px-3.5 py-2 rounded-xl ${u.suspended ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'} text-xs font-extrabold transition">
              ${escapeHtml(u.suspended ? t('activateBtn') : t('suspendBtn'))}
            </button>
          </div>
        </div>`;
    }).join('');
  } else if (adminSubTab === 'support') {
    const prevDraft = document.getElementById('adminSupportReplyInput')?.value || '';
    const wasFocused = document.activeElement?.id === 'adminSupportReplyInput';

    const entries = Object.entries(state.supportThreads || {})
      .filter(([uid, msgs]) => uid !== 'guest_session' && (Array.isArray(msgs) && (msgs.length > 0 || uid === selectedAdminSupportUid)))
      .sort((a, b) => {
        const lastA = a[1][a[1].length - 1]?.time || 0;
        const lastB = b[1][b[1].length - 1]?.time || 0;
        return lastB - lastA;
      });

    if (entries.length === 0) {
      body.innerHTML = `
        <div class="bb-card p-10 text-center space-y-2">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center text-2xl">
            <i class="ph-bold ph-chats-circle"></i>
          </div>
          <div class="font-display font-extrabold text-sm text-ink-900">هێشتا چ نامێن مشتەریان نەهاتینە</div>
          <p class="text-xs text-ink-600">هەر ئەکاونتەکێ مشتەری نامەیەکێ بهنێریت، ب ناڤ و ژمارا وی جودا ل ڤێرە دیار دبیت (یان ژ تابا «مشتەری» کلیک ل «گفتوگۆ» بکە).</p>
        </div>`;
      return;
    }

    if (!selectedAdminSupportUid || !entries.some(([uid]) => uid === selectedAdminSupportUid)) {
      selectedAdminSupportUid = entries[0][0];
    }

    const activeEntry = entries.find(([uid]) => uid === selectedAdminSupportUid) || entries[0];
    const activeUid = activeEntry[0];
    const activeMsgs = activeEntry[1] || [];
    const activeUser = state.users.find(x => x.id === activeUid);
    const activeName = activeUser ? activeUser.name : activeUid;
    const activePhone = activeUser?.phone ? `+964 ${formatIraqPhone(activeUser.phone)}` : '';
    const activeSubHtml = [
      activePhone ? `<span class="ltr-num">${escapeHtml(activePhone)}</span>` : '',
      activeUser?.city ? escapeHtml(activeUser.city) : '',
      activeUser?.email ? `<span class="ltr-num">${escapeHtml(activeUser.email)}</span>` : ''
    ].filter(Boolean).join(' • ');

    const sidebarHtml = entries.map(([uid, msgs]) => {
      const u = state.users.find(x => x.id === uid);
      const name = u ? u.name : uid;
      const phone = u?.phone ? `+964 ${formatIraqPhone(u.phone)}` : '';
      const last = msgs[msgs.length - 1];
      const needsReply = last && last.sender === 'user';
      const isSel = uid === activeUid;
      return `
        <button type="button" onclick="selectAdminSupportThread('${escapeHtml(uid)}')"
          class="w-full text-start p-3 rounded-2xl border transition flex items-start gap-2.5 ${isSel ? 'bg-brand-50 border-brand-400 shadow-sm' : 'bg-[#F8FAFC] border-[#EAECF2] hover:border-brand-200'}">
          <span class="w-9 h-9 rounded-xl ${isSel ? 'bg-brand-600 text-white' : 'bg-white border border-[#EAECF2] text-brand-700'} font-display font-black text-sm flex items-center justify-center shrink-0">
            ${escapeHtml((name || 'U').charAt(0).toUpperCase())}
          </span>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-display font-extrabold text-xs text-ink-900 truncate">${escapeHtml(name)}</span>
              ${needsReply ? '<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black shrink-0">نووی</span>' : (last ? `<span class="text-[9px] text-ink-400 ltr-num shrink-0">${formatTimeAgo(last.time)}</span>` : '')}
            </div>
            ${phone ? `<div class="text-[10px] font-bold text-ink-500 ltr-num truncate">${escapeHtml(phone)}</div>` : ''}
            <div class="text-[11px] ${needsReply ? 'font-extrabold text-ink-900' : 'text-ink-500'} truncate mt-0.5">
              ${last ? `${last.sender === 'agent' ? 'تۆ: ' : ''}${escapeHtml(last.text)}` : 'گفتوگۆیەکا نووی دەستپێبکە...'}
            </div>
          </div>
        </button>`;
    }).join('');

    const chatBubblesHtml = activeMsgs.length === 0
      ? `<div class="py-10 text-center text-xs font-bold text-ink-500">ناما ئێکێ بۆ ${escapeHtml(activeName)} بنڤیسە...</div>`
      : activeMsgs.map(m => {
          const fromAdmin = m.sender === 'agent';
          return `
            <div class="flex ${fromAdmin ? 'justify-end' : 'justify-start'}">
              <div class="max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed ${fromAdmin ? 'bg-brand-600 text-white rounded-be-sm' : 'bg-white border border-[#EAECF2] text-ink-900 rounded-bs-sm'}">
                <div>${escapeHtml(m.text)}</div>
                <div class="text-[9px] mt-1 opacity-70 ltr-num">${formatTimeAgo(m.time)}</div>
              </div>
            </div>`;
        }).join('');

    body.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 bb-card p-3 space-y-2 max-h-[520px] overflow-y-auto">
          <div class="px-1 py-0.5 flex items-center justify-between text-xs font-extrabold text-ink-700">
            <span>ئەکاونتێن مشتەریان</span>
            <span class="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-black ltr-num">${entries.length}</span>
          </div>
          ${sidebarHtml}
        </div>

        <div class="lg:col-span-8 bb-card overflow-hidden flex flex-col">
          <div class="px-4 py-3 border-b border-[#EAECF2] flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-9 h-9 rounded-xl bg-brand-600 text-white font-display font-black text-sm flex items-center justify-center shrink-0">
                ${escapeHtml((activeName || 'U').charAt(0).toUpperCase())}
              </span>
              <div class="min-w-0">
                <div class="font-display font-black text-sm text-ink-900 truncate">${escapeHtml(activeName)}</div>
                ${activeSubHtml ? `<div class="text-[11px] font-semibold text-ink-500 truncate">${activeSubHtml}</div>` : ''}
              </div>
            </div>
            ${activeUser?.phone ? `
              <button type="button" onclick="openCustomerWhatsAppDirect('${escapeHtml(activeUser.id)}')"
                class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold flex items-center gap-1.5 shrink-0 transition">
                <i class="ph-fill ph-whatsapp-logo text-sm"></i> WhatsApp
              </button>` : ''}
          </div>

          <div id="adminSupportChatScroll" class="p-4 space-y-2.5 bg-[#F4F5F9] min-h-[260px] max-h-[370px] overflow-y-auto">
            ${chatBubblesHtml}
          </div>

          <form onsubmit="adminReplySupport(event, '${escapeHtml(activeUid)}')" class="p-3 bg-white border-t border-[#EAECF2] flex items-center gap-2">
            <input id="adminSupportReplyInput" type="text" required placeholder="${escapeHtml(t('replyPlaceholder'))}"
              class="flex-1 min-w-0 h-[44px] px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-medium focus:bg-white focus:border-brand-600" />
            <button type="submit" class="h-[44px] px-5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shrink-0 flex items-center gap-1.5 transition">
              <i class="ph-fill ph-paper-plane-tilt text-sm"></i>
              <span>${escapeHtml(t('sendBtn'))}</span>
            </button>
          </form>
        </div>
      </div>`;

    const sc = document.getElementById('adminSupportChatScroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
    const replyInp = document.getElementById('adminSupportReplyInput');
    if (replyInp && prevDraft) {
      replyInp.value = prevDraft;
      if (wasFocused) replyInp.focus();
    }
  } else if (adminSubTab === 'settings') {
    if (!adminSettingsUnlocked) {
      body.innerHTML = `
        <div class="bb-card max-w-md mx-auto p-6 sm:p-7 space-y-4">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center text-2xl shadow-sm">
              <i class="ph-fill ph-lock-key"></i>
            </div>
            <h3 class="font-display font-black text-base text-ink-900">${escapeHtml(t('settingsLockTitle'))}</h3>
            <p class="text-xs text-ink-600 leading-relaxed">${escapeHtml(t('settingsLockSub'))}</p>
          </div>
          <div id="adminSettingsLockError"
            class="hidden p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold text-center"></div>
          <form onsubmit="handleUnlockAdminSettings(event)" class="space-y-3">
            <div dir="ltr" class="relative">
              <i class="ph-bold ph-key absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-600 text-base"></i>
              <input id="adminSettingsUnlockInput" type="password" dir="ltr" required autocomplete="off"
                placeholder="${escapeHtml(t('settingsLockPlaceholder'))}"
                class="w-full h-[46px] pl-10 pr-10 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white focus:border-brand-600 text-sm font-bold text-left" />
              <button type="button" onclick="togglePassVisibility('adminSettingsUnlockInput', 'adminSettingsUnlockEye')"
                class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl text-ink-400 hover:text-ink-900 flex items-center justify-center">
                <i id="adminSettingsUnlockEye" class="ph-bold ph-eye text-base"></i>
              </button>
            </div>
            <button type="submit"
              class="w-full h-[46px] rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition">
              <i class="ph-bold ph-lock-key-open text-base"></i>
              <span>${escapeHtml(t('settingsUnlockBtn'))}</span>
            </button>
          </form>
        </div>`;
      return;
    }

    body.innerHTML = `
      <div class="flex items-center justify-end">
        <button type="button" onclick="lockAdminSettingsNow()"
          class="h-[38px] px-4 rounded-xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs flex items-center gap-1.5 transition shadow-sm">
          <i class="ph-bold ph-lock-key text-sm"></i>
          <span>${escapeHtml(t('settingsLockNowBtn'))}</span>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bb-card p-5 space-y-4">
          <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('settingsCurrency'))}</h3>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="adminSetCurrency('IQD')" class="h-[42px] rounded-xl font-extrabold text-xs border transition ${state.settings.currency === 'IQD' ? 'bg-brand-600 text-white border-brand-600' : 'bg-[#F8FAFC] text-ink-700 border-[#E2E8F0]'}">IQD (د.ع)</button>
            <button type="button" onclick="adminSetCurrency('USD')" class="h-[42px] rounded-xl font-extrabold text-xs border transition ${state.settings.currency === 'USD' ? 'bg-brand-600 text-white border-brand-600' : 'bg-[#F8FAFC] text-ink-700 border-[#E2E8F0]'}">USD ($)</button>
          </div>
          <form onsubmit="adminSaveDeliveryFee(event)" class="space-y-2.5 pt-3 border-t border-[#F1F5F9]">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-bold text-ink-700 mb-1">${escapeHtml(t('feeDuhokLabel'))}</label>
                <input id="adminLocalDeliveryFeeInput" type="number" dir="ltr" min="0" value="${state.settings.localDeliveryFee ?? state.settings.deliveryFee ?? 0}"
                  class="w-full h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold text-left" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-ink-700 mb-1">${escapeHtml(t('feeOtherCitiesLabel'))}</label>
                <input id="adminDeliveryFeeInput" type="number" dir="ltr" min="0" value="${state.settings.deliveryFee ?? 0}"
                  class="w-full h-[40px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold text-left" />
              </div>
            </div>
            <button type="submit" class="w-full h-[40px] px-4 rounded-xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs transition">${escapeHtml(t('saveChangesBtn'))}</button>
          </form>
          <label class="flex items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9] cursor-pointer">
            <span class="text-xs font-bold text-ink-700">${escapeHtml(t('settingsAntiSnipe'))}</span>
            <input type="checkbox" ${state.settings.antiSnipe ? 'checked' : ''} onchange="adminToggleAntiSnipe(this.checked)" class="w-5 h-5 accent-brand-600 rounded" />
          </label>
        </div>

        <div class="bb-card p-5 space-y-3.5">
          <h3 class="font-display font-black text-sm text-ink-900">${escapeHtml(t('settingsSecretPass'))}</h3>
          <form onsubmit="adminUpdateSecretPass(event)" class="space-y-2">
            <input id="adminOldSecretIdInput" type="password" dir="ltr" required autocomplete="off" placeholder="${escapeHtml(t('oldSecretIdPlaceholder'))}"
              class="w-full h-[40px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold focus:border-brand-600 text-left" />
            <input id="adminOldSecretPassInput" type="password" dir="ltr" required autocomplete="off" placeholder="${escapeHtml(t('oldSecretPassPlaceholder'))}"
              class="w-full h-[40px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold focus:border-brand-600 text-left" />
            <div class="border-t border-[#F1F5F9] pt-1.5 space-y-2">
              <input id="adminNewSecretIdInput" type="password" dir="ltr" minlength="4" autocomplete="new-password" placeholder="${escapeHtml(t('newSecretIdPlaceholder'))}"
                class="w-full h-[40px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:border-brand-600 text-left" />
              <input id="adminNewSecretPassInput" type="password" dir="ltr" minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('newSecretPassPlaceholder'))}"
                class="w-full h-[40px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:border-brand-600 text-left" />
            </div>
            <button type="submit" class="w-full h-[40px] rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs">${escapeHtml(t('updatePassBtn'))}</button>
          </form>

          <div class="pt-3 border-t border-[#F1F5F9] space-y-2">
            <h4 class="font-display font-black text-xs text-ink-800">${escapeHtml(t('changeSettingsLockTitle'))}</h4>
            <form onsubmit="adminUpdateSettingsLockPass(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="adminOldSettingsLockInput" type="password" dir="ltr" required autocomplete="off" placeholder="${escapeHtml(t('currentPassPlaceholder'))}"
                class="w-full h-[38px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:border-brand-600 text-left" />
              <input id="adminNewSettingsLockInput" type="password" dir="ltr" required minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('newPassPlaceholder'))}"
                class="w-full h-[38px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:border-brand-600 text-left" />
              <button type="submit" class="sm:col-span-2 h-[38px] rounded-xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs transition">${escapeHtml(t('updatePassBtn'))}</button>
            </form>
          </div>

          <div class="pt-3 border-t border-[#F1F5F9] space-y-2">
            <h4 class="font-display font-black text-xs text-ink-700">${escapeHtml(t('settingsBackup'))}</h4>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="adminExportJson()" class="h-[40px] px-3.5 rounded-xl bg-ink-900 text-white font-extrabold text-xs flex items-center gap-1.5"><i class="ph-bold ph-download-simple"></i> ${escapeHtml(t('exportJsonBtn'))}</button>
              <button type="button" onclick="adminClearStoreForProduction()" class="h-[40px] px-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs flex items-center gap-1.5"><i class="ph-bold ph-broom"></i> ${escapeHtml(t('clearLiveStoreBtn'))}</button>
              <button type="button" onclick="adminResetData()" class="h-[40px] px-3.5 rounded-xl bg-rose-50 text-rose-700 font-extrabold text-xs flex items-center gap-1.5"><i class="ph-bold ph-arrow-counter-clockwise"></i> ${escapeHtml(t('resetDemoBtn'))}</button>
            </div>
          </div>
        </div>

        <div class="bb-card p-5 space-y-3 md:col-span-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 class="font-display font-black text-sm text-ink-900 flex items-center gap-1.5">
                <i class="ph-fill ph-cloud-check ${cloudDbReady ? 'text-emerald-600' : 'text-amber-500'} text-base"></i>
                <span>داتابەیسێ زیندی و هاوبەش (Supabase Realtime Cloud)</span>
              </h3>
              <p class="text-[11px] font-semibold text-ink-600 mt-0.5">${cloudDbReady
                ? 'هەمی ئایتم، مەزاد، بیدکرن، داخازیێن کاش و چاتا پشتەڤانیێ ڕاستەوخۆ د ناڤبەرا هەمی مۆبایلان دا پێکڤە کار دکەن.'
                : 'بۆ چالاککرنا داتابەیسێ هاوبەش، فایلێ supabase-setup.sql د ناڤ Supabase -> SQL Editor دا Run بکە.'}</p>
            </div>
            <span class="px-3 py-1 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1.5 ${cloudDbReady ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
              <span class="w-2 h-2 rounded-full ${cloudDbReady ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
              <span>${cloudDbReady ? 'Cloud Live چالاکە' : 'چاڤەڕێی SQL Run'}</span>
            </span>
          </div>
        </div>

        <div class="bb-card p-5 space-y-3 md:col-span-2 border-2 border-brand-200/80">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 class="font-display font-black text-sm text-ink-900 flex items-center gap-1.5">
                <i class="ph-fill ph-google-logo text-brand-600 text-base"></i>
                <span>چوونا ژوور ب ١ کلیک ب Google (Google OAuth Client ID — ١٠٠٪ بێبەرامبەر و بێ Spam)</span>
              </h3>
              <p class="text-[11px] font-semibold text-ink-600 mt-0.5">کۆدێ <span class="ltr-num font-bold">xxxx.apps.googleusercontent.com</span> ژ <span class="ltr-num font-bold">console.cloud.google.com</span> ل خوارێ دابنێ دا مشتەری ب ١ کلیک ب Gmail بچنە ژوور بێی کۆد و بێی Spam.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 ${hasGoogleClientIdConfigured() ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
              ${hasGoogleClientIdConfigured() ? '<i class="ph-fill ph-check-circle text-xs"></i><span>چالاکە (Google 1-Click Live)</span>' : '<span>چاڤەڕێی Google Client ID</span>'}
            </span>
          </div>
          <form onsubmit="adminSaveGoogleClientIdConfig(event)" class="flex flex-col sm:flex-row gap-2">
            <input id="adminGoogleClientIdInput" type="text" dir="ltr" value="${escapeHtml(getGoogleClientId())}" placeholder="1234567890-abcdefg.apps.googleusercontent.com"
              class="flex-1 min-w-0 h-[42px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-left focus:border-brand-600" />
            <button type="submit" class="h-[42px] px-5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shrink-0 flex items-center justify-center gap-1.5">
              <i class="ph-bold ph-floppy-disk"></i> تۆمارکرن
            </button>
          </form>
        </div>

        <div class="bb-card p-5 space-y-3 md:col-span-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 class="font-display font-black text-sm text-ink-900 flex items-center gap-1.5">
                <i class="ph-fill ph-envelope-simple-open text-emerald-600 text-base"></i>
                <span>هنارتنا کۆدێ OTP بۆ Primary Inbox (Google Apps Script URL)</span>
              </h3>
              <p class="text-[11px] font-semibold text-ink-600 mt-0.5">لینکێ <span class="ltr-num font-bold">https://script.google.com/macros/s/.../exec</span> (ژ فایلێ <span class="ltr-num font-bold">backend/google-apps-script-otp.gs</span>) ل ڤێرە دابنێ.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 ${hasGoogleScriptConfigured() ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
              ${hasGoogleScriptConfigured() ? '<i class="ph-fill ph-check-circle text-xs"></i><span>چالاکە (Primary OTP Live)</span>' : '<span>نەچالاکە</span>'}
            </span>
          </div>
          <form onsubmit="adminSaveGoogleScriptConfig(event)" class="flex flex-col sm:flex-row gap-2">
            <input id="adminGoogleScriptUrlInput" type="url" dir="ltr" value="${escapeHtml(state.settings.googleScriptUrl || '')}" placeholder="https://script.google.com/macros/s/.../exec"
              class="flex-1 min-w-0 h-[42px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-left focus:border-brand-600" />
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" onclick="adminTestGoogleScript()" class="h-[42px] px-4 rounded-xl bg-[#F8FAFC] hover:bg-emerald-50 border border-[#E2E8F0] text-emerald-700 font-extrabold text-xs flex items-center justify-center gap-1.5">
                <i class="ph-bold ph-paper-plane-tilt"></i> تاقیکرن
              </button>
              <button type="submit" class="h-[42px] px-5 rounded-xl bg-ink-900 hover:bg-ink-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5">
                <i class="ph-bold ph-floppy-disk"></i> تۆمارکرن
              </button>
            </div>
          </form>
        </div>
      </div>`;
  }
  if (adminDraftSnap) restoreContainerFormDrafts(body, adminDraftSnap);
}

function toggleScheduleStartInput() {
  const mode = document.getElementById('auctionScheduleMode').value;
  document.getElementById('scheduleStartWrap').classList.toggle('hidden', mode !== 'upcoming');
}

function openAdminAuctionForm(auctionId = null) {
  const form = document.getElementById('adminAuctionForm');
  if (form) form.reset();
  document.getElementById('editAuctionId').value = auctionId || '';
  const titleEl = document.getElementById('adminAuctionModalTitle');
  const stepInp = document.getElementById('auctionStepInput');
  const isUsd = state.settings.currency === 'USD';
  stepInp.min = isUsd ? '1' : '1000';
  stepInp.step = isUsd ? '1' : '500';
  const stepLbl = document.querySelector('[data-i18n="minStepLabel"]');
  if (stepLbl) {
    stepLbl.textContent = isUsd
      ? String(t('minStepLabel')).replace(/١,٠٠٠|1,000/g, '$1')
      : t('minStepLabel');
  }

  if (auctionId) {
    const a = state.auctions.find(x => x.id === auctionId);
    if (!a) return;
    titleEl.textContent = t('editAuctionTitle');
    document.getElementById('auctionCodeInput').value = a.code || generateNextProductCode();
    document.getElementById('auctionTitleInput').value = a.title;
    document.getElementById('auctionCategoryInput').value = a.category;
    document.getElementById('auctionConditionInput').value = a.condition;
    const retInp = document.getElementById('auctionRetailPriceInput');
    if (retInp) retInp.value = Number(a.retailPrice || 0) > 0 ? a.retailPrice : '';
    document.getElementById('auctionStartPriceInput').value = a.startPrice;
    stepInp.value = getEffectiveStep(a);
    const isUp = getAuctionPhase(a) === 'upcoming';
    document.getElementById('auctionScheduleMode').value = isUp ? 'upcoming' : 'now';
    toggleScheduleStartInput();
    if (isUp) {
      const upTotalMin = Math.max(1, Math.ceil((a.startsAt - Date.now()) / 60000));
      const startDaysEl = document.getElementById('auctionStartInDaysInput');
      if (startDaysEl) startDaysEl.value = Math.floor(upTotalMin / 1440);
      document.getElementById('auctionStartInMinInput').value = upTotalMin % 1440;
    } else {
      const startDaysEl = document.getElementById('auctionStartInDaysInput');
      if (startDaysEl) startDaysEl.value = 0;
      document.getElementById('auctionStartInMinInput').value = 30;
    }
    const remTotalMin = Math.max(1, Math.ceil((a.endsAt - Math.max(Date.now(), a.startsAt || Date.now())) / 60000));
    const durDaysEl = document.getElementById('auctionDurationDaysInput');
    if (durDaysEl) durDaysEl.value = Math.floor(remTotalMin / 1440);
    document.getElementById('auctionDurationInput').value = remTotalMin % 1440;
    document.getElementById('auctionDescInput').value = a.description;
    setDraftImages(getAuctionImages(a));
  } else {
    titleEl.textContent = t('adminAddBtn');
    document.getElementById('auctionCodeInput').value = generateNextProductCode();
    const retInp = document.getElementById('auctionRetailPriceInput');
    if (retInp) retInp.value = '';
    document.getElementById('auctionStartPriceInput').value = isUsd ? 25 : 35000;
    stepInp.value = isUsd ? 1 : 1000;
    document.getElementById('auctionScheduleMode').value = 'now';
    const startDaysEl = document.getElementById('auctionStartInDaysInput');
    if (startDaysEl) startDaysEl.value = 0;
    document.getElementById('auctionStartInMinInput').value = 30;
    const durDaysEl = document.getElementById('auctionDurationDaysInput');
    if (durDaysEl) durDaysEl.value = 0;
    document.getElementById('auctionDurationInput').value = 60;
    toggleScheduleStartInput();
    clearAuctionImage();
  }
  openModalWithHistory('adminAuctionModal');
}

function setDraftImages(arr) {
  draftImages = (Array.isArray(arr) ? arr : [])
    .map(x => String(x || '').trim())
    .filter(Boolean)
    .slice(0, 5);
  draftImage = draftImages[0] || '';
  renderDraftGalleryUI();
}

function setDraftImage(src) {
  setDraftImages(src ? [src] : []);
}

function renderDraftGalleryUI() {
  const prev = document.getElementById('auctionImagePreview');
  const ph = document.getElementById('dropZonePlaceholder');
  const badge = document.getElementById('adminPhotoCountBadge');
  const thumbs = document.getElementById('adminGalleryThumbs');

  if (badge) badge.textContent = `${draftImages.length} / 5`;

  if (prev && ph) {
    if (draftImages.length > 0) {
      prev.src = draftImages[0];
      prev.classList.remove('hidden');
      ph.classList.add('hidden');
    } else {
      prev.src = '';
      prev.classList.add('hidden');
      ph.classList.remove('hidden');
    }
  }

  if (thumbs) {
    if (draftImages.length === 0) {
      thumbs.classList.add('hidden');
      thumbs.innerHTML = '';
    } else {
      thumbs.classList.remove('hidden');
      thumbs.innerHTML = draftImages.map((src, idx) => `
        <div class="relative w-14 h-14 rounded-xl overflow-hidden border-2 ${idx === 0 ? 'border-brand-600' : 'border-[#E2E8F0]'} shrink-0 group">
          <img src="${escapeHtml(src)}" alt="" onclick="promoteDraftImageAt(${idx})" class="w-full h-full object-cover cursor-pointer" />
          <button type="button" onclick="removeDraftImageAt(${idx})" aria-label="Remove"
            class="absolute top-0.5 end-0.5 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] shadow">
            <i class="ph-bold ph-x"></i>
          </button>
        </div>`).join('');
    }
  }
}

function promoteDraftImageAt(idx) {
  if (idx <= 0 || idx >= draftImages.length) return;
  const chosen = draftImages.splice(idx, 1)[0];
  draftImages.unshift(chosen);
  draftImage = draftImages[0] || '';
  renderDraftGalleryUI();
}

function removeDraftImageAt(idx) {
  draftImages.splice(idx, 1);
  draftImage = draftImages[0] || '';
  renderDraftGalleryUI();
}

function clearAuctionImage() {
  const urlInp = document.getElementById('auctionImageUrlInput');
  const fileInp = document.getElementById('auctionImageFile');
  if (urlInp) urlInp.value = '';
  if (fileInp) fileInp.value = '';
  setDraftImages([]);
}

function addImageUrlToDraft() {
  const urlInp = document.getElementById('auctionImageUrlInput');
  if (!urlInp) return;
  const val = String(urlInp.value || '').trim();
  if (!/^https?:\/\//i.test(val) && !/^data:image\//i.test(val)) return;
  if (draftImages.length >= 5) return;
  draftImages.push(val);
  draftImage = draftImages[0] || '';
  urlInp.value = '';
  renderDraftGalleryUI();
}

function handleImageUrlInput(val) {
  if (/^https?:\/\//i.test(String(val || '').trim()) && draftImages.length === 0) {
    setDraftImages([val.trim()]);
  }
}

function compressImageFileToDataUrl(file) {
  return new Promise(resolve => {
    if (!file || !file.type || !file.type.startsWith('image/')) return resolve(null);
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        const scale = Math.min(1, 780 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.76));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleImageFilesSelected(fileList) {
  const files = Array.from(fileList || []);
  for (const f of files) {
    if (draftImages.length >= 5) break;
    const dataUrl = await compressImageFileToDataUrl(f);
    if (dataUrl && draftImages.length < 5) {
      draftImages.push(dataUrl);
    }
  }
  draftImage = draftImages[0] || '';
  renderDraftGalleryUI();
  const fileInp = document.getElementById('auctionImageFile');
  if (fileInp) fileInp.value = '';
}

function handleImageFileSelected(file) {
  if (file) handleImageFilesSelected([file]);
}

function handleAdminAuctionSave(event) {
  event.preventDefault();
  if (!adminSessionUnlocked) return;
  const editId = document.getElementById('editAuctionId').value;
  const code = (document.getElementById('auctionCodeInput').value || '').trim().toUpperCase() || generateNextProductCode();
  if (state.auctions.some(x => x.id !== editId && String(x.code || '').trim().toUpperCase() === code)) {
    return showToast(t('errDuplicateCode'), 'error');
  }
  const title = document.getElementById('auctionTitleInput').value.trim();
  const category = document.getElementById('auctionCategoryInput').value;
  const condition = document.getElementById('auctionConditionInput').value;
  const rawRetailVal = normalizeDigits(document.getElementById('auctionRetailPriceInput')?.value || '');
  const retailPrice = Math.min(1000000000, Math.max(0, Math.round(Number(rawRetailVal) || 0)));
  const startPrice = Math.min(1000000000, Math.max(1, Math.round(Number(normalizeDigits(document.getElementById('auctionStartPriceInput').value)) || 1)));
  const minFloor = state.settings.currency === 'IQD' ? 1000 : 1;
  const rawStep = Number(document.getElementById('auctionStepInput').value);
  if (state.settings.currency === 'IQD' && rawStep < 1000) {
    return showToast(t('errMinStep1000'), 'error');
  }
  const minStep = Math.max(minFloor, rawStep);
  const buyNowPrice = 0;
  const mode = document.getElementById('auctionScheduleMode').value;
  const startInDays = Math.max(0, Math.round(Number(normalizeDigits(document.getElementById('auctionStartInDaysInput')?.value || 0)) || 0));
  const startInMinsPart = Math.max(0, Math.round(Number(normalizeDigits(document.getElementById('auctionStartInMinInput')?.value || 0)) || 0));
  const startInMin = Math.max(1, startInDays * 1440 + startInMinsPart);
  const durDays = Math.max(0, Math.round(Number(normalizeDigits(document.getElementById('auctionDurationDaysInput')?.value || 0)) || 0));
  const durMinsPart = Math.max(0, Math.round(Number(normalizeDigits(document.getElementById('auctionDurationInput')?.value || 0)) || 0));
  const durationMin = durDays * 1440 + durMinsPart;
  if (durationMin < 1) {
    return showToast(t('errDurationMin1'), 'error');
  }
  const description = document.getElementById('auctionDescInput').value.trim();

  const startsAt = mode === 'upcoming' ? Date.now() + startInMin * 60000 : Date.now() - 1000;
  const endsAt = startsAt + durationMin * 60000;

  const fallbackMap = {
    phones: DEFAULT_IMAGES.iphone,
    electronics: DEFAULT_IMAGES.airpods,
    computers: DEFAULT_IMAGES.computers,
    home: DEFAULT_IMAGES.airfryer,
    appliances: DEFAULT_IMAGES.appliances,
    gaming: DEFAULT_IMAGES.ps5,
    watches: DEFAULT_IMAGES.watch,
    beauty: DEFAULT_IMAGES.beauty,
    fashion: DEFAULT_IMAGES.fashion,
    tools: DEFAULT_IMAGES.tools,
    kids: DEFAULT_IMAGES.kids,
    sports: DEFAULT_IMAGES.sports,
    amazon_box: DEFAULT_IMAGES.amazon_box
  };
  const pendingUrlVal = (document.getElementById('auctionImageUrlInput')?.value || '').trim();
  if (/^https?:\/\//i.test(pendingUrlVal) && draftImages.length < 5 && !draftImages.includes(pendingUrlVal)) {
    draftImages.push(pendingUrlVal);
  }
  const finalImages = draftImages.length > 0
    ? draftImages.slice(0, 5)
    : [fallbackMap[category] || DEFAULT_IMAGES.amazon_box];
  const image = finalImages[0];

  let savedAuction = null;
  if (editId) {
    const a = state.auctions.find(x => x.id === editId);
    if (a) {
      a.code = code;
      a.title = title;
      a.category = category;
      a.condition = condition;
      a.retailPrice = retailPrice;
      a.buyNowPrice = buyNowPrice;
      a.startPrice = startPrice;
      if (a.bids.length === 0) a.currentBid = startPrice;
      a.minStep = minStep;
      a.startsAt = startsAt;
      a.endsAt = endsAt;
      a.description = description;
      a.images = finalImages;
      a.image = image;
      savedAuction = a;
    }
  } else {
    state.nextProductNum = Math.max((state.nextProductNum || 10) + 1, state.auctions.length + 2);
    savedAuction = {
      id: 'auc_' + Date.now(),
      code,
      title,
      category,
      condition,
      description,
      image,
      images: finalImages,
      retailPrice,
      buyNowPrice,
      startPrice,
      currentBid: startPrice,
      minStep,
      watchers: Math.floor(14 + Math.random() * 45),
      startsAt,
      endsAt,
      createdAt: Date.now(),
      bids: [],
      autoBids: {}
    };
    state.auctions.unshift(savedAuction);
  }

  saveState();
  if (savedAuction) syncCloudAdminUpsertAuction(savedAuction, state.nextProductNum);
  closeModal('adminAuctionModal');
  showToast(t('msgAuctionSaved'), 'success');
  renderAllViews();
}

function adminStartNow(id) {
  if (!adminSessionUnlocked) return;
  const a = state.auctions.find(x => x.id === id);
  if (!a) return;
  const dur = Math.max(30 * 60000, a.endsAt - a.startsAt);
  a.startsAt = Date.now() - 1000;
  a.endsAt = Date.now() + dur;
  saveState();
  syncCloudAdminUpsertAuction(a);
  renderAllViews();
}

function adminExtendAuction(id, minutes) {
  if (!adminSessionUnlocked) return;
  const a = state.auctions.find(x => x.id === id);
  if (!a) return;
  a.endsAt = Math.max(Date.now(), a.endsAt) + minutes * 60000;
  saveState();
  syncCloudAdminUpsertAuction(a);
  const msg = minutes >= 1440 && minutes % 1440 === 0
    ? `+${minutes / 1440} ${t('dayShort')}`
    : `+${minutes} ${t('minShort')}`;
  showToast(msg, 'info');
  renderAllViews();
}

function adminEndNow(id) {
  if (!adminSessionUnlocked) return;
  const a = state.auctions.find(x => x.id === id);
  if (!a) return;
  if (!confirm(`${a.title} (${a.code || ''}) — ${t('endNowBtn')}؟`)) return;
  a.startsAt = Math.min(a.startsAt || Date.now(), Date.now() - 2000);
  a.endsAt = Date.now() - 1000;
  saveState();
  syncCloudAdminUpsertAuction(a);
  renderAllViews();
}

function adminDeleteAuction(id) {
  if (!adminSessionUnlocked) return;
  if (!confirm(t('confirmDeleteAuction'))) return;
  state.auctions = state.auctions.filter(x => x.id !== id);
  state.orders = state.orders.filter(o => o.auctionId !== id);
  saveState();
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_admin_delete_auction', {
      p_admin_hash: getActiveAdminHash(),
      p_auction_id: id
    }).then(() => broadcastLivePing('auctions'));
  }
  showToast(t('msgAuctionDeleted'), 'info');
  renderAllViews();
}

async function adminDeleteOrder(orderId) {
  if (!adminSessionUnlocked) return;
  if (!confirm(t('confirmDeleteOrder'))) return;
  state.orders = state.orders.filter(o => o.id !== orderId);
  saveState();
  renderAllViews();
  if (cloudDbReady && supabaseClient) {
    const admHash = getActiveAdminHash();
    const { error } = await safeRpc('amz_admin_delete_order', {
      p_admin_hash: admHash,
      p_order_id: orderId
    });
    if (error) {
      await safeRpc('amz_admin_update_order', {
        p_admin_hash: admHash,
        p_order_id: orderId,
        p_status: 'deleted',
        p_notif_text: '',
        p_now: Date.now()
      });
    }
    broadcastLivePing('order');
  }
  showToast(t('msgSaved'), 'info');
}

function adminUpdateOrderStatus(orderId, status) {
  if (!adminSessionUnlocked) return;
  const o = state.orders.find(x => x.id === orderId);
  if (!o) return;
  o.status = status;
  const notifText = `${o.auctionCode || ''} • ${o.auctionTitle}: ${getOrderStatusMeta(status).label}`;
  pushUserNotification(o.winnerId, 'win', notifText, o.auctionId);
  saveState();
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_admin_update_order', {
      p_admin_hash: getActiveAdminHash(),
      p_order_id: orderId,
      p_status: status,
      p_notif_text: notifText,
      p_now: Date.now()
    }).then(() => broadcastLivePing('order', o.winnerId));
  }
  showToast(t('msgSaved'), 'success');
  renderAllViews();
}

function adminToggleSuspend(userId) {
  if (!adminSessionUnlocked) return;
  const u = state.users.find(x => x.id === userId);
  if (!u) return;
  u.suspended = !u.suspended;
  saveState();
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_admin_toggle_suspend', {
      p_admin_hash: getActiveAdminHash(),
      p_user_id: userId
    });
  }
  renderAllViews();
}

function adminReplySupport(event, uid) {
  event.preventDefault();
  if (!adminSessionUnlocked) return;
  const inp = event.target.querySelector('input');
  const txt = inp.value.trim();
  if (!txt) return;
  if (!state.supportThreads[uid]) state.supportThreads[uid] = [];
  const msgId = 'm_' + Date.now() + '_' + Math.floor(Math.random() * 900 + 100);
  const nowTs = Date.now();
  state.supportThreads[uid].push({ id: msgId, sender: 'agent', text: txt, time: nowTs });
  pushUserNotification(uid, 'support', txt, null);
  saveState();
  if (cloudDbReady && supabaseClient) {
    safeRpc('amz_admin_reply_support', {
      p_admin_hash: getActiveAdminHash(),
      p_id: msgId,
      p_thread_id: uid,
      p_text: txt,
      p_now: nowTs
    }).then(() => broadcastLivePing('support', uid));
  }
  inp.value = '';
  showToast(t('msgSaved'), 'success');
  renderAdminView();
}

function adminSetCurrency(curr) {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  const prev = state.settings.currency;
  if (prev === curr) return;
  const rate = 1500;
  const conv = v => {
    const n = Number(v) || 0;
    if (!n) return 0;
    if (prev === 'IQD' && curr === 'USD') return Math.max(1, Math.round(n / rate));
    if (prev === 'USD' && curr === 'IQD') return Math.max(1000, Math.round((n * rate) / 1000) * 1000);
    return n;
  };
  state.auctions.forEach(a => {
    a.retailPrice = conv(a.retailPrice);
    a.buyNowPrice = conv(a.buyNowPrice);
    a.startPrice = conv(a.startPrice);
    a.currentBid = conv(a.currentBid);
    a.minStep = curr === 'IQD' ? Math.max(1000, conv(a.minStep)) : Math.max(1, conv(a.minStep));
    a.bids.forEach(b => { b.amount = conv(b.amount); });
    syncCloudAdminUpsertAuction(a);
  });
  state.orders.forEach(o => {
    o.itemAmount = conv(o.itemAmount);
    o.deliveryFee = conv(o.deliveryFee);
    o.totalCash = o.itemAmount + o.deliveryFee;
  });
  state.settings.localDeliveryFee = conv(state.settings.localDeliveryFee ?? state.settings.deliveryFee);
  state.settings.deliveryFee = conv(state.settings.deliveryFee);
  state.settings.currency = curr;
  saveState();
  syncCloudAdminConfig();
  showToast(t('msgSaved'), 'success');
  renderAllViews();
}

function adminSaveDeliveryFee(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  const locInp = document.getElementById('adminLocalDeliveryFeeInput');
  const othInp = document.getElementById('adminDeliveryFeeInput');
  state.settings.deliveryFee = Math.max(0, Math.round(Number(othInp?.value || 0)));
  state.settings.localDeliveryFee = locInp
    ? Math.max(0, Math.round(Number(locInp.value || 0)))
    : state.settings.deliveryFee;
  saveState();
  syncCloudAdminConfig();
  showToast(t('msgSaved'), 'success');
  renderAllViews();
}

function adminToggleAntiSnipe(val) {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.antiSnipe = Boolean(val);
  saveState();
  syncCloudAdminConfig();
}

async function adminUpdateSecretPass(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');

  const now = Date.now();
  if (now < adminLockUntil) {
    const waitSec = Math.ceil((adminLockUntil - now) / 1000);
    return showToast(`${t('errOldAdminPassWrong')} (${waitSec}s)`, 'error');
  }

  const oldIdInp = document.getElementById('adminOldSecretIdInput');
  const oldPassInp = document.getElementById('adminOldSecretPassInput');
  const idInp = document.getElementById('adminNewSecretIdInput');
  const passInp = document.getElementById('adminNewSecretPassInput');

  const oldIdRaw = (oldIdInp?.value || '').trim();
  const oldPassRaw = oldPassInp?.value || '';
  const newIdRaw = (idInp?.value || '').trim();
  const newPassRaw = (passInp?.value || '').trim();

  if (!oldIdRaw || !oldPassRaw) return showToast(t('errOldAdminPassWrong'), 'error');
  if (!newIdRaw && !newPassRaw) return showToast(t('errPassShort'), 'error');
  if (newIdRaw && newIdRaw.length < 4) return showToast(t('errPassShort'), 'error');
  if (newPassRaw && newPassRaw.length < 6) return showToast(t('errPassShort'), 'error');

  // MUST verify current/old Code 1 + Code 2 before allowing rotation!
  const oldValid = await verifyAdminVaultAgainstCloud(oldIdRaw, oldPassRaw);
  if (!oldValid) {
    adminFailCount++;
    if (adminFailCount >= 5) {
      adminLockUntil = Date.now() + 60000;
      adminFailCount = 0;
    }
    return showToast(t('errOldAdminPassWrong'), 'error');
  }
  adminFailCount = 0;

  const oldToken = getActiveAdminHash();
  const nextIdHash = newIdRaw ? hashAdminId(newIdRaw) : (state.settings.adminIdHash || DEFAULT_ADMIN_ID_HASH);
  const nextPassHash = newPassRaw ? hashAdminSecret(newPassRaw) : (state.settings.adminPassHash || DEFAULT_ADMIN_HASH);
  const nextCloudToken = `${nextIdHash}:${nextPassHash}`;

  if (cloudDbReady && supabaseClient) {
    const { data: ok, error } = await safeRpc('amz_admin_update_config', {
      p_admin_hash: oldToken,
      p_currency: null,
      p_delivery_fee: null,
      p_anti_snipe: null,
      p_new_admin_hash: nextCloudToken
    });
    if (error || ok === false) {
      return showToast(t('errOldAdminPassWrong'), 'error');
    }
  }

  state.settings.adminIdHash = nextIdHash;
  state.settings.adminPassHash = nextPassHash;
  state.settings.adminCloudToken = nextCloudToken;
  activeAdminHash = nextCloudToken;
  delete state.settings.adminPassword;

  const owner = state.users.find(u => u.role === 'admin');
  if (owner) {
    owner.passwordHash = nextPassHash;
    delete owner.password;
  }
  saveState();
  if (oldIdInp) oldIdInp.value = '';
  if (oldPassInp) oldPassInp.value = '';
  if (idInp) idInp.value = '';
  if (passInp) passInp.value = '';
  showToast(t('msgPassUpdated'), 'success');
}

function adminExportJson() {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  const safeCopy = JSON.parse(JSON.stringify(state));
  if (safeCopy.settings) {
    delete safeCopy.settings.adminIdHash;
    delete safeCopy.settings.adminPassHash;
    delete safeCopy.settings.adminCloudToken;
    delete safeCopy.settings.settingsLockHash;
  }
  if (Array.isArray(safeCopy.users)) {
    safeCopy.users.forEach(u => {
      delete u.password;
      delete u.passwordHash;
    });
  }
  const blob = new Blob([JSON.stringify(safeCopy, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kurd-bid-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

async function adminClearStoreForProduction() {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  if (!confirm('ئەرێ تو پشتڕاستی؟ هەمی ئایتم و داواکاریێن تێستێ دێ هێنە ژێبرن دا تو ئایتمێن خۆ یێن ڕاستەقینە ژ ID-0001 دەستپێبکەی!')) {
    return;
  }
  const existingIds = state.auctions.map(a => a.id);
  state.auctions = [];
  state.orders = [];
  state.notifications = [];
  state.nextProductNum = 1;
  saveState();

  if (cloudDbReady && supabaseClient) {
    const admHash = getActiveAdminHash();
    const { error } = await safeRpc('amz_admin_clear_store', { p_admin_hash: admHash });
    if (error) {
      for (const aid of existingIds) {
        await safeRpc('amz_admin_delete_auction', { p_admin_hash: admHash, p_auction_id: aid });
      }
    }
    broadcastLivePing('auctions');
    broadcastLivePing('order');
  }
  showToast(t('msgSaved'), 'success');
  renderAllViews();
}

async function adminResetData() {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  if (!confirm(`${t('resetDemoBtn')}؟`)) return;
  const keepLang = state.lang;
  const keepDark = state.darkMode;
  const keepSettings = Object.assign({}, state.settings);
  const fresh = createSeedState();
  fresh.lang = keepLang;
  fresh.darkMode = keepDark;
  fresh.settings = Object.assign({}, fresh.settings, keepSettings);
  state = fresh;
  const owner = state.users.find(u => u.role === 'admin');
  state.currentUserId = owner ? owner.id : null;
  adminSessionUnlocked = true;
  saveState();
  if (cloudDbReady && supabaseClient) {
    for (const a of state.auctions) {
      await safeRpc('amz_admin_upsert_auction', {
        p_admin_hash: getActiveAdminHash(),
        p_auction: a,
        p_next_num: 10
      });
    }
    broadcastLivePing('auctions');
  }
  showToast(t('msgSaved'), 'info');
  renderAllViews();
}

// =============================================================================
// 15. LIVE TICKER, ALARMS, PWA & BOOTSTRAP
// =============================================================================
const phaseSnapshot = new Map();

function startLiveTicker() {
  state.auctions.forEach(a => phaseSnapshot.set(a.id, getAuctionPhase(a)));

  const syncDomTimersNow = () => {
    if (document.hidden) return;
    const pad = n => String(n).padStart(2, '0');
    const byId = new Map();
    for (let i = 0; i < state.auctions.length; i++) {
      const a = state.auctions[i];
      byId.set(a.id, a);
    }

    document.querySelectorAll('[data-cd-id]').forEach(el => {
      const a = byId.get(el.getAttribute('data-cd-id'));
      if (!a) return;
      const ph = getAuctionPhase(a);
      const tgt = ph === 'upcoming' ? a.startsAt : a.endsAt;
      const txt = ph === 'ended' ? t('endedBadge') : formatCompactCountdown(tgt);
      if (el.textContent !== txt) el.textContent = txt;
    });

    document.querySelectorAll('[data-bb-timer]').forEach(grp => {
      const a = byId.get(grp.getAttribute('data-bb-timer'));
      if (!a) return;
      const ph = getAuctionPhase(a);
      if (ph === 'ended') return;
      const tgt = ph === 'upcoming' ? a.startsAt : a.endsAt;
      const parts = getCountdownParts(tgt);
      const timerColorCls = getLiveTimerColorClass(ph, tgt);

      if (grp.dataset.colorCls !== timerColorCls) {
        grp.dataset.colorCls = timerColorCls;
        grp.classList.toggle('is-live', timerColorCls === 'is-live');
        grp.classList.toggle('is-warning', timerColorCls === 'is-warning');
        grp.classList.toggle('is-urgent', timerColorCls === 'is-urgent');
        grp.classList.toggle('is-upcoming', timerColorCls === 'is-upcoming');
      }

      const showDays = parts.d > 0;
      const v1 = showDays ? String(parts.d) : pad(parts.h);
      const v2 = showDays ? pad(parts.h) : pad(parts.m);
      const v3 = showDays ? pad(parts.m) : pad(parts.s);
      const s1 = grp.querySelector('[data-slot="1"]');
      const s2 = grp.querySelector('[data-slot="2"]');
      const s3 = grp.querySelector('[data-slot="3"]');
      if (s1 && s1.textContent !== v1) s1.textContent = v1;
      if (s2 && s2.textContent !== v2) s2.textContent = v2;
      if (s3 && s3.textContent !== v3) s3.textContent = v3;

      const nextMode = showDays ? 'dhm' : 'hms';
      if (grp.dataset.mode !== nextMode) {
        grp.dataset.mode = nextMode;
        const l1 = grp.querySelector('[data-lbl="1"]');
        const l2 = grp.querySelector('[data-lbl="2"]');
        const l3 = grp.querySelector('[data-lbl="3"]');
        if (l1) l1.textContent = showDays ? t('dayShort') : t('hrShort');
        if (l2) l2.textContent = showDays ? t('hrShort') : t('minShort');
        if (l3) l3.textContent = showDays ? t('minShort') : t('secShort');
      }
    });
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncDomTimersNow();
  });

  setInterval(() => {
    let phaseChanged = false;
    const user = getCurrentUser();

    for (let i = 0; i < state.auctions.length; i++) {
      const a = state.auctions[i];
      const phase = getAuctionPhase(a);
      const prev = phaseSnapshot.get(a.id);
      if (!prev) {
        phaseSnapshot.set(a.id, phase);
      } else if (prev !== phase) {
        phaseSnapshot.set(a.id, phase);
        phaseChanged = true;
        const lead = getLeadingBid(a);
        if (phase === 'ended' && lead) {
          pushUserNotification(lead.userId, 'win', `${t('wonBadge')} ${a.code} • ${a.title}`, a.id);
          if (user && lead.userId === user.id) {
            playChime('win');
            showToast(`${t('wonBadge')} ${a.title}`, 'success');
          }
        }
        if (phase === 'live') {
          state.users.forEach(u => {
            if ((u.alarms || []).includes(a.id)) {
              pushUserNotification(u.id, 'alarm', `${a.code} • ${a.title}`, a.id);
            }
          });
          if (user && (user.alarms || []).includes(a.id)) {
            playChime('alarm');
            showToast(a.title, 'alarm');
          }
        }
        saveState();
      }

      if (phase === 'live' && user && (user.alarms || []).includes(a.id) && (a.endsAt - Date.now()) < 120000 && !triggeredAlarms.has(a.id)) {
        triggeredAlarms.add(a.id);
        pushUserNotification(user.id, 'alarm', `${a.code} • ${a.title}`, a.id);
        saveState();
        playChime('alarm');
        showToast(a.title, 'alarm');
      }
    }

    syncDomTimersNow();

    if (phaseChanged && !document.getElementById('mainApp').classList.contains('hidden')) {
      renderAllViews();
    }
  }, 1000);

  // Silent 5s live chat sync when customer chat modal or admin support inbox is open
  setInterval(() => {
    if (!cloudDbReady || document.hidden) return;
    const chatModalOpen = !document.getElementById('supportChatModal')?.classList.contains('hidden');
    if (chatModalOpen) {
      refreshCloudUserBundle();
    } else if (adminSessionUnlocked && activeTab === 'admin' && adminSubTab === 'support') {
      refreshCloudAdminBundle();
    }
  }, 5000);
}

function isRunningAsInstalledApp() {
  const isCapacitor = window.location.protocol === 'capacitor:'
    || (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  const isIosStandalone = window.navigator.standalone === true;
  const isMobileStandalone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    && window.matchMedia('(display-mode: standalone)').matches;
  return Boolean(isCapacitor || isIosStandalone || isMobileStandalone);
}

function updateInstallButtons() {
  const installed = isRunningAsInstalledApp();
  const headerBtn = document.getElementById('headerInstallAppBtn');
  if (headerBtn) {
    headerBtn.classList.toggle('sm:flex', !installed);
    headerBtn.classList.add('hidden');
  }
  document.getElementById('nativeInstallTriggerBtn')?.classList.toggle('hidden', !deferredInstallPrompt);
}

function openInstallAppModal() {
  updateInstallButtons();
  openModalWithHistory('installAppModal');
}

async function triggerNativePwaInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try {
    const res = await deferredInstallPrompt.userChoice;
    if (res && res.outcome === 'accepted') closeModal('installAppModal');
  } catch (e) {}
  deferredInstallPrompt = null;
  updateInstallButtons();
}

let photoSlidersBound = false;

function initInteractivePhotoSliders() {
  if (photoSlidersBound) return;
  photoSlidersBound = true;

  let activeDrag = null;
  let rafId = 0;
  let lastTouchEndTs = 0;

  const resolveDragContext = target => {
    if (!target || typeof target.closest !== 'function') return null;
    if (target.closest('button')) return null;

    const zoomVp = target.closest('#imageZoomViewport');
    if (zoomVp) {
      const track = document.getElementById('imageZoomTrack');
      if (!track) return null;
      return {
        kind: 'zoom',
        viewport: zoomVp,
        track,
        count: zoomGalleryImages.length,
        baseIdx: zoomGalleryIdx,
        auctionId: openDetailAuctionId || ''
      };
    }

    const detailVp = target.closest('#detailPhotoViewport');
    if (detailVp) {
      const track = document.getElementById('detailPhotoTrack');
      const aid = detailVp.getAttribute('data-detail-gallery') || openDetailAuctionId || '';
      const count = Number(detailVp.getAttribute('data-count')) || 1;
      if (!track) return null;
      return {
        kind: 'detail',
        viewport: detailVp,
        track,
        count,
        baseIdx: detailGalleryIdx,
        auctionId: aid
      };
    }

    const cardVp = target.closest('[data-card-gallery]');
    if (cardVp) {
      const track = cardVp.querySelector('.kb-card-photo-track');
      const aid = cardVp.getAttribute('data-card-gallery') || '';
      const count = Number(cardVp.getAttribute('data-count')) || 1;
      if (!track || count <= 1) return null;
      return {
        kind: 'card',
        viewport: cardVp,
        track,
        count,
        baseIdx: Math.max(0, Math.min(count - 1, cardPhotoIdxMap.get(aid) || 0)),
        auctionId: aid
      };
    }

    return null;
  };

  const applyFrame = () => {
    rafId = 0;
    if (!activeDrag || !activeDrag.lockedHoriz) return;
    const { track, baseIdx, count, lastDx } = activeDrag;
    let effDx = lastDx;
    if ((baseIdx === 0 && effDx > 0) || (baseIdx >= count - 1 && effDx < 0)) {
      effDx *= 0.32;
    }
    track.style.transform = `translate3d(calc(-${baseIdx * 100}% + ${effDx.toFixed(1)}px), 0, 0)`;
  };

  const startGesture = (clientX, clientY, target, isTouch) => {
    const ctx = resolveDragContext(target);
    if (!ctx) return;
    const width = Math.max(120, ctx.viewport.clientWidth || 300);
    activeDrag = {
      ...ctx,
      isTouch,
      startX: clientX,
      startY: clientY,
      startTime: performance.now(),
      width,
      lastDx: 0,
      lastDy: 0,
      lockedHoriz: false,
      abortedVert: false
    };
  };

  const moveGesture = (clientX, clientY, rawEvent) => {
    if (!activeDrag || activeDrag.abortedVert) return;
    const dx = clientX - activeDrag.startX;
    const dy = clientY - activeDrag.startY;
    activeDrag.lastDx = dx;
    activeDrag.lastDy = dy;

    if (!activeDrag.lockedHoriz) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.05 && activeDrag.kind !== 'zoom') {
        activeDrag.abortedVert = true;
        return;
      }
      if (activeDrag.kind === 'zoom' && zoomScaled) {
        activeDrag.abortedVert = true;
        return;
      }
      if (activeDrag.count <= 1) {
        return;
      }
      activeDrag.lockedHoriz = true;
      activeDrag.track.classList.add('is-dragging');
    }

    if (activeDrag.lockedHoriz) {
      if (rawEvent && rawEvent.cancelable && !activeDrag.isTouch) {
        rawEvent.preventDefault();
      }
      if (!rafId) {
        rafId = requestAnimationFrame(applyFrame);
      }
    }
  };

  const finishGesture = rawEvent => {
    if (!activeDrag) return;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    const drag = activeDrag;
    activeDrag = null;

    const absX = Math.abs(drag.lastDx);
    const absY = Math.abs(drag.lastDy);

    if (!drag.lockedHoriz && !drag.abortedVert && absX < 8 && absY < 8) {
      if (drag.kind === 'detail' && drag.auctionId) {
        if (!drag.isTouch) openImageZoomModal(drag.auctionId, detailGalleryIdx);
      } else if (drag.kind === 'zoom') {
        if (!drag.isTouch) toggleZoomScale(rawEvent);
      }
      return;
    }

    if (!drag.lockedHoriz) return;

    drag.track.classList.remove('is-dragging');
    const dt = Math.max(16, performance.now() - drag.startTime);
    const velocity = Math.abs(drag.lastDx) / dt;
    const threshold = Math.min(48, drag.width * 0.16);
    let nextIdx = drag.baseIdx;
    if (absX > threshold || (absX > 18 && velocity > 0.32)) {
      nextIdx = drag.lastDx < 0 ? drag.baseIdx + 1 : drag.baseIdx - 1;
    }
    nextIdx = Math.max(0, Math.min(drag.count - 1, nextIdx));

    if (drag.kind === 'detail') {
      selectDetailPhoto(drag.auctionId, nextIdx, true);
    } else if (drag.kind === 'zoom') {
      setZoomGalleryIndex(nextIdx, true);
    } else if (drag.kind === 'card') {
      suppressCardClickUntil = Date.now() + 360;
      setCardPhotoIndex(drag.auctionId, nextIdx);
    }
  };

  document.addEventListener('touchstart', e => {
    if (!e.touches || e.touches.length !== 1) return;
    startGesture(e.touches[0].clientX, e.touches[0].clientY, e.target, true);
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (!activeDrag || !activeDrag.isTouch || !e.touches || e.touches.length !== 1) return;
    moveGesture(e.touches[0].clientX, e.touches[0].clientY, e);
  }, { passive: true });

  const onTouchDone = e => {
    lastTouchEndTs = Date.now();
    if (!activeDrag || !activeDrag.isTouch) return;
    const wasTap = !activeDrag.lockedHoriz && !activeDrag.abortedVert
      && Math.abs(activeDrag.lastDx) < 8 && Math.abs(activeDrag.lastDy) < 8;
    const kind = activeDrag.kind;
    const aid = activeDrag.auctionId;
    finishGesture(e);
    if (wasTap) {
      if (kind === 'detail' && aid) openImageZoomModal(aid, detailGalleryIdx);
      else if (kind === 'zoom') toggleZoomScale(e);
    }
  };
  document.addEventListener('touchend', onTouchDone, { passive: true });
  document.addEventListener('touchcancel', onTouchDone, { passive: true });

  document.addEventListener('mousedown', e => {
    if (e.button !== 0 || (Date.now() - lastTouchEndTs) < 500) return;
    startGesture(e.clientX, e.clientY, e.target, false);
  });

  document.addEventListener('mousemove', e => {
    if (!activeDrag || activeDrag.isTouch) return;
    moveGesture(e.clientX, e.clientY, e);
  });

  window.addEventListener('mouseup', e => {
    if (!activeDrag || activeDrag.isTouch) return;
    finishGesture(e);
  });
}

function initInteractions() {
  const otpInput = document.getElementById('otpCodeInput');
  if (otpInput) {
    otpInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        verifyOtpSubmit();
      }
    });
  }

  const carousel = document.getElementById('heroCarousel');
  if (carousel) {
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let lastDx = 0;

    carousel.addEventListener('touchstart', e => {
      if (!e.touches || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      dragging = false;
      lastDx = 0;
      clearInterval(heroSlideTimer);
      clearTimeout(heroResetTimer);
      if (heroTrackPos >= 4) {
        heroTrackPos = 1;
        applyHeroTrackTransform(false);
      } else if (heroTrackPos <= 0) {
        heroTrackPos = 3;
        applyHeroTrackTransform(false);
      }
    }, { passive: true });

    carousel.addEventListener('touchmove', e => {
      if (!e.touches || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragging = true;
      }
      if (dragging) {
        lastDx = dx;
        applyHeroTrackTransform(false, dx);
      }
    }, { passive: true });

    const finishDrag = () => {
      if (dragging && Math.abs(lastDx) > 38) {
        stepHeroCarousel(lastDx < 0 ? 1 : -1);
      } else if (dragging) {
        applyHeroTrackTransform(true, 0);
      }
      dragging = false;
      lastDx = 0;
      restartHeroTimer();
    };

    carousel.addEventListener('touchend', finishDrag, { passive: true });
    carousel.addEventListener('touchcancel', finishDrag, { passive: true });
  }

  const zone = document.getElementById('imageDropZone');
  if (zone) {
    ['dragenter', 'dragover'].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.add('drop-zone-active'); }));
    ['dragleave', 'drop'].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.remove('drop-zone-active'); }));
    zone.addEventListener('drop', e => {
      const files = e.dataTransfer?.files;
      if (files && files.length) handleImageFilesSelected(files);
    });
  }

  ALL_MODAL_IDS.forEach(id => {
    const m = document.getElementById(id);
    if (m) m.addEventListener('click', e => { if (e.target === m) closeModal(id); });
  });

  initInteractivePhotoSliders();
  initMobileSafeAreaAndSheetGestures();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const topId = getTopOpenModalId();
      if (topId) closeModal(topId);
      return;
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || '')) {
      const topId = getTopOpenModalId();
      const stepDir = e.key === 'ArrowRight' ? 1 : -1;
      if (topId === 'imageZoomModal' && zoomGalleryImages.length > 1) {
        e.preventDefault();
        stepZoomGallery(stepDir);
      } else if (topId === 'auctionDetailModal' && openDetailAuctionId) {
        const a = state.auctions.find(x => x.id === openDetailAuctionId);
        if (a && getAuctionImages(a).length > 1) {
          e.preventDefault();
          stepDetailPhoto(openDetailAuctionId, stepDir);
        }
      }
    }
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      openSecretGateModal();
    }
  });

  window.addEventListener('popstate', () => {
    handlingPopState = true;
    try {
      const topModal = getTopOpenModalId();
      if (topModal) {
        closeModal(topModal);
        return;
      }
      if (!document.getElementById('mainApp')?.classList.contains('hidden') && activeTab !== 'home') {
        switchTab('home');
      }
    } finally {
      handlingPopState = false;
    }
  });

  document.addEventListener('click', e => {
    const wrap = document.getElementById('headerLangWrap');
    if (wrap && !wrap.contains(e.target)) {
      closePopoverMenu('headerLangMenu');
    }
    const catWrap = document.getElementById('homeCategoryDropdownWrap');
    if (catWrap && !catWrap.contains(e.target)) {
      closePopoverMenu('homeCategoryMenu');
    }
    const revYearWrap = document.getElementById('adminRevYearWrap');
    if (revYearWrap && !revYearWrap.contains(e.target)) {
      closePopoverMenu('adminRevYearMenu');
    }
  });

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallButtons();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    closeModal('installAppModal');
    updateInstallButtons();
  });

  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => reg.update()).catch(() => {});
  }
  updateInstallButtons();
}

function safeRpc(fnName, params) {
  if (!supabaseClient) return Promise.resolve({ data: null, error: true });
  return Promise.resolve(supabaseClient.rpc(fnName, params)).catch(err => ({ data: null, error: err }));
}

// =============================================================================
// 14B. 1-CLICK ADMIN-TO-CUSTOMER WHATSAPP HELPER
// =============================================================================
function openCustomerWhatsAppForOrder(orderId) {
  const o = state.orders.find(x => x.id === orderId);
  if (!o) return;
  const phoneDigits = stripIraqPhone(o.winnerPhone);
  const msg = [
    `سلاڤ بەڕێز ${o.winnerName}`,
    `پاکێتا تە ل مەزادا Kurd Bid ئامادەیە بۆ گەهاندنێ:`,
    `• ئایتم: ${o.auctionTitle} (${o.auctionCode || ''})`,
    `• ناڤونیشان: ${o.city} — ${o.address}`,
    `• کۆژمێ گشتی ب کاش: ${formatMoney(o.totalCash)}`,
    '',
    'تکایە لۆکەیشنا خۆ (Location) ل ڤێرە بۆ مە بهنێرە دا شۆفێرێ دلیڤەریێ ب زووترین دەم بگەهینیتە دەستێ تە.'
  ].join('\n');
  window.open(`https://wa.me/964${phoneDigits}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function openCustomerWhatsAppDirect(userIdOrPhone, fallbackName = '') {
  const matchedUser = state.users.find(x => x.id === userIdOrPhone);
  const rawPhone = matchedUser ? matchedUser.phone : userIdOrPhone;
  const customerName = matchedUser ? matchedUser.name : fallbackName;
  const phoneDigits = stripIraqPhone(rawPhone);
  if (!phoneDigits) return;
  const msg = `سلاڤ بەڕێز ${customerName || ''}\nتیمێ پشتەڤانیا Kurd Bid دگەل تەیە، چاوا دشێین هاریکاریا تە بکەین؟`;
  window.open(`https://wa.me/964${phoneDigits}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

// =============================================================================
// 15. SUPABASE CLOUD REALTIME ENGINE (LIVE AUCTIONS, BIDS, ORDERS & SUPPORT)
// =============================================================================
function getActiveAdminHash() {
  return activeAdminHash || state.settings?.adminCloudToken || state.settings?.adminPassHash || DEFAULT_ADMIN_HASH;
}

function mapCloudAuctionRow(row) {
  const parsedImgs = parseRawImageField(row.image);
  const imgs = parsedImgs.length > 0 ? parsedImgs : [DEFAULT_IMAGES.amazon_box];
  return {
    id: row.id,
    code: row.code || 'ID-0001',
    title: row.title || '',
    category: row.category || 'electronics',
    condition: row.condition || 'new',
    description: String(row.description || '').replace(/\s*\(\u{1F514}\)\s*/gu, ' '),
    image: imgs[0],
    images: imgs,
    retailPrice: Number(row.retail_price || 0),
    buyNowPrice: 0,
    startPrice: Number(row.start_price || 0),
    currentBid: Number(row.current_bid || 0),
    minStep: Number(row.min_step || 1000),
    watchers: Number(row.watchers || 20),
    startsAt: Number(row.starts_at || 0),
    endsAt: Number(row.ends_at || 0),
    createdAt: Number(row.created_at || 0),
    bids: normalizeBidsList(row.bids),
    autoBids: {}
  };
}

function upsertCloudUserLocally(cloudUser, plainPass = null) {
  if (!cloudUser || !cloudUser.id) return null;
  let existing = state.users.find(u => u.id === cloudUser.id)
    || (cloudUser.email ? findUserByEmail(cloudUser.email) : null)
    || (cloudUser.phone ? findUserByPhone(cloudUser.phone) : null);

  if (existing && existing.role === 'admin') existing = null;

  if (existing) {
    existing.id = cloudUser.id;
    existing.name = cloudUser.name || existing.name;
    existing.email = cloudUser.email || existing.email || '';
    existing.emailVerified = Boolean(cloudUser.emailVerified);
    existing.phone = cloudUser.phone || existing.phone;
    existing.city = cloudUser.city || existing.city || 'Duhok';
    existing.address = cloudUser.address ?? existing.address ?? '';
    existing.suspended = Boolean(cloudUser.suspended);
    existing.wishlist = Array.isArray(cloudUser.wishlist) ? cloudUser.wishlist : (existing.wishlist || []);
    existing.alarms = Array.isArray(cloudUser.alarms) ? cloudUser.alarms : (existing.alarms || []);
    if (plainPass) setLocalUserPassword(existing, plainPass);
    saveState();
    return existing;
  }

  const nu = {
    id: cloudUser.id,
    name: cloudUser.name || 'مشتەری',
    email: cloudUser.email || '',
    emailVerified: Boolean(cloudUser.emailVerified),
    phone: cloudUser.phone || '7500000000',
    city: cloudUser.city || 'Duhok',
    address: cloudUser.address || '',
    role: 'bidder',
    suspended: Boolean(cloudUser.suspended),
    wishlist: Array.isArray(cloudUser.wishlist) ? cloudUser.wishlist : [],
    alarms: Array.isArray(cloudUser.alarms) ? cloudUser.alarms : [],
    createdAt: Number(cloudUser.createdAt || Date.now())
  };
  if (plainPass) setLocalUserPassword(nu, plainPass);
  state.users.push(nu);
  saveState();
  return nu;
}

function syncCloudUserProfile(user) {
  if (!cloudDbReady || !supabaseClient || !user || user.role === 'admin') return;
  safeRpc('amz_update_user_profile', {
    p_user_id: user.id,
    p_name: user.name,
    p_city: user.city || 'Duhok',
    p_address: user.address || '',
    p_wishlist: user.wishlist || [],
    p_alarms: user.alarms || []
  });
}

function syncCloudAdminUpsertAuction(auction, nextNum = null) {
  if (!cloudDbReady || !supabaseClient || !auction) return;
  const payload = Object.assign({}, auction, {
    image: serializeAuctionImages(getAuctionImages(auction))
  });
  delete payload.images;
  safeRpc('amz_admin_upsert_auction', {
    p_admin_hash: getActiveAdminHash(),
    p_auction: payload,
    p_next_num: nextNum
  }).then(() => broadcastLivePing('auctions'));
}

function syncCloudAdminConfig() {
  if (!cloudDbReady || !supabaseClient) return;
  const packedFee = encodeDeliveryFees(
    state.settings.localDeliveryFee ?? state.settings.deliveryFee,
    state.settings.deliveryFee
  );
  safeRpc('amz_admin_update_config', {
    p_admin_hash: getActiveAdminHash(),
    p_currency: state.settings.currency,
    p_delivery_fee: packedFee,
    p_anti_snipe: Boolean(state.settings.antiSnipe),
    p_new_admin_hash: null
  }).then(() => broadcastLivePing('config'));
}

function broadcastLivePing(kind, targetUserId = '') {
  if (!realtimeChannel) return;
  Promise.resolve(realtimeChannel.send({
    type: 'broadcast',
    event: 'amz_ping',
    payload: { kind, targetUserId }
  })).catch(() => {});
}

async function refreshCloudAuctions() {
  if (!cloudDbReady || !supabaseClient) return;
  const { data, error } = await supabaseClient
    .from('amz_auctions')
    .select('*')
    .order('created_at', { ascending: false });
  if (!error && Array.isArray(data)) {
    state.auctions = data.map(mapCloudAuctionRow);
    saveState();
    if (!document.getElementById('mainApp')?.classList.contains('hidden')) {
      renderAllViews();
    }
    handleInitialDeepLinks(true);
    return;
  }
  const { data: rpcList, error: rpcErr } = await supabaseClient.rpc('amz_list_auctions');
  if (!rpcErr && Array.isArray(rpcList)) {
    state.auctions = rpcList.map(x => {
      const imgs = parseRawImageField(x.image);
      const cleanImgs = imgs.length > 0 ? imgs : [DEFAULT_IMAGES.amazon_box];
      return Object.assign({}, x, {
        image: cleanImgs[0],
        images: cleanImgs,
        retailPrice: Number(x.retailPrice ?? x.retail_price ?? 0),
        buyNowPrice: 0,
        bids: normalizeBidsList(x.bids),
        autoBids: {}
      });
    });
    saveState();
    if (!document.getElementById('mainApp')?.classList.contains('hidden')) {
      renderAllViews();
    }
    handleInitialDeepLinks(true);
  }
}

async function refreshCloudUserBundle() {
  if (!cloudDbReady || !supabaseClient) return;
  const user = getCurrentUser();
  if (!user || user.role === 'admin') return;
  const { data, error } = await supabaseClient.rpc('amz_get_user_bundle', { p_user_id: user.id });
  if (!error && data) {
    if (Array.isArray(data.orders)) state.orders = data.orders.filter(o => o.status !== 'deleted');
    if (Array.isArray(data.notifications)) {
      const hadSeenBaseline = seenCloudNotifIds.size > 0;
      data.notifications.forEach(n => {
        if (!seenCloudNotifIds.has(n.id)) {
          seenCloudNotifIds.add(n.id);
          if (hadSeenBaseline && !n.read && (Date.now() - Number(n.time || 0)) < 180000) {
            playChime(n.icon === 'win' ? 'win' : 'alarm');
            fireSystemNotification('Kurd Bid', n.text, n.auctionId || null);
          }
        }
      });
      state.notifications = data.notifications;
    }
    if (Array.isArray(data.supportMessages)) {
      state.supportThreads[user.id] = data.supportMessages;
    }
    saveState();
    if (!document.getElementById('supportChatModal')?.classList.contains('hidden')) {
      renderSupportMessages();
    }
    if (!document.getElementById('notificationsModal')?.classList.contains('hidden')) {
      renderNotificationsList();
    }
    if (!document.getElementById('mainApp')?.classList.contains('hidden')) {
      renderAllViews();
    }
  }
}

async function refreshCloudAdminBundle() {
  if (!cloudDbReady || !supabaseClient || !adminSessionUnlocked) return;
  const { data, error } = await supabaseClient.rpc('amz_admin_get_bundle', {
    p_admin_hash: getActiveAdminHash()
  });
  if (!error && data?.ok) {
    if (Array.isArray(data.orders)) state.orders = data.orders.filter(o => o.status !== 'deleted');
    if (Array.isArray(data.users)) {
      data.users.forEach(cu => {
        if (isDeletedUserRecord(cu)) {
          state.users = state.users.filter(u => u.id !== cu.id);
        } else {
          upsertCloudUserLocally(cu);
        }
      });
    }
    if (Array.isArray(data.support)) {
      const grouped = {};
      data.support.forEach(m => {
        if (!m.threadId || m.threadId === 'guest_session') return;
        if (!grouped[m.threadId]) grouped[m.threadId] = [];
        grouped[m.threadId].push({ id: m.id, sender: m.sender, text: m.text, time: Number(m.time || 0) });
      });
      if (selectedAdminSupportUid && !grouped[selectedAdminSupportUid] && Array.isArray(state.supportThreads[selectedAdminSupportUid])) {
        grouped[selectedAdminSupportUid] = state.supportThreads[selectedAdminSupportUid];
      }
      state.supportThreads = grouped;
    }
    saveState();
    if (!document.getElementById('mainApp')?.classList.contains('hidden')) {
      renderAllViews();
    }
  }
}

async function initCloudRealtimeSync() {
  if (!supabaseClient || cloudDbReady) return;
  try {
    const { data: cfg, error } = await supabaseClient.rpc('amz_get_public_config');
    if (error || !cfg) return;

    cloudDbReady = true;
    state.settings.currency = cfg.currency || state.settings.currency;
    if (cfg.deliveryFee !== undefined && cfg.deliveryFee !== null) {
      const rawFee = Number(cfg.deliveryFee);
      if (rawFee >= DELIVERY_FEE_PACK_BASE) {
        const dec = decodeDeliveryFees(rawFee);
        state.settings.localDeliveryFee = dec.localFee;
        state.settings.deliveryFee = dec.otherFee;
      } else {
        state.settings.deliveryFee = rawFee;
      }
    }
    state.settings.antiSnipe = Boolean(cfg.antiSnipe ?? state.settings.antiSnipe);
    state.nextProductNum = Math.max(Number(cfg.nextProductNum || 10), state.nextProductNum || 10);

    if (!cfg.seeded) {
      await supabaseClient.rpc('amz_seed_initial_data', {
        p_auctions: state.auctions,
        p_next_num: state.nextProductNum
      });
    }

    await refreshCloudAuctions();
    const user = getCurrentUser();
    if (user?.role === 'admin' && adminSessionUnlocked) {
      await refreshCloudAdminBundle();
    } else if (user) {
      await refreshCloudUserBundle();
    }

    realtimeChannel = supabaseClient
      .channel('kurd-bid-live-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'amz_auctions' }, payload => {
        if (payload.eventType === 'DELETE' && payload.old?.id) {
          state.auctions = state.auctions.filter(a => a.id !== payload.old.id);
        } else if (payload.new?.id) {
          const updated = mapCloudAuctionRow(payload.new);
          const idx = state.auctions.findIndex(a => a.id === updated.id);
          if (idx >= 0) state.auctions[idx] = updated;
          else state.auctions.unshift(updated);
        }
        saveState();
        if (!document.getElementById('mainApp')?.classList.contains('hidden')) {
          renderAllViews();
        }
      })
      .on('broadcast', { event: 'amz_ping' }, ({ payload }) => {
        if (!payload) return;
        if (payload.kind === 'auctions') {
          refreshCloudAuctions();
          return;
        }
        if (payload.kind === 'config') {
          safeRpc('amz_get_public_config').then(({ data }) => {
            if (data) {
              state.settings.currency = data.currency || state.settings.currency;
              if (data.deliveryFee !== undefined && data.deliveryFee !== null) {
                const rawFee = Number(data.deliveryFee);
                if (rawFee >= DELIVERY_FEE_PACK_BASE) {
                  const dec = decodeDeliveryFees(rawFee);
                  state.settings.localDeliveryFee = dec.localFee;
                  state.settings.deliveryFee = dec.otherFee;
                } else {
                  state.settings.deliveryFee = rawFee;
                }
              }
              state.settings.antiSnipe = Boolean(data.antiSnipe ?? state.settings.antiSnipe);
              state.nextProductNum = Math.max(Number(data.nextProductNum || 10), state.nextProductNum || 10);
              saveState();
              renderAllViews();
            }
          });
        }
        const curr = getCurrentUser();
        if (adminSessionUnlocked) {
          refreshCloudAdminBundle();
        } else if (curr && (!payload.targetUserId || payload.targetUserId === curr.id)) {
          refreshCloudUserBundle();
        }
      })
      .subscribe();
  } catch (e) {}
}

function adminSaveGoogleClientIdConfig(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.googleClientId = (document.getElementById('adminGoogleClientIdInput')?.value || '').trim();
  saveState();
  renderAdminView();
  showToast(t('msgSaved'), 'success');
}

function adminSaveGoogleScriptConfig(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.googleScriptUrl = (document.getElementById('adminGoogleScriptUrlInput')?.value || '').trim();
  saveState();
  renderAdminView();
  showToast(t('msgSaved'), 'success');
}

async function adminTestGoogleScript() {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.googleScriptUrl = (document.getElementById('adminGoogleScriptUrlInput')?.value || '').trim();
  saveState();
  if (!hasGoogleScriptConfigured()) {
    return showToast('تکایە لینکێ Google Script (کو ب /exec ب دوماهی دهێت) بنڤیسە.', 'error');
  }
  const target = prompt('ئیمەیڵەکێ بنڤیسە بۆ تاقیکرنا Primary Inbox:', '');
  if (!target || !isValidEmail(target)) return;
  try {
    const code = generateSecureOtp6();
    await sendRealOtpViaGoogleScript(target.trim(), 'کاروان', code);
    showToast(`کۆدێ (${code}) ڕاستەوخۆ چوو ناڤ Primary یا ${target.trim()}!`, 'success');
  } catch (err) {
    showToast('خەلەتی: ' + (err?.message || err), 'error');
  }
}

function adminSaveEmailJsConfig(event) {
  event.preventDefault();
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.emailjsPublicKey = (document.getElementById('adminEmailJsPubInput')?.value || '').trim();
  state.settings.emailjsServiceId = (document.getElementById('adminEmailJsSvcInput')?.value || '').trim();
  state.settings.emailjsTemplateId = (document.getElementById('adminEmailJsTplInput')?.value || '').trim();
  saveState();
  renderAdminView();
  showToast(t('msgSaved'), 'success');
}

async function adminTestEmailJs() {
  if (!adminSessionUnlocked || !adminSettingsUnlocked) return showToast(t('errSettingsLocked'), 'error');
  state.settings.emailjsPublicKey = (document.getElementById('adminEmailJsPubInput')?.value || '').trim();
  state.settings.emailjsServiceId = (document.getElementById('adminEmailJsSvcInput')?.value || '').trim();
  state.settings.emailjsTemplateId = (document.getElementById('adminEmailJsTplInput')?.value || '').trim();
  saveState();
  if (!hasEmailJsConfigured()) {
    return showToast('تکایە هەرسێ خانەیێن EmailJS پڕبکە پێش تاقیکرنێ.', 'error');
  }
  const target = prompt('ئیمەیڵەکێ بنڤیسە بۆ تاقیکرنا کۆدێ OTP:', '');
  if (!target || !isValidEmail(target)) return;
  try {
    const code = generateSecureOtp6();
    await sendRealOtpViaEmailJs(target.trim(), 'Kurd Bid Admin', code);
    showToast(`کۆدێ تاقیکرنێ (${code}) چوو بۆ ${target.trim()}!`, 'success');
  } catch (err) {
    showToast('خەلەتی د EmailJS دا: ' + (err?.message || err), 'error');
  }
}

function syncMobileSafeAreaInsets() {
  try {
    const root = document.documentElement;
    if (!root) return;
    const ua = navigator.userAgent || '';
    const isIosCap = (window.Capacitor && typeof window.Capacitor.getPlatform === 'function' && window.Capacitor.getPlatform() === 'ios')
      || Boolean(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.bridge);
    const isIosStandalone = (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
      && (window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches);

    if (!isIosCap && !isIosStandalone) return;

    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none;';
    document.body.appendChild(probe);
    const cs = window.getComputedStyle(probe);
    const envTop = parseFloat(cs.paddingTop) || 0;
    const envBottom = parseFloat(cs.paddingBottom) || 0;
    probe.remove();

    const maxDim = Math.max(window.screen?.height || 0, window.screen?.width || 0);
    const isPortrait = window.innerHeight >= window.innerWidth;
    if (isPortrait && envTop < 20) {
      // Dynamic Island iPhones (852pt / 874pt / 932pt / 956pt) = 59px; Notch iPhones (812pt / 844pt / 896pt / 926pt) = 50px; SE = 20px
      const fallbackTop = maxDim >= 850 ? 59 : (maxDim >= 812 ? 50 : 20);
      const curTop = parseFloat(root.style.getPropertyValue('--kb-native-top')) || 0;
      if (curTop < fallbackTop) {
        root.style.setProperty('--kb-native-top', `${fallbackTop}px`);
      }
    }
    if (envBottom < 16 && maxDim >= 812) {
      const curBot = parseFloat(root.style.getPropertyValue('--kb-native-bottom')) || 0;
      if (curBot < 34) {
        root.style.setProperty('--kb-native-bottom', '34px');
      }
    }
  } catch (e) {}
}

function initMobileSafeAreaAndSheetGestures() {
  syncMobileSafeAreaInsets();
  window.addEventListener('resize', syncMobileSafeAreaInsets, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(syncMobileSafeAreaInsets, 120), { passive: true });

  // iOS-style swipe-down on item detail sticky header to dismiss effortlessly with one thumb
  const detailModal = document.getElementById('auctionDetailModal');
  const detailBody = document.getElementById('auctionDetailBody');
  if (detailModal && detailBody) {
    let startY = 0;
    let pullDy = 0;
    let pulling = false;

    detailBody.addEventListener('touchstart', e => {
      if (!e.touches || e.touches.length !== 1) return;
      const onHeader = Boolean(e.target.closest('#detailStickyHeader')) && !Boolean(e.target.closest('button'));
      if (!onHeader && detailBody.scrollTop > 0) return;
      if (!onHeader) return;
      startY = e.touches[0].clientY;
      pullDy = 0;
      pulling = true;
      detailBody.style.transition = 'none';
    }, { passive: true });

    detailBody.addEventListener('touchmove', e => {
      if (!pulling || !e.touches || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 0) {
        pullDy = dy;
        detailBody.style.transform = `translate3d(0, ${Math.min(dy * 0.78, 220)}px, 0)`;
      } else {
        pullDy = 0;
        detailBody.style.transform = '';
      }
    }, { passive: true });

    const endPull = () => {
      if (!pulling) return;
      pulling = false;
      detailBody.style.transition = 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)';
      detailBody.style.transform = '';
      setTimeout(() => { detailBody.style.transition = ''; }, 210);
      if (pullDy > 68) {
        closeModal('auctionDetailModal');
      }
      pullDy = 0;
    };

    detailBody.addEventListener('touchend', endPull, { passive: true });
    detailBody.addEventListener('touchcancel', endPull, { passive: true });
  }
}

function initSupabaseAuthListener() {
  if (!supabaseClient) return;
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      document.getElementById('mainApp')?.classList.add('hidden');
      document.getElementById('authScreen')?.classList.remove('hidden');
      pendingOtp = { mode: 'supabase', purpose: 'forgot', supabaseType: 'recovery', email: session?.user?.email || '', payload: {} };
      showAuthStep('authResetStep');
      return;
    }
    if ((event === 'SIGNED_IN' || event === 'USER_UPDATED') && session?.user) {
      const current = getCurrentUser();
      if (!current || current.supabaseId !== session.user.id) {
        const synced = syncSupabaseUserToLocal(session.user);
        if (synced && !synced.suspended && document.getElementById('mainApp')?.classList.contains('hidden') && !pendingOtp) {
          completeSignIn(synced, 'home');
        }
      }
    }
  });
}

const INITIAL_URL_SEARCH = typeof window !== 'undefined' ? (window.location.search || '') : '';

function handleInitialDeepLinks(cloudReadyNow = false) {
  if (deepLinkHandled) return;
  const search = window.location.search || INITIAL_URL_SEARCH;
  if (!search) return;
  const params = new URLSearchParams(search);

  if (params.get('privacy') === '1') {
    deepLinkHandled = true;
    openLegalModal();
    return;
  }

  if (params.get('delete_account') === '1') {
    deepLinkHandled = true;
    const cur = getCurrentUser();
    if (cur && cur.role !== 'admin') {
      switchTab('profile');
      openModalWithHistory('deleteAccountModal');
    } else {
      openAuthFromGuest('login');
    }
    return;
  }

  const rawItem = (params.get('item') || '').trim();
  if (!rawItem) return;
  if (supabaseClient && !cloudReadyNow && !cloudDbReady) return;

  const needle = rawItem.toLowerCase();
  const found = state.auctions.find(a =>
    String(a.id || '').toLowerCase() === needle
    || String(a.code || '').toLowerCase() === needle
  );
  if (!found) return;

  deepLinkHandled = true;
  if (document.getElementById('mainApp')?.classList.contains('hidden')) {
    enterGuestMode();
  }
  try {
    window.history.replaceState({}, document.title, window.location.pathname);
  } catch (e) {}
  openAuctionDetail(found.id);
}

function initApp() {
  if (isNativeCapacitorShell()) {
    document.getElementById('googleOAuthWrap')?.classList.add('hidden');
    document.getElementById('googleOAuthDivider')?.classList.add('hidden');
  }
  applyThemeMode();
  applyLanguage();
  restartHeroTimer();
  initInteractions();
  initSupabaseAuthListener();
  startLiveTicker();

  if (handleGoogleOAuthRedirectCallback()) {
    initCloudRealtimeSync();
    return;
  }

  const user = getCurrentUser();
  if (user && !user.suspended && !isDeletedUserRecord(user)) {
    adminSessionUnlocked = user.role === 'admin';
    if (adminSessionUnlocked) {
      activeAdminHash = state.settings.adminCloudToken || state.settings.adminPassHash || DEFAULT_ADMIN_HASH;
    }
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    switchTab('home');
  } else {
    state.guestMode = true;
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    switchTab('home');
  }

  handleInitialDeepLinks(false);
  setTimeout(() => handleInitialDeepLinks(true), 2200);
  initCloudRealtimeSync();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !cloudDbReady) initCloudRealtimeSync();
  });
}

document.addEventListener('DOMContentLoaded', initApp);
