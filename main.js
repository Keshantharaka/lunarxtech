import * as THREE from 'three';

/* =========================================================
   EDIT YOUR DETAILS HERE
   ========================================================= */
const CONFIG = {
  phone: '075 665 2544',        // shown on the site
  whatsapp: '94756652544',      // international format, no + or spaces (used for all WhatsApp buttons)
  whatsappMessage: "Hi LunarXtech! I'd like to start a project.",
  email: '',                    // optional, e.g. 'hello@lunarxtech.com'
  socials: {            // paste your profile links; empty ones stay as placeholders
    facebook: '',
    instagram: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
    whatsapp: ''
  }
};

const ICONS = {
  branding: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 4l5.5 13.5L44 18l-11 9.5L36.5 42 24 34l-12.5 8L15 27.5 4 18l14.5-.5z"/></svg>',
  web: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="40" height="30" rx="3"/><path d="M4 16h40M16 44h16M24 38v6M18 25l-4 4 4 4M30 25l4 4-4 4"/></svg>',
  app: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="13" y="3" width="22" height="42" rx="4"/><path d="M21 39h6"/><rect x="18" y="11" width="5" height="5" rx="1"/><rect x="25" y="11" width="5" height="5" rx="1"/><rect x="18" y="19" width="5" height="5" rx="1"/><rect x="25" y="19" width="5" height="5" rx="1"/></svg>',
  seo: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="20" cy="20" r="14"/><path d="M30 30l14 14M13 24l5-5 4 4 6-7"/></svg>',
  marketing: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 20v8h6l14 10V10L12 20H6zM34 16a10 10 0 010 16M38 10a18 18 0 010 28"/></svg>',
  ads: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="4" fill="currentColor"/><path d="M24 0v8M24 40v8M0 24h8M40 24h8"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0115.5 3h-3.1v12.4a2.6 2.6 0 11-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 105 5.7V9.1a7.4 7.4 0 004.3 1.4V7.4a4.3 4.3 0 01-3.3-1.6z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.2 1.2z"/></svg>'
};

const SERVICES = [
  { icon: 'web', title: 'Web Development', text: 'Fast, responsive, conversion-focused websites built in Framer, WordPress or custom code, designed to impress and built to perform.', tags: ['UI/UX', 'Framer', 'WordPress'] },
  { icon: 'marketing', title: 'Digital Marketing', text: 'Strategy, content and social media management that builds communities and turns followers into customers.', tags: ['Strategy', 'Content', 'Social'] },
  { icon: 'ads', title: 'Ads Management', text: 'Data-driven paid campaigns across Google, Meta, YouTube and TikTok, continuously optimised for leads, sales and ROI.', tags: ['Google', 'Meta', 'YouTube', 'TikTok'] },
  { icon: 'app', title: 'App Development', text: 'Mobile and web applications from concept to launch, with intuitive interfaces and solid, scalable engineering.', tags: ['iOS', 'Android', 'Web Apps'] },
  { icon: 'branding', title: 'Branding', text: 'Logos, visual identity systems, brand voice and guidelines, so people recognise and remember you everywhere they see you.', tags: ['Logo', 'Identity', 'Guidelines'] },
  { icon: 'seo', title: 'SEO', text: 'Technical, on-page and local SEO that moves you up the rankings and brings in organic traffic you don\'t pay for per click.', tags: ['Technical', 'Local', 'Content'] }
];

