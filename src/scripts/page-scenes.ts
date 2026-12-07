/* =====================================================================
   Escenas 3D de las páginas internas (three.js)
   Cada página tiene su propia pieza, ligada a lo que cuenta:
     panels  Servicios  capas de un sitio que se separan en el espacio
     globe   Sobre mí   globo de puntos con arcos desde Durango a MX y EE. UU.
     wave    Blog       mar de partículas que ondula como datos
     rings   Contacto   anillos de señal alrededor de un núcleo dorado
   Todas comparten el mismo armazón: entrada (play), scroll (setProgress),
   reacción al mouse y render solo cuando el hero está en pantalla.
   ===================================================================== */

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { HeroScene } from "./scene";

export type PageSceneKind = "panels" | "globe" | "wave" | "rings";

interface Frame {
  t: number;
  dt: number;
  intro: number; // 0 → 1 durante la entrada
  progress: number; // 0 → 1 mientras el hero sale por arriba
  mouse: { x: number; y: number };
  wide: boolean;
}

interface Piece {
  /** Grupo que se coloca a la derecha (escritorio) o arriba a la derecha (móvil). */
  object: THREE.Object3D;
  /** Ancho aproximado de la pieza en unidades de mundo, para escalarla en móvil. */
  width: number;
  /** Si ocupa todo el fondo, no se recoloca. */
  fullBleed?: boolean;
  /** Escala en escritorio (por defecto 0.95). */
  scale?: number;
  /** Posición horizontal en escritorio (por defecto 2.7). */
  x?: number;
  update: (f: Frame) => void;
}

const GOLD = 0xc8a96b;
const GOLD_LIGHT = 0xe9d6a8;
const NAVY = 0x123b6d;

/* ---------------------------------------------------------------- Utilidades */

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.5)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const additive = (color: number, opacity: number) =>
  new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* Polvo dorado de ambiente que rodea cada pieza. */
function dust(count: number, spread: number, tex: THREE.Texture) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread * 1.6;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread - 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd9bf8a,
    size: 0.05,
    map: tex,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return { points: new THREE.Points(geo, mat), mat };
}

/* ---------------------------------------------------------------- Servicios: capas */

