'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Activity, Cpu, Wind } from 'lucide-react';
import { type HvacSimModeId } from '@/lib/hvac/scenarios';
import { useI18n } from '@/components/I18nProvider';
import { getLocalizedSimulationModes, getSiteCopy } from '@/lib/i18n/site-copy';

export function LiquidGlassHvacScene({ compact = false }: { compact?: boolean }) {
  const { lang } = useI18n();
  const sceneCopy = getSiteCopy(lang).scene3d;
  const modes = getLocalizedSimulationModes(lang);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeModeId, setActiveModeId] = useState<HvacSimModeId>('inverter_cooling');
  const [webglReady, setWebglReady] = useState(true);
  const activeMode = modes.find((m) => m.id === activeModeId) ?? modes[0];

  const modeRef = useRef(activeMode);
  modeRef.current = activeMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, compact ? 280 : 340);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 5.6);

    // Studio Lighting for Refractive Liquid Glass
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.4);
    scene.add(ambient);

    const cyanKey = new THREE.PointLight(0x38bdf8, 18, 18);
    cyanKey.position.set(3.2, 2.4, 3.6);
    scene.add(cyanKey);

    const copperRim = new THREE.PointLight(0xe8731c, 15, 16);
    copperRim.position.set(-3.4, -1.6, 2.8);
    scene.add(copperRim);

    const topSpot = new THREE.DirectionalLight(0xffffff, 2.2);
    topSpot.position.set(0, 5, 4);
    scene.add(topSpot);

    const hvacGroup = new THREE.Group();
    scene.add(hvacGroup);

    // 1. Morphing Liquid-Glass Meniscus Outer Shell
    const shellGeo = new THREE.IcosahedronGeometry(1.52, 3);
    const basePositions = Float32Array.from(shellGeo.attributes.position.array);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transmission: 0.86,
      opacity: 0.72,
      transparent: true,
      roughness: 0.08,
      metalness: 0.05,
      ior: 1.48,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.88,
      iridescenceIOR: 1.33,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    hvacGroup.add(shellMesh);

    // Subtle specular wireframe lattice around liquid shell
    const cageGeo = new THREE.IcosahedronGeometry(1.64, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    hvacGroup.add(cageMesh);

    // 2. Precision Heat-Exchange Torus Coil Ring
    const coilGeo = new THREE.TorusGeometry(1.06, 0.075, 24, 96);
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.22,
    });
    const coilMesh = new THREE.Mesh(coilGeo, coilMat);
    hvacGroup.add(coilMesh);

    // 3. Variable-Speed 5-Blade Inverter Fan Assembly
    const fanGroup = new THREE.Group();
    const hubGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.22, 24);
    hubGeo.rotateX(Math.PI / 2);
    const hubMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.2,
    });
    fanGroup.add(new THREE.Mesh(hubGeo, hubMat));

    const bladeGeo = new THREE.BoxGeometry(0.16, 0.72, 0.035);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.65,
      roughness: 0.25,
    });
    for (let i = 0; i < 5; i += 1) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = (i * Math.PI * 2) / 5;
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.y = 0.5;
      blade.rotation.y = 0.42;
      bladePivot.add(blade);
      fanGroup.add(bladePivot);
    }
    hvacGroup.add(fanGroup);

    // 4. 420 Live Thermal Airflow Particles (warm copper intake -> cool cyan supply)
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 8.4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
      velocities[i] = 0.018 + Math.random() * 0.025;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // Pointer parallax tracking
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('pointermove', onPointerMove);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (!renderer) continue;
        const w = Math.max(entry.contentRect.width, 300);
        const h = Math.max(entry.contentRect.height, compact ? 280 : 340);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const warmColor = new THREE.Color('#E8731C');
    const coolColor = new THREE.Color('#38BDF8');
    const targetAccent = new THREE.Color(modeRef.current.accentHex);
    const targetCoil = new THREE.Color(modeRef.current.coilHex);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mode = modeRef.current;

      targetAccent.set(mode.accentHex);
      targetCoil.set(mode.coilHex);
      coilMat.color.lerp(targetCoil, 0.08);
      coilMat.emissive.lerp(targetAccent, 0.08);
      cageMat.color.lerp(targetAccent, 0.08);

      // Organic vertex morph on the liquid-glass outer meniscus
      const posAttr = shellGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const amp = mode.morphAmplitude;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];
        const wave = 1 + amp * Math.sin(t * 2.1 + bx * 2.4 + by * 1.9 + bz * 2.2);
        arr[i] = bx * wave;
        arr[i + 1] = by * wave;
        arr[i + 2] = bz * wave;
      }
      posAttr.needsUpdate = true;
      shellGeo.computeVertexNormals();

      // Rotate fan & gently tilt whole liquid glass core toward pointer
      fanGroup.rotation.z -= 0.045 * mode.fanRpmFactor;
      cageMesh.rotation.y += 0.004;
      hvacGroup.rotation.y += (pointer.x * 0.45 - hvacGroup.rotation.y) * 0.06;
      hvacGroup.rotation.x += (-pointer.y * 0.3 - hvacGroup.rotation.x) * 0.06;

      // Update thermal airflow particles (left warm intake -> right cool supply)
      const pPos = particleGeo.attributes.position as THREE.BufferAttribute;
      const pCol = particleGeo.attributes.color as THREE.BufferAttribute;
      const speedScale = Math.max(0.18, mode.fanRpmFactor);

      for (let i = 0; i < particleCount; i += 1) {
        let px = pPos.getX(i) + velocities[i] * speedScale;
        if (px > 4.2) {
          px = -4.2;
        }
        const py = pPos.getY(i) + Math.sin(t * 2 + i) * 0.003;
        pPos.setXY(i, px, py);

        // Blend from warm copper intake (-x) to active cool/mode accent (+x)
        const alpha = Math.min(1, Math.max(0, (px + 4.2) / 8.4));
        const r = THREE.MathUtils.lerp(warmColor.r, coolColor.r, alpha);
        const g = THREE.MathUtils.lerp(warmColor.g, coolColor.g, alpha);
        const b = THREE.MathUtils.lerp(warmColor.b, coolColor.b, alpha);
        pCol.setXYZ(i, r, g, b);
      }
      pPos.needsUpdate = true;
      pCol.needsUpdate = true;

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      shellGeo.dispose();
      shellMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      coilGeo.dispose();
      coilMat.dispose();
      hubGeo.dispose();
      hubMat.dispose();
      bladeGeo.dispose();
      bladeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer?.dispose();
    };
  }, [compact]);

  return (
    <section className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-mono text-[11px] font-bold text-sky-300">
            <Cpu className="h-3.5 w-3.5" /> {sceneCopy.badge}
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            {sceneCopy.title}
          </h2>
        </div>
        <span className="rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 font-mono text-[11px] font-bold text-slate-700">
          {sceneCopy.simBadge}
        </span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-12 lg:items-center">
        {/* 3D WebGL Canvas Stage */}
        <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 shadow-inner lg:col-span-7">
          {webglReady ? (
            <div
              ref={containerRef}
              className={`${compact ? 'h-[280px]' : 'h-[340px]'} w-full cursor-grab active:cursor-grabbing`}
            />
          ) : (
            <div className="flex h-[300px] items-center justify-center p-6 text-center text-xs text-slate-300">
              {sceneCopy.webglFallback}
            </div>
          )}

          {/* Live HUD Overlay */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-slate-950/75 px-3 py-1 font-mono text-[10px] font-bold text-sky-300 backdrop-blur-md">
              {activeMode.statusTag}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 px-3 py-1 font-mono text-[10px] font-bold text-amber-300 backdrop-blur-md">
              <Wind className="h-3 w-3" /> {sceneCopy.airflowBanner}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-3 bottom-3 grid grid-cols-4 gap-2">
            <div className="rounded-xl bg-slate-950/80 px-2.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
              <div className="text-[9px] text-slate-400">{sceneCopy.hudDeltaT}</div>
              <div className="font-bold text-sky-300">{activeMode.deltaT}</div>
            </div>
            <div className="rounded-xl bg-slate-950/80 px-2.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
              <div className="text-[9px] text-slate-400">{sceneCopy.hudStatic}</div>
              <div className="font-bold text-white">{activeMode.staticPressure}</div>
            </div>
            <div className="rounded-xl bg-slate-950/80 px-2.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
              <div className="text-[9px] text-slate-400">{sceneCopy.hudSuperheat}</div>
              <div className="font-bold text-amber-300">{activeMode.superheat}</div>
            </div>
            <div className="rounded-xl bg-slate-950/80 px-2.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
              <div className="text-[9px] text-slate-400">{sceneCopy.hudSubcool}</div>
              <div className="font-bold text-emerald-300">{activeMode.subcooling}</div>
            </div>
          </div>
        </div>

        {/* 6-Mode Interactive HVAC Selector */}
        <div className="space-y-2.5 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Activity className="h-3.5 w-3.5 text-glacial-500" />
            {sceneCopy.selectorPrompt}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {modes.map((m) => {
              const selected = m.id === activeModeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveModeId(m.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                    selected
                      ? 'border-glacial-500 bg-sky-50/90 text-slate-900 shadow-sm'
                      : 'border-slate-200/80 bg-white/75 text-slate-700 hover:border-glacial-500/40'
                  }`}
                >
                  <div className="font-mono text-[10px] text-glacial-600">{m.shortLabel}</div>
                  <div className="mt-0.5 line-clamp-1">{m.label}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
            <div className="font-display text-sm font-bold text-slate-900">{activeMode.label}</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{activeMode.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