const PROJECTS = [
  { name: '2-SM Auto Care', url: 'https://2smautocare.com', img: '2smautocare.jpg', desc: "Every detail, every drive: a sleek, high-converting automotive detailing and service website built for Athurugiriya's premier auto care center.", tags: ['Automotive', 'Web Development', 'Athurugiriya'] },
  { name: 'Ask The Ocean', url: 'https://asktheocean.com/', img: 'asktheocean.jpg', desc: 'Fashion made in love with nature: an editorial e-commerce experience for authentic Sri Lankan linen, cotton and coastal wear.', tags: ['E-Commerce', 'Fashion', 'Sri Lanka'] },
  { name: "Edi's Kitchen", url: 'https://ediskitchen.com.au/', img: 'ediskitchen.jpg', desc: "Sri Lankan stories, shared in Adelaide: an elegant fine-dining website for Chef Edi's AGFG-recommended restaurant.", tags: ['Restaurant', 'Hospitality', 'Australia'] },
  { name: 'Planzo', url: 'https://planzo.lk/', img: 'planzo.jpg', desc: 'Everything you need to build, under one roof: complete design and construction solutions, from survey to structure.', tags: ['Construction', 'Corporate', 'Sri Lanka'] },
  { name: '24shutters', url: 'https://24shutters.framer.website/', img: '24shutters.jpg', desc: 'A cinematic portfolio for a film, photography and branding collective of filmmakers, writers and creatives.', tags: ['Framer', 'Portfolio', 'Film'] },
  { name: 'NelFarms', url: 'https://sure-consistency-949479.framer.app/', img: 'nelfarms.jpg', desc: 'A fresh, appetising brand site for a farm-egg producer, with products, a sustainability story and recipes.', tags: ['Framer', 'FMCG', 'Brand Site'] },
  { name: 'Ghaf Labs', url: 'https://ghaflabs.ae/', img: 'ghaflabs.jpg', desc: 'A boutique blockchain advisory helping Web3 companies expand into the MENA region. UAE.', tags: ['Web3', 'Corporate', 'UAE'] },
  { name: 'Fibonacci Productions', url: 'https://fibonacciproductions.com.au/', img: 'fibonacci.jpg', desc: 'A video production studio inspired by the golden ratio, capturing the ordinary world in extraordinary frames.', tags: ['Video', 'Creative', 'Australia'] }
];


const ONGOING_PROJECTS = [
  { name: 'Come Visit Sri Lanka', url: 'https://comevisitsrilanka.netlify.app/', img: 'comevisitsrilanka.jpg', desc: 'Private tours, curated itineraries, and authentic island journeys across Sri Lanka with an interactive trip planner.', tags: ['Tourism', 'Web App', 'Sri Lanka'] },
  { name: 'Laser Mobile', url: 'https://lasermobile.netlify.app/', img: 'lasermobile.jpg', desc: 'Interactive 3D showcase and comparison storefront for brand-new genuine smartphones in Colombo.', tags: ['E-Commerce', '3D UI', 'Colombo'] },
  { name: 'Fresco Fragrances', url: 'https://frescofragrance.netlify.app/', img: 'frescofragrance.jpg', desc: 'Luxury debut e-commerce experience for Sensation V1 Eau de Parfum with editorial storytelling and scent notes.', tags: ['Luxury', 'E-Commerce', 'Australia'] },
  { name: 'Take Flyte', url: 'https://takeflyte.netlify.app/', img: 'takeflyte.jpg', desc: 'High-energy artist website for a Sri Lankan progressive house DJ featuring live audio playback, events, and bookings.', tags: ['Music', 'Interactive', 'Colombo'] },
  { name: 'SANRAY Heaven Care', url: 'https://sanrayheaven.netlify.app/', img: 'sanrayheaven.jpg', desc: 'WCAG-compliant Australian NDIS disability support platform with personalised care plans and enquiry tools.', tags: ['NDIS', 'Accessibility', 'Australia'] },
  { name: 'PV Parts Heaven', url: 'https://pvpartsheaven.netlify.app/', img: 'pvpartsheaven.jpg', desc: 'Interactive automotive parts explorer with clickable vehicle hotspots, VIN/OEM search, and fitment filtering.', tags: ['Automotive', 'Interactive', 'E-Commerce'] }
];