function buildPanels(tex: THREE.Texture): Piece {
  const root = new THREE.Group();
  const stack = new THREE.Group();
  stack.rotation.set(-0.55, 0.62, 0.12);
  root.add(stack);

  const W = 3.2;
  const H = 2.05;
  const panelGeo = new THREE.ExtrudeGeometry(roundedRect(W, H, 0.16), { depth: 0.05, bevelEnabled: false, curveSegments: 8 });
  panelGeo.translate(0, 0, -0.025);
  const edgeGeo = new THREE.EdgesGeometry(panelGeo, 30);

  const barGeo = new THREE.BoxGeometry(1, 1, 0.02);
  const goldMat = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.3, emissive: GOLD, emissiveIntensity: 0.15 });
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xf7f6f2, transparent: true, opacity: 0.22 });

  const panels: { group: THREE.Group; mat: THREE.MeshPhysicalMaterial; edge: THREE.LineBasicMaterial; base: number }[] = [];

  // De atrás hacia adelante: infraestructura → contenido → SEO → interfaz.
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    const mat = new THREE.MeshPhysicalMaterial({
      color: i === 3 ? 0x1d4f8c : NAVY,
      metalness: 0.2,
      roughness: 0.25,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.55 + i * 0.1,
    });
    g.add(new THREE.Mesh(panelGeo, mat));
    const edge = additive(GOLD, 0.5);
    g.add(new THREE.LineSegments(edgeGeo, edge));

    const add = (x: number, y: number, w: number, h: number, m: THREE.Material) => {
      const b = new THREE.Mesh(barGeo, m);
      b.position.set(x, y, 0.04);
      b.scale.set(w, h, 1);
      g.add(b);
    };
    // Cada capa lleva su "interfaz": barra de navegación, titulares, líneas y un botón dorado.
    add(0, H / 2 - 0.2, W - 0.3, 0.06, lightMat);
    add(-W / 2 + 0.25, H / 2 - 0.2, 0.1, 0.1, goldMat);
    if (i % 2 === 0) {
      add(-0.55, 0.25, 1.6, 0.16, lightMat);
      add(-0.75, 0.0, 1.2, 0.06, lightMat);
      add(-0.85, -0.14, 1.0, 0.06, lightMat);
      add(-0.95, -0.5, 0.8, 0.2, goldMat);
      add(0.95, -0.05, 0.9, 0.9, lightMat);
    } else {
      for (let k = 0; k < 3; k++) {
        add(-0.95 + k * 0.95, -0.05, 0.8, 0.95, lightMat);
        add(-0.95 + k * 0.95, -0.66, 0.5, 0.06, goldMat);
      }
    }
    stack.add(g);
    panels.push({ group: g, mat, edge, base: (i - 1.5) * 0.55 });
  }

  const d = dust(260, 7, tex);
  root.add(d.points);

  return {
    object: root,
    width: 4.2,
    scale: 0.78,
    update: ({ t, intro, progress, mouse }) => {
      // Las capas salen del mismo plano y se separan; con el scroll se abren aún más.
      const spread = intro * (1 + progress * 1.6);
      panels.forEach((p, i) => {
        p.group.position.z = p.base * spread * 1.6;
        p.group.position.y = Math.sin(t * 0.8 + i * 0.9) * 0.05 + (i - 1.5) * 0.1 * spread;
        p.mat.opacity = (0.45 + i * 0.12) * intro;
        p.edge.opacity = 0.55 * intro;
      });
      stack.rotation.y = 0.62 + (1 - intro) * -1.2 + mouse.x * 0.35 + Math.sin(t * 0.3) * 0.08;
      stack.rotation.x = -0.55 + mouse.y * 0.2 + progress * 0.3;
      d.points.rotation.y = t * 0.03;
      d.mat.opacity = 0.7 * intro;
    },
  };
}

/* ---------------------------------------------------------------- Sobre mí: globo */

const toVec = (lat: number, lon: number, r: number) => {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
};

