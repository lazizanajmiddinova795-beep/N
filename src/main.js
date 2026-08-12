import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

// 1. SAHNA VA KAMERA
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
const initialCamPos = new THREE.Vector3(0, 30, 75);
camera.position.copy(initialCamPos);

const canvas = document.querySelector('#bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

// Sichqoncha harakatini CHEKSIZ ERKIN qilish (OrbitControls)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 3;
controls.maxDistance = 300;
controls.enablePan = true; // Sahnani istalgancha surish mumkin

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x00f2fe, 2, 200);
pointLight.position.set(0, 20, 0);
scene.add(pointLight);

// ==========================================
// 1.5 YULDUZLAR FONI (Starfield)
// ==========================================
const starCount = 3000;
const starGeo = new THREE.BufferGeometry();
const starPos = new Float32Array(starCount * 3);
const starSizes = new Float32Array(starCount);

for (let i = 0; i < starCount; i++) {
  const i3 = i * 3;
  starPos[i3] = (Math.random() - 0.5) * 600;
  starPos[i3 + 1] = (Math.random() - 0.5) * 600;
  starPos[i3 + 2] = (Math.random() - 0.5) * 600;
  starSizes[i] = Math.random() * 1.5 + 0.5;
}

starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

const starMat = new THREE.PointsMaterial({
  size: 0.3,
  color: 0xffffff,
  transparent: true,
  opacity: 0.8,
  sizeAttenuation: true,
});
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

// ==========================================
// 2. TIL SOZLAMALARI VA MA'LUMOTLAR
// ==========================================
let currentLang = 'uz';