const SOCIAL = [
  { name: "Edi's Kitchen", platform: 'facebook', url: 'https://www.facebook.com/EDI.kitchen', desc: 'Restaurant storytelling, food content and local campaigns in Adelaide.' },
  { name: 'AutoCruze Adelaide', platform: 'facebook', url: 'https://www.facebook.com/AutoCruzeAdelaide/', desc: 'Lead-focused content and local awareness for a mobile auto electrician.' },
  { name: '2SM Auto Care', platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61587213864398', desc: 'Automotive service content, local awareness and lead-generation campaigns.' },
  { name: 'RooShine Studio', platform: 'facebook', url: 'https://www.facebook.com/RooShineStudio', desc: 'Visual content and audience growth for a creative studio.' },
  { name: 'Aura Lanka Entertainment', platform: 'facebook', url: 'https://www.facebook.com/auralankaentertainment', desc: 'Entertainment content, event promotion and fan engagement.' },
  { name: 'Aura Lanka Entertainment', platform: 'youtube', url: 'https://www.youtube.com/@AuraLankaEntertainment', desc: 'Channel management, video publishing and YouTube growth.' },
  { name: 'Drink and Drive', platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61564434801828', desc: 'Social strategy, scroll-stopping creatives and paid reach campaigns.' }
];
const PLATFORM = {
  facebook: { label: 'Facebook', color: 'rgba(24,119,242,.55)' },
  youtube: { label: 'YouTube', color: 'rgba(255,0,0,.5)' }
};

/* ---------------- Build DOM ---------------- */
const pad = n => String(n).padStart(2, '0');
document.getElementById('servicesGrid').innerHTML = SERVICES.map((s, i) => `
  <article class="service tilt">
    <div class="service-num">${pad(i + 1)}</div>
    <div class="service-icon">${ICONS[s.icon]}</div>
    <h3>${s.title}</h3>
    <p>${s.text}</p>
    <div class="service-tags">${s.tags.map(t => '<span>' + t + '</span>').join('')}</div>
  </article>`).join('');

document.getElementById('workTrack').innerHTML = PROJECTS.map((p, i) => `
  <div class="project">
    <a class="project-card" href="${p.url}" target="_blank" rel="noopener">
      ${p.img ? '<img src="assets/shots/' + p.img + '" alt="' + p.name + ' website" loading="lazy" />' : '<div class="ph"><div>' + p.name + '<small>' + p.url.replace(/https?:\/\//, '').replace(/\/$/, '') + '</small></div></div>'}
      <span class="project-visit">↗</span>
    </a>
    <div class="project-meta">
      <div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">${p.tags.map(t => '<span>' + t + '</span>').join('')}</div>
      </div>
      <div class="project-idx">${pad(i + 1)} / ${pad(PROJECTS.length)}</div>
    </div>
  </div>`).join('');


document.getElementById('ongoingGrid').innerHTML = ONGOING_PROJECTS.map(p => `
  <a class="ongoing-card tilt" href="${p.url}" target="_blank" rel="noopener">
    <div class="ongoing-thumb">
      <img src="assets/shots/${p.img}" alt="${p.name} preview" loading="lazy" />
      <span class="ongoing-badge"><i></i>In Progress</span>
      <span class="ongoing-visit">↗</span>
    </div>
    <div class="ongoing-body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="ongoing-tags">${p.tags.map(t => '<span>' + t + '</span>').join('')}</div>
    </div>
  </a>`).join('');

document.getElementById('socialGrid').innerHTML = SOCIAL.map(s => `
  <a class="social-card tilt" href="${s.url}" target="_blank" rel="noopener" style="--c:${PLATFORM[s.platform].color}">
    <div class="social-top">
      <div class="social-icon">${ICONS[s.platform]}</div>
      <span class="social-platform">${PLATFORM[s.platform].label}</span>
    </div>
    <div><h3>${s.name}</h3><p>${s.desc}</p></div>
    <span class="social-link">View ${s.platform === 'youtube' ? 'channel' : 'page'} <i>→</i></span>
  </a>`).join('');

document.getElementById('footerSocials').innerHTML = Object.entries(CONFIG.socials).map(([k, v]) =>
  '<a href="' + (v || '#') + '" ' + (v ? 'target="_blank" rel="noopener"' : 'data-empty="1"') + ' aria-label="' + k + '">' + ICONS[k] + '</a>').join('');
document.querySelectorAll('[data-empty]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

const WA_URL = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(CONFIG.whatsappMessage);
const TEL_URL = 'tel:+' + CONFIG.whatsapp;
if (!CONFIG.socials.whatsapp) CONFIG.socials.whatsapp = 'https://wa.me/' + CONFIG.whatsapp;
document.getElementById('footerSocials').innerHTML = Object.entries(CONFIG.socials).map(([k, v]) =>
  '<a href="' + (v || '#') + '" ' + (v ? 'target="_blank" rel="noopener"' : 'data-empty="1"') + ' aria-label="' + k + '">' + ICONS[k] + '</a>').join('');
document.querySelectorAll('#footerSocials [data-empty]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
document.querySelectorAll('[data-wa]').forEach(a => { a.href = WA_URL; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-tel]').forEach(a => { a.href = TEL_URL; });
document.querySelectorAll('[data-phone-text]').forEach(el => { el.textContent = CONFIG.phone; });
const emailWrap = document.getElementById('emailWrap');
if (CONFIG.email && emailWrap) { emailWrap.hidden = false; const ea = emailWrap.querySelector('a'); ea.href = 'mailto:' + CONFIG.email; ea.textContent = CONFIG.email; }
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- THREE.JS SCENE ---------------- */
const canvas = document.getElementById('webgl');
const isMobile = window.matchMedia('(max-width: 900px)').matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x050507, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050507, 0.018);
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(0, 0, 9);

// round soft sprite for particles
function spriteTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.25, 'rgba(255,255,255,.8)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const sprite = spriteTex();

// Starfield (two layers)
function makeStars(count, spread, size, color, opacity) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = spread * (0.35 + Math.random() * 0.65);
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size, map: sprite, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false });
  return new THREE.Points(geo, mat);
}
const stars = makeStars(isMobile ? 2500 : 5000, 160, 0.55, 0xffffff, 0.9);
const stars2 = makeStars(isMobile ? 500 : 1100, 120, 1.1, 0xf9a93b, 0.55);
scene.add(stars, stars2);

// Moon texture (procedural craters)
function moonTextures() {
  const w = 1024, h = 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = '#8f8a84'; g.fillRect(0, 0, w, h);
  // large maria
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * w, y = h * 0.2 + Math.random() * h * 0.6, r = 40 + Math.random() * 130;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(60,58,56,.55)'); grd.addColorStop(1, 'rgba(60,58,56,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  // noise speckle
  const img = g.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 26;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  // craters
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    const r = Math.pow(Math.random(), 3) * 38 + 2;
    const grd = g.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    grd.addColorStop(0, 'rgba(40,38,36,.5)');
    grd.addColorStop(0.75, 'rgba(70,68,64,.25)');
    grd.addColorStop(0.9, 'rgba(210,205,198,.35)');
    grd.addColorStop(1, 'rgba(210,205,198,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}
const moonTex = moonTextures();
const moonGroup = new THREE.Group();
scene.add(moonGroup);
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(2, isMobile ? 64 : 128, isMobile ? 64 : 128),
  new THREE.MeshStandardMaterial({ map: moonTex, bumpMap: moonTex, bumpScale: 0.05, roughness: 1, metalness: 0 })
);
moonGroup.add(moon);

// Fresnel atmosphere glow
const glow = new THREE.Mesh(
  new THREE.SphereGeometry(2.35, 64, 64),
  new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(0xf9a93b) }, uLight: { value: new THREE.Vector3(1, 0.4, 0.3).normalize() } },
    vertexShader: 'varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(normalMatrix*normal); vW = normalize((modelMatrix*vec4(normal,0.)).xyz); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uColor; uniform vec3 uLight; varying vec3 vN; varying vec3 vW; void main(){ float f = pow(0.72 - dot(vN, vec3(0.,0.,1.)), 3.0); float l = smoothstep(-0.4, 0.8, dot(vW, uLight)); gl_FragColor = vec4(uColor, 1.0) * f * (0.25 + l*1.4); }',
    side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
  })
);
moonGroup.add(glow);

