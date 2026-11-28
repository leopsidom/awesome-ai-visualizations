import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

import { SLIDES } from "./data.js";
import { STRINGS, detectLang, pick } from "./i18n.js";
import { getLogoSVG, createMonolithCardTexture } from "./logos.js";
import {
  createStudioEnvMap,
  createStageFloorTextures,
  createStarfield,
  createBokehMotes,
  createVolumetricBeam,
} from "./stage.js";

// ============================================================================
// 1. STATE & URL PARAMS
// ============================================================================
const params = new URLSearchParams(window.location.search);
const initialSlideParam = parseInt(params.get("slide") || "1", 10);
const initialIndex = Number.isFinite(initialSlideParam)
  ? Math.max(0, Math.min(SLIDES.length - 1, initialSlideParam - 1))
  : 0;

let lang = detectLang();
let currentSlide = initialIndex;
let isPlaying = true;
let loopDeck = true;
let cameraSway = true;
let bloomEnabled = true;
let slideDuration = 6.0;
let elapsedOnSlide = 0;

let isMobileLayout = window.innerWidth < 860;
const isMobileUA = isMobileLayout;
const FLOOR_Y = -2.25;

// ============================================================================
// 2. THREE.JS SCENE, RENDERER, STUDIO IBL & MSAA BLOOM COMPOSER
// ============================================================================
const container = document.getElementById("canvas-container");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040711);
scene.fog = new THREE.FogExp2(0x040711, 0.019);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160);
camera.position.set(0, 1.85, isMobileUA ? 10.6 : 8.8);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Studio PMREM reflections for sleek brushed-aluminum monolith frames
scene.environment = createStudioEnvMap(renderer);
scene.environmentIntensity = 1.1;

// WebGL2 MSAA render target keeps metallic rims & glass plaques razor-sharp
const msaaTarget = new THREE.WebGLRenderTarget(1, 1, {
  samples: isMobileUA ? 2 : 4,
  type: THREE.HalfFloatType,
});
const composer = new EffectComposer(renderer, msaaTarget);
composer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
composer.addPass(new RenderPass(scene, camera));
// Subtle half-strength bloom (0.18) gives text a gentle crisp sheen without softening legibility,
// while mipmap-free LinearFilter textures, 3x Retina DPR, and dead-level card alignment keep letters sharp.
const bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.18, 0.36, 0.82);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.minDistance = 5.4;
controls.maxDistance = 17.5;
controls.maxPolarAngle = Math.PI * 0.52;
controls.minPolarAngle = Math.PI * 0.24;
controls.target.set(0, 0.65, 0.4);
controls.update();

// ============================================================================
// 3. STUDIO GALLERY LIGHTING & ATMOSPHERE (NO TROPHIES, NO SQUARE STARS)
// ============================================================================
scene.add(new THREE.HemisphereLight(0x9ec5ff, 0x090e1f, 0.55));

const keySpot = new THREE.SpotLight(0xfff5dc, 95, 38, Math.PI / 5.4, 0.68, 1.3);
keySpot.position.set(0, 13.5, 6.2);
keySpot.target.position.set(0, 0.5, 1.2);
keySpot.castShadow = true;
keySpot.shadow.mapSize.set(1024, 1024);
keySpot.shadow.bias = -0.0005;
scene.add(keySpot, keySpot.target);

const leftRim = new THREE.DirectionalLight(0x60a5fa, 1.35);
leftRim.position.set(-10, 6, -5);
scene.add(leftRim);

const rightRim = new THREE.DirectionalLight(0xfbbf24, 1.15);
rightRim.position.set(10, 5.5, -4);
scene.add(rightRim);

// Dynamic accent focus light bathing the active center monolith
const focusLight = new THREE.PointLight(0xfbbf24, 2.8, 14, 1.8);
focusLight.position.set(0, 2.1, 4.1);
scene.add(focusLight);

