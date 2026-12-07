/* =====================================================================
   CRISTIAN POSADA — Motion system
   Scroll con inercia (Lenis) + coreografía con GSAP / ScrollTrigger.

   Atributos que entiende este módulo:
     [data-intro]            telón de entrada (solo primera visita de la sesión)
     [data-hero]             elementos del hero que entran en secuencia
     [data-hero-media]       marco que se revela como cortina
     [data-hero-zoom]        capa interna que hace "dolly out" al entrar
     [data-hero-copy]        columna que se despide al hacer scroll
     [data-split]            titulares que emergen línea por línea
     [data-split="hero"]     ...dentro de la secuencia de entrada
     [data-scrub-words]      texto que se ilumina palabra por palabra con el scroll
     [data-img-reveal]       imagen con revelado de cortina + zoom
     [data-zoom-in]          bloque que se acerca a cámara al entrar
     [data-draw]             filete que se dibuja con el scroll
     [data-parallax="0.2"]   desplazamiento relativo al scroll
     [data-magnetic]         botón con atracción magnética (también .btn--primary/.btn--gold)
     [data-cursor-label]     texto que muestra el cursor al pasar encima
     [data-hero-canvas]      escena 3D del hero (three.js, carga diferida); vacío = monograma
                             de la portada, "panels" | "globe" | "wave" | "rings" = páginas internas
     [data-pulses]           pulsos de luz que recorren la retícula de fondo
     [data-manifesto]        bloque que se queda fijo mientras se ilumina el manifiesto
     [data-hscroll]          sección fija que recorre su [data-hscroll-track] en horizontal
     [data-tilt-in]          pieza que se endereza en 3D al entrar (y su imagen hace parallax)
     [data-step]             paso que enciende su [data-step-dot] al cruzar la pantalla
     [data-ghost]            palabra gigante del hero que se desliza con el scroll
     [data-stack]            capítulos apilados: cada [data-stack-item] se hunde cuando llega el siguiente
     main > section[data-theme] cambia el tono del fondo y del header al pasar
   ===================================================================== */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { mountPulses } from "./pulses";
import type { HeroScene } from "./scene";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const EASE = "expo.out";

const $ = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) =>
  Array.from(scope.querySelectorAll<T>(sel));

const desktop = () => window.matchMedia("(min-width: 1024px)").matches;

let heroScene: HeroScene | null = null;
let heroPlayed = false;

const safe = (fn: () => void) => {
  try {
    fn();
  } catch (err) {
    console.error("[motion]", err);
  }
};

boot().catch((err) => console.error("[motion]", err));

async function boot() {
  const lenis = initLenis();
  safe(initPulses);
  document.querySelectorAll("[data-to-top]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      lenis.scrollTo(0, { duration: 1.6 });
    }),
  );
  loadHeroScene();

  // Las líneas se calculan con la tipografía final para no partir mal los titulares.
  await Promise.race([
    document.fonts?.ready ?? Promise.resolve(),
    new Promise((r) => setTimeout(r, 1200)),
  ]);

  // Primero lo que fija secciones (pin): cambia las posiciones de todo lo que viene después.
  [initScrubWords, initHScroll, initStacks, initScrollProgress, initHeader, initSplits, initImageReveals, initZoomIns, initTiltIns, initDraws, initSteps, initParallax, initMarqueeVelocity, initTones, initAutoRefresh].forEach(safe);
  if (fine) [initCursor, initMagnetic, initSpotlight].forEach(safe);
  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  await playIntro(lenis);
  playHero();
}

/* ---------------------------------------------------------------- Lenis */

function initLenis() {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    anchors: { offset: -96 },
    autoRaf: false,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis: Lenis }).__lenis = lenis;
  return lenis;
}

/* ---------------------------------------------------------------- Intro */

