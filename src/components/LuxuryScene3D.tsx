import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createLuxuryStudioEnv } from '../utils/studioEnv';

/**
 * Full-viewport ambient 3D obsidian & gold/silver particle + monolith field
 * driven smoothly by scroll depth and cursor parallax.
 */
export function LuxuryScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.045);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const envTex = createLuxuryStudioEnv(renderer);
    scene.environment = envTex;

    const ambient = new THREE.AmbientLight(0x1e1b18, 1.2);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xe5c158, 28, 45);
    goldLight.position.set(8, 6, 10);
    scene.add(goldLight);

    const silverLight = new THREE.PointLight(0xcbd5e1, 22, 45);
    silverLight.position.set(-10, -4, 8);
    scene.add(silverLight);

    // Floating luxury metallic shards (gold + obsidian + silver)
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.96,
      roughness: 0.18,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xdbe2ea,
      metalness: 0.94,
      roughness: 0.22,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x101116,
      metalness: 0.85,
      roughness: 0.28,
    });

    const shardCount = 42;
    const shardGroup = new THREE.Group();
    const shardMeta: Array<{
      mesh: THREE.Mesh;
      speed: number;
      rotSpeed: [number, number];
      baseY: number;
      phase: number;
    }> = [];

    for (let i = 0; i < shardCount; i++) {
      const mat = i % 3 === 0 ? goldMat : i % 3 === 1 ? silverMat : obsidianMat;
      const mesh = new THREE.Mesh(shardGeo, mat);
      const scale = 0.35 + Math.random() * 1.15;
      mesh.scale.set(scale * 0.75, scale * 1.45, scale * 0.75);
      const x = (Math.random() - 0.5) * 34;
      const y = (Math.random() - 0.5) * 28;
      const z = (Math.random() - 0.5) * 18 - 4;
      mesh.position.set(x, y, z);
      shardGroup.add(mesh);
      shardMeta.push({
        mesh,
        speed: 0.25 + Math.random() * 0.55,
        rotSpeed: [(Math.random() - 0.5) * 0.008, (Math.random() - 0.5) * 0.01],
        baseY: y,
        phase: Math.random() * Math.PI * 2,
      });
    }
    scene.add(shardGroup);

    // Gold & Silver Micro Dust Field
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xf3d474);
    const silverColor = new THREE.Color(0xdbe4ef);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 38;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 26 - 3;

      const c = i % 2 === 0 ? goldColor : silverColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    let scrollRatio = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.035;
      camera.position.y += (-mouseY * 1.0 - scrollRatio * 4.5 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollRatio * 2.5, 0);

      particles.rotation.y = t * 0.025 + scrollRatio * 0.4;
      particles.rotation.x = Math.sin(t * 0.12) * 0.06;

      for (const s of shardMeta) {
        s.mesh.rotation.x += s.rotSpeed[0];
        s.mesh.rotation.y += s.rotSpeed[1];
        s.mesh.position.y = s.baseY + Math.sin(t * s.speed + s.phase) * 0.45;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      shardGeo.dispose();
      goldMat.dispose();
      silverMat.dispose();
      obsidianMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