// Soft Fresnel Volumetric Spotlight Cone positioned just behind the active monolith
// so atmospheric light frames the card without washing haze over the text face.
const volumetricBeam = createVolumetricBeam(0xfbbf24, 0.85, 3.8, 13.0);
volumetricBeam.position.set(0, FLOOR_Y + 6.5, 0.25);
scene.add(volumetricBeam);

// Brushed Obsidian Gallery Floor Disc
const floorTex = createStageFloorTextures();
const stageFloor = new THREE.Mesh(
  new THREE.CylinderGeometry(14.5, 15.0, 0.28, 72),
  new THREE.MeshStandardMaterial({
    map: floorTex.colorMap,
    roughnessMap: floorTex.roughMap,
    roughness: 0.42,
    metalness: 0.66,
    envMapIntensity: 0.9,
  })
);
stageFloor.position.y = FLOOR_Y - 0.14;
stageFloor.receiveShadow = true;
scene.add(stageFloor);

// Recessed Floor Accent Halo Ring under the active hero monolith
const floorRingMat = new THREE.MeshBasicMaterial({
  color: 0xfbbf24,
  transparent: true,
  opacity: 0.52,
  blending: THREE.AdditiveBlending,
});
const floorRing = new THREE.Mesh(new THREE.RingGeometry(2.35, 2.46, 72), floorRingMat);
floorRing.rotation.x = -Math.PI / 2;
floorRing.position.set(0, FLOOR_Y + 0.015, 1.35);
scene.add(floorRing);

// Outer subtle architectural stage rim
const outerRing = new THREE.Mesh(
  new THREE.RingGeometry(14.32, 14.44, 96),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14 })
);
outerRing.rotation.x = -Math.PI / 2;
outerRing.position.y = FLOOR_Y + 0.01;
scene.add(outerRing);

// Circular Twinkling GLSL Starfield & Floating Bokeh Motes
const starfield = createStarfield(950);
scene.add(starfield);

const bokehMotes = createBokehMotes(140, FLOOR_Y);
scene.add(bokehMotes);