function playIntro(lenis: Lenis): Promise<void> {
  const intro = document.querySelector<HTMLElement>("[data-intro]");
  if (!intro || !root.classList.contains("is-intro")) {
    intro?.remove();
    return Promise.resolve();
  }

  lenis.stop();
  try {
    sessionStorage.setItem("cp-intro", "1");
  } catch (e) {}

  const count = intro.querySelector<HTMLElement>("[data-intro-count]");
  const counter = { v: 0 };

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: EASE },
      onComplete: () => {
        root.classList.remove("is-intro");
        intro.remove();
        lenis.start();
      },
    });

    // El monograma se dibuja con un trazo dorado y luego se rellena: C hueso, P dorada.
    const mark = intro.querySelector<SVGSVGElement>(".intro__mark");
    const paths = mark ? $<SVGPathElement>("path", mark) : [];
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    const D = 1.7; // duración del dibujo

    tl.set(mark, { autoAlpha: 1 }, 0)
      .fromTo(mark, { scale: 0.9 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
      .to(paths, { strokeDashoffset: 0, duration: D, stagger: 0.22, ease: "power2.inOut" }, 0.1)
      .to(paths[0] ?? {}, { fill: "#f7f6f2", duration: 0.7, ease: "power2.out" }, D - 0.05)
      .to(paths[1] ?? {}, { fill: "#c8a96b", duration: 0.7, ease: "power2.out" }, D + 0.1)
      .to(paths, { strokeOpacity: 0, duration: 0.6 }, D + 0.35)
      .to($(".intro__meta > *", intro), { autoAlpha: 1, yPercent: 0, stagger: 0.08, duration: 0.9 }, 0.2)
      .to(intro.querySelector(".intro__bar span"), { scaleX: 1, duration: D + 0.45, ease: "power2.inOut" }, 0.1)
      .to(
        counter,
        {
          v: 100,
          duration: D + 0.45,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count) count.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0.1,
      )
      .to(intro.querySelector(".intro__inner"), { yPercent: -18, autoAlpha: 0, duration: 0.55, ease: "power3.in" }, D + 0.75)
      .to(intro.querySelector(".intro__panel--navy"), { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, D + 1.0)
      .to(intro.querySelector(".intro__panel--gold"), { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, D + 1.1)
      .add(() => resolve(), D + 1.35);
  });
}

/* ---------------------------------------------------------------- Hero */

function playHero() {
  heroPlayed = true;
  heroScene?.play();
  const tl = gsap.timeline({ defaults: { ease: EASE } });

  $("[data-split='hero']").forEach((el) => {
    const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
    gsap.set(el, { visibility: "visible" });
    tl.from(split.lines, { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0);
  });

  const items = $("[data-hero]");
  if (items.length) {
    tl.fromTo(
      items,
      { autoAlpha: 0, y: 34 },
      { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.07 },
      0.2,
    );
  }

  const media = document.querySelector("[data-hero-media]");
  if (media) {
    tl.to(media, { clipPath: "inset(0% 0% 0% 0% round 1.75rem)", duration: 1.7, ease: "expo.inOut" }, 0.05);
    const zoom = media.querySelector("[data-hero-zoom]");
    if (zoom) tl.from(zoom, { scale: 1.35, duration: 2.4, ease: "expo.out" }, 0.25);
  }

  // Despedida del hero con el scroll: la copia sube y se apaga, el retrato se desliza.
  const section = document.querySelector("[data-hero-section]");
  if (section) {
    const st = { trigger: section, start: "top top", end: "bottom top", scrub: true };
    ScrollTrigger.create({ ...st, scrub: false, onUpdate: (self) => heroScene?.setProgress(self.progress) });
    const ghost = section.querySelector("[data-ghost]");
    if (ghost) {
      tl.from(ghost, { xPercent: 12, autoAlpha: 0, duration: 2.2, ease: "expo.out" }, 0.1);
      gsap.to(ghost, { xPercent: -22, ease: "none", scrollTrigger: st });
    }
    const copy = section.querySelector("[data-hero-copy]");
    if (copy) gsap.to(copy, { yPercent: -14, autoAlpha: 0.15, ease: "none", scrollTrigger: st });
    const img = section.querySelector("[data-hero-media] img");
    if (img) {
      gsap.set(img, { scale: 1.12 });
      gsap.to(img, { yPercent: 9, ease: "none", scrollTrigger: st });
    }
  }
}

/* ---------------------------------------------------------------- Titulares */

function initSplits() {
  $("[data-split]:not([data-split='hero'])").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.1,
          ease: EASE,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  });
}

