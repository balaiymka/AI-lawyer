"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import type { BufferGeometry, Group, Material, Mesh, Vector3 } from "three";

// Стеклянные весы правосудия и архитектурные осколки (Three.js).
// Грузится лениво после первого кадра и только на десктопе с мышью, WebGL и разрешённым движением.
// Иначе — статичный постер, отрендеренный из этой же сцены (public/hero/glass-scales.png).
// Рендер останавливается, когда сцена не видна или вкладка скрыта.

const POSTER = "/hero/glass-scales.png";

export function GlassScene({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [posterOk, setPosterOk] = useState(true);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const posterMode = new URLSearchParams(location.search).has("poster"); // служебный режим для рендера постера
    const capable =
      posterMode ||
      (matchMedia("(pointer: fine) and (min-width: 1024px)").matches &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !!document.createElement("canvas").getContext("webgl2"));
    if (!capable) return;

    let disposed = false;
    let cleanup = () => {};
    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: posterMode });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0.2, 11);

      const glass = new THREE.MeshPhysicalMaterial({
        color: 0xdcecff, metalness: 0.05, roughness: 0.06, transparent: true, opacity: 0.5,
        clearcoat: 1, clearcoatRoughness: 0.04, iridescence: 0.55, iridescenceIOR: 1.3, envMapIntensity: 1.8, side: THREE.DoubleSide,
      });
      const chrome = new THREE.MeshStandardMaterial({ color: 0xc4cdd8, metalness: 1, roughness: 0.16, envMapIntensity: 1.4 });
      const ice = new THREE.MeshStandardMaterial({ color: 0xa8d5ff, emissive: 0xa8d5ff, emissiveIntensity: 0.8, roughness: 0.3 });

      const key = new THREE.DirectionalLight(0xa8d5ff, 2.2);
      key.position.set(4, 6, 5);
      const rim = new THREE.DirectionalLight(0xffffff, 1.2);
      rim.position.set(-6, 2, -4);
      scene.add(key, rim, new THREE.AmbientLight(0x324865, 0.6));

      // --- Весы ---
      const scales = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.16, 64), chrome);
      base.position.y = -2.3;
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 0.22, 64), glass);
      plinth.position.y = -2.11;
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 3.55, 32), glass);
      column.position.y = -0.33;
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 32), ice);
      finial.position.y = 1.62;
      scales.add(base, plinth, column, finial);

      const beam = new THREE.Group();
      beam.position.y = 1.36;
      beam.add(new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.055, 0.055), chrome));
      scales.add(beam);

      const bowl = new THREE.LatheGeometry(
        [0, 0.15, 0.35, 0.55, 0.7, 0.76].map((r, i) => new THREE.Vector2(r, Math.pow(i / 5, 2) * 0.22)),
        64,
      );
      const pans: { group: Group; side: number }[] = [];
      for (const side of [-1, 1]) {
        const g = new THREE.Group();
        const pan = new THREE.Mesh(bowl, glass);
        pan.position.y = -1.45;
        g.add(pan);
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * Math.PI * 2 + 0.4;
          const from = new THREE.Vector3(0, 0, 0);
          const to = new THREE.Vector3(Math.cos(a) * 0.72, -1.25, Math.sin(a) * 0.72);
          const len = from.distanceTo(to);
          const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, len, 6), chrome);
          chain.position.copy(from).add(to).multiplyScalar(0.5);
          chain.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
          g.add(chain);
        }
        scene.add(g);
        pans.push({ group: g, side });
      }
      scales.position.set(0.3, -0.1, 0);
      scene.add(scales);

      // --- Осколки: стеклянные призмы, кольцо, кристаллы ---
      const shards: { mesh: Mesh; base: Vector3; depth: number; spin: number; phase: number }[] = [];
      const add = (geo: BufferGeometry, mat: Material,p: [number, number, number], depth: number, spin: number) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(...p);
        m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
        scene.add(m);
        shards.push({ mesh: m, base: new THREE.Vector3(...p), depth, spin, phase: Math.random() * 6 });
      };
      add(new THREE.CylinderGeometry(0.34, 0.34, 1.5, 3), glass, [3.3, -2.5, -1.8], 0.6, 0.12);
      add(new THREE.TorusGeometry(0.62, 0.035, 16, 96), chrome, [3.3, 1.7, -0.8], 0.8, 0.18);
      add(new THREE.IcosahedronGeometry(0.46, 0), glass, [-2.6, -1.8, 1.2], 1.3, 0.2);
      add(new THREE.OctahedronGeometry(0.32, 0), glass, [2.9, -1.6, 1.6], 1.5, 0.25);
      add(new THREE.BoxGeometry(0.22, 2.6, 0.22), glass, [4.2, -0.2, -2.4], 0.4, 0.06);

      // --- Размер, указатель, цикл ---
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      const target = { x: 0, y: 0 };
      const cur = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        target.x = (e.clientX / innerWidth) * 2 - 1;
        target.y = (e.clientY / innerHeight) * 2 - 1;
      };
      addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        cur.x += (target.x - cur.x) * 0.05;
        cur.y += (target.y - cur.y) * 0.05;

        scales.rotation.y = cur.x * 0.45 + Math.sin(t * 0.3) * 0.08;
        scales.rotation.x = cur.y * 0.12;
        scales.position.y = -0.1 + Math.sin(t * 0.6) * 0.06;
        beam.rotation.z = Math.sin(t * 0.5) * 0.05 - cur.x * 0.06;
        for (const { group, side } of pans) {
          // чаши висят на концах коромысла и остаются вертикальными
          const end = new THREE.Vector3(side * 1.82, 0, 0).applyEuler(beam.rotation).add(beam.position);
          group.position.copy(end.applyEuler(scales.rotation).add(scales.position));
          group.rotation.y = scales.rotation.y;
        }
        for (const s of shards) {
          s.mesh.position.set(
            s.base.x - cur.x * s.depth * 0.5,
            s.base.y + cur.y * s.depth * 0.3 + Math.sin(t * 0.7 + s.phase) * 0.12,
            s.base.z,
          );
          s.mesh.rotation.y += s.spin * 0.01;
          s.mesh.rotation.x += s.spin * 0.006;
        }
        renderer.render(scene, camera);
      };
      tick();
      setLive(true);
      if (posterMode) (window as unknown as { __sceneReady?: boolean }).__sceneReady = true;

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("pointermove", onPointer);
        ro.disconnect();
        io.disconnect();
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) o.geometry.dispose();
        });
        [glass, chrome, ice].forEach((m) => m.dispose());
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    };

    // не мешаем первому кадру и LCP: старт в простое
    const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    const id = ric(() => void start());
    return () => {
      disposed = true;
      if (typeof id === "number" && window.cancelIdleCallback) window.cancelIdleCallback(id);
      cleanup();
    };
  }, []);

  return (
    <div className={clsx("pointer-events-none", className)} aria-hidden>
      {posterOk && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={POSTER} alt="" onError={() => setPosterOk(false)} decoding="async"
          className={clsx("absolute inset-0 h-full w-full object-contain transition-opacity duration-700", live ? "opacity-0" : "opacity-100")} />
      )}
      <canvas ref={canvas} className={clsx("absolute inset-0 h-full w-full transition-opacity duration-1000", live ? "opacity-100" : "opacity-0")} />
    </div>
  );
}