// ============================================================================
// 4. 3D GLASS & METAL LOGO SHOWCASE MONOLITH CAROUSEL (RESPONSIVE DESKTOP + MOBILE)
// ============================================================================
function createRoundedFrameGeometry(w, h, r, depth) {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function makeGeoPack(w, h) {
  return {
    w,
    h,
    chassis: createRoundedFrameGeometry(w + 0.22, h + 0.22, 0.24, 0.13),
    face: new THREE.PlaneGeometry(w, h),
    trim: new THREE.BoxGeometry(w * 0.72, 0.045, 0.045),
    trimY: h / 2 + 0.14,
  };
}

const DESKTOP_GEO = makeGeoPack(4.8, 3.0);
const MOBILE_GEO = makeGeoPack(3.8, 5.25);
const sharedGlowPadGeo = new THREE.CircleGeometry(1.9, 48);

function activeGeoPack() {
  return isMobileLayout ? MOBILE_GEO : DESKTOP_GEO;
}

function texOpts() {
  const s = STRINGS[lang] || STRINGS.en;
  return {
    isMobile: isMobileLayout,
    badgeText: s.topBadge,
    keyMetricLabel: s.keyMetricLabel,
  };
}

const monoliths = [];
const clickableMeshes = [];

function buildMonolith(slide, index) {
  const group = new THREE.Group();
  const accentColor = new THREE.Color(slide.accent);
  const pack = activeGeoPack();

  // Sculpted anodized obsidian-titanium chassis
  const chassisMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d1526,
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.45,
    transparent: true,
    opacity: 1,
  });
  const chassis = new THREE.Mesh(pack.chassis, chassisMat);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  chassis.userData.slideIndex = index;
  group.add(chassis);
  clickableMeshes.push(chassis);

  // Front High-DPI Logo & Winner Glass Display Face (toneMapped: false preserves crisp native contrast;
  // stays <= 1.0 so HDR-only bloom at 1.15 never blurs a single letter)
  const cardTex = createMonolithCardTexture(slide, lang, pick, SLIDES.length, texOpts());
  const faceMat = new THREE.MeshBasicMaterial({
    map: cardTex,
    toneMapped: false,
    transparent: true,
    opacity: 1,
  });
  const face = new THREE.Mesh(pack.face, faceMat);
  face.position.z = 0.116;
  face.userData.slideIndex = index;
  group.add(face);
  clickableMeshes.push(face);

  // Top & bottom glowing architectural accent bars
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.35,
    roughness: 0.2,
    metalness: 0.6,
    transparent: true,
    opacity: 1,
  });
  const topTrim = new THREE.Mesh(pack.trim, trimMat);
  topTrim.position.set(0, pack.trimY, 0.06);
  const botTrim = new THREE.Mesh(pack.trim, trimMat);
  botTrim.position.set(0, -pack.trimY, 0.06);
  group.add(topTrim, botTrim);

  // Subtle translucent glass backplate for clean rear 360° orbiting
  const backMat = new THREE.MeshPhysicalMaterial({
    color: 0x091020,
    metalness: 0.72,
    roughness: 0.28,
    clearcoat: 0.9,
    transparent: true,
    opacity: 1,
  });
  const backFace = new THREE.Mesh(pack.face, backMat);
  backFace.rotation.y = Math.PI;
  backFace.position.z = -0.116;
  group.add(backFace);

  // Soft floor reflection aura right beneath each monolith
  const floorAuraMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const floorAura = new THREE.Mesh(sharedGlowPadGeo, floorAuraMat);
  floorAura.rotation.x = -Math.PI / 2;
  floorAura.position.y = FLOOR_Y - 0.62;
  group.add(floorAura);

  scene.add(group);

  return {
    index,
    slide,
    group,
    chassis,
    face,
    backFace,
    topTrim,
    botTrim,
    chassisMat,
    faceMat,
    trimMat,
    backMat,
    floorAura,
    floorAuraMat,
    cardTex,
    accentColor,
    currentPos: new THREE.Vector3(0, 0.65, -8),
    targetPos: new THREE.Vector3(0, 0.65, -8),
    currentRotY: 0,
    targetRotY: 0,
    currentScale: 0.7,
    targetScale: 0.7,
    currentAlpha: 0,
    targetAlpha: 0,
  };
}

SLIDES.forEach((slide, i) => {
  monoliths.push(buildMonolith(slide, i));
});

function computeCarouselTargets(snap = false) {
  const N = SLIDES.length;
  for (let i = 0; i < N; i++) {
    let rel = i - currentSlide;
    if (rel > N / 2) rel -= N;
    if (rel < -N / 2) rel += N;

    const absRel = Math.abs(rel);
    const m = monoliths[i];

    if (absRel <= 2) {
      const spacingX = isMobileLayout ? 4.45 : 5.45;
      const x = rel * spacingX;
      const z = 1.35 - absRel * (isMobileLayout ? 2.15 : 2.45) - (absRel === 2 ? 0.8 : 0);
      const y = isMobileLayout
        ? (absRel === 0 ? 0.78 : 0.62 - absRel * 0.08)
        : (absRel === 0 ? 0.68 : 0.45 - absRel * 0.1);
      m.targetPos.set(x, y, z);
      m.targetRotY = -rel * (isMobileLayout ? 0.3 : 0.35);
      m.targetScale = absRel === 0 ? (isMobileLayout ? 1.02 : 1.06) : absRel === 1 ? 0.78 : 0.6;
      m.targetAlpha = absRel === 0 ? 1.0 : absRel === 1 ? (isMobileLayout ? 0.44 : 0.56) : (isMobileLayout ? 0.16 : 0.24);
    } else {
      const side = rel > 0 ? 1 : -1;
      m.targetPos.set(side * 12.5, 0.1, -6.5);
      m.targetRotY = -side * 0.85;
      m.targetScale = 0.45;
      m.targetAlpha = 0.0;
    }

    if (snap) {
      m.currentPos.copy(m.targetPos);
      m.currentRotY = m.targetRotY;
      m.currentScale = m.targetScale;
      m.currentAlpha = m.targetAlpha;
    }
  }
}