const i18n = {
  uz: {
    backBtn: "🚀 Orbitaga Qaytish",
    aboutLabel: "🌍 Men Haqimda",
    projectsLabel: "🪐 Loyihalarim",
    skillsLabel: "🔴 Ko'nikmalar",
    contactLabel: "💎 Aloqa",
    aboutTitle: "👨‍💻 Dasturchi Haqida",
    aboutBody: "Salom! Men Laziza Najmiddinova — Full Stack Developer va AI Engineer. Enterprise-darajadagi tizimlar, kengaytiriladigan veb-ilovalar va AI-integratsiyalangan yechimlar yaratishga ixtisoslashganman.",
    experience: "Tajriba",
    experienceBody: "Zenfinity Developer Team a'zosi. ERP tizimlaridan SaaS platformalargacha — premium enterprise dasturiy ta'minot yarataman. Toza arxitektura, yuqori unumdorlik va ajoyib foydalanuvchi tajribasi — mening asosiy e'tiborim.",
    projectsTitle: "🚀 Amalga Oshirilgan Loyihalar",
    p1Title: "VRestro — Restoran ERP Tizimi",
    p1Desc: "Kassa (POS), oshxona boshqaruvi, inventar nazorati, xodimlar boshqaruvi, CRM & Loyalty, analitika dashboardi va admin panel — restoran uchun to'liq boshqaruv platformasi.",
    p2Title: "Gym Master — Sport Zal Boshqaruvi",
    p2Desc: "A'zolik boshqaruvi, davomat kuzatuvi, trener boshqaruvi, to'lov tizimlari, jadval tizimi va analitika hisobotlari — sport zallari uchun to'liq yechim.",
    p3Title: "CRM Development",
    p3Desc: "Mijozlar boshqaruvi, savdo quvuri, lead tracking, vazifalar boshqaruvi, xodimlar boshqaruvi va analitika dashboardi.",
    p4Title: "Business Automation Bots",
    p4Desc: "Telegram, WhatsApp, Discord botlari, AI assistent, mijozlar qo'llab-quvvatlash, buyurtma boshqaruv va bron qilish botlari.",
    skillsTitle: "⚡ Texnik Ko'nikmalar",
    contactTitle: "📬 Aloqa Ma'lumotlari",
    email: "Email Pochta",
    telegram: "Telegram Profil",
    github: "GitHub Profil",
    portfolio: "Ikkinchi Portfolio",
    status: "Status: Yangi loyihalar uchun ochiq 🟢"
  },
  ru: {
    backBtn: "🚀 Вернуться на Орбиту",
    aboutLabel: "🌍 Обо Мне",
    projectsLabel: "🪐 Проекты",
    skillsLabel: "🔴 Навыки",
    contactLabel: "💎 Контакты",
    aboutTitle: "👨‍💻 О Разработчике",
    aboutBody: "Привет! Я Лазиза Наджмиддинова — Full Stack Developer и AI Engineer. Специализируюсь на создании корпоративных систем, масштабируемых веб-приложений и AI-интегрированных решений.",
    experience: "Опыт",
    experienceBody: "Член команды Zenfinity Developer Team. Создаю премиальное корпоративное ПО — от ERP систем до SaaS платформ. Чистая архитектура, высокая производительность и отличный UX.",
    projectsTitle: "🚀 Реализованные Проекты",
    p1Title: "VRestro — Ресторанная ERP Система",
    p1Desc: "Полная платформа управления рестораном: POS, управление кухней, контроль инвентаря, HR, CRM & Loyalty, аналитика и админ-панель.",
    p2Title: "Gym Master — Управление Спортзалом",
    p2Desc: "Управление членством, отслеживание посещений, управление тренерами, система оплаты, расписание и аналитика.",
    p3Title: "CRM Разработка",
    p3Desc: "Управление клиентами, воронка продаж, отслеживание лидов, управление задачами, HR и аналитический дашборд.",
    p4Title: "Бизнес Автоматизация Ботов",
    p4Desc: "Telegram, WhatsApp, Discord боты, AI ассистент, поддержка клиентов, управление заказами и бронирование.",
    skillsTitle: "⚡ Технические Навыки",
    contactTitle: "📬 Контактная Информация",
    email: "Электронная Почта",
    telegram: "Телеграм Профиль",
    github: "Гитхаб Профиль",
    portfolio: "Второе Портфолио",
    status: "Статус: Открыт к новым проектам 🟢"
  },
  en: {
    backBtn: "🚀 Return to Orbit",
    aboutLabel: "🌍 About Me",
    projectsLabel: "🪐 Projects",
    skillsLabel: "🔴 Skills",
    contactLabel: "💎 Contact",
    aboutTitle: "👨‍💻 About Developer",
    aboutBody: "Hello! I'm Laziza Najmiddinova — Full Stack Developer & AI Engineer. I specialize in building enterprise-grade systems, scalable web applications, and AI-integrated solutions that solve real business problems.",
    experience: "Experience",
    experienceBody: "Member of the Zenfinity Developer Team. I design and develop full-stack products — from ERP systems managing entire business operations to modern SaaS platforms. My focus is always on clean architecture, performance, and exceptional user experience.",
    projectsTitle: "🚀 Featured Projects",
    p1Title: "VRestro — Restaurant ERP System",
    p1Desc: "Comprehensive restaurant management: POS, kitchen coordination, inventory control, employee management, CRM & Loyalty, analytics dashboard and administration panel.",
    p2Title: "Gym Master — Gym Management System",
    p2Desc: "Full-featured gym management: membership management, attendance tracking, trainer management, payment processing, scheduling and analytics reports.",
    p3Title: "CRM Development",
    p3Desc: "Customer management, sales pipeline, lead tracking, task management, employee management and analytics dashboard.",
    p4Title: "Business Automation Bots",
    p4Desc: "Telegram, WhatsApp, Discord bots, AI assistant, customer support, order management and booking bots.",
    skillsTitle: "⚡ Technical Skills",
    contactTitle: "📬 Contact Information",
    email: "Email Address",
    telegram: "Telegram Handle",
    github: "GitHub Profile",
    portfolio: "Second Portfolio",
    status: "Status: Available for projects 🟢"
  }
};