function buildGlobe(tex: THREE.Texture): Piece {
  const R = 1.7;
  const root = new THREE.Group();
  const globe = new THREE.Group();
  root.add(globe);

  // Núcleo oscuro y mate: tapa los puntos de la cara trasera sin reflejos que los apaguen.
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.985, 48, 32),
    // Opaco: se pinta antes y escribe profundidad, así los puntos del frente quedan encima.
    new THREE.MeshBasicMaterial({ color: 0x0c2446 }),
  );
  globe.add(core);

  // Atmósfera: halo azul detrás del globo.
  const atmo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, color: 0x3f74b8, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  atmo.scale.setScalar(R * 3.4);
  atmo.position.z = -0.5;
  root.add(atmo);

  // Esfera de Fibonacci: puntos repartidos de forma uniforme.
  const N = 2200;
  const pos = new Float32Array(N * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pos[i * 3] = Math.cos(th) * rad * R;
    pos[i * 3 + 1] = y * R;
    pos[i * 3 + 2] = Math.sin(th) * rad * R;
  }
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dMat = new THREE.PointsMaterial({ color: 0xf0d9a6, size: 0.075, map: tex, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending });
  globe.add(new THREE.Points(dGeo, dMat));

  // Ecuador y meridiano como anillos finos.
  const ringMat = additive(GOLD, 0.18);
  const ringGeo = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * R * 1.002, 0, Math.sin(a) * R * 1.002);
    }),
  );
  const eq = new THREE.Line(ringGeo, ringMat);
  const mer = new THREE.Line(ringGeo, ringMat);
  mer.rotation.z = Math.PI / 2;
  globe.add(eq, mer);

  // Arcos: de Durango a las ciudades donde están (o estarán) los clientes.
  const home = { lat: 24.02, lon: -104.65 };
  const cities = [
    { lat: 19.43, lon: -99.13 }, // CDMX
    { lat: 25.67, lon: -100.31 }, // Monterrey
    { lat: 20.67, lon: -103.35 }, // Guadalajara
    { lat: 34.05, lon: -118.24 }, // Los Ángeles
    { lat: 29.76, lon: -95.37 }, // Houston
    { lat: 41.88, lon: -87.63 }, // Chicago
    { lat: 39.1, lon: -84.51 }, // Cincinnati
    { lat: 40.71, lon: -74.0 }, // Nueva York
  ];
  const start = toVec(home.lat, home.lon, R);
  const markerGeo = new THREE.SphereGeometry(0.03, 12, 8);
  const markerMat = new THREE.MeshBasicMaterial({ color: GOLD_LIGHT });
  const homeMarker = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: GOLD_LIGHT }));
  homeMarker.position.copy(start);
  globe.add(homeMarker);

  // Onda que late sobre Durango.
  const pulseMat = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  const pulse = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.065, 40), pulseMat);
  pulse.position.copy(start.clone().multiplyScalar(1.004));
  pulse.lookAt(start.clone().multiplyScalar(2));
  globe.add(pulse);

  const arcs = cities.map((c, i) => {
    const end = toVec(c.lat, c.lon, R);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const lift = R + start.distanceTo(end) * 0.8;
    mid.setLength(lift);
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(64);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    geo.setDrawRange(0, 0);
    const mat = additive(GOLD, 0.75);
    const line = new THREE.Line(geo, mat);
    const marker = new THREE.Mesh(markerGeo, markerMat);
    marker.position.copy(end);
    marker.scale.setScalar(0);
    const spark = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    globe.add(line, marker, spark);
    return { curve, geo, mat, marker, spark, delay: 0.25 + i * 0.12, speed: 0.22 + (i % 3) * 0.05 };
  });

  const d = dust(220, 7, tex);
  root.add(d.points);

  // Las Américas de frente y el norte un poco hacia la cámara.
  const baseY = THREE.MathUtils.degToRad(100);

  return {
    object: root,
    width: 3.8,
    scale: 0.9,
    x: 2.45,
    update: ({ t, intro, progress, mouse }) => {
      globe.rotation.y = baseY + Math.sin(t * 0.18) * 0.22 + mouse.x * 0.18 + (1 - intro) * 1.6 + progress * 0.8;
      globe.rotation.x = 0.42 + mouse.y * 0.15;
      dMat.opacity = 0.8 * intro;
      ringMat.opacity = 0.18 * intro;
      globe.scale.setScalar(0.7 + intro * 0.3);
      (atmo.material as THREE.SpriteMaterial).opacity = 0.5 * intro;

      const s = (t * 0.7) % 1;
      pulse.scale.setScalar(1 + s * 5);
      pulseMat.opacity = 0.6 * (1 - s) * intro;

      arcs.forEach((a) => {
        // Cada arco se dibuja hacia su ciudad, y una chispa lo recorre en bucle.
        const grow = THREE.MathUtils.clamp((intro - a.delay) / 0.45, 0, 1);
        a.geo.setDrawRange(0, Math.floor(65 * grow));
        a.marker.scale.setScalar(grow >= 1 ? 1 : 0);
        const k = (t * a.speed + a.delay) % 1;
        a.spark.visible = grow >= 1;
        a.spark.position.copy(a.curve.getPoint(k));
        a.mat.opacity = 0.75 * (1 - progress * 0.6);
      });
      d.points.rotation.y = -t * 0.025;
      d.mat.opacity = 0.6 * intro;
    },
  };
}

/* ---------------------------------------------------------------- Blog: mar de datos */

