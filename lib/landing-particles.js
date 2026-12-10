// Landing page WebGL particle scene (Three.js). Reads scroll progress from window.RD.
// Ported from the original single-file site; logic is unchanged.
import * as THREE from 'three';
import { createLife } from './lifecycle';

/** Starts the particle scene. Returns a cleanup function. */
export function initLandingParticles() {
  const life = createLife();
  try { run(life); } catch (err) { console.error('[landing-particles]', err); }
  return life.dispose;
}

function run(life) {
  // Track window listeners and the animation loop so everything is torn down on unmount.
  const addEventListener = (...a) => { window.addEventListener(...a); life.add(() => window.removeEventListener(...a)); };
  const requestAnimationFrame = cb => (life.disposed ? 0 : (life.raf = window.requestAnimationFrame(cb)));


  const canvas = document.getElementById('gl');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  } catch (e) { canvas.remove(); throw e; }
  life.add(() => renderer.dispose());
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 6;

  const COUNT = innerWidth < 820 ? 4500 : 9000;
  const SIZE = 200;   // sampling canvas resolution
  const SPAN = 3.2;   // shape size in world units

  // Deterministic random so shapes look the same every load
  const rng = (seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(7);

  // Draw a shape on a 2D canvas and sample its filled pixels into 3D points
  function sample(draw) {
    const c = document.createElement('canvas'); c.width = c.height = SIZE;
    const ctx = c.getContext('2d');
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    draw(ctx);
    const d = ctx.getImageData(0, 0, SIZE, SIZE).data, px = [];
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (d[(y * SIZE + x) * 4 + 3] > 128) px.push(x, y);
    const out = new Float32Array(COUNT * 3), n = px.length / 2;
    for (let i = 0; i < COUNT; i++) {
      if (!n) { out.set([(rng() - .5) * 4, (rng() - .5) * 4, (rng() - .5) * 2], i * 3); continue; }
      const k = (rng() * n | 0) * 2;
      out[i * 3]     = ((px[k] + rng()) / SIZE - .5) * SPAN;
      out[i * 3 + 1] = -((px[k + 1] + rng()) / SIZE - .5) * SPAN;
      out[i * 3 + 2] = (rng() - .5) * 0.35;
    }
    return out;
  }

  const shapes = [
    // 0 — Rupee sign (hero)
    sample(ctx => { ctx.font = '700 190px "Segoe UI", "Noto Sans", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 100, 108); }),
    // 1 — Barcode (scan)
    sample(ctx => { let x = 26; while (x < 172) { const w = [2, 3, 4, 7][rng() * 4 | 0]; if (rng() > 0.3) ctx.fillRect(x, 40, w, 112); x += w + 3; }
                    ctx.fillRect(26, 160, 146, 4); }),
    // 2 — Receipt (bill)
    sample(ctx => { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(58, 22); ctx.lineTo(142, 22); ctx.lineTo(142, 172);
                    for (let x = 142, up = true; x > 58; x -= 7, up = !up) ctx.lineTo(x - 7, up ? 180 : 172);
                    ctx.closePath(); ctx.stroke();
                    ctx.fillRect(80, 34, 40, 6);
                    for (let y = 54; y < 132; y += 14) { ctx.fillRect(70, y, 26 + rng() * 22, 4); ctx.fillRect(116, y, 16, 4); }
                    ctx.fillRect(70, 146, 62, 7); }),
    // 3 — Rising bar chart (reports)
    sample(ctx => { [38, 60, 50, 88, 118].forEach((h, i) => ctx.fillRect(36 + i * 27, 160 - h, 18, h));
                    ctx.fillRect(28, 163, 148, 4); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
                    ctx.moveTo(40, 96); ctx.lineTo(80, 76); ctx.lineTo(110, 86); ctx.lineTo(166, 28); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(150, 28); ctx.lineTo(168, 26); ctx.lineTo(166, 44); ctx.stroke(); }),
    // 4 — Heart (loyalty)
    sample(ctx => { ctx.beginPath(); ctx.moveTo(100, 166); ctx.bezierCurveTo(26, 118, 16, 62, 58, 44); ctx.bezierCurveTo(80, 35, 96, 48, 100, 60);
                    ctx.bezierCurveTo(104, 48, 120, 35, 142, 44); ctx.bezierCurveTo(184, 62, 174, 118, 100, 166); ctx.fill(); }),
  ];
  // 5 — Ambient dust field (intro start + after the story)
  const dust = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) dust.set([(rng() - .5) * 16, (rng() - .5) * 9, -5 + rng() * 6], i * 3);
  shapes.push(dust);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3));
  shapes.forEach((s, i) => geo.setAttribute('a' + i, new THREE.BufferAttribute(s, 3)));
  const rand = new Float32Array(COUNT), dir = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    rand[i] = rng();
    const th = rng() * Math.PI * 2, ph = Math.acos(2 * rng() - 1), r = 0.5 + rng();
    dir.set([Math.sin(ph) * Math.cos(th) * r, Math.sin(ph) * Math.sin(th) * r, Math.cos(ph) * r], i * 3);
  }
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
  geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));

  const uniforms = {
    uP: { value: 0 }, uIntro: { value: reduce ? 1 : 0 }, uTime: { value: 0 }, uAlpha: { value: 0.9 },
    uSize: { value: innerWidth < 820 ? 15 : 18 }, uPR: { value: renderer.getPixelRatio() },
    uC1: { value: new THREE.Color('#ff6b2c') }, uC2: { value: new THREE.Color('#ffc24b') }, uC3: { value: new THREE.Color('#36e2a0') },
  };

  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 a0; attribute vec3 a1; attribute vec3 a2; attribute vec3 a3; attribute vec3 a4; attribute vec3 a5;
      attribute float aRand; attribute vec3 aDir;
      uniform float uP, uIntro, uTime, uSize, uPR;
      varying float vRand; varying float vMove;
      float ease(float t){ return t * t * (3.0 - 2.0 * t); }
      float seg(float p, float i){ return ease(clamp((p - i) * 1.4 - aRand * 0.4, 0.0, 1.0)); }
      void main(){
        float ti = ease(clamp(uIntro * 1.4 - aRand * 0.4, 0.0, 1.0));
        vec3 pos = mix(a5, a0, ti);
        float t1 = seg(uP, 0.0), t2 = seg(uP, 1.0), t3 = seg(uP, 2.0), t4 = seg(uP, 3.0), t5 = seg(uP, 4.0);
        pos = mix(pos, a1, t1); pos = mix(pos, a2, t2); pos = mix(pos, a3, t3); pos = mix(pos, a4, t4); pos = mix(pos, a5, t5);
        const float PI = 3.14159265;
        float move = sin(ti * PI) + sin(t1 * PI) + sin(t2 * PI) + sin(t3 * PI) + sin(t4 * PI) + sin(t5 * PI);
        pos += aDir * move * 0.7;
        pos += vec3(sin(uTime * 0.7 + aRand * 40.0), cos(uTime * 0.6 + aRand * 30.0), sin(uTime * 0.5 + aRand * 20.0)) * 0.018;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * (0.45 + aRand) * (1.0 + move * 0.5) / -mv.z;
        vRand = aRand; vMove = move;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uC1, uC2, uC3; uniform float uAlpha;
      varying float vRand; varying float vMove;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.0, d);
        vec3 col = vRand > 0.93 ? uC3 : mix(uC1, uC2, vRand / 0.93);
        col = mix(col, vec3(1.0), clamp(vMove * 0.25, 0.0, 0.45));
        gl_FragColor = vec4(col, a * uAlpha * 0.85);
      }`,
  });

  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  let baseX = 0, baseY = 0;
  function layout() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visW = visH * camera.aspect;
    const mobile = w < 820;
    baseX = mobile ? 0 : visW * 0.22;
    baseY = mobile ? visH * 0.2 : 0;
    group.scale.setScalar(mobile ? Math.min(1, visW / 3.8) : 1);
  }
  layout();
  addEventListener('resize', layout);

  let mx = 0, my = 0, rx = 0, ry = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });

  const clock = new THREE.Clock();
  function tick() {
    const t = clock.getElapsedTime();
    const RD = window.RD || { p: 0, alpha: 0.9 };
    if (!reduce) uniforms.uIntro.value = Math.min(Math.max((t - 0.2) / 2.4, 0), 1);
    uniforms.uP.value += (RD.p - uniforms.uP.value) * (reduce ? 1 : 0.09);
    uniforms.uAlpha.value += (RD.alpha - uniforms.uAlpha.value) * 0.08;
    uniforms.uTime.value = t;
    const k = Math.min(Math.max(uniforms.uP.value - 4, 0), 1);
    group.position.x = baseX * (1 - k);
    group.position.y = baseY * (1 - k);
    rx += (my * 0.2 - rx) * 0.05; ry += (mx * 0.35 - ry) * 0.05;
    group.rotation.x = rx;
    group.rotation.y = ry + (reduce ? 0 : Math.sin(t * 0.25) * 0.15);
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
}
