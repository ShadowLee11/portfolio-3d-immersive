"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Original Three.js hero scene: floating "tech orbs" (wireframe spheres),
 * a torus knot, an icosahedron core and a particle field.
 * Mouse parallax + scroll-linked camera drift. Reduced-motion safe:
 * renders a single static frame when the user prefers reduced motion.
 */
export default function Scene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const group = new THREE.Group();
    scene.add(group);

    const palette = [0x9ef01a, 0x38e1ff, 0x8b7cff, 0xffd166, 0x2ee6a8];

    // Floating tech orbs: solid core + wireframe shell
    const orbs: { mesh: THREE.Group; baseY: number; speed: number; phase: number }[] = [];
    const orbData: [number, number, number, number][] = [
      [-4.6, 1.9, -1.5, 0.85], [4.4, 2.4, -2.2, 1.05], [-3.4, -2.3, -0.6, 0.6],
      [3.8, -2.0, -1.2, 0.72], [0.4, 3.1, -3.2, 0.55], [-5.6, -0.4, -3.4, 0.95],
      [5.8, 0.3, -3.0, 0.62], [1.8, -3.2, -2.6, 0.5],
    ];
    orbData.forEach(([x, y, z, r], i) => {
      const g = new THREE.Group();
      const color = palette[i % palette.length];
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(r * 0.62, 32, 32),
        new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.55, emissive: color, emissiveIntensity: 0.18 })
      );
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(r, 18, 14),
        new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.35 })
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.35, 0.012, 8, 90),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
      );
      ring.rotation.set(Math.PI / 2.6, 0.4, 0);
      g.add(core, shell, ring);
      g.position.set(x, y, z);
      group.add(g);
      orbs.push({ mesh: g, baseY: y, speed: 0.5 + (i % 4) * 0.16, phase: i * 1.37 });
    });

    // Central-ish torus knot + icosahedron accents
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.85, 0.26, 140, 20),
      new THREE.MeshStandardMaterial({ color: 0x8b7cff, roughness: 0.2, metalness: 0.7, emissive: 0x3b2d8f, emissiveIntensity: 0.35 })
    );
    knot.position.set(2.6, 0.4, -4.2);
    group.add(knot);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.9, 0),
      new THREE.MeshStandardMaterial({ color: 0x38e1ff, roughness: 0.3, metalness: 0.4, flatShading: true, emissive: 0x0b4a5c, emissiveIntensity: 0.4 })
    );
    ico.position.set(-2.8, 0.2, -4.6);
    group.add(ico);

    // Particle field
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = -Math.random() * 9 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xbfe9ff, size: 0.045, transparent: true, opacity: 0.75 })
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.PointLight(0x9ef01a, 90, 40);
    key.position.set(6, 5, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0x38e1ff, 70, 40);
    fill.position.set(-7, -3, 5);
    scene.add(fill);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let mx = 0, my = 0, tx = 0, ty = 0, scrollP = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollP = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      const t = clock.getElapsedTime();
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      orbs.forEach((o) => {
        o.mesh.position.y = o.baseY + Math.sin(t * o.speed + o.phase) * 0.28;
        o.mesh.rotation.y = t * 0.22 * o.speed + o.phase;
        o.mesh.rotation.x = Math.sin(t * 0.3 + o.phase) * 0.18;
      });
      knot.rotation.set(t * 0.24, t * 0.32, 0);
      ico.rotation.set(t * 0.18, t * 0.26, 0);
      particles.rotation.y = t * 0.016;
      group.rotation.y = mx * 0.14;
      group.rotation.x = -my * 0.09 + scrollP * 0.12;
      group.position.y = scrollP * 1.6;
      camera.position.x = mx * 0.7;
      camera.position.y = -my * 0.45;
      camera.lookAt(0, 0, -2);
      renderer.render(scene, camera);
    };

    if (reduced) {
      render();
    } else {
      const loop = () => { render(); raf = requestAnimationFrame(loop); };
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const m = obj.material as THREE.Material | THREE.Material[];
          (Array.isArray(m) ? m : [m]).forEach((mm) => mm.dispose());
        }
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="scene3d" aria-hidden="true" />;
}