// Orbit rings + satellites
const ringGroup = new THREE.Group();
moonGroup.add(ringGroup);
const satellites = [];
[[3.1, 0.9, 0.2], [3.8, 1.25, -0.35], [4.6, 1.5, 0.5]].forEach(([r, tx, tz], i) => {
  const curve = new THREE.EllipseCurve(0, 0, r, r, 0, Math.PI * 2);
  const pts = curve.getPoints(200).map(p => new THREE.Vector3(p.x, 0, p.y));
  const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0xf9a93b, transparent: true, opacity: 0.22 - i * 0.05, blending: THREE.AdditiveBlending }));
  const holder = new THREE.Group(); holder.rotation.set(tx, 0, tz); holder.add(line); ringGroup.add(holder);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.05 + i * 0.015, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffc070 }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color: 0xf9a93b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(0.6 + i * 0.15); sat.add(halo);
  holder.add(sat);
  satellites.push({ mesh: sat, r, speed: 0.35 - i * 0.08, offset: i * 2.1 });
});

// Lights: warm key light from the side gives a crescent look
const sun = new THREE.DirectionalLight(0xffe2b8, 3.2);
sun.position.set(6, 2.5, 2);
scene.add(sun);
const rim = new THREE.DirectionalLight(0xff7a18, 1.4);
rim.position.set(-4, -1, -5);
scene.add(rim);
scene.add(new THREE.AmbientLight(0x6070a0, 0.08));