function buildWave(tex: THREE.Texture, small: boolean): Piece {
  const root = new THREE.Group();
  const COLS = small ? 60 : 110;
  const ROWS = small ? 44 : 70;
  const SX = 16;
  const SZ = 11;
  const count = COLS * ROWS;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const gold = new THREE.Color(0xe2c78f);
  const blue = new THREE.Color(0x5b8fd6);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      pos[i * 3] = (c / (COLS - 1) - 0.5) * SX;
      pos[i * 3 + 2] = (r / (ROWS - 1) - 0.5) * SZ;
      // Dorado al frente, azul al fondo: profundidad.
      const k = r / (ROWS - 1);
      const mix = blue.clone().lerp(gold, Math.pow(k, 1.4));
      col[i * 3] = mix.r;
      col[i * 3 + 1] = mix.g;
      col[i * 3 + 2] = mix.b;
    }
  }
  const geo = new THREE.BufferGeometry();
  const attr = new THREE.BufferAttribute(pos, 3);
  attr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("position", attr);
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: small ? 0.11 : 0.095,
    map: tex,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);

  // Algunas filas se unen con líneas: la malla de los datos.
  const idx: number[] = [];
  for (let r = 0; r < ROWS; r += 5) {
    for (let c = 0; c < COLS - 1; c++) idx.push(r * COLS + c, r * COLS + c + 1);
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute("position", attr);
  lGeo.setAttribute("color", geo.getAttribute("color"));
  lGeo.setIndex(idx);
  const lMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending });
  const lines = new THREE.LineSegments(lGeo, lMat);

  const field = new THREE.Group();
  field.add(points, lines);
  field.rotation.x = 0.38;
  field.position.set(0, -1.1, -1.2);
  root.add(field);

  return {
    object: root,
    width: SX,
    fullBleed: true,
    update: ({ t, intro, progress, mouse }) => {
      const amp = (0.38 + progress * 0.5) * intro;
      for (let i = 0; i < count; i++) {
        const x = pos[i * 3];
        const z = pos[i * 3 + 2];
        pos[i * 3 + 1] =
          (Math.sin(x * 0.55 + t * 0.9) * 0.6 +
            Math.sin(z * 0.8 + t * 0.7) * 0.5 +
            Math.sin((x + z) * 0.35 - t * 0.5) * 0.7) *
          amp;
      }
      attr.needsUpdate = true;
      field.rotation.y = mouse.x * 0.12;
      field.rotation.x = 0.38 + mouse.y * 0.06 + progress * 0.2;
      field.position.y = -1.1 + (1 - intro) * -1.5;
      mat.opacity = 0.95 * intro;
      lMat.opacity = 0.32 * intro;
    },
  };
}

/* ---------------------------------------------------------------- Contacto: señal */

function buildRings(tex: THREE.Texture): Piece {
  const root = new THREE.Group();
  const gyro = new THREE.Group();
  root.add(gyro);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.48, 4),
    new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.2, clearcoat: 1, emissive: 0x6b5126, emissiveIntensity: 0.6 }),
  );
  gyro.add(core);

  // Halo del núcleo.
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xe2c78f, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(2.6);
  gyro.add(halo);

  const ringMat = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.28, clearcoat: 0.6 });
  const blueMat = new THREE.MeshPhysicalMaterial({ color: 0x1d4f8c, metalness: 0.5, roughness: 0.2, clearcoat: 1 });
  const rings = [
    { r: 1.05, tube: 0.022, mat: ringMat, tilt: [1.2, 0.2, 0], speed: 0.5 },
    { r: 1.45, tube: 0.03, mat: blueMat, tilt: [0.3, 1.1, 0.2], speed: -0.35 },
    { r: 1.85, tube: 0.018, mat: ringMat, tilt: [-0.6, 0.4, 0.9], speed: 0.25 },
  ].map((cfg) => {
    const holder = new THREE.Group();
    holder.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
    const spin = new THREE.Group();
    spin.add(new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 160), cfg.mat));
    // Un "mensaje" orbitando sobre cada anillo.
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: GOLD_LIGHT }));
    sat.position.x = cfg.r;
    const satGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: GOLD_LIGHT, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    satGlow.scale.setScalar(0.45);
    sat.add(satGlow);
    spin.add(sat);
    holder.add(spin);
    gyro.add(holder);
    return { spin, speed: cfg.speed };
  });

  // Ondas que salen del núcleo hacia la cámara: la señal.
  const waveGeo = new THREE.RingGeometry(0.98, 1, 96);
  const waves = Array.from({ length: 3 }, (_, i) => {
    const m = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(waveGeo, m);
    root.add(mesh);
    return { mesh, m, offset: i / 3 };
  });

  const d = dust(240, 7, tex);
  root.add(d.points);

  return {
    object: root,
    width: 4.0,
    update: ({ t, dt, intro, progress, mouse }) => {
      rings.forEach((r) => (r.spin.rotation.z += r.speed * dt * (1 + progress * 2)));
      gyro.rotation.y = mouse.x * 0.4 + Math.sin(t * 0.25) * 0.15;
      gyro.rotation.x = mouse.y * 0.25;
      gyro.scale.setScalar(0.4 + intro * 0.6);
      const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 2.4)), 8) * 0.08;
      core.scale.setScalar(beat);
      (halo.material as THREE.SpriteMaterial).opacity = 0.45 * intro * beat;

      waves.forEach((w) => {
        const k = (t * 0.32 + w.offset) % 1;
        w.mesh.scale.setScalar(0.6 + k * 2.6);
        w.m.opacity = 0.45 * (1 - k) * intro * (1 - progress);
      });
      d.points.rotation.y = t * 0.03;
      d.mat.opacity = 0.6 * intro;
    },
  };
}

