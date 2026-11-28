import * as THREE from "three";

// Distinctive procedural geometric brand marks (SVG for HTML Detail Card + Canvas drawing for 3D Glass Monoliths)
// Zero external image dependencies -> crisp at any DPI and works 100% offline.

export function getLogoSVG(logoId, accent = "#fbbf24") {
  const icons = {
    aa: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(251,191,36,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M13 46L25 18L34 40" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 37H29" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M31 46L42 18L52 46" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36 37H47" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`,
    helm: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(167,139,250,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="32" cy="32" r="14" stroke="${accent}" stroke-width="3.2"/>
        <circle cx="32" cy="32" r="4.5" fill="#f8fafc"/>
        <path d="M32 10V54M10 32H54M16.5 16.5L47.5 47.5M47.5 16.5L16.5 47.5" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`,
    frontiercode: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(16,185,129,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M23 22L13 32L23 42" stroke="${accent}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M41 22L51 32L41 42" stroke="${accent}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M35 17L29 47" stroke="#f8fafc" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="3.5" fill="${accent}"/>
      </svg>`,
    automation: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(167,139,250,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M32 13V51M13 32H51M19 19L45 45M45 19L19 45" stroke="${accent}" stroke-width="3.8" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="7" fill="#0b1120" stroke="#f8fafc" stroke-width="3"/>
      </svg>`,
    hle: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(244,114,182,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <polygon points="32,12 50,24 50,42 32,52 14,42 14,24" stroke="${accent}" stroke-width="3" fill="none"/>
        <path d="M22 25V40M42 25V40M22 32.5H42" stroke="#f8fafc" stroke-width="3.6" stroke-linecap="round"/>
      </svg>`,
    secbench: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(251,113,133,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M32 12L49 19V33C49 43 41.5 49.5 32 53C22.5 49.5 15 43 15 33V19L32 12Z" stroke="${accent}" stroke-width="3.2" fill="rgba(251,113,133,0.1)"/>
        <circle cx="32" cy="30" r="5" stroke="#f8fafc" stroke-width="2.8"/>
        <path d="M32 35V42" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    chartography: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(34,211,238,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M15 48H49" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="18" y="34" width="6" height="12" rx="2" fill="${accent}" opacity="0.7"/>
        <rect x="29" y="25" width="6" height="21" rx="2" fill="${accent}" opacity="0.88"/>
        <rect x="40" y="17" width="6" height="29" rx="2" fill="#f8fafc"/>
        <path d="M16 29L27 21L36 24L48 14" stroke="${accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    lmarena: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(251,191,36,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M18 46L44 18M46 46L20 18" stroke="${accent}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M39 18H45V24M19 24V18H25" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="5.5" fill="#0b1120" stroke="#f8fafc" stroke-width="2.6"/>
      </svg>`,
    mlperf: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(52,211,153,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <rect x="20" y="20" width="24" height="24" rx="4" stroke="${accent}" stroke-width="3.2"/>
        <rect x="27" y="27" width="10" height="10" rx="2" fill="#f8fafc"/>
        <path d="M26 12V20M38 12V20M26 44V52M38 44V52M12 26H20M12 38H20M44 26H52M44 38H52" stroke="${accent}" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,
    harvey: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(245,158,11,0.12)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M32 14V48M22 48H42" stroke="#f8fafc" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M16 23H48" stroke="${accent}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M19 23L14 35H24L19 23ZM45 23L40 35H50L45 23Z" stroke="${accent}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="32" cy="14" r="3" fill="${accent}"/>
      </svg>`,
    ale: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(129,140,248,0.14)" stroke="${accent}" stroke-width="2.5"/>
        <rect x="13" y="15" width="38" height="27" rx="4.5" stroke="${accent}" stroke-width="3"/>
        <path d="M13 22H51" stroke="${accent}" stroke-width="2.2"/>
        <path d="M21 29L26 33L21 37" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30 37H39" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M26 42V48M38 42V48M21 48H43" stroke="${accent}" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,
    valsscience: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(244,114,182,0.13)" stroke="${accent}" stroke-width="2.5"/>
        <ellipse cx="32" cy="32" rx="20" ry="8.5" transform="rotate(30 32 32)" stroke="${accent}" stroke-width="2.8"/>
        <ellipse cx="32" cy="32" rx="20" ry="8.5" transform="rotate(-30 32 32)" stroke="${accent}" stroke-width="2.8"/>
        <ellipse cx="32" cy="32" rx="20" ry="8.5" transform="rotate(90 32 32)" stroke="#f8fafc" stroke-width="2.2" opacity="0.8"/>
        <circle cx="32" cy="32" r="4.5" fill="#f8fafc"/>
      </svg>`,
    gdpx: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(20,184,166,0.14)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M14 46L26 34L35 40L50 18" stroke="${accent}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M40 18H50V28" stroke="${accent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M16 18L28 30M28 18L16 30" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`,
    mka: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="rgba(6,182,212,0.14)" stroke="${accent}" stroke-width="2.5"/>
        <path d="M12 32C17 21 24 16 32 16C40 16 47 21 52 32C47 43 40 48 32 48C24 48 17 43 12 32Z" stroke="${accent}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="7.5" stroke="#f8fafc" stroke-width="3"/>
        <circle cx="32" cy="32" r="2.8" fill="${accent}"/>
        <path d="M18 14L23 14M41 14L46 14M18 50L23 50M41 50L46 50" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
      </svg>`,
  };
  return icons[logoId] || icons.aa;
}

// Draw crisp geometric emblem onto a Canvas2D context centered at (cx, cy) with radius r
function drawLogoOnCanvas(ctx, logoId, cx, cy, r, accent) {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle glowing circular medallion backing behind logo
  const bgGrad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.15);
  bgGrad.addColorStop(0, `${accent}38`);
  bgGrad.addColorStop(0.7, `${accent}12`);
  bgGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Outer rounded badge frame
  ctx.strokeStyle = accent;
  ctx.lineWidth = r * 0.085;
  ctx.fillStyle = "rgba(9, 15, 30, 0.82)";
  ctx.beginPath();
  ctx.roundRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7, r * 0.36);
  ctx.fill();
  ctx.stroke();

  const s = r / 32; // map 64x64 viewBox coords to canvas space
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (logoId === "aa") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4.2 * s;
    ctx.beginPath();
    ctx.moveTo(-18 * s, 14 * s); ctx.lineTo(-7 * s, -14 * s); ctx.lineTo(2 * s, 8 * s);
    ctx.moveTo(-13 * s, 5 * s); ctx.lineTo(-2 * s, 5 * s);
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.beginPath();
    ctx.moveTo(-1 * s, 14 * s); ctx.lineTo(10 * s, -14 * s); ctx.lineTo(20 * s, 14 * s);
    ctx.moveTo(4 * s, 5 * s); ctx.lineTo(15 * s, 5 * s);
    ctx.stroke();
  } else if (logoId === "helm") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.arc(0, 0, 14 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.8 * s;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -21 * s, Math.sin(a) * -21 * s);
      ctx.lineTo(Math.cos(a) * 21 * s, Math.sin(a) * 21 * s);
      ctx.stroke();
    }
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.arc(0, 0, 4.8 * s, 0, Math.PI * 2); ctx.fill();
  } else if (logoId === "frontiercode") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4.2 * s;
    ctx.beginPath();
    ctx.moveTo(-9 * s, -11 * s); ctx.lineTo(-19 * s, 0); ctx.lineTo(-9 * s, 11 * s);
    ctx.moveTo(9 * s, -11 * s); ctx.lineTo(19 * s, 0); ctx.lineTo(9 * s, 11 * s);
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.8 * s;
    ctx.beginPath();
    ctx.moveTo(3 * s, -15 * s); ctx.lineTo(-3 * s, 15 * s);
    ctx.stroke();
  } else if (logoId === "automation") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4.2 * s;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -19 * s, Math.sin(a) * -19 * s);
      ctx.lineTo(Math.cos(a) * 19 * s, Math.sin(a) * 19 * s);
      ctx.stroke();
    }
    ctx.fillStyle = "#0b1120";
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath(); ctx.arc(0, 0, 7.2 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (logoId === "hle") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.4 * s;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * 19 * s;
      const y = Math.sin(a) * 19 * s;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.8 * s;
    ctx.beginPath();
    ctx.moveTo(-9 * s, -8 * s); ctx.lineTo(-9 * s, 8 * s);
    ctx.moveTo(9 * s, -8 * s); ctx.lineTo(9 * s, 8 * s);
    ctx.moveTo(-9 * s, 0); ctx.lineTo(9 * s, 0);
    ctx.stroke();
  } else if (logoId === "secbench") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.6 * s;
    ctx.fillStyle = `${accent}1f`;
    ctx.beginPath();
    ctx.moveTo(0, -19 * s); ctx.lineTo(17 * s, -12 * s); ctx.lineTo(17 * s, 2 * s);
    ctx.quadraticCurveTo(17 * s, 13 * s, 0, 20 * s);
    ctx.quadraticCurveTo(-17 * s, 13 * s, -17 * s, 2 * s);
    ctx.lineTo(-17 * s, -12 * s); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath(); ctx.arc(0, -2 * s, 5 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 3 * s); ctx.lineTo(0, 10 * s); ctx.stroke();
  } else if (logoId === "chartography") {
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(-15 * s, 3 * s, 6.5 * s, 12 * s);
    ctx.globalAlpha = 0.9;
    ctx.fillRect(-3.5 * s, -6 * s, 6.5 * s, 21 * s);
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(8 * s, -14 * s, 6.5 * s, 29 * s);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    ctx.moveTo(-16 * s, -2 * s); ctx.lineTo(-5 * s, -10 * s); ctx.lineTo(5 * s, -7 * s); ctx.lineTo(16 * s, -17 * s);
    ctx.stroke();
  } else if (logoId === "lmarena") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4.2 * s;
    ctx.beginPath();
    ctx.moveTo(-14 * s, 14 * s); ctx.lineTo(13 * s, -14 * s);
    ctx.moveTo(14 * s, 14 * s); ctx.lineTo(-13 * s, -14 * s);
    ctx.stroke();
    ctx.fillStyle = "#0b1120";
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.0 * s;
    ctx.beginPath(); ctx.arc(0, 0, 5.8 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (logoId === "harvey") {
    // Scales of justice emblem
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.6 * s;
    ctx.beginPath();
    ctx.moveTo(0, -18 * s); ctx.lineTo(0, 16 * s);
    ctx.moveTo(-10 * s, 16 * s); ctx.lineTo(10 * s, 16 * s);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.6 * s;
    ctx.beginPath();
    ctx.moveTo(-16 * s, -9 * s); ctx.lineTo(16 * s, -9 * s);
    ctx.stroke();
    ctx.lineWidth = 2.8 * s;
    ctx.beginPath();
    ctx.moveTo(-13 * s, -9 * s); ctx.lineTo(-19 * s, 4 * s); ctx.lineTo(-7 * s, 4 * s); ctx.closePath();
    ctx.moveTo(13 * s, -9 * s); ctx.lineTo(7 * s, 4 * s); ctx.lineTo(19 * s, 4 * s); ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(0, -18 * s, 3.2 * s, 0, Math.PI * 2); ctx.fill();
  } else if (logoId === "ale") {
    // VM desktop + CLI terminal emblem
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    ctx.roundRect(-19 * s, -17 * s, 38 * s, 27 * s, 4.5 * s);
    ctx.stroke();
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(-19 * s, -10 * s); ctx.lineTo(19 * s, -10 * s);
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.0 * s;
    ctx.beginPath();
    ctx.moveTo(-11 * s, -3 * s); ctx.lineTo(-6 * s, 1 * s); ctx.lineTo(-11 * s, 5 * s);
    ctx.moveTo(-2 * s, 5 * s); ctx.lineTo(7 * s, 5 * s);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.0 * s;
    ctx.beginPath();
    ctx.moveTo(-6 * s, 10 * s); ctx.lineTo(-6 * s, 16 * s);
    ctx.moveTo(6 * s, 10 * s); ctx.lineTo(6 * s, 16 * s);
    ctx.moveTo(-11 * s, 16 * s); ctx.lineTo(11 * s, 16 * s);
    ctx.stroke();
  } else if (logoId === "valsscience") {
    // 3-orbital science atom emblem (3 equal pillars)
    [Math.PI / 6, -Math.PI / 6, Math.PI / 2].forEach((rot, idx) => {
      ctx.save();
      ctx.rotate(rot);
      ctx.strokeStyle = idx === 2 ? "#f8fafc" : accent;
      ctx.lineWidth = (idx === 2 ? 2.4 : 3.0) * s;
      ctx.beginPath();
      ctx.ellipse(0, 0, 20 * s, 8.5 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.arc(0, 0, 4.6 * s, 0, Math.PI * 2); ctx.fill();
  } else if (logoId === "gdpx") {
    // High-ROI upward trajectory + X frontier mark
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.8 * s;
    ctx.beginPath();
    ctx.moveTo(-18 * s, 14 * s); ctx.lineTo(-6 * s, 2 * s); ctx.lineTo(3 * s, 8 * s); ctx.lineTo(18 * s, -14 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8 * s, -14 * s); ctx.lineTo(18 * s, -14 * s); ctx.lineTo(18 * s, -4 * s);
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.4 * s;
    ctx.beginPath();
    ctx.moveTo(-16 * s, -14 * s); ctx.lineTo(-4 * s, -2 * s);
    ctx.moveTo(-4 * s, -14 * s); ctx.lineTo(-16 * s, -2 * s);
    ctx.stroke();
  } else if (logoId === "mka") {
    // Multimodal vision lens emblem
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.4 * s;
    ctx.beginPath();
    ctx.moveTo(-20 * s, 0);
    ctx.quadraticCurveTo(0, -19 * s, 20 * s, 0);
    ctx.quadraticCurveTo(0, 19 * s, -20 * s, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath(); ctx.arc(0, 0, 7.6 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(0, 0, 3.0 * s, 0, Math.PI * 2); ctx.fill();
  } else {
    // mlperf chip die
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.4 * s;
    ctx.strokeRect(-12 * s, -12 * s, 24 * s, 24 * s);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-5 * s, -5 * s, 10 * s, 10 * s);
    ctx.lineWidth = 3.0 * s;
    [-6, 6].forEach((o) => {
      ctx.beginPath();
      ctx.moveTo(o * s, -20 * s); ctx.lineTo(o * s, -12 * s);
      ctx.moveTo(o * s, 12 * s); ctx.lineTo(o * s, 20 * s);
      ctx.moveTo(-20 * s, o * s); ctx.lineTo(-12 * s, o * s);
      ctx.moveTo(12 * s, o * s); ctx.lineTo(20 * s, o * s);
      ctx.stroke();
    });
  }

  ctx.restore();
}

// Helper: wrap English words or CJK characters cleanly within maxWidth
function wrapCanvasText(ctx, text, maxWidth, maxLines = 4) {
  const isCJK = /[\u4e00-\u9fff]/.test(text);
  const tokens = isCJK ? Array.from(text) : text.split(/\s+/);
  const lines = [];
  let line = "";

  for (const tok of tokens) {
    const test = line ? (isCJK ? line + tok : `${line} ${tok}`) : tok;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = tok;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) {
    // Trim last line with ellipsis if remaining tokens overflow
    let finalLine = line;
    const usedCount = lines.reduce((acc, l) => acc + (isCJK ? l.length : l.split(/\s+/).length), 0) + (isCJK ? line.length : line.split(/\s+/).length);
    if (usedCount < tokens.length) {
      while (finalLine.length > 1 && ctx.measureText(finalLine + "…").width > maxWidth) {
        finalLine = finalLine.slice(0, -1).trim();
      }
      finalLine += "…";
    }
    lines.push(finalLine);
  }
  return lines;
}

// Helper: draw centered rows of rounded pill chips on Canvas2D
function drawPillChips(ctx, chips, cx, startY, maxWidth, accent) {
  ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
  const padX = 18;
  const chipH = 38;
  const gapX = 12;
  const gapY = 12;

  const measured = chips.map((label, idx) => ({
    label,
    w: Math.ceil(ctx.measureText(label).width) + padX * 2,
    highlight: idx === 2, // Rigor chip gets subtle emerald accent
  }));

  const rows = [];
  let row = [];
  let rowW = 0;
  for (const c of measured) {
    const nextW = row.length ? rowW + gapX + c.w : c.w;
    if (nextW > maxWidth && row.length) {
      rows.push({ items: row, w: rowW });
      row = [c];
      rowW = c.w;
    } else {
      row.push(c);
      rowW = nextW;
    }
  }
  if (row.length) rows.push({ items: row, w: rowW });

  let y = startY;
  for (const r of rows) {
    let x = cx - r.w / 2;
    for (const item of r.items) {
      ctx.fillStyle = item.highlight ? "rgba(16, 185, 129, 0.16)" : "rgba(30, 41, 59, 0.78)";
      ctx.strokeStyle = item.highlight ? "rgba(16, 185, 129, 0.55)" : "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, item.w, chipH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = item.highlight ? "#a7f3d0" : "#e2e8f0";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.label, x + item.w / 2, y + chipH / 2 + 1);
      x += item.w + gapX;
    }
    y += chipH + gapY;
  }
  return y;
}

// Render a crisp glass showcase plaque texture:
// - Desktop: 1024×640 landscape monolith (pairs with docked bottom detail card)
// - Mobile:  840×1160 unified portrait card merging summary & metadata with zero duplication
export function createMonolithCardTexture(slide, lang, pickFn, totalSlides = 12, opts = {}) {
  const isMobile = Boolean(opts.isMobile);
  const badgeText = opts.badgeText || "#1 CATEGORY LEADER";
  const keyMetricLabel = opts.keyMetricLabel || "KEY METRIC";

  const W = isMobile ? 840 : 1024;
  const H = isMobile ? 1160 : 640;
  // Render at crisp native resolution with generateMipmaps = false (prevents WebGL trilinear
  // mipmap downsampling from blurring card typography on high-DPI displays).
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const accent = slide.accent || "#fbbf24";
  const w = slide.winner;

  // Deep obsidian-glass card backdrop with radial accent wash
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#101a34");
  bg.addColorStop(0.52, "#080e1f");
  bg.addColorStop(1, "#050914");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glowY = isMobile ? H * 0.24 : H * 0.34;
  const glow = ctx.createRadialGradient(W * 0.5, glowY, 20, W * 0.5, glowY, isMobile ? 420 : 460);
  glow.addColorStop(0, `${accent}34`);
  glow.addColorStop(0.55, `${accent}0c`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural border frame
  ctx.strokeStyle = `${accent}66`;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  if (!isMobile) {
    // ---- DESKTOP LANDSCAPE MONOLITH (1024×640) ----
    const catText = `${String(slide.id).padStart(2, "0")} / ${totalSlides}  ·  ${pickFn(slide.category, lang).toUpperCase()}`;
    ctx.fillStyle = accent;
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(catText.slice(0, 56), W / 2, 74);

    drawLogoOnCanvas(ctx, w.logoId, W / 2, 232, 108, accent);

    ctx.fillStyle = "#ffffff";
    const nameStr = pickFn(w.name, lang);
    ctx.font = `800 ${nameStr.length > 22 ? 50 : 60}px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif`;
    ctx.fillText(nameStr, W / 2, 412);

    ctx.fillStyle = accent;
    ctx.font = "700 32px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    ctx.fillText(pickFn(w.metric, lang), W / 2, 476);

    ctx.strokeStyle = "rgba(148,163,184,0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 524);
    ctx.lineTo(W - 160, 524);
    ctx.stroke();

    const footerLine = `${pickFn(w.org, lang)}  ·  ${w.year}  ·  ${pickFn(w.version, lang)}`;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    ctx.fillText(footerLine.slice(0, 68), W / 2, 566);
  } else {
    // ---- MOBILE UNIFIED PORTRAIT CARD (840×1160) — ZERO DUPLICATION WITH TOP HEADER ----
    // 1. Top #1 Leader Pill Badge
    ctx.font = "800 22px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    const badgeW = Math.min(W - 120, Math.ceil(ctx.measureText(badgeText).width) + 74);
    ctx.fillStyle = `${accent}26`;
    ctx.strokeStyle = `${accent}bb`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect((W - badgeW) / 2, 58, badgeW, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc((W - badgeW) / 2 + 28, 80, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeText, W / 2 + 10, 81);

    // 2. Hero Brand Logo Medallion
    drawLogoOnCanvas(ctx, w.logoId, W / 2, 232, 102, accent);

    // 3. Winner Name (auto-sized for crisp readability)
    const nameStr = pickFn(w.name, lang);
    const nameSize = nameStr.length > 24 ? 44 : nameStr.length > 18 ? 50 : 58;
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${nameSize}px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(nameStr, W / 2, 396);

    // 4. Accent Hero Metric (1–2 wrapped lines max)
    ctx.fillStyle = accent;
    ctx.font = "700 32px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    const metricLines = wrapCanvasText(ctx, pickFn(w.metric, lang), W - 110, 2);
    metricLines.forEach((ml, i) => {
      ctx.fillText(ml, W / 2, 464 + i * 40);
    });
    const afterMetricY = 464 + metricLines.length * 40 + 18;

    // 5. Compact Metadata Chips (Org · Year · Rigor · Openness — concise, zero clutter)
    const chips = [
      pickFn(w.org, lang),
      w.year,
      pickFn(w.rigor, lang),
      pickFn(w.openness, lang),
    ];
    const afterChipsY = drawPillChips(ctx, chips, W / 2, afterMetricY, W - 110, accent);

    // 6. Frosted Succinct Summary Box (dynamically fitted so footer never touches bottom border)
    const summaryText = pickFn(w.summary || w.note, lang);
    const boxX = 56;
    const boxW = W - 112;
    const boxY = Math.max(afterChipsY + 12, 646);
    const boxH = Math.min(254, Math.max(205, H - 178 - boxY));

    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "500 29px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const summaryLines = wrapCanvasText(ctx, summaryText, boxW - 56, 4);
    const lineH = 42;
    const totalTextH = summaryLines.length * lineH;
    const textStartY = boxY + Math.max(20, (boxH - totalTextH) / 2);
    summaryLines.forEach((ln, i) => {
      ctx.fillText(ln, boxX + 28, textStartY + i * lineH);
    });

    // 7. Compact Key Metric Footer Strip
    const kmY = boxY + boxH + 26;
    ctx.fillStyle = "#64748b";
    ctx.font = "800 18px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(keyMetricLabel.toUpperCase(), W / 2, kmY);

    ctx.fillStyle = "#93c5fd";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'PingFang SC', Inter, sans-serif";
    const kmLines = wrapCanvasText(ctx, pickFn(w.keyMetric, lang), W - 110, 2);
    kmLines.forEach((kl, i) => {
      ctx.fillText(kl, W / 2, kmY + 28 + i * 30);
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}