function rebuildMonolithTextures() {
  const opts = texOpts();
  monoliths.forEach((m) => {
    const nextTex = createMonolithCardTexture(m.slide, lang, pick, SLIDES.length, opts);
    m.faceMat.map = nextTex;
    m.faceMat.needsUpdate = true;
    if (m.cardTex) m.cardTex.dispose();
    m.cardTex = nextTex;
  });
}

function applyLayoutMode(mobile) {
  isMobileLayout = mobile;
  const pack = activeGeoPack();
  monoliths.forEach((m) => {
    m.chassis.geometry = pack.chassis;
    m.face.geometry = pack.face;
    m.backFace.geometry = pack.face;
    m.topTrim.geometry = pack.trim;
    m.botTrim.geometry = pack.trim;
    m.topTrim.position.y = pack.trimY;
    m.botTrim.position.y = -pack.trimY;
  });
  rebuildMonolithTextures();
  computeCarouselTargets(true);
}

// ============================================================================
// 5. RAYCASTING (CLICK FLANKING 3D MONOLITHS TO FOCUS THEM)
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

function updatePointer(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

renderer.domElement.addEventListener("pointerdown", (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener("pointermove", (e) => {
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes, false);
  const hitVisible = hits.find((h) => monoliths[h.object.userData.slideIndex].currentAlpha > 0.18);
  renderer.domElement.style.cursor =
    hitVisible && hitVisible.object.userData.slideIndex !== currentSlide ? "pointer" : "grab";
});

renderer.domElement.addEventListener("pointerup", (e) => {
  const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moved > 8) return; // user was orbiting
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes, false);
  const hitVisible = hits.find((h) => monoliths[h.object.userData.slideIndex].currentAlpha > 0.18);
  if (hitVisible) {
    const idx = hitVisible.object.userData.slideIndex;
    if (idx !== currentSlide) goToSlide(idx);
  }
});

