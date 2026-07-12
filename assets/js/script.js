"use strict";

/* ===================== GSAP INIT ===================== */
gsap.registerPlugin(ScrollTrigger);

/* ===================== LOADER ===================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  gsap.to(loader, {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    onComplete: () => loader.style.display = "none"
  });
});

/* ===================== ROLE ROTATOR ===================== */
const roles = [
  "Computer Science Student",
  "Embedded Systems Developer",
  "Robotics & IoT Engineer",
  "Frontend Developer"
];

let roleIndex = 0;
const roleEl = document.getElementById("role-rotator");

function rotateRoles() {
  if (!roleEl) return;
  gsap.to(roleEl, {
    opacity: 0,
    y: -10,
    duration: 0.4,
    onComplete: () => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleEl.textContent = roles[roleIndex];
      gsap.to(roleEl, { opacity: 1, y: 0, duration: 0.4 });
    }
  });
}

if (roleEl) {
  roleEl.textContent = roles[0];
  setInterval(rotateRoles, 2500);
}

/* ===================== VANILLA TILT ===================== */
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 12,
    speed: 400,
    glare: true,
    "max-glare": 0.2
  });
}

/* ===================== CURSOR SYSTEM ===================== */
const cursor = document.querySelector(".cursor");
const trail = document.querySelector(".cursor-trail");

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  // Subtract half cursor size (6px) to center it on pointer
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.15;
  trailY += (mouseY - trailY) * 0.15;
  // Subtract half trail size (15px) to center it
  trail.style.transform = `translate(${trailX - 15}px, ${trailY - 15}px)`;
  requestAnimationFrame(animateTrail);
}
animateTrail();

/* ===================== THREE.JS BACKGROUND SCENE ===================== */
let scene, camera, renderer, torus;

function initThreeFallback() {
  const canvas = document.getElementById("three-fallback");
  if (!canvas || typeof THREE === "undefined") return;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
  const material = new THREE.MeshStandardMaterial({ color: 0xa855f7, wireframe: true });
  torus = new THREE.Mesh(geometry, material);
  scene.add(torus);

  const light = new THREE.PointLight(0x06b6d4, 1);
  light.position.set(20, 20, 20);
  scene.add(light);

  camera.position.z = 40;

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animateScene();
}

function animateScene() {
  requestAnimationFrame(animateScene);
  if (torus) {
    torus.rotation.x += 0.002;
    torus.rotation.y += 0.003;
  }
  renderer.render(scene, camera);
}

// Only init Three.js on non-mobile
const isMobile = window.innerWidth < 768;
if (!isMobile) {
  initThreeFallback();
} else {
  document.body.classList.add("mobile-mode");
}

// About Card

document.addEventListener('DOMContentLoaded', () => {
  const about = document.getElementById('about');
  const toggleBtn = document.getElementById('videoToggleBtn');
  const btnText = document.getElementById('btnText');
  const introVideo = document.getElementById('introVideo');

  // Function to open the video
  function expandSection() {
    about.classList.add('expanded');
    btnText.textContent = "Collapse Video";
    // Optional: introVideo.play(); // Auto-plays when opened if desired
  }

  // Function to close the video and pause it
  function collapseSection() {
    about.classList.remove('expanded');
    btnText.textContent = "Watch Intro Video";
    introVideo.pause(); 
  }

  // Handle Button Click Toggle
  toggleBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevents immediate close from the document listener below
    
    if (about.classList.contains('expanded')) {
      collapseSection();
    } else {
      expandSection();
    }
  });

  // Prevent internal clicks inside the card from closing it 
  // (so clicking video controls or text doesn't shut it down)
  about.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  // Global click listener: Collapses & pauses if user clicks anywhere OUTSIDE the card
  document.addEventListener('click', () => {
    collapseSection();
  });
});



/* ===================== SCROLL: CAMERA + SCENE PARALLAX ===================== */
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;

      if (camera) {
        camera.position.z = 40 - scrollY * 0.02;
        camera.rotation.y = scrollY * 0.0005;
      }

      const hero3D = document.getElementById("hero-3d-container");
      if (hero3D) {
        hero3D.style.transform = `rotateX(${scrollY * 0.002}deg)`;
      }

      ticking = false;
    });
    ticking = true;
  }
});

