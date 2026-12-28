"use client";
/**
 * Original low-poly character + desk scene + tech spheres, built entirely
 * from Three.js primitives. No external models, images or copied assets.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";

const mat = (color: number, rough = 0.55) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.08 });

function mesh(
  geo: THREE.BufferGeometry,
  color: number,
  x = 0, y = 0, z = 0,
  rough = 0.55
) {
  const m = new THREE.Mesh(geo, mat(color, rough));
  m.position.set(x, y, z);
  return m;
}
const capsule = (r: number, len: number) => new THREE.CapsuleGeometry(r, len, 6, 14);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const sph = (r: number) => new THREE.SphereGeometry(r, 28, 22);

const SKIN = 0xf2b98a, HAIR = 0x1d2433, JACKET = 0x6c5ce7, SHIRT = 0xf5f6fa,
  PANTS = 0x232a3d, SHOES = 0x9ef01a, ACCENT = 0x38e1ff;

/** Head with hair cap, eyes, smile and glowing headphones. */
function buildHead(scale = 1) {
  const head = new THREE.Group();
  head.add(mesh(sph(0.42), SKIN, 0, 0, 0, 0.65));
  const hair = mesh(sph(0.445), HAIR, 0, 0.1, -0.05, 0.8);
  hair.scale.set(1, 0.82, 1);
  head.add(hair);
  const fringe = mesh(box(0.62, 0.16, 0.2), HAIR, 0, 0.3, 0.3, 0.8);
  fringe.rotation.x = -0.35;
  head.add(fringe);
  for (const s of [-1, 1]) {
    head.add(mesh(sph(0.045), 0x14181f, s * 0.15, 0.02, 0.4, 0.3));
    const cheek = mesh(sph(0.07), 0xf49a7a, s * 0.26, -0.13, 0.34, 0.9);
    cheek.scale.z = 0.4;
    head.add(cheek);
    const cup = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24), 0x141a28, s * 0.44, 0.02, 0, 0.35);
    cup.rotation.z = Math.PI / 2;
    head.add(cup);
    const glow = mesh(new THREE.TorusGeometry(0.115, 0.022, 10, 32), ACCENT, s * 0.51, 0.02, 0, 0.25);
    glow.rotation.y = Math.PI / 2;
    (glow.material as THREE.MeshStandardMaterial).emissive = new THREE.Color(ACCENT);
    (glow.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.9;
    head.add(glow);
  }
  const band = mesh(new THREE.TorusGeometry(0.47, 0.045, 10, 40, Math.PI), 0x141a28, 0, 0.06, 0, 0.35);
  head.add(band);
  const smile = mesh(new THREE.TorusGeometry(0.13, 0.028, 8, 24, Math.PI), 0x8a4b2a, 0, -0.14, 0.39, 0.6);
  smile.rotation.z = Math.PI;
  head.add(smile);
  head.scale.setScalar(scale);
  return head;
}

