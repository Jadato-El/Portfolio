import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createLuxuryStudioEnv } from '../utils/studioEnv';

interface SkillCore3DProps {
  activeIndex: number;
}

/**
 * Interactive 3D Metallic Artifact in the Skills Section.
 * Morphs lighting accent and gyroscopic velocity based on the selected skill pillar.
 */
export function SkillCore3D({ activeIndex }: SkillCore3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);

  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 340;
    const h = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 40);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const envTex = createLuxuryStudioEnv(renderer);
    scene.environment = envTex;

    const accentLight = new THREE.PointLight(0xd4af37, 20, 20);
    accentLight.position.set(3, 3, 4);
    scene.add(accentLight);

    const silverLight = new THREE.PointLight(0xe2e8f0, 14, 20);
    silverLight.position.set(-3, -3, 3);
    scene.add(silverLight);

    const group = new THREE.Group();
    scene.add(group);

    const crystalGeo = new THREE.DodecahedronGeometry(1.05, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.95,
      roughness: 0.14,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    group.add(crystal);

    const frameGeo = new THREE.DodecahedronGeometry(1.38, 0);
    const frameMat = new THREE.MeshBasicMaterial({
      color: 0xcbd5e1,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const frame = new THREE.Mesh(frameGeo, frameMat);
    group.add(frame);

    const ringGeo = new THREE.TorusGeometry(1.68, 0.025, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.96,
      roughness: 0.16,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    const colors = [
      new THREE.Color(0xd4af37), // Web & SaaS: Royal Gold
      new THREE.Color(0xe2e8f0), // AI & Video Pipeline: Liquid Platinum
      new THREE.Color(0xf0c95c), // Content & Growth: Champagne Gold
      new THREE.Color(0x94a3b8), // 3D & Engineering: Brushed Titanium
    ];

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 340;
      const nh = container.clientHeight || 340;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = activeRef.current % colors.length;

      crystalMat.color.lerp(colors[idx], 0.06);
      accentLight.color.lerp(colors[idx], 0.06);

      const speedBoost = 1 + idx * 0.25;
      crystal.rotation.y = t * 0.45 * speedBoost;
      crystal.rotation.x = Math.sin(t * 0.6) * 0.35;
      frame.rotation.y = -t * 0.28 * speedBoost;
      frame.rotation.z = t * 0.2;
      ring.rotation.z = t * 0.5;
      ring.rotation.y = Math.sin(t * 0.4) * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      crystalGeo.dispose();
      crystalMat.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-[280px] w-full sm:h-[320px]" />;
}