function initScrubWords() {
  $("[data-scrub-words]").forEach((el) => {
    SplitText.create(el, {
      type: "words",
      wordsClass: "scrub-word",
      autoSplit: true,
      onSplit(self) {
        // En escritorio el manifiesto se queda fijo mientras se enciende palabra por palabra.
        const pin = desktop() ? el.closest<HTMLElement>("[data-manifesto]") : null;
        return gsap.fromTo(
          self.words,
          { opacity: 0.13 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: pin
              ? { trigger: pin, start: "center center", end: "+=130%", pin: true, scrub: 0.6 }
              : { trigger: el, start: "top 80%", end: "bottom 40%", scrub: 0.6 },
          },
        );
      },
    });
  });
}

/* ---------------------------------------------------------------- Bloques */

function initImageReveals() {
  $("[data-img-reveal]").forEach((el) => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
    tl.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" });
    if (img) tl.from(img, { scale: 1.3, duration: 2.2, ease: EASE }, 0.1);
  });
}

function initZoomIns() {
  $("[data-zoom-in]").forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 0.92, autoAlpha: 0.2, y: 60 },
      {
        scale: 1,
        autoAlpha: 1,
        y: 0,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: 0.8 },
      },
    );
  });
}

function initDraws() {
  $("[data-draw]").forEach((el) => {
    gsap.to(el, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: el.parentElement ?? el, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
    });
  });
}

function initParallax() {
  // Las auroras flotan a otra velocidad que el contenido: sensación de profundidad.
  $(".aurora").forEach((el) => {
    if (!el.hasAttribute("data-parallax")) el.setAttribute("data-parallax", "0.35");
  });
  $("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || "0.2");
    gsap.fromTo(
      el,
      { y: () => -speed * 120 },
      {
        y: () => speed * 120,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}

function initHScroll() {
  // Los servicios como capítulos: la sección se fija y el carril corre en horizontal.
  gsap.matchMedia().add("(min-width: 1024px)", () => {
    $("[data-hscroll]").forEach((pin) => {
      const track = pin.querySelector<HTMLElement>("[data-hscroll-track]");
      const viewport = track?.parentElement;
      if (!track || !viewport) return;
      const dist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Cada capítulo gira hacia cámara al entrar por la derecha.
      gsap.set(track, { perspective: 1600 });
      $(".svc__panel", track).forEach((panel) => {
        gsap.fromTo(
          panel,
          { rotateY: -24, scale: 0.88, autoAlpha: 0.35, transformOrigin: "0% 50%" },
          {
            rotateY: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 100%", end: "left 55%", scrub: true },
          },
        );
      });
    });
  });
}

function initStacks() {
  // Las tarjetas son sticky (CSS); aquí la anterior se hunde un poco cuando la tapa la siguiente.
  $("[data-stack]").forEach((stack) => {
    const items = $("[data-stack-item]", stack);
    items.forEach((item, i) => {
      const next = items[i + 1];
      if (!next) return;
      gsap.to(item, {
        scale: 0.94,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
      });
    });
  });
}

function initTiltIns() {
  $("[data-tilt-in]").forEach((el) => {
    gsap.fromTo(
      el,
      { rotateX: 24, y: 90, scale: 0.94, transformPerspective: 1600, transformOrigin: "50% 100%" },
      {
        rotateX: 0,
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: 0.8 },
      },
    );
    const img = el.querySelector("img");
    if (img) {
      gsap.fromTo(
        img,
        { yPercent: -7, scale: 1.16 },
        { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }
  });
}

function initSteps() {
  $("[data-step]").forEach((step) => {
    const dot = step.querySelector("[data-step-dot]");
    if (!dot) return;
    ScrollTrigger.create({
      trigger: step,
      start: "top 72%",
      onToggle: (self) => dot.classList.toggle("is-lit", self.isActive),
      end: "max",
    });
  });
}

/* Tonos: la pantalla entera cambia de tono con la sección activa (fondo y textos a la vez,
   así nunca queda texto oscuro sobre navy). data-tone="dark" pide navy; los heros
   (data-theme="dark") son navy siempre. El header toma el tono de lo que tiene debajo. */
function initTones() {
  const sections = $("main > section, main > article > section");
  const header = document.querySelector<HTMLElement>("#siteHeader");
  const body = document.body;
  const toneTriggers: ScrollTrigger[] = [];

  sections.forEach((sec) => {
    const theme = sec.dataset.theme || sec.dataset.tone;
    const st = ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onToggle(self) {
        if (!self.isActive) return;
        if (theme === "dark") body.dataset.theme = "dark";
        else delete body.dataset.theme;
      },
    });
    toneTriggers.push(st);
    if (header) {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 48px",
        end: "bottom 48px",
        onToggle(self) {
          if (!self.isActive) return;
          // Sobre un hero va en navy; en lo demás sigue el tono de la pantalla (el del body).
          if (sec.dataset.theme) header.setAttribute("data-theme", sec.dataset.theme);
          else header.removeAttribute("data-theme");
        },
      });
    }
  });

  // Al cargar (o recalcular) aplica el tono de la sección que ya está en pantalla.
  const apply = () => {
    const active = toneTriggers.find((t) => t.isActive);
    if (active) active.vars.onToggle?.(active);
  };
  ScrollTrigger.addEventListener("refresh", apply);
  apply();
}