// Floating wireframe shapes (the tunnel you fly through on scroll)
const shapes = new THREE.Group();
scene.add(shapes);
const shapeGeos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.TorusGeometry(0.8, 0.25, 8, 24), new THREE.TetrahedronGeometry(1, 0), new THREE.TorusKnotGeometry(0.6, 0.18, 64, 8)];
const SHAPE_COUNT = isMobile ? 26 : 50;
for (let i = 0; i < SHAPE_COUNT; i++) {
  const geo = shapeGeos[i % shapeGeos.length];
  const orange = Math.random() > 0.55;
  const mat = new THREE.MeshBasicMaterial({ color: orange ? 0xf9a93b : 0x9a96aa, wireframe: true, transparent: true, opacity: orange ? 0.35 : 0.16 });
  const m = new THREE.Mesh(geo, mat);
  const angle = Math.random() * Math.PI * 2;
  const radius = 5 + Math.random() * 9;
  m.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -8 - i * 3.2);
  m.scale.setScalar(0.25 + Math.random() * 0.7);
  m.userData = { rx: (Math.random() - 0.5) * 0.01, ry: (Math.random() - 0.5) * 0.012, fy: Math.random() * Math.PI * 2 };
  shapes.add(m);
}
const SHAPE_DEPTH = SHAPE_COUNT * 3.2 + 8;