const portfolioData = [
  { id: 'about', pos: new THREE.Vector3(32, 6, 15), radius: 3.5, color: '#0f4c81' },
  { id: 'projects', pos: new THREE.Vector3(-45, -8, 25), radius: 4.8, color: '#b45309', hasRing: true },
  { id: 'skills', pos: new THREE.Vector3(25, -12, -35), radius: 3.0, color: '#991b1b' },
  { id: 'contact', pos: new THREE.Vector3(-35, 18, -45), radius: 3.8, color: '#38bdf8' }
];

function createTexture(colorHex) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');

  // Base gradient
  const grad = ctx.createRadialGradient(256, 256, 50, 256, 256, 256);
  grad.addColorStop(0, colorHex);
  grad.addColorStop(0.6, colorHex);
  grad.addColorStop(1, '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Surface detail
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, Math.random() * 30 + 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Darker spots
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, Math.random() * 20 + 3, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(c);
}

const interactivePlanets = [];
const labelsContainer = document.getElementById('labels-container');

portfolioData.forEach((data) => {
  const geo = new THREE.SphereGeometry(data.radius, 64, 64);
  const mat = new THREE.MeshStandardMaterial({
    map: createTexture(data.color),
    roughness: 0.35,
    metalness: 0.1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(data.pos);
  mesh.userData = data;

  // Glow effekt
  const glowGeo = new THREE.SphereGeometry(data.radius * 1.15, 32, 32);
  const glowMat = new THREE.MeshBasicMaterial({
    color: data.color,
    transparent: true,
    opacity: 0.08,
    side: THREE.BackSide,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  mesh.add(glow);

  if (data.hasRing) {
    const ringGeo = new THREE.RingGeometry(data.radius + 1.2, data.radius + 4.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.3;
    mesh.add(ring);
  }

  scene.add(mesh);
  interactivePlanets.push(mesh);

  const labelEl = document.createElement('div');
  labelEl.className = 'planet-label';
  labelEl.addEventListener('click', () => zoomIntoPlanet(mesh));
  labelsContainer.appendChild(labelEl);
  data.labelEl = labelEl;
});

// Tillar almashinuvi Event Listener-lari
const langBtns = document.querySelectorAll('.lang-btn');
langBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    langBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentLang = e.target.getAttribute('data-lang');
    updateTexts();
  });
});

function updateTexts() {
  const t = i18n[currentLang];
  document.getElementById('back-btn').innerText = t.backBtn;

  portfolioData.forEach(p => {
    if (p.id === 'about') p.labelEl.innerText = t.aboutLabel;
    if (p.id === 'projects') p.labelEl.innerText = t.projectsLabel;
    if (p.id === 'skills') p.labelEl.innerText = t.skillsLabel;
    if (p.id === 'contact') p.labelEl.innerText = t.contactLabel;
  });
}

// ==========================================
// 3. SOMON YO'LI (GALAXY)
// ==========================================
const galaxyParams = { count: 70000, radius: 60 };
const galaxyGeo = new THREE.BufferGeometry();
const pos = new Float32Array(galaxyParams.count * 3);
const cols = new Float32Array(galaxyParams.count * 3);

for (let i = 0; i < galaxyParams.count; i++) {
  const i3 = i * 3;
  const r = Math.random() * galaxyParams.radius;
  const branchAngle = ((i % 3) / 3) * Math.PI * 2;
  const spinAngle = r * 0.6;

  const randomX = (Math.random() - 0.5) * (galaxyParams.radius - r) * 0.15;
  const randomY = (Math.random() - 0.5) * (galaxyParams.radius - r) * 0.08;
  const randomZ = (Math.random() - 0.5) * (galaxyParams.radius - r) * 0.15;

  pos[i3] = Math.cos(branchAngle + spinAngle) * r + randomX;
  pos[i3 + 1] = randomY;
  pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + randomZ;

  // Rang: markazda yorqin, chetlarda xira
  const mixRatio = r / galaxyParams.radius;
  cols[i3] = 0.1 + mixRatio * 0.1;       // R
  cols[i3 + 1] = 0.4 + (1 - mixRatio) * 0.4; // G
  cols[i3 + 2] = 0.8 + (1 - mixRatio) * 0.2; // B
}

galaxyGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
galaxyGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
const galaxy = new THREE.Points(galaxyGeo, new THREE.PointsMaterial({
  size: 0.08,
  vertexColors: true,
  transparent: true,
  opacity: 0.75,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
}));
scene.add(galaxy);

// ==========================================
// 4. SAYYORA ICHIGA KIRISH VA QAYTISH
// ==========================================
let isZoomedIn = false;
let targetPos = null;
let targetLook = null;

const planetHud = document.getElementById('planet-hud');
const hudContent = document.getElementById('hud-content');
const backBtn = document.getElementById('back-btn');

function zoomIntoPlanet(planetMesh) {
  isZoomedIn = true;
  const targetPosition = planetMesh.position.clone().add(new THREE.Vector3(0, 0, planetMesh.userData.radius + 1.2));
  const targetLookAt = planetMesh.position.clone();

  // GSAP bilan silliq animatsiya
  gsap.to(camera.position, {
    x: targetPosition.x,
    y: targetPosition.y,
    z: targetPosition.z,
    duration: 1.5,
    ease: "power2.inOut",
  });

  gsap.to(controls.target, {
    x: targetLookAt.x,
    y: targetLookAt.y,
    z: targetLookAt.z,
    duration: 1.5,
    ease: "power2.inOut",
  });

  targetPos = null;
  targetLook = null;

  renderHudContent(planetMesh.userData.id);

  setTimeout(() => {
    planetHud.classList.remove('hud-hidden');
  }, 800);
}

function resetOrbit() {
  isZoomedIn = false;
  planetHud.classList.add('hud-hidden');

  gsap.to(camera.position, {
    x: initialCamPos.x,
    y: initialCamPos.y,
    z: initialCamPos.z,
    duration: 1.5,
    ease: "power2.inOut",
  });

  gsap.to(controls.target, {
    x: 0,
    y: 0,
    z: 0,
    duration: 1.5,
    ease: "power2.inOut",
  });
}

backBtn.addEventListener('click', resetOrbit);

function renderHudContent(id) {
  const t = i18n[currentLang];
  let html = '';

  if (id === 'about') {
    html = `
      <h2 class="hud-title">${t.aboutTitle}</h2>
      <div class="hud-card"><p>${t.aboutBody}</p></div>
      <div class="hud-card" style="margin-top:10px;">
        <h4>${t.experience}</h4>
        <p>${t.experienceBody}</p>
      </div>
    `;
  } else if (id === 'projects') {
    html = `
      <h2 class="hud-title">${t.projectsTitle}</h2>
      <div class="hud-grid">
        <div class="hud-card">
          <h4>${t.p1Title}</h4>
          <p>${t.p1Desc}</p>
        </div>
        <div class="hud-card">
          <h4>${t.p2Title}</h4>
          <p>${t.p2Desc}</p>
        </div>
        <div class="hud-card">
          <h4>${t.p3Title}</h4>
          <p>${t.p3Desc}</p>
        </div>
        <div class="hud-card">
          <h4>${t.p4Title}</h4>
          <p>${t.p4Desc}</p>
        </div>
      </div>
    `;
  } else if (id === 'skills') {
    html = `
      <h2 class="hud-title">${t.skillsTitle}</h2>
      <div class="hud-card">
        <h4 style="margin-bottom:10px; color:#38bdf8;">Frontend</h4>
        <span class="hud-badge">React / Next.js</span>
        <span class="hud-badge">TypeScript</span>
        <span class="hud-badge">TailwindCSS</span>
        <span class="hud-badge">Framer Motion</span>
        <span class="hud-badge">Three.js / WebGL</span>
      </div>
      <div class="hud-card" style="margin-top:10px;">
        <h4 style="margin-bottom:10px; color:#38bdf8;">Backend</h4>
        <span class="hud-badge">Node.js / Express</span>
        <span class="hud-badge">NestJS</span>
        <span class="hud-badge">REST APIs</span>
      </div>
      <div class="hud-card" style="margin-top:10px;">
        <h4 style="margin-bottom:10px; color:#38bdf8;">Database & Tools</h4>
        <span class="hud-badge">PostgreSQL</span>
        <span class="hud-badge">MongoDB</span>
        <span class="hud-badge">Prisma ORM</span>
        <span class="hud-badge">Redis</span>
        <span class="hud-badge">Git / GitHub</span>
        <span class="hud-badge">Docker</span>
        <span class="hud-badge">Vercel</span>
        <span class="hud-badge">Figma</span>
      </div>
      <div class="hud-card" style="margin-top:10px;">
        <h4 style="margin-bottom:10px; color:#38bdf8;">AI & ML</h4>
        <span class="hud-badge">AI Integration</span>
        <span class="hud-badge">Prompt Engineering</span>
      </div>
    `;
  } else if (id === 'contact') {
    html = `
      <h2 class="hud-title">${t.contactTitle}</h2>
      <div class="hud-grid">
        <div class="hud-card">
          <h4>${t.telegram}</h4>
          <p><a href="https://t.me/nlemni" target="_blank" style="color:#00f2fe; text-decoration:none;">@nlemni</a></p>
        </div>
        <div class="hud-card">
          <h4>${t.github}</h4>
          <p><a href="https://github.com/lazizanajmiddinova795-beep" target="_blank" style="color:#00f2fe; text-decoration:none;">lazizanajmiddinova795-beep</a></p>
        </div>
        <div class="hud-card">
          <h4>${t.portfolio}</h4>
          <p><a href="https://portfilio-blue.vercel.app" target="_blank" style="color:#00f2fe; text-decoration:none;">portfilio-blue.vercel.app</a></p>
        </div>
      </div>
      <p style="margin-top:15px; color:#00f2fe; font-weight:600;">${t.status}</p>
    `;
  }

  hudContent.innerHTML = html;
}

// Raycaster
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('click', (event) => {
  if (isZoomedIn || event.target.id !== 'bg') return;

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObjects(interactivePlanets);
  if (intersects.length > 0) {
    zoomIntoPlanet(intersects[0].object);
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

updateTexts();

// ==========================================
// 5. ANIMATSIYA TSIKLI
// ==========================================
const tempV = new THREE.Vector3();
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  galaxy.rotation.y += 0.0003;
  stars.rotation.y += 0.00005;
  stars.rotation.x += 0.00002;

  interactivePlanets.forEach((p, idx) => {
    p.rotation.y += 0.003;

    // Orbit harakati (har bir sayyora o'z yo'nalishida)
    const orbitSpeed = 0.08 + idx * 0.02;
    const orbitRadius = 0.5;
    p.position.x = p.userData.pos.x + Math.sin(elapsed * orbitSpeed) * orbitRadius;
    p.position.y = p.userData.pos.y + Math.cos(elapsed * orbitSpeed * 0.7) * orbitRadius * 0.5;

    tempV.copy(p.position);
    tempV.y += p.userData.radius + 1.2;
    tempV.project(camera);

    const x = (tempV.x * 0.5 + 0.5) * window.innerWidth;
    const y = (tempV.y * -0.5 + 0.5) * window.innerHeight;

    p.userData.labelEl.style.left = `${x}px`;
    p.userData.labelEl.style.top = `${y}px`;

    const distanceToCam = camera.position.distanceTo(p.position);
    if (!isZoomedIn && distanceToCam < 80 && tempV.z < 1) {
      p.userData.labelEl.classList.add('visible');
    } else {
      p.userData.labelEl.classList.remove('visible');
    }
  });

  controls.update();
  renderer.render(scene, camera);
}

animate();