/* ---------------------------------------------------------------- 3D y fondo */

function loadHeroScene() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-hero-canvas]");
  const host = canvas?.closest<HTMLElement>("[data-hero-section]");
  if (!canvas || !host) return;
  // three.js llega después del contenido: el texto del hero es lo primero que se pinta.
  const kind = canvas.dataset.heroCanvas as "panels" | "globe" | "wave" | "rings" | "" | undefined;
  const mount = kind
    ? import("./page-scenes").then(({ mountPageScene }) => mountPageScene(canvas, host, kind))
    : import("./scene").then(({ mountHeroScene }) => mountHeroScene(canvas, host));
  mount
    .then((s) => {
      heroScene = s;
      if (heroPlayed) heroScene?.play();
    })
    .catch((err) => console.error("[motion] escena 3D", err));
}

function initPulses() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-pulses]");
  if (canvas) mountPulses(canvas);
}

/* ---------------------------------------------------------------- Ambiente */

function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;
  gsap.to(bar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
  });
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("#siteHeader");
  if (!header) return;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate(self) {
      const menuOpen = header.querySelector("#menuButton")?.getAttribute("aria-expanded") === "true";
      const hide = self.direction === 1 && self.scroll() > 320 && !menuOpen;
      header.classList.toggle("is-hidden", hide);
    },
  });
}

function initMarqueeVelocity() {
  const anims = $(".marquee__track").flatMap((el) => el.getAnimations());
  if (!anims.length) return;
  let target = 1;
  let current = 1;
  let dir = 1;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate(self) {
      dir = self.direction;
      target = dir * (1 + Math.min(Math.abs(self.getVelocity()) / 350, 6));
    },
  });
  gsap.ticker.add(() => {
    target += (dir - target) * 0.04;
    current += (target - current) * 0.1;
    anims.forEach((a) => (a.playbackRate = current));
  });
}

function initCursor() {
  const ring = document.querySelector<HTMLElement>(".cursor-ring");
  const label = ring?.querySelector<HTMLElement>(".cursor-ring__label");
  if (!ring || !label) return;

  const xTo = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
  const yTo = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

  window.addEventListener("mousemove", (e) => {
    ring.classList.add("is-active");
    xTo(e.clientX);
    yTo(e.clientY);
  });
  document.addEventListener("mouseleave", () => ring.classList.remove("is-active"));

  document.addEventListener("mouseover", (e) => {
    const el = e.target as HTMLElement;
    const interactive = el.closest<HTMLElement>("a, button, summary, input, textarea, select");
    const labelEl = el.closest<HTMLElement>("[data-cursor-label]");
    // Un enlace dentro de un bloque con etiqueta gana: muestra el anillo de enlace.
    const text =
      labelEl && (!interactive || interactive === labelEl || interactive.contains(labelEl))
        ? labelEl.dataset.cursorLabel ?? ""
        : "";
    ring.classList.toggle("is-hover", !!interactive && !text);
    ring.classList.toggle("is-label", !!text);
    label.textContent = text;
  });
}

function initMagnetic() {
  $(".btn--primary, .btn--gold, .btn--lg, [data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.38);
    });
    el.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initSpotlight() {
  $(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* Acordeones, imágenes que cargan tarde, etc. cambian la altura del documento. */
function initAutoRefresh() {
  let t = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(t);
    t = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  });
  ro.observe(document.body);
}