// Orange dust around the moon
const dustGeo = new THREE.BufferGeometry();
const DUST = isMobile ? 300 : 700;
const dustPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) {
  const r = 3 + Math.random() * 6, a = Math.random() * Math.PI * 2;
  dustPos[i * 3] = Math.cos(a) * r; dustPos[i * 3 + 1] = (Math.random() - 0.5) * 2.4; dustPos[i * 3 + 2] = Math.sin(a) * r;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.06, map: sprite, color: 0xf9a93b, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
moonGroup.add(dust);

// Scene state driven by scroll
const state = { moonX: isMobile ? 0.6 : 3.2, moonY: isMobile ? 1.6 : 0, moonZ: 0, moonScale: 0.001, scroll: 0, spin: 0 };
moonGroup.position.set(state.moonX, state.moonY, 0);
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener('pointermove', e => {
  mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
});

const clock = new THREE.Clock();
function tick() {
  const t = clock.getElapsedTime();
  mouse.x += (mouse.tx - mouse.x) * 0.05;
  mouse.y += (mouse.ty - mouse.y) * 0.05;

  camera.position.x = mouse.x * 0.6;
  camera.position.y = mouse.y * 0.4;
  camera.lookAt(0, 0, -4);

  moonGroup.position.set(state.moonX, state.moonY + Math.sin(t * 0.6) * 0.08, state.moonZ);
  moonGroup.scale.setScalar(state.moonScale);
  moon.rotation.y = t * 0.05 + state.spin;
  ringGroup.rotation.y = t * 0.08;
  ringGroup.rotation.x = mouse.y * 0.15;
  dust.rotation.y = -t * 0.03;
  satellites.forEach(s => {
    const a = t * s.speed + s.offset;
    s.mesh.position.set(Math.cos(a) * s.r, 0, Math.sin(a) * s.r);
  });

  stars.rotation.y = t * 0.006 + state.scroll * 0.6;
  stars.rotation.x = state.scroll * 0.25;
  stars2.rotation.y = -t * 0.004 - state.scroll * 0.4;

  shapes.position.z = state.scroll * SHAPE_DEPTH;
  shapes.children.forEach(m => {
    m.rotation.x += m.userData.rx; m.rotation.y += m.userData.ry;
    m.position.y += Math.sin(t + m.userData.fy) * 0.002;
  });

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------------- GSAP / SCROLL ---------------- */
gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling (Lenis) if available
let lenis = null;
if (window.Lenis) {
  lenis = new window.Lenis({ duration: 1.2, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    document.querySelector('.nav').classList.remove('open');
    if (lenis) lenis.scrollTo(el, { offset: 0 }); else el.scrollIntoView({ behavior: 'smooth' });
  });
});

// Nav
document.querySelector('.nav-burger').addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));
ScrollTrigger.create({ start: 80, onUpdate: self => document.querySelector('.nav').classList.toggle('scrolled', self.scroll() > 80) });

// Whole-page scroll progress -> 3D scene
ScrollTrigger.create({ trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true,
  onUpdate: self => { state.scroll = self.progress; } });

// Moon choreography: keyframes anchored to section positions
const KEYS = [
  { el: null,        x: 3.2,  y: 0,    z: 0,   spin: 0 },
  { el: '#about',    x: -3.8, y: 0.6,  z: -3,  spin: 2 },
  { el: '#services', x: 4.2,  y: -0.4, z: -6,  spin: 4 },
  { el: '.work-pin', x: 0,    y: 0.2,  z: -14, spin: 6 },
  { el: '#social',   x: -4.2, y: 0,    z: -5,  spin: 10, before: true },
  { el: '#social',   x: -4.2, y: 0,    z: -5,  spin: 11 },
  { el: '#contact',  x: 3.4,  y: -0.2, z: 0,   spin: 13 }
];
let anchors = [];
function computeAnchors() {
  anchors = KEYS.map(k => {
    let y = 0;
    if (k.el) {
      const el = document.querySelector(k.el);
      y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * (k.before ? 0.9 : 0.35);
      if (k.el === '#contact') y = Math.min(y, document.documentElement.scrollHeight - window.innerHeight);
    }
    const mx = isMobile ? k.x * 0.15 : k.x;
    const my = isMobile ? k.y + (k.el ? 2.2 : 1.6) : k.y;
    return { y, x: mx, yy: my, z: k.z, spin: k.spin };
  }).sort((p, q) => p.y - q.y);
}
ScrollTrigger.addEventListener('refresh', computeAnchors);
computeAnchors();
const ease = t => t * t * (3 - 2 * t);
gsap.ticker.add(() => {
  if (!anchors.length || state.moonScale < 0.01 && window.scrollY < 1) return;
  const sy = window.scrollY;
  let i = 0;
  while (i < anchors.length - 1 && sy > anchors[i + 1].y) i++;
  const A = anchors[i], B = anchors[Math.min(i + 1, anchors.length - 1)];
  const t = B === A ? 0 : ease(gsap.utils.clamp(0, 1, (sy - A.y) / Math.max(1, B.y - A.y)));
  const k = 0.06;
  state.moonX += (A.x + (B.x - A.x) * t - state.moonX) * k;
  state.moonY += (A.yy + (B.yy - A.yy) * t - state.moonY) * k;
  state.moonZ += (A.z + (B.z - A.z) * t - state.moonZ) * k;
  state.spin += (A.spin + (B.spin - A.spin) * t - state.spin) * k;
});