/** Standing character, right arm raised to wave. Returns animatable parts. */
function buildHeroCharacter() {
  const g = new THREE.Group();
  // legs + shoes
  for (const s of [-1, 1]) {
    const leg = mesh(capsule(0.16, 0.62), PANTS, s * 0.22, 0.62, 0);
    leg.rotation.z = s * 0.06;
    g.add(leg);
    const shoe = mesh(box(0.3, 0.16, 0.52), SHOES, s * 0.26, 0.08, 0.1, 0.4);
    g.add(shoe);
    g.add(mesh(box(0.32, 0.07, 0.54), 0xf5f6fa, s * 0.26, 0.035, 0.1, 0.5));
  }
  // torso: jacket shell + shirt front + zipper stripe
  const torso = mesh(capsule(0.46, 0.55), JACKET, 0, 1.55, 0, 0.6);
  torso.scale.set(1.05, 1, 0.78);
  g.add(torso);
  const shirt = mesh(box(0.42, 0.78, 0.1), SHIRT, 0, 1.52, 0.33, 0.7);
  g.add(shirt);
  g.add(mesh(box(0.3, 0.1, 0.06), ACCENT, 0, 1.72, 0.4, 0.4)); // chest badge
  g.add(mesh(new THREE.TorusGeometry(0.2, 0.05, 10, 28), JACKET, 0, 2.02, 0.08)); // collar
  // left arm down
  const armL = new THREE.Group();
  armL.position.set(-0.52, 1.88, 0);
  const upperL = mesh(capsule(0.14, 0.5), JACKET, -0.1, -0.34, 0);
  upperL.rotation.z = 0.28;
  armL.add(upperL, mesh(sph(0.15), SKIN, -0.24, -0.78, 0.02, 0.65));
  g.add(armL);
  // right arm raised (wave pivot at shoulder)
  const armR = new THREE.Group();
  armR.position.set(0.52, 1.88, 0);
  const upperR = mesh(capsule(0.14, 0.5), JACKET, 0.22, 0.3, 0);
  upperR.rotation.z = -0.65;
  armR.add(upperR, mesh(sph(0.16), SKIN, 0.46, 0.72, 0.02, 0.65));
  for (let i = 0; i < 3; i++) {
    const finger = mesh(capsule(0.035, 0.1), SKIN, 0.38 + i * 0.09, 0.92, 0.02, 0.65);
    finger.rotation.z = -0.25 + i * 0.25;
    armR.add(finger);
  }
  g.add(armR);
  const head = buildHead(1.05);
  head.position.set(0, 2.52, 0);
  g.add(head);
  // ground disc + orbit ring + floating shapes
  const disc = mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.1, 44), 0x141b2e, 0, -0.05, 0, 0.4);
  g.add(disc);
  const ring = mesh(new THREE.TorusGeometry(1.18, 0.03, 10, 72), ACCENT, 0, 0.02, 0, 0.25);
  ring.rotation.x = Math.PI / 2;
  (ring.material as THREE.MeshStandardMaterial).emissive = new THREE.Color(ACCENT);
  (ring.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.8;
  g.add(ring);
  const orbit = new THREE.Group();
  const shapes: [THREE.BufferGeometry, number][] = [
    [new THREE.IcosahedronGeometry(0.16), 0x9ef01a],
    [box(0.24, 0.24, 0.24), 0xff6b9d],
    [new THREE.OctahedronGeometry(0.18), 0xffc24b],
    [sph(0.13), ACCENT],
    [new THREE.TorusGeometry(0.15, 0.05, 10, 28), 0x8b7cff],
  ];
  shapes.forEach(([geo, c], i) => {
    const a = (i / shapes.length) * Math.PI * 2;
    orbit.add(mesh(geo, c, Math.cos(a) * 1.55, 1.5 + Math.sin(a * 2) * 0.75, Math.sin(a) * 0.85, 0.35));
  });
  g.add(orbit);
  return { group: g, armR, armL, head, orbit };
}

