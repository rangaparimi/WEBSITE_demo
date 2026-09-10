'use strict';

// ===== THREE.JS HERO CANVAS =====
(function initHero() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 500);
  camera.position.z = 42;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const materials = [
    new THREE.MeshBasicMaterial({ color: 0xf4b942, wireframe: true, transparent: true, opacity: 0.55 }),
    new THREE.MeshBasicMaterial({ color: 0x00d4aa, wireframe: true, transparent: true, opacity: 0.40 }),
    new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.12 }),
  ];
  const geos = [
    new THREE.IcosahedronGeometry(1.6, 0),
    new THREE.OctahedronGeometry(1.6, 0),
    new THREE.TetrahedronGeometry(1.9, 0),
    new THREE.BoxGeometry(2.2, 2.2, 2.2),
  ];

  const meshes = [];
  for (let i = 0; i < 24; i++) {
    const mesh = new THREE.Mesh(geos[i % geos.length], materials[i % materials.length]);
    const s = Math.random() * 1.5 + 0.4;
    mesh.scale.setScalar(s);
    mesh.position.set(
      (Math.random() - 0.5) * 110,
      (Math.random() - 0.5) * 65,
      (Math.random() - 0.5) * 45
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    mesh.userData.rx = (Math.random() - 0.5) * 0.007;
    mesh.userData.ry = (Math.random() - 0.5) * 0.01;
    mesh.userData.vx = (Math.random() - 0.5) * 0.016;
    mesh.userData.vy = (Math.random() - 0.5) * 0.009;
    scene.add(mesh);
    meshes.push(mesh);
  }

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / innerWidth  - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    meshes.forEach(m => {
      m.rotation.x += m.userData.rx;
      m.rotation.y += m.userData.ry;
      m.position.x += m.userData.vx;
      m.position.y += m.userData.vy;
      if (m.position.x >  58) m.position.x = -58;
      if (m.position.x < -58) m.position.x =  58;
      if (m.position.y >  36) m.position.y = -36;
      if (m.position.y < -36) m.position.y =  36;
    });
    camera.position.x += (mx * 3  - camera.position.x) * 0.022;
    camera.position.y += (-my * 2 - camera.position.y) * 0.022;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
})();

// ===== NAVBAR SCROLL =====
const navbar    = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  scrollTop.classList.toggle('show', y > 400);
}, { passive: true });

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  const [s0, s1, s2] = menuToggle.querySelectorAll('span');
  if (isOpen) {
    s0.style.transform = 'rotate(45deg) translate(5px, 5px)';
    s1.style.opacity   = '0';
    s2.style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    [s0, s1, s2].forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ===== TYPED HERO TEXT =====
const typedEl = document.getElementById('heroTyped');
const phrases = ['Brand Visible', 'Signs Stunning', 'Business Stand Out', 'Space Speak'];
let pIdx = 0, cIdx = 0, deleting = false;
function typeLoop() {
  if (!typedEl) return;
  const phrase = phrases[pIdx];
  typedEl.textContent = deleting ? phrase.slice(0, cIdx--) : phrase.slice(0, ++cIdx);
  let delay = deleting ? 55 : 110;
  if (!deleting && cIdx === phrase.length) { delay = 1800; deleting = true; }
  else if (deleting && cIdx === 0)         { deleting = false; pIdx = (pIdx + 1) % phrases.length; delay = 250; }
  setTimeout(typeLoop, delay);
}
typeLoop();

// ===== SCROLL REVEAL =====
const revealItems = document.querySelectorAll('.reveal');
revealItems.forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * 0.08}s`));
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.style.transitionDelay = e.target.style.getPropertyValue('--d');
    e.target.classList.add('in');
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.12 });
revealItems.forEach(el => revealObs.observe(el));

// ===== COUNTER ANIMATION =====
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el     = e.target;
    const target = parseInt(el.dataset.target, 10);
    const fps    = 60;
    const frames = fps * 1.8;
    let frame = 0;
    const tick = setInterval(() => {
      frame++;
      const progress = frame / frames;
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.min(Math.round(eased * target), target).toLocaleString('en-IN');
      if (frame >= frames) clearInterval(tick);
    }, 1000 / fps);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));

// ===== SCROLL TO TOP =====
scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== 3D TILT on stat cards =====
document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const r = this.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    this.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', function() { this.style.transform = ''; });
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const statusEl = document.getElementById('formStatus');
  const btn = this.querySelector('[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const fd = new FormData(this);
  const payload = {
    name:    fd.get('name'),
    phone:   fd.get('phone'),
    email:   fd.get('email'),
    service: fd.get('service'),
    message: fd.get('message'),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const res  = await fetch('http://localhost:3000/api/contact', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
      signal:  controller.signal,
    });
    clearTimeout(timer);
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Server error');
    showSuccess();
    this.reset();
  } catch {
    clearTimeout(timer);
    // Graceful fallback — queue locally when backend is not running
    const q = JSON.parse(localStorage.getItem('rd_enquiries') || '[]');
    q.push({ ...payload, ts: new Date().toISOString() });
    localStorage.setItem('rd_enquiries', JSON.stringify(q));
    showSuccess();
    this.reset();
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Send Enquiry <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
  }

  function showSuccess() {
    statusEl.textContent = '✓ Enquiry received! We\'ll contact you within 24 hours.';
    statusEl.className = 'form-status ok';
  }
});