// Split big-text into words
document.querySelectorAll('.reveal-words').forEach(el => {
  const out = [];
  el.childNodes.forEach(node => {
    if (node.nodeType === 3) {
      node.textContent.split(/(\s+)/).forEach(p => out.push(/^\s+$/.test(p) ? p : (p ? '<span class="w">' + p + '</span>' : '')));
    } else {
      out.push('<span class="w"><em>' + node.textContent + '</em></span>');
    }
  });
  el.innerHTML = out.join('');
  gsap.to(el.querySelectorAll('.w'), { opacity: 1, stagger: 0.05, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
});

gsap.utils.toArray('.reveal').forEach(el => {
  gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
});
gsap.utils.toArray('.section-title').forEach(el => {
  gsap.from(el.querySelectorAll('.reveal-up'), { yPercent: 110, rotate: 4, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
});
gsap.utils.toArray('.section-label').forEach(el => {
  gsap.from(el, { x: -40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
});

// Counters
document.querySelectorAll('.stat-num').forEach(el => {
  const obj = { v: 0 };
  gsap.to(obj, { v: +el.dataset.count, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); },
    scrollTrigger: { trigger: el, start: 'top 90%' } });
});
gsap.from('.stat', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

// Services & social cards fly in in 3D
gsap.from('.service', { y: 120, rotateX: -35, z: -200, opacity: 0, stagger: 0.1, duration: 1.3, ease: 'expo.out', transformOrigin: '50% 100%',
  scrollTrigger: { trigger: '.services-grid', start: 'top 85%' } });
gsap.from('.ongoing-card', { y: 90, rotateX: -20, opacity: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.ongoing-grid', start: 'top 85%' } });
gsap.from('.social-card', { y: 100, rotateY: 25, z: -150, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out',
  scrollTrigger: { trigger: '.social-grid', start: 'top 85%' } });

// 3D tilt + spotlight
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      gsap.to(card, { rotateY: (px - 0.5) * 16, rotateX: (0.5 - py) * 16, duration: 0.5, ease: 'power2.out', transformPerspective: 900 });
    });
    card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1, .5)' }));
  });
}

// Horizontal 3D gallery for web projects
const mm = gsap.matchMedia();
mm.add('(min-width: 901px)', () => {
  const track = document.getElementById('workTrack');
  const cards = gsap.utils.toArray('.project');
  const bar = document.querySelector('.work-progress span');
  const dist = () => { const last = cards[cards.length - 1]; return last.offsetLeft + last.offsetWidth / 2 - window.innerWidth / 2; };
  const update = () => {
    const cx = window.innerWidth / 2;
    cards.forEach(c => {
      const r = c.getBoundingClientRect();
      const d = (r.left + r.width / 2 - cx) / window.innerWidth; // -1..1
      gsap.set(c, { rotateY: d * -28, z: -Math.abs(d) * 260, opacity: 1 - Math.min(Math.abs(d) * 0.6, 0.6) });
    });
  };
  const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '.work-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: self => { bar.style.width = self.progress * 100 + '%'; } } });
  gsap.ticker.add(update);
  update();
  return () => { gsap.ticker.remove(update); tween.kill(); };
});
mm.add('(max-width: 900px)', () => {
  gsap.utils.toArray('.project').forEach(p => {
    gsap.from(p, { y: 80, rotateX: -20, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 90%' } });
  });
});

// Contact title
gsap.from('.contact-title .word', { yPercent: 110, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.contact-title', start: 'top 80%' } });

// Marquee speed-up skew on scroll
const marquee = document.querySelector('.marquee-track');
ScrollTrigger.create({ onUpdate: self => {
  const v = gsap.utils.clamp(-12, 12, self.getVelocity() / 200);
  gsap.to(marquee, { skewX: -v, duration: 0.4, ease: 'power2.out', overwrite: true });
} });

/* ---------------- Cursor + magnetic ---------------- */
const cursor = document.querySelector('.cursor');
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
const xDot = gsap.quickTo(dot, 'x', { duration: 0.1 }), yDot = gsap.quickTo(dot, 'y', { duration: 0.1 });
const xRing = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), yRing = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
window.addEventListener('pointermove', e => { xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY); });
document.querySelectorAll('a, button, .tilt').forEach(el => {
  el.addEventListener('pointerenter', () => cursor.classList.add('hover'));
  el.addEventListener('pointerleave', () => cursor.classList.remove('hover'));
});
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
  });
  el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, .4)' }));
});