/** Seated character at a desk with monitor, keyboard, chair and lamp. */
function buildDeskScene() {
  const g = new THREE.Group();
  // desk
  g.add(mesh(box(3.1, 0.14, 1.25), 0x2a3350, 0, 1.02, 0, 0.45));
  for (const s of [-1, 1]) g.add(mesh(box(0.14, 1.0, 1.05), 0x1c2438, s * 1.4, 0.5, 0, 0.5));
  // monitor + glowing code bars
  const mon = new THREE.Group();
  mon.position.set(-0.25, 1.09, -0.28);
  mon.add(mesh(box(1.55, 0.95, 0.08), 0x10151f, 0, 0.62, 0, 0.3));
  const screen = mesh(box(1.42, 0.82, 0.03), 0x0d2136, 0, 0.62, 0.05, 0.2);
  (screen.material as THREE.MeshStandardMaterial).emissive = new THREE.Color(0x123a5e);
  (screen.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.9;
  mon.add(screen);
  const barColors = [0x9ef01a, 0x38e1ff, 0xff6b9d, 0xffc24b, 0x8b7cff, 0xf5f6fa];
  barColors.forEach((c, i) => {
    const w = 0.35 + ((i * 37) % 55) / 100;
    const bar = mesh(box(w, 0.055, 0.02), c, -0.62 + w / 2 + (i % 2) * 0.18, 0.92 - i * 0.12, 0.08, 0.3);
    (bar.material as THREE.MeshStandardMaterial).emissive = new THREE.Color(c);
    (bar.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.75;
    mon.add(bar);
  });
  mon.add(mesh(box(0.12, 0.3, 0.1), 0x10151f, 0, 0.02, 0), mesh(box(0.6, 0.05, 0.34), 0x10151f, 0, -0.12, 0.05));
  g.add(mon);
  // keyboard + mug + plant + lamp
  const kb = mesh(box(1.05, 0.06, 0.36), 0x1c2438, -0.25, 1.12, 0.38, 0.4);
  kb.rotation.x = 0.08;
  g.add(kb);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 9; c++)
      g.add(mesh(box(0.085, 0.03, 0.07), (r + c) % 7 === 0 ? ACCENT : 0x39466b, -0.68 + c * 0.108, 1.16, 0.29 + r * 0.1, 0.4));
  g.add(mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 20), 0xff6b9d, 0.95, 1.2, 0.3, 0.4));
  const pot = mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.2, 18), 0xe07a5f, 1.32, 1.19, -0.3, 0.6);
  g.add(pot);
  for (let i = 0; i < 5; i++) {
    const leaf = mesh(new THREE.ConeGeometry(0.06, 0.42, 8), 0x58b368, 1.32 + Math.cos(i * 1.26) * 0.09, 1.48, -0.3 + Math.sin(i * 1.26) * 0.09, 0.7);
    leaf.rotation.set(Math.sin(i * 1.26) * 0.5, 0, Math.cos(i * 1.26) * 0.5);
    g.add(leaf);
  }
  const lampArm = mesh(capsule(0.035, 0.7), 0xffc24b, -1.32, 1.55, -0.32, 0.35);
  lampArm.rotation.z = 0.5;
  g.add(lampArm);
  const shade = mesh(new THREE.ConeGeometry(0.24, 0.3, 24, 1, true), 0xffc24b, -1.05, 1.98, -0.28, 0.35);
  shade.rotation.z = 0.6;
  g.add(shade);
  // chair
  const chair = new THREE.Group();
  chair.position.set(-0.25, 0, 1.05);
  chair.add(mesh(box(0.85, 0.14, 0.8), 0x6c5ce7, 0, 0.78, 0, 0.6));
  const back = mesh(box(0.82, 1.05, 0.13), 0x5a4bd1, 0, 1.45, 0.42, 0.6);
  back.rotation.x = 0.1;
  chair.add(back);
  chair.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 14), 0x39466b, 0, 0.38, 0, 0.35));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    chair.add(mesh(sph(0.07), 0x141a28, Math.cos(a) * 0.42, 0.07, Math.sin(a) * 0.42, 0.4));
  }
  g.add(chair);
  // seated character (facing the monitor, seen from front-left)
  const person = new THREE.Group();
  person.position.set(-0.25, 0, 1.0);
  const torso = mesh(capsule(0.4, 0.42), JACKET, 0, 1.42, 0.08, 0.6);
  torso.scale.set(1.05, 1, 0.78);
  torso.rotation.x = 0.12;
  person.add(torso);
  person.add(mesh(box(0.36, 0.62, 0.09), SHIRT, 0, 1.4, -0.22, 0.7));
  const head = buildHead(0.95);
  head.position.set(0, 2.22, -0.02);
  head.rotation.y = Math.PI; // face monitor; headphones/hair read from behind
  person.add(head);
  const arms: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.46, 1.72, 0);
    const upper = mesh(capsule(0.12, 0.42), JACKET, s * 0.06, -0.22, -0.14);
    upper.rotation.x = -0.7;
    const fore = mesh(capsule(0.1, 0.34), JACKET, s * 0.04, -0.48, -0.48);
    fore.rotation.x = -1.35;
    arm.add(upper, fore, mesh(sph(0.13), SKIN, s * 0.03, -0.56, -0.72, 0.65));
    person.add(arm);
    arms.push(arm);
    const thigh = mesh(capsule(0.15, 0.45), PANTS, s * 0.2, 0.82, -0.32);
    thigh.rotation.x = Math.PI / 2 - 0.15;
    person.add(thigh);
    person.add(mesh(capsule(0.13, 0.45), PANTS, s * 0.2, 0.42, -0.62));
    person.add(mesh(box(0.26, 0.14, 0.44), SHOES, s * 0.2, 0.07, -0.72, 0.4));
  }
  g.add(person);
  const disc = mesh(new THREE.CylinderGeometry(2.35, 2.55, 0.1, 48), 0x141b2e, 0, -0.05, 0.35, 0.4);
  g.add(disc);
  return { group: g, head, arms };
}

function useScene(
  build: () => { group: THREE.Group; tick?: (t: number, mx: number, my: number) => void },
  cameraZ: number,
  cameraY: number
) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, cameraY, cameraZ);
    camera.lookAt(0, cameraY - 0.15, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 7, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x38e1ff, 26, 22);
    rim.position.set(-5, 3.5, 3);
    scene.add(rim);
    const fill = new THREE.PointLight(0x8b7cff, 18, 22);
    fill.position.set(5, 2, -2);
    scene.add(fill);
    const { group, tick } = build();
    scene.add(group);
    let mx = 0, my = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const resize = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduced) renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(host);
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      tick?.(t, mx, my);
      renderer.render(scene, camera);
    };
    if (reduced) { tick?.(0.6, 0, 0); renderer.render(scene, camera); }
    else loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