/* ===================== BACK TO TOP ===================== */
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (topBtn) topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===================== SCROLL PROGRESS BAR ===================== */
let progressTarget = 0;
let progressCurrent = 0;

const progressBar = document.createElement("div");
progressBar.style.cssText = "position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#a855f7,#06b6d4);z-index:9999;width:0%;pointer-events:none;";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const docHeight = document.body.scrollHeight - window.innerHeight;
  progressTarget = (window.scrollY / docHeight) * 100;
});

function animateProgress() {
  progressCurrent += (progressTarget - progressCurrent) * 0.08;
  progressBar.style.width = progressCurrent + "%";
  requestAnimationFrame(animateProgress);
}
animateProgress();

/* ===================== THEME SWITCHER ===================== */
const themes = ["dark", "purple", "cyan", "light"];
let themeIndex = 0;

// Unified setTheme — saves to localStorage
function setTheme(theme) {
  const root = document.documentElement;

  const map = {
    dark:   { "--bg": "#0a0a0c", "--text": "#f3f4f6" },
    purple: { "--bg": "#0b0014", "--text": "#f3f4f6", "--purple": "#a855f7" },
    cyan:   { "--bg": "#001016", "--text": "#f3f4f6", "--cyan": "#06b6d4" },
    light:  { "--bg": "#f3f4f6", "--text": "#0a0a0c" }
  };

  const vars = map[theme];
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }

  localStorage.setItem("theme", theme);
}

// Restore saved theme on load
const savedTheme = localStorage.getItem("theme");
if (savedTheme) setTheme(savedTheme);

// Double-click to cycle themes
document.addEventListener("dblclick", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  setTheme(themes[themeIndex]);
});

/* ===================== MAGNETIC BUTTON EFFECT ===================== */
document.querySelectorAll(".magnetic").forEach(btn => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

/* ===================== EMAILJS ===================== */
(function () {
  if (typeof emailjs !== "undefined") {
    emailjs.init("uc3JbFcQH_46aHDpE");
  }
})();

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    emailjs.sendForm("service_d38uoup", "template_scyzusf", this)
      .then(() => { alert("Message sent successfully!"); form.reset(); })
      .catch(() => { alert("Failed to send message."); });
  });
}

/* ===================== SECTION REVEAL ANIMATIONS ===================== */
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });
});

/* ===================== DROPDOWN MENU ===================== */
const moreBtn = document.getElementById("moreBtn");
const moreMenu = document.getElementById("moreMenu");

// Make sure we can still click menu items even if pointer-events were disabled
function openMoreMenu() {
  if (!moreMenu) return;
  // Ensure clickability even if CSS pointer-events gets overridden
  moreMenu.style.pointerEvents = "auto";
  moreMenu.classList.add("active");
}

function closeMoreMenu() {
  if (!moreMenu) return;
  moreMenu.classList.remove("active");
  moreMenu.style.pointerEvents = "none";
}


if (moreBtn && moreMenu) {
  moreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Toggle open/closed
    if (moreMenu.classList.contains("active")) closeMoreMenu();
    else openMoreMenu();
  });

  // Close on outside click
  document.addEventListener("click", () => {
    closeMoreMenu();
  });

  // Prevent clicks inside from closing it
  moreMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Allow navigation while keeping menu from being immediately closed by document click
  // (stopPropagation prevents the outer document handler from running)
  moreMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', (e) => {
      // Let the browser follow the link, but prevent the menu from closing first
      e.stopPropagation();
    });
  });
}


/* ===================== SPLINE HOOK ===================== */
function initSpline() {
  const spline = document.querySelector("spline-viewer");
  if (!spline) return;

  window.addEventListener("scroll", () => {
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    spline.setAttribute("scroll", scrollPercent);
  });
}
initSpline();

/* ===================== ACCESSIBILITY: REDUCED MOTION ===================== */
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  ScrollTrigger.getAll().forEach(t => t.kill());
}