/* ---------------- Loader + intro ---------------- */
const pct = document.querySelector('.loader-pct');
const barFill = document.querySelector('.loader-bar span');
const prog = { v: 0 };
const loadTween = gsap.to(prog, { v: 85, duration: 2.5, ease: 'power1.out', onUpdate: () => {
  pct.textContent = Math.round(prog.v) + '%'; barFill.style.width = prog.v + '%'; } });

function intro() {
  loadTween.kill();
  gsap.timeline()
    .to(prog, { v: 100, duration: 0.5, ease: 'power2.out', onUpdate: () => { pct.textContent = Math.round(prog.v) + '%'; barFill.style.width = prog.v + '%'; } })
    .to('#loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
    .add(() => { document.body.classList.remove('loading'); if (lenis) lenis.start(); ScrollTrigger.refresh(); }, '-=0.4')
    .to(state, { moonScale: isMobile ? 0.75 : 1, duration: 2.4, ease: 'expo.out' }, '-=0.6')
    .from(camera.position, { z: 20, duration: 2.6, ease: 'expo.out', onUpdate: () => {} }, '<')
    .from('.hero-title .word', { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.12, ease: 'expo.out' }, '<0.2')
    .from('.hero-meta', { y: 20, opacity: 0, duration: 1 }, '<0.3')
    .from('.hero-sub', { y: 30, opacity: 0, duration: 1 }, '<0.2')
    .from('.hero-actions .btn', { y: 30, opacity: 0, stagger: 0.1, duration: 1 }, '<0.1')
    .from('.nav', { y: -40, opacity: 0, duration: 1 }, '<')
    .from('.scroll-hint', { opacity: 0, duration: 1 }, '<0.3');
}
if (document.readyState === 'complete') setTimeout(intro, 600);
else window.addEventListener('load', () => setTimeout(intro, 400));


/* =========================================================
   GOOGLE ANALYTICS 4 (GA4) CUSTOM EVENT TRACKING
   ========================================================= */
document.addEventListener('click', (e) => {
  if (typeof window.gtag !== 'function') return;
  const waLink = e.target.closest('[data-wa]');
  if (waLink) {
    window.gtag('event', 'whatsapp_click', { event_category: 'lead', event_label: 'WhatsApp CTA' });
  }
  const telLink = e.target.closest('[data-tel]');
  if (telLink) {
    window.gtag('event', 'phone_click', { event_category: 'lead', event_label: 'Phone CTA' });
  }
  const ongoingCard = e.target.closest('#ongoingGrid a');
  if (ongoingCard) {
    window.gtag('event', 'ongoing_project_click', { event_category: 'engagement', event_label: ongoingCard.href });
  }
  const workCard = e.target.closest('#workTrack a');
  if (workCard) {
    window.gtag('event', 'portfolio_click', { event_category: 'engagement', event_label: workCard.href });
  }
});