export function HeroCharacter() {
  const ref = useScene(() => {
    const { group, armR, armL, head, orbit } = buildHeroCharacter();
    group.position.y = -1.55;
    return {
      group,
      tick: (t, mx, my) => {
        group.position.y = -1.55 + Math.sin(t * 1.7) * 0.07;
        group.rotation.y += ((mx * 0.38) - group.rotation.y) * 0.05;
        group.rotation.x += ((my * 0.1) - group.rotation.x) * 0.05;
        armR.rotation.z = Math.sin(t * 5.2) * 0.38 - 0.1; // wave
        armL.rotation.z = Math.sin(t * 1.7) * 0.08;
        head.rotation.z = Math.sin(t * 1.7 + 0.6) * 0.06;
        head.rotation.y = mx * 0.3;
        orbit.rotation.y = t * 0.45;
        orbit.children.forEach((c, i) => {
          c.rotation.x = t * (0.6 + i * 0.17);
          c.rotation.y = t * (0.8 + i * 0.13);
        });
      },
    };
  }, 7.4, 0.4);
  return <div ref={ref} className="char-canvas" role="img" aria-label="Original 3D character of Tanim waving, wearing headphones" />;
}

export function DeskScene() {
  const ref = useScene(() => {
    const { group, head, arms } = buildDeskScene();
    group.position.y = -1.35;
    group.rotation.y = 0.5;
    return {
      group,
      tick: (t, mx) => {
        group.rotation.y += ((0.5 + mx * 0.22) - group.rotation.y) * 0.04;
        group.position.y = -1.35 + Math.sin(t * 1.3) * 0.03;
        head.rotation.z = Math.sin(t * 0.9) * 0.05;
        arms[0].rotation.x = Math.sin(t * 7) * 0.045; // typing
        arms[1].rotation.x = Math.sin(t * 7 + Math.PI) * 0.045;
      },
    };
  }, 8.6, 0.7);
  return <div ref={ref} className="char-canvas desk" role="img" aria-label="Original 3D scene of Tanim at a desk, typing at a monitor" />;
}

const TECH: [string, number][] = [
  ["TypeScript", 0x3178c6], ["Next.js", 0xf5f6fa], ["React", 0x61dafb],
  ["Node.js", 0x68a063], ["Three.js", 0x8b7cff], ["GSAP", 0x9ef01a],
  ["RAG", 0xff6b9d], ["WebSockets", 0x38e1ff], ["PWA", 0x5a4bd1],
  ["Git", 0xf05033], ["Vercel", 0xd7dde8], ["Gemini", 0xffc24b],
  ["TCP / RESP", 0xe07a3f], ["NLP", 0x58b368],
];

function labelSprite(text: string) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 80;
  const ctx = c.getContext("2d")!;
  ctx.font = "800 34px Inter, system-ui, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0,0,0,.65)"; ctx.shadowBlur = 10;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(text, 128, 42);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(1.5, 0.47, 1);
  return sp;
}

export function TechSpheres() {
  const ref = useScene(() => {
    const group = new THREE.Group();
    const items = TECH.map(([name, color], i) => {
      const holder = new THREE.Group();
      const r = 0.34 + ((i * 29) % 30) / 100;
      const ball = mesh(sph(r), color, 0, 0, 0, 0.28);
      (ball.material as THREE.MeshStandardMaterial).metalness = 0.25;
      holder.add(ball);
      const label = labelSprite(name);
      label.position.y = r + 0.34;
      holder.add(label);
      const col = i % 7, row = Math.floor(i / 7);
      holder.position.set(
        (col - 3) * 1.55 + (row ? 0.7 : -0.2),
        (row ? -1.15 : 1.15) + ((i * 13) % 10) / 22,
        ((i * 17) % 10) / 6 - 0.8
      );
      group.add(holder);
      return { holder, ball, baseY: holder.position.y, phase: i * 0.85 };
    });
    return {
      group,
      tick: (t, mx, my) => {
        group.rotation.y += ((mx * 0.16) - group.rotation.y) * 0.04;
        group.rotation.x += ((my * 0.08) - group.rotation.x) * 0.04;
        for (const it of items) {
          it.holder.position.y = it.baseY + Math.sin(t * 1.25 + it.phase) * 0.17;
          it.ball.rotation.y = t * 0.5 + it.phase;
        }
      },
    };
  }, 10.5, 0.1);
  return <div ref={ref} className="char-canvas spheres" role="img" aria-label="Floating spheres labelled with Tanim's tech stack" />;
}
