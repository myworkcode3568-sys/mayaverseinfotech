"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function HeroOrb() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (reduce) return;
    const isSmall = window.matchMedia("(max-width: 1023px)").matches;
    if (isSmall) return;

    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed || !wrap) return;

        // webgl check
        try {
          const c = document.createElement("canvas");
          const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
          if (!gl) { setWebglOk(false); return; }
        } catch { setWebglOk(false); return; }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
        camera.position.set(0, 0, 7.2);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        wrap.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // core sphere
        const coreGeo = new THREE.SphereGeometry(1.15, 64, 64);
        const coreMat = new THREE.MeshPhysicalMaterial({
          color: 0x3b1a78,
          metalness: 0.75,
          roughness: 0.18,
          emissive: 0x2a0f5e,
          emissiveIntensity: 0.55,
          clearcoat: 0.9,
          clearcoatRoughness: 0.2,
          transparent: true,
          opacity: 0.95,
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        group.add(core);

        // inner glow
        const innerGeo = new THREE.SphereGeometry(0.92, 48, 48);
        const innerMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.14 });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        group.add(inner);

        // outer wireframe
        const wireGeo = new THREE.IcosahedronGeometry(1.55, 1);
        const wireMat = new THREE.MeshBasicMaterial({ color: 0x9a6bff, wireframe: true, transparent: true, opacity: 0.22 });
        const wire = new THREE.Mesh(wireGeo, wireMat);
        group.add(wire);

        // rings
        const rings: any[] = [];
        const ringConfigs = [
          { r: 1.9, tube: 0.012, color: 0x22d3ee, rx: 1.2, ry: 0.2, rz: 0.1, speed: 0.0018 },
          { r: 2.25, tube: 0.01, color: 0x7c3aed, rx: 0.5, ry: 1.1, rz: 0.4, speed: -0.0014 },
          { r: 2.65, tube: 0.008, color: 0xa78bfa, rx: 1.7, ry: 0.5, rz: 0.9, speed: 0.0011 },
        ];
        ringConfigs.forEach((cfg) => {
          const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 160);
          const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.7 });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.rotation.x = cfg.rx;
          mesh.rotation.y = cfg.ry;
          mesh.rotation.z = cfg.rz;
          group.add(mesh);
          rings.push({ mesh, speed: cfg.speed, baseX: cfg.rx, baseY: cfg.ry });
        });

        // particles
        const pCount = 420;
        const pos = new Float32Array(pCount * 3);
        const colors = new Float32Array(pCount * 3);
        const c1 = new THREE.Color(0x7c3aed);
        const c2 = new THREE.Color(0x22d3ee);
        for (let i = 0; i < pCount; i++) {
          const i3 = i * 3;
          const radius = 2.8 + Math.random() * 2.6;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
          pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
          pos[i3 + 2] = radius * Math.cos(phi) * 0.6;
          const mix = Math.random();
          const c = c1.clone().lerp(c2, mix);
          colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const pMat = new THREE.PointsMaterial({ size: 0.028, vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
        const points = new THREE.Points(pGeo, pMat);
        group.add(points);

        // lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.35));
        const key = new THREE.PointLight(0x8b5cf6, 18, 30);
        key.position.set(4, 3, 5);
        scene.add(key);
        const cyan = new THREE.PointLight(0x22d3ee, 10, 30);
        cyan.position.set(-5, -2, 4);
        scene.add(cyan);
        const rim = new THREE.PointLight(0xffffff, 6, 20);
        rim.position.set(0, 4, -4);
        scene.add(rim);

        const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        const onMove = (e: PointerEvent) => {
          const rect = wrap.getBoundingClientRect();
          mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        };
        window.addEventListener("pointermove", onMove);

        const resize = () => {
          const { width, height } = wrap.getBoundingClientRect();
          if (!width || !height) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);

        let t = 0;
        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          const dt = clock.getDelta();
          t += dt;
          mouse.x += (mouse.tx - mouse.x) * 0.035;
          mouse.y += (mouse.ty - mouse.y) * 0.035;

          group.rotation.y = t * 0.12 + mouse.x * 0.35;
          group.rotation.x = Math.sin(t * 0.25) * 0.08 + mouse.y * -0.2;
          group.position.y = Math.sin(t * 0.8) * 0.08;

          wire.rotation.x += 0.0015;
          wire.rotation.y -= 0.0012;
          inner.scale.setScalar(1 + Math.sin(t * 1.6) * 0.02);

          rings.forEach((r, i) => {
            r.mesh.rotation.z += r.speed;
            r.mesh.rotation.x = r.baseX + Math.sin(t * 0.4 + i) * 0.06;
            r.mesh.rotation.y = r.baseY + Math.cos(t * 0.35 + i) * 0.06;
          });

          points.rotation.y += 0.0008;
          points.rotation.x = Math.sin(t * 0.15) * 0.05;

          renderer.render(scene, camera);
          raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener("pointermove", onMove);
          renderer.dispose();
          coreGeo.dispose(); coreMat.dispose();
          innerGeo.dispose(); innerMat.dispose();
          wireGeo.dispose(); wireMat.dispose();
          pGeo.dispose(); pMat.dispose();
          ringConfigs.length = 0;
          rings.forEach((r) => { r.mesh.geometry.dispose(); r.mesh.material.dispose(); });
          if (renderer.domElement.parentNode === wrap) wrap.removeChild(renderer.domElement);
        };
      } catch {
        if (!disposed) setWebglOk(false);
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [reduce]);

  return (
    <div className="relative h-full w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[620px]">
      <div
        ref={wrapRef}
        className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <div className="relative h-[min(72vw,520px)] w-[min(72vw,520px)]">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(167,139,250,0.55),rgba(124,58,237,0.25)_28%,rgba(20,24,39,0.0)_68%)] blur-2xl" />
            <div className="absolute inset-[10%] rounded-full border border-[var(--accent-text)]/30" />
            <div className="absolute inset-[18%] rounded-full border border-[#22D3EE]/20" />
            <div className="absolute inset-[28%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#6d3ad8,#24104a_60%,#120a24)] shadow-[0_0_120px_rgba(124,58,237,0.45)]" />
            <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 [transform:translate(-50%,-50%)_rotateX(72deg)]" />
            <div className="absolute left-1/2 top-1/2 h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#22D3EE]/20 [transform:translate(-50%,-50%)_rotateY(70deg)]" />
          </div>
        </div>
      )}
      {!webglOk && reduce && null}
      <div className="pointer-events-none absolute inset-x-[10%] bottom-[8%] h-24 rounded-[100%] bg-[var(--accent-text)]/20 blur-3xl" aria-hidden="true" />
    </div>
  );
}
