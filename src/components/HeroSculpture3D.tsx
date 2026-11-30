import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createLuxuryStudioEnv } from '../utils/studioEnv';

/**
 * Interactive Hero 3D Sculpture:
 * Liquid Gold Torus-Knot + Obsidian Core + Brushed Silver Gyroscopic Rings.
 * Supports smooth click-and-drag rotation with momentum + cursor tilt.
 */
export function HeroSculpture3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0.1, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const envTex = createLuxuryStudioEnv(renderer);
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xfff1c2, 3.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xdbeafe, 20, 25);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const goldGlow = new THREE.PointLight(0xd4af37, 16, 20);
    goldGlow.position.set(3, -3, 2);
    scene.add(goldGlow);

    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Liquid Gold Sculpted Torus-Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.08, 0.29, 240, 48, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xe6be4c,
      metalness: 0.98,
      roughness: 0.12,
      envMapIntensity: 1.5,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knot);

    // 2. Inner Obsidian Faceted Core + Wireframe Lattice
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x09090d,
      metalness: 0.9,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    rig.add(core);

    const cageGeo = new THREE.IcosahedronGeometry(0.76, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    rig.add(cage);

    // 3. Brushed Silver & Gold Gyroscopic Rings
    const ring1Geo = new THREE.TorusGeometry(1.88, 0.022, 24, 140);
    const silverRingMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.96,
      roughness: 0.16,
      envMapIntensity: 1.4,
    });
    const ring1 = new THREE.Mesh(ring1Geo, silverRingMat);
    ring1.rotation.set(Math.PI / 3, 0.4, 0);
    rig.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.15, 0.014, 20, 140);
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.96,
      roughness: 0.18,
    });
    const ring2 = new THREE.Mesh(ring2Geo, goldRingMat);
    ring2.rotation.set(-Math.PI / 4, -0.5, 0.3);
    rig.add(ring2);

    // 4. Orbiting Metallic Satellites
    const satGeo = new THREE.SphereGeometry(0.065, 24, 24);
    const sat1 = new THREE.Mesh(satGeo, knotMat);
    const sat2 = new THREE.Mesh(satGeo, silverRingMat);
    ring1.add(sat1);
    sat1.position.set(1.88, 0, 0);
    ring2.add(sat2);
    sat2.position.set(-2.15, 0, 0);

    // 5. Fine Orbital Halo Dust
    const haloCount = 320;
    const haloPos = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const angle = (i / haloCount) * Math.PI * 2;
      const radius = 2.35 + (Math.random() - 0.5) * 0.45;
      haloPos[i * 3] = Math.cos(angle) * radius;
      haloPos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      haloPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    const haloMat = new THREE.PointsMaterial({
      color: 0xf4d47c,
      size: 0.038,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const halo = new THREE.Points(haloGeo, haloMat);
    halo.rotation.x = 0.35;
    rig.add(halo);

    // Drag & Hover Physics
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const canvas = renderer.domElement;
    canvas.style.cursor = 'grab';

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.008;
        velX = dy * 0.008;
        rig.rotation.y += velY;
        rig.rotation.x += velX;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.style.cursor = 'grab';
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointerleave', onUp);
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        rig.rotation.y += 0.0045 + velY;
        rig.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;

        // Subtle cursor magnetic lean
        const targetZ = -hoverX * 0.18;
        rig.rotation.z += (targetZ - rig.rotation.z) * 0.05;
        camera.position.y += (-hoverY * 0.35 + 0.1 - camera.position.y) * 0.05;
      }

      knot.rotation.z = Math.sin(t * 0.45) * 0.15;
      core.rotation.y = -t * 0.5;
      cage.rotation.y = t * 0.35;
      cage.rotation.x = t * 0.2;

      ring1.rotation.z = t * 0.42;
      ring2.rotation.z = -t * 0.31;
      halo.rotation.y = t * 0.18;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onUp);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      silverRingMat.dispose();
      goldRingMat.dispose();
      satGeo.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="relative h-[380px] w-full sm:h-[480px] lg:h-[540px]">
      <div ref={mountRef} className="h-full w-full" />
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#d4af37]/30 bg-[#09090d]/80 px-3.5 py-1 text-[11px] font-mono-tech tracking-widest text-[#e5c158] backdrop-blur-md">
        DRAG TO ORBIT 3D CORE
      </div>
    </div>
  );
}