/* ---------------------------------------------------------------- Armazón común */

export function mountPageScene(canvas: HTMLCanvasElement, host: HTMLElement, kind: PageSceneKind): HeroScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }

  const small = window.matchMedia("(max-width: 767px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffe7c2, 2.2);
  key.position.set(4, 5, 6);
  const rim = new THREE.DirectionalLight(0x6f9ad6, 2.4);
  rim.position.set(-6, -2, -4);
  scene.add(key, rim, new THREE.AmbientLight(0x0b1f3a, 0.6));

  const tex = dotTexture();
  const piece =
    kind === "panels" ? buildPanels(tex) : kind === "globe" ? buildGlobe(tex) : kind === "wave" ? buildWave(tex, small) : buildRings(tex);

  const rig = new THREE.Group();
  rig.add(piece.object);
  scene.add(rig);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let progress = 0;
  let intro = 0;
  let introTarget = 0;
  let wide = true;
  let pxUnit = 0.01;
  let hostW = 1;
  let hostH = 1;

  const layout = () => {
    hostW = host.clientWidth;
    hostH = host.clientHeight;
    pxUnit = (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / Math.max(1, hostH);
    renderer.setSize(hostW, hostH, false);
    camera.aspect = hostW / hostH;
    camera.updateProjectionMatrix();
    wide = hostW / hostH > 1.05;
  };
  layout();
  new ResizeObserver(layout).observe(host);

  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );

  const clock = new THREE.Clock();
  const tick = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    intro += (introTarget - intro) * Math.min(1, dt * 1.4);
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);

    if (piece.fullBleed) {
      rig.position.set(0, progress * 1.5, 0);
      rig.scale.setScalar(1);
    } else if (wide) {
      // Escritorio: la pieza vive a la derecha, el texto a la izquierda.
      rig.position.set(piece.x ?? 2.7, 0.45 + progress * 2.6 + Math.sin(t * 0.8) * 0.06, 0);
      rig.scale.setScalar((piece.scale ?? 0.95) * (1 - progress * 0.2));
    } else {
      // Móvil: pieza pequeña arriba a la derecha, medida en píxeles para no tapar el texto.
      const mW = Math.min(170, hostW * 0.44);
      rig.position.set((hostW / 2 - mW * 0.55) * pxUnit, (hostH / 2 - 180) * pxUnit + progress * 2, 0);
      rig.scale.setScalar((mW * pxUnit) / piece.width);
    }

    piece.update({ t, dt, intro, progress, mouse, wide });

    camera.position.x = mouse.x * 0.25;
    camera.position.y = -mouse.y * 0.18;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? tick : null);
    if (entry.isIntersecting) clock.getDelta();
  }).observe(host);

  return {
    play: () => {
      introTarget = 1;
    },
    setProgress: (p: number) => {
      progress = p;
    },
  };
}
