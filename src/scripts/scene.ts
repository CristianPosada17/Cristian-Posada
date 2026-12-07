/* =====================================================================
   Escena 3D del hero (three.js)
   - Monograma CP extruido: "C" navy lacado, "P" dorado metálico.
   - Red de partículas doradas conectadas ("el sistema") que gira despacio
     y se expande al hacer scroll.
   - Reacciona al mouse y solo renderiza cuando el hero está en pantalla.
   Se carga con import() después del contenido, para no frenar la carga.
   ===================================================================== */

import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import monoSvg from "../assets/monograma.svg?raw";

export interface HeroScene {
  play: () => void;
  setProgress: (p: number) => void;
}

export function mountHeroScene(canvas: HTMLCanvasElement, host: HTMLElement): HeroScene | null {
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

  /* ---------- Monograma ---------- */
  const mono = new THREE.Group();
  const inner = new THREE.Group();
  const data = new SVGLoader().parse(monoSvg);
  data.paths.forEach((path) => {
    const fill = String(path.userData?.style?.fill ?? "").toLowerCase();
    const gold = fill.includes("c8a96b");
    const geo = new THREE.ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth: 90,
      bevelEnabled: true,
      bevelThickness: 14,
      bevelSize: 7,
      bevelSegments: 8,
      curveSegments: 6,
    });
    const mat = gold
      ? new THREE.MeshPhysicalMaterial({ color: 0xc8a96b, metalness: 1, roughness: 0.26, clearcoat: 0.5, clearcoatRoughness: 0.2 })
      : new THREE.MeshPhysicalMaterial({ color: 0x1d4f8c, metalness: 0.45, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06 });
    inner.add(new THREE.Mesh(geo, mat));
  });
  const box = new THREE.Box3().setFromObject(inner);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  inner.position.set(-center.x, -center.y, -center.z);
  const unit = 3.6 / size.x;
  mono.scale.set(unit, -unit, unit); // el eje Y del SVG apunta hacia abajo
  mono.add(inner);

  const rig = new THREE.Group(); // posición en pantalla + parallax
  const spin = new THREE.Group(); // rotación por mouse / entrada
  spin.add(mono);
  rig.add(spin);
  scene.add(rig);

  /* ---------- Red de partículas ---------- */
  const N = small ? 520 : 1300;
  const positions = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 4.5 + Math.pow(Math.random(), 0.6) * 9;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.5;
    positions[i * 3 + 1] = r * Math.cos(ph) * 0.7;
    positions[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 4;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const g = dot.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);

  const pMat = new THREE.PointsMaterial({
    color: 0xd9bf8a,
    size: small ? 0.09 : 0.075,
    map: new THREE.CanvasTexture(dot),
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(pGeo, pMat);

  // Conexiones entre puntos cercanos: la "red" del sistema.
  const linkPos: number[] = [];
  const M = Math.min(N, small ? 220 : 480);
  for (let i = 0; i < M; i++) {
    let links = 0;
    for (let j = i + 1; j < M && links < 3; j++) {
      const dx = positions[i * 3] - positions[j * 3];
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
      if (dx * dx + dy * dy + dz * dz < 3.2) {
        linkPos.push(
          positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
          positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2],
        );
        links++;
      }
    }
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute("position", new THREE.Float32BufferAttribute(linkPos, 3));
  const lMat = new THREE.LineBasicMaterial({
    color: 0xc8a96b,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const network = new THREE.Group();
  network.add(points, new THREE.LineSegments(lGeo, lMat));
  scene.add(network);

  /* ---------- Estado ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let progress = 0;
  let intro = 0; // 0 → 1 durante la entrada
  let introTarget = 0;
  let wide = true;
  let pxUnit = 0.01; // unidades de mundo por píxel (en el plano z = 0)
  let hostW = 1;
  let hostH = 1;

  const layout = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    hostW = w;
    hostH = h;
    pxUnit = (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / Math.max(1, h);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w / h > 1.05;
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

    intro += (introTarget - intro) * Math.min(1, dt * 1.6);
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);

    // Composición: a la derecha en escritorio, arriba al centro en móvil.
    // En móvil se mide en píxeles: un monograma pequeño arriba a la derecha, sin tapar el texto.
    const mW = Math.min(120, hostW * 0.32);
    const baseX = wide ? 2.35 : (hostW / 2 - mW * 0.58) * pxUnit;
    const baseY = wide ? 0.75 : (hostH / 2 - 112) * pxUnit;
    const baseS = wide ? 0.82 : (mW * pxUnit) / 3.6;
    rig.position.set(baseX, baseY + progress * 3.2 + Math.sin(t * 0.9) * 0.08, 0);
    const s = baseS * (0.55 + intro * 0.45) * (1 - progress * 0.25);
    rig.scale.setScalar(s);

    spin.rotation.y = (1 - intro) * -2.4 + Math.sin(t * 0.35) * 0.28 + mouse.x * 0.55 + progress * 1.4;
    spin.rotation.x = Math.sin(t * 0.5) * 0.06 + mouse.y * 0.28 - progress * 0.5;
    spin.rotation.z = Math.sin(t * 0.27) * 0.03;

    network.rotation.y = t * 0.035 + mouse.x * 0.12;
    network.rotation.x = mouse.y * 0.06;
    network.scale.setScalar(1 + progress * 0.9);
    pMat.opacity = 0.9 * intro * (1 - progress * 0.7);
    lMat.opacity = 0.16 * intro * (1 - progress);

    camera.position.x = mouse.x * 0.25;
    camera.position.y = -mouse.y * 0.18;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  // Solo renderiza cuando el hero se ve.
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
