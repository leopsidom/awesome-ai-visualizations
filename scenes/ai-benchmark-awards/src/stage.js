import * as THREE from "three";

// ---- Procedural Studio IBL Environment (crisp metallic specular strips on a dark gallery stage) ----
export function createStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040712);

  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff1cc).multiplyScalar(2.5), side: THREE.DoubleSide })
  );
  topBox.position.set(0, 14, 2);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 18),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0x7dd3fc).multiplyScalar(2.1), side: THREE.DoubleSide })
  );
  leftStrip.position.set(-16, 4, 4);
  leftStrip.lookAt(0, 2, 0);
  envScene.add(leftStrip);

  const rightStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 18),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfbbf24).multiplyScalar(1.9), side: THREE.DoubleSide })
  );
  rightStrip.position.set(16, 5, -3);
  rightStrip.lookAt(0, 2, 0);
  envScene.add(rightStrip);

  const backBand = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 3.5),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xcbd5e1).multiplyScalar(1.4), side: THREE.DoubleSide })
  );
  backBand.position.set(0, 7, -18);
  envScene.add(backBand);

  const envTex = pmrem.fromScene(envScene, 0.035).texture;
  pmrem.dispose();
  return envTex;
}

// ---- Procedural Brushed Obsidian Gallery Floor Texture ----
export function createStageFloorTextures() {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, size * 0.5);
  grad.addColorStop(0.0, "#141d34");
  grad.addColorStop(0.45, "#0b1121");
  grad.addColorStop(0.85, "#060a15");
  grad.addColorStop(1.0, "#040710");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let r = 24; r < size * 0.49; r += 3.5) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 21 === 0 ? "rgba(148, 163, 184, 0.08)" : "rgba(255, 255, 255, 0.02)";
    ctx.lineWidth = r % 21 === 0 ? 1.2 : 0.7;
    ctx.stroke();
  }

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 90);
    ctx.lineTo(cx + Math.cos(a) * (size * 0.48), cy + Math.sin(a) * (size * 0.48));
    ctx.strokeStyle = i % 6 === 0 ? "rgba(251, 191, 36, 0.09)" : "rgba(148, 163, 184, 0.03)";
    ctx.lineWidth = i % 6 === 0 ? 1.4 : 0.8;
    ctx.stroke();
  }

  const colorMap = new THREE.CanvasTexture(c);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const rc = document.createElement("canvas");
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext("2d");
  const rgrad = rctx.createRadialGradient(256, 256, 10, 256, 256, 256);
  rgrad.addColorStop(0.0, "#242424");
  rgrad.addColorStop(0.55, "#3a3a3a");
  rgrad.addColorStop(1.0, "#686868");
  rctx.fillStyle = rgrad;
  rctx.fillRect(0, 0, 512, 512);
  const roughMap = new THREE.CanvasTexture(rc);

  return { colorMap, roughMap };
}

// ---- Custom GLSL Circular Twinkling Celestial Starfield (Zero Square Artifacts!) ----
export function createStarfield(count = 950) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xfff2cc),
    new THREE.Color(0xcbe8ff),
    new THREE.Color(0xe0e7ff),
    new THREE.Color(0xfde68a),
  ];

  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(1 - 1.38 * v);
    const r = 42 + Math.random() * 58;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi) - 6;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    const p = Math.pow(Math.random(), 3.2);
    sizes[i] = 2.6 + p * 11.5;
    phases[i] = Math.random() * Math.PI * 2;
    speeds[i] = 0.7 + Math.random() * 2.2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    },
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      attribute float aSpeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;
      varying float vSize;

      void main() {
        vColor = aColor;
        vTwinkle = 0.58 + 0.42 * sin(uTime * aSpeed + aPhase);
        vSize = aSize;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio * (52.0 / max(-mvPosition.z, 10.0));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vTwinkle;
      varying float vSize;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 42.0);
        float halo = exp(-d * 6.5) * 0.55;

        float glintMask = smoothstep(7.0, 12.0, vSize);
        float spikeX = exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 6.5);
        float spikeY = exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 6.5);
        float spikes = (spikeX + spikeY) * 0.45 * glintMask;

        float alpha = clamp((core + halo + spikes) * vTwinkle, 0.0, 1.0);
        vec3 col = mix(vColor, vec3(1.0), core * 0.72);
        gl_FragColor = vec4(col * (1.0 + core * 0.4), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

// ---- Custom GLSL Floating Circular Stage Bokeh Motes ----
export function createBokehMotes(count = 140, floorY = -2.4) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const gold = new THREE.Color(0xfbbf24);
  const cyan = new THREE.Color(0x7dd3fc);
  const white = new THREE.Color(0xf8fafc);

  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 1.8 + Math.random() * 14.0;
    positions[i * 3] = Math.cos(ang) * rad;
    positions[i * 3 + 1] = floorY + 0.5 + Math.random() * 11.5;
    positions[i * 3 + 2] = Math.sin(ang) * rad;

    const r = Math.random();
    const c = r < 0.48 ? gold : r < 0.82 ? cyan : white;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = 4.0 + Math.random() * 9.0;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uFloorY: { value: floorY },
    },
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uFloorY;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float heightSpan = 12.0;
        float relY = mod((p.y - uFloorY) + uTime * 0.20 + aPhase, heightSpan);
        p.y = uFloorY + 0.4 + relY;
        p.x += sin(uTime * 0.35 + aPhase) * 0.32;
        p.z += cos(uTime * 0.30 + aPhase * 1.3) * 0.32;

        float fadeBottom = smoothstep(0.0, 1.5, relY);
        float fadeTop = 1.0 - smoothstep(heightSpan - 2.4, heightSpan, relY);
        vAlpha = fadeBottom * fadeTop * (0.32 + 0.25 * sin(uTime * 1.1 + aPhase));
        vColor = aColor;

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 5.0));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;
        float disc = smoothstep(0.5, 0.08, d);
        float hot = exp(-d * d * 24.0) * 0.65;
        gl_FragColor = vec4(vColor * (1.0 + hot), (disc * 0.55 + hot * 0.45) * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

// ---- Custom GLSL Soft Volumetric Spotlight Shaft (Zero Hard Edges!) ----
export function createVolumetricBeam(colorHex = 0xfbbf24, topR = 0.85, botR = 3.6, height = 13.0) {
  const geo = new THREE.CylinderGeometry(topR, botR, height, 44, 1, true);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: 0.20 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float edgeFade = pow(abs(dot(vNormal, vViewDir)), 2.2);
        float vFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
        gl_FragColor = vec4(uColor, edgeFade * vFade * uIntensity);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = height * 0.5;
  return mesh;
}
