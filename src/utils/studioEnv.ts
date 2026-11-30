import * as THREE from 'three';

/**
 * Generates a procedural studio HDR-like environment texture using PMREMGenerator
 * so gold and brushed silver meshes reflect crisp highlights without external HDR files.
 */
export function createLuxuryStudioEnv(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040406);

  const panels: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
    size: [number, number];
    color: number;
    intensity: number;
  }> = [
    // Warm gold overhead key strip
    { pos: [0, 8, 2], rot: [Math.PI / 2.2, 0, 0], size: [14, 4], color: 0xffe49e, intensity: 4.2 },
    // Cool platinum silver side rim
    { pos: [-9, 2, 3], rot: [0, Math.PI / 2.4, 0], size: [10, 6], color: 0xdbeafe, intensity: 3.4 },
    // Warm amber gold right accent
    { pos: [9, -1, 4], rot: [0, -Math.PI / 2.2, 0], size: [9, 5], color: 0xd4af37, intensity: 3.8 },
    // Soft silver floor bounce
    { pos: [0, -8, 0], rot: [-Math.PI / 2, 0, 0], size: [16, 16], color: 0x94a3b8, intensity: 1.4 },
    // Crisp specular back rim
    { pos: [0, 3, -9], rot: [0, 0, 0], size: [14, 3], color: 0xffffff, intensity: 3.0 },
  ];

  for (const p of panels) {
    const geo = new THREE.PlaneGeometry(p.size[0], p.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return renderTarget.texture;
}