// ============================================================================
// 6. DOM REFERENCES & CONCISE TOP-1 CARD RENDERING
// ============================================================================
const dom = {
  header: document.getElementById("slide-header"),
  hdrNum: document.getElementById("hdr-num"),
  hdrGroup: document.getElementById("hdr-group"),
  hdrTitle: document.getElementById("hdr-title"),
  hdrRule: document.getElementById("hdr-rule"),
  revealInner: document.getElementById("reveal-inner"),
  revBadgeText: document.getElementById("rev-badge-text"),
  revLogo: document.getElementById("rev-logo"),
  revName: document.getElementById("rev-name"),
  revMetric: document.getElementById("rev-metric"),
  revChips: document.getElementById("rev-chips"),
  revKeyMetric: document.getElementById("rev-keymetric"),
  revNote: document.getElementById("rev-note"),
  slideDots: document.getElementById("slide-dots"),
  progressFill: document.getElementById("progress-fill"),
  panel: document.getElementById("control-panel"),
  panelToggleBtn: document.getElementById("panel-toggle-btn"),
  toggleIcon: document.getElementById("toggle-icon"),
  toggleText: document.getElementById("toggle-text"),
  closePanelBtn: document.getElementById("close-panel-btn"),
  btnPlay: document.getElementById("btn-play"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  quickPauseBtn: document.getElementById("quick-pause-btn"),
  statusBadge: document.getElementById("status-badge"),
  slideList: document.getElementById("slide-list"),
  btnLoop: document.getElementById("btn-loop"),
  btnSway: document.getElementById("btn-sway"),
  btnBloom: document.getElementById("btn-bloom"),
  btnSafe: document.getElementById("btn-safe"),
  btnClean: document.getElementById("btn-clean"),
  langEn: document.getElementById("lang-en"),
  langZh: document.getElementById("lang-zh"),
  lblPanelTitle: document.getElementById("lbl-panel-title"),
  lblAutoplay: document.getElementById("lbl-autoplay"),
  lblSpeed: document.getElementById("lbl-speed"),
  lblLang: document.getElementById("lbl-lang"),
  lblStageOpts: document.getElementById("lbl-stage-opts"),
  lblAllSlides: document.getElementById("lbl-all-slides"),
  safeBarGuide: document.getElementById("status-bar-guide"),
};

function t(key) {
  return STRINGS[lang][key] ?? STRINGS.en[key];
}

let slideRowEls = [];
let dotEls = [];

function buildSlideList() {
  dom.slideList.innerHTML = "";
  slideRowEls = SLIDES.map((s, idx) => {
    const btn = document.createElement("button");
    btn.className = "slide-row";
    btn.innerHTML = `
      <span class="slide-num">${String(s.id).padStart(2, "0")}</span>
      <div class="slide-meta">
        <b>${pick(s.category, lang)}</b>
        <span>${pick(s.winner.name, lang)}</span>
      </div>`;
    btn.addEventListener("click", () => goToSlide(idx));
    dom.slideList.appendChild(btn);
    return btn;
  });
}

function buildSlideDots() {
  dom.slideDots.innerHTML = "";
  dotEls = SLIDES.map((s, idx) => {
    const dot = document.createElement("button");
    dot.className = "s-dot";
    dot.title = `${String(s.id).padStart(2, "0")} · ${pick(s.category, lang)}`;
    dot.setAttribute("aria-label", pick(s.category, lang));
    dot.addEventListener("click", () => goToSlide(idx));
    dom.slideDots.appendChild(dot);
    return dot;
  });
}

function renderActiveSlide(animate = true) {
  const slide = SLIDES[currentSlide];
  const w = slide.winner;

  // Apply category accent across CSS variables & 3D spotlight/halo
  document.documentElement.style.setProperty("--slide-accent", slide.accent);

  const applyDOM = () => {
    dom.hdrNum.textContent = `${t("catPrefix")} ${String(slide.id).padStart(2, "0")} / ${SLIDES.length}`;
    dom.hdrGroup.textContent = pick(slide.group, lang);
    dom.hdrTitle.textContent = pick(slide.category, lang);
    dom.hdrRule.textContent = pick(slide.rule, lang);

    dom.revBadgeText.textContent = t("topBadge");
    dom.revLogo.innerHTML = getLogoSVG(w.logoId, slide.accent);
    dom.revName.textContent = pick(w.name, lang);
    dom.revMetric.textContent = pick(w.metric, lang);

    const rigorText = pick(w.rigor, lang);
    const isHighRigor = rigorText.includes("High") || rigorText.includes("高");
    dom.revChips.innerHTML = `
      <span class="meta-chip"><b>${pick(w.org, lang)}</b></span>
      <span class="meta-chip">${t("launchedLabel")} <b>${w.year}</b></span>
      <span class="meta-chip">${pick(w.version, lang)}</span>
      <span class="meta-chip ${isHighRigor ? "rigor-high" : ""}">${rigorText}</span>
      <span class="meta-chip">${pick(w.openness, lang)}</span>
      <span class="meta-chip">${pick(w.hq, lang)}</span>`;

    dom.revKeyMetric.innerHTML = `<span>${t("keyMetricLabel")}</span>${pick(w.keyMetric, lang)}`;
    dom.revNote.textContent = pick(w.note, lang);

    slideRowEls.forEach((el, i) => el.classList.toggle("active", i === currentSlide));
    dotEls.forEach((el, i) => el.classList.toggle("active", i === currentSlide));

    if (slideRowEls[currentSlide] && !dom.panel.classList.contains("collapsed")) {
      slideRowEls[currentSlide].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  if (animate) {
    dom.header.classList.add("fading");
    dom.revealInner.classList.add("fading");
    setTimeout(() => {
      applyDOM();
      dom.header.classList.remove("fading");
      dom.revealInner.classList.remove("fading");
    }, 150);
  } else {
    applyDOM();
  }
}

function goToSlide(index, { snap = false } = {}) {
  currentSlide = ((index % SLIDES.length) + SLIDES.length) % SLIDES.length;
  elapsedOnSlide = 0;
  dom.progressFill.style.width = "0%";
  computeCarouselTargets(snap);
  renderActiveSlide(!snap);
}

function nextSlide() {
  if (currentSlide + 1 >= SLIDES.length && !loopDeck) {
    setPlaying(false);
    dom.progressFill.style.width = "100%";
    return;
  }
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function syncUI() {
  document.title = t("pageTitle");
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  const isCollapsed = dom.panel.classList.contains("collapsed");
  dom.toggleIcon.textContent = isCollapsed ? "☰" : "✕";
  dom.toggleText.textContent = isCollapsed ? t("controlsOpen") : t("controlsHide");

  dom.lblPanelTitle.textContent = t("panelTitle");
  dom.closePanelBtn.textContent = t("close");
  dom.lblAutoplay.textContent = t("autoPlayDeck");
  dom.lblSpeed.textContent = t("secPerSlide");
  dom.lblLang.textContent = t("langLabel");
  dom.lblStageOpts.textContent = t("stageOptions");
  dom.lblAllSlides.textContent = t("allSlides");
  dom.safeBarGuide.textContent = t("safeBarGuide");

  dom.btnPrev.textContent = t("prev");
  dom.btnNext.textContent = t("next");
  dom.btnPlay.textContent = isPlaying ? t("pause") : t("play");
  dom.btnPlay.classList.toggle("playing", isPlaying);
  dom.quickPauseBtn.textContent = isPlaying ? t("hoverPause") : t("hoverResume");
  dom.statusBadge.textContent = isPlaying ? t("playing") : t("paused");
  dom.statusBadge.style.color = isPlaying ? "#fbbf24" : "#94a3b8";

  dom.btnLoop.textContent = loopDeck ? t("loopOn") : t("loopOff");
  dom.btnLoop.classList.toggle("on", loopDeck);
  dom.btnSway.textContent = cameraSway ? t("swayOn") : t("swayOff");
  dom.btnSway.classList.toggle("on", cameraSway);
  dom.btnBloom.textContent = bloomEnabled ? t("bloomOn") : t("bloomOff");
  dom.btnBloom.classList.toggle("on", bloomEnabled);

  const safeOn = document.body.classList.contains("mobile-capture");
  dom.btnSafe.textContent = safeOn ? t("safePreviewOn") : t("safePreviewOff");
  dom.btnSafe.classList.toggle("on", safeOn);

  const cleanOn = document.body.classList.contains("ultra-clean");
  dom.btnClean.textContent = cleanOn ? t("cleanRecOn") : t("cleanRecOff");
  dom.btnClean.classList.toggle("on", cleanOn);

  dom.langEn.classList.toggle("active", lang === "en");
  dom.langZh.classList.toggle("active", lang === "zh");
}

function setPlaying(val) {
  isPlaying = val;
  syncUI();
}

function setPanelOpen(open) {
  dom.panel.classList.toggle("collapsed", !open);
  syncUI();
}

function setLang(newLang) {
  if (newLang === lang) return;
  lang = newLang;
  rebuildMonolithTextures();
  buildSlideList();
  buildSlideDots();
  syncUI();
  renderActiveSlide(false);
}

// ============================================================================
// 7. CONTROL LISTENERS & KEYBOARD SHORTCUTS
// ============================================================================
dom.panelToggleBtn.addEventListener("click", () => setPanelOpen(dom.panel.classList.contains("collapsed")));
dom.closePanelBtn.addEventListener("click", () => setPanelOpen(false));
dom.btnPlay.addEventListener("click", () => setPlaying(!isPlaying));
dom.quickPauseBtn.addEventListener("click", () => setPlaying(!isPlaying));
dom.btnPrev.addEventListener("click", prevSlide);
dom.btnNext.addEventListener("click", nextSlide);

document.querySelectorAll(".speed-btn[data-sec]").forEach((btn) => {
  btn.addEventListener("click", () => {
    slideDuration = parseFloat(btn.dataset.sec);
    elapsedOnSlide = 0;
    document.querySelectorAll(".speed-btn[data-sec]").forEach((b) => b.classList.toggle("active", b === btn));
  });
});

dom.langEn.addEventListener("click", () => setLang("en"));
dom.langZh.addEventListener("click", () => setLang("zh"));

dom.btnLoop.addEventListener("click", () => { loopDeck = !loopDeck; syncUI(); });
dom.btnSway.addEventListener("click", () => { cameraSway = !cameraSway; syncUI(); });
dom.btnBloom.addEventListener("click", () => {
  bloomEnabled = !bloomEnabled;
  bloomPass.strength = bloomEnabled ? 0.18 : 0.0;
  syncUI();
});
dom.btnSafe.addEventListener("click", () => {
  const on = !document.body.classList.contains("mobile-capture");
  document.body.classList.toggle("mobile-capture", on);
  document.body.classList.toggle("show-guide", on);
  syncUI();
});
dom.btnClean.addEventListener("click", () => {
  const on = !document.body.classList.contains("ultra-clean");
  document.body.classList.toggle("ultra-clean", on);
  if (on) setPanelOpen(false);
  syncUI();
});

window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.code === "Space") { e.preventDefault(); setPlaying(!isPlaying); }
  else if (e.code === "ArrowRight") nextSlide();
  else if (e.code === "ArrowLeft") prevSlide();
  else if (e.key === "h" || e.key === "H" || e.key === "c" || e.key === "C") {
    setPanelOpen(dom.panel.classList.contains("collapsed"));
  } else if (e.key === "r" || e.key === "R") {
    goToSlide(0);
    setPlaying(true);
  }
});

// ============================================================================
// 8. RESPONSIVE RESIZE OBSERVER (NON-OVERLAPPING FLEXBOX VIEWPORT SYNC)
// ============================================================================
let lastCamMode = null;

function handleResize() {
  const w = Math.max(container.clientWidth, 1);
  const h = Math.max(container.clientHeight, 1);
  const aspect = w / h;
  const nowMobile = window.innerWidth < 860;

  if (nowMobile !== isMobileLayout) {
    applyLayoutMode(nowMobile);
  }

  camera.aspect = aspect;
  camera.fov = nowMobile ? 46 : 42;
  camera.updateProjectionMatrix();

  // Adapt camera framing so the unified mobile portrait card sits dead-level & parallel
  // to the screen (zero perspective tilt blur) while leaving starry sky in the top safe zone!
  if (nowMobile) {
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    const dFromH = 8.4 / (2 * tanHalf);
    const dFromW = (4.85 / Math.max(aspect, 0.42)) / (2 * tanHalf);
    const targetZ = 1.35 + Math.max(dFromH, dFromW);
    if (lastCamMode !== "mobile" || Math.abs(camera.position.z - targetZ) > 0.6) {
      camera.position.set(0, 1.12, targetZ);
      controls.target.set(0, 1.12, 1.35);
      controls.update();
    }
    lastCamMode = "mobile";
  } else if (lastCamMode !== "desktop") {
    camera.position.set(0, 1.35, 8.8);
    controls.target.set(0, 0.72, 0.6);
    controls.update();
    lastCamMode = "desktop";
  }

  const pr = Math.min(window.devicePixelRatio, 3);
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  composer.setPixelRatio(pr);
  composer.setSize(w, h);
  bloomPass.resolution.set(w, h);
  starfield.material.uniforms.uPixelRatio.value = Math.min(pr, 2);
  bokehMotes.material.uniforms.uPixelRatio.value = Math.min(pr, 2);
}

new ResizeObserver(handleResize).observe(container);
window.addEventListener("resize", handleResize);

// ============================================================================
// 9. INITIALIZE & ANIMATION LOOP
// ============================================================================
buildSlideList();
buildSlideDots();
syncUI();
goToSlide(initialIndex, { snap: true });
handleResize();

let prevTime = performance.now();
const liveAccentColor = new THREE.Color(SLIDES[currentSlide].accent);

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;
  const elapsed = now * 0.001;

  // Auto-play progression
  if (isPlaying) {
    elapsedOnSlide += dt;
    const pct = Math.min((elapsedOnSlide / slideDuration) * 100, 100);
    dom.progressFill.style.width = `${pct.toFixed(1)}%`;
    if (elapsedOnSlide >= slideDuration) nextSlide();
  }

  // Smoothly blend gallery spotlight, focus light & floor ring to active category accent
  const targetAccent = monoliths[currentSlide].accentColor;
  liveAccentColor.lerp(targetAccent, Math.min(1, dt * 5.0));
  focusLight.color.copy(liveAccentColor);
  floorRingMat.color.copy(liveAccentColor);
  volumetricBeam.material.uniforms.uColor.value.copy(liveAccentColor);

  // Subtle breathing pulse on floor halo ring
  const ringScale = 1.0 + Math.sin(elapsed * 2.1) * 0.025;
  floorRing.scale.set(ringScale, ringScale, 1);

  // Smoothly glide each 3D glass-and-metal monolith to its carousel slot
  const lerpK = Math.min(1, dt * 6.2);
  monoliths.forEach((m) => {
    m.currentPos.lerp(m.targetPos, lerpK);
    m.currentRotY += (m.targetRotY - m.currentRotY) * lerpK;
    m.currentScale += (m.targetScale - m.currentScale) * lerpK;
    m.currentAlpha += (m.targetAlpha - m.currentAlpha) * lerpK;

    const isActive = m.index === currentSlide;
    // Keep the active center card rock-steady and flat-facing so typography never shimmers or tilts;
    // flanking cards, stars, bokeh & floor ring still animate smoothly.
    const bob = isActive ? 0 : Math.sin(elapsed * 1.3 + m.index) * 0.03;

    m.group.visible = m.currentAlpha > 0.02;
    if (!m.group.visible) return;

    m.group.position.set(m.currentPos.x, m.currentPos.y + bob, m.currentPos.z);
    m.group.rotation.y = m.currentRotY;
    m.group.scale.setScalar(m.currentScale);

    m.faceMat.opacity = m.currentAlpha;
    m.chassisMat.opacity = Math.min(1, m.currentAlpha * 1.15);
    m.backMat.opacity = Math.min(1, m.currentAlpha * 1.15);
    m.trimMat.opacity = m.currentAlpha;
    m.trimMat.emissiveIntensity = isActive ? 2.1 : 0.45;

    // Anchor floor reflection pad flush on stage floor
    m.floorAura.position.y = (FLOOR_Y - (m.currentPos.y + bob) + 0.02) / m.currentScale;
    m.floorAuraMat.opacity = isActive ? 0.2 : m.currentAlpha * 0.08;
  });

  // Gentle studio camera sway (desktop only; keep mobile dead-steady for crisp reading)
  if (cameraSway && !isMobileLayout) {
    controls.target.x = THREE.MathUtils.lerp(controls.target.x, Math.sin(elapsed * 0.45) * 0.14, dt * 3);
    controls.target.y = THREE.MathUtils.lerp(controls.target.y, 0.72 + Math.cos(elapsed * 0.55) * 0.05, dt * 3);
  }

  // Update twinkling circular GLSL stars & bokeh motes
  starfield.material.uniforms.uTime.value = elapsed;
  starfield.rotation.y = elapsed * 0.008;
  bokehMotes.material.uniforms.uTime.value = elapsed;

  controls.update();
  if (bloomEnabled) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}

requestAnimationFrame(animate);
