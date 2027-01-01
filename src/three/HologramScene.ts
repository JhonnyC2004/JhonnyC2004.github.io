import * as THREE from 'three';
import { buildAvatar } from './avatarBuilder';
import type { SceneController } from './HeroWorkstationScene';

export function createHologramScene(renderer: THREE.WebGLRenderer): SceneController {
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 1.65, 5.2);
  camera.lookAt(0, 1.15, 0);

  const hemi = new THREE.HemisphereLight(0x8fd8ff, 0x031854, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.35);
  keyLight.position.set(3.2, 5.5, 4.5);
  scene.add(keyLight);

  const cyanRim = new THREE.PointLight(0x00b8ff, 3.2, 9);
  cyanRim.position.set(0, 0.35, 1.2);
  scene.add(cyanRim);

  // Perspective glowing floor grid
  const grid = new THREE.GridHelper(18, 30, 0x00b8ff, 0x0b4fc9);
  grid.position.y = -0.02;
  const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
  gridMaterials.forEach((mat) => {
    mat.transparent = true;
    mat.opacity = 0.34;
  });
  scene.add(grid);

  // Circular hologram pedestal
  const pedestalGroup = new THREE.Group();
  scene.add(pedestalGroup);

  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 1.22, 0.1, 48),
    new THREE.MeshStandardMaterial({
      color: 0x052882,
      emissive: 0x003399,
      emissiveIntensity: 0.65,
      roughness: 0.3,
    }),
  );
  baseDisc.position.y = 0.04;
  pedestalGroup.add(baseDisc);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.16, 0.028, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x00d4ff }),
  );
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = 0.1;
  pedestalGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.016, 12, 56),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.78 }),
  );
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = 0.11;
  pedestalGroup.add(innerRing);

  // Clipping planes driven by scroll progress
  const solidClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); // keeps y >= scanY
  const holoClipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0); // keeps y <= scanY

  const avatarRig = new THREE.Group();
  avatarRig.position.y = 0.12;
  scene.add(avatarRig);

  const solidAvatar = buildAvatar('standing', (baseColor) => {
    return new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: 0.52,
      metalness: 0.06,
      clippingPlanes: [solidClipPlane],
    });
  });
  avatarRig.add(solidAvatar.group);

  const holoFillMat = new THREE.MeshStandardMaterial({
    color: 0x00b8ff,
    emissive: 0x00b8ff,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.34,
    roughness: 0.2,
    clippingPlanes: [holoClipPlane],
  });

  const holoWireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.65,
    clippingPlanes: [holoClipPlane],
  });

  const holoAvatarFill = buildAvatar('standing', holoFillMat);
  const holoAvatarWire = buildAvatar('standing', holoWireMat);
  holoAvatarWire.group.scale.setScalar(1.008);
  avatarRig.add(holoAvatarFill.group, holoAvatarWire.group);

  // Moving horizontal cyan scan ring
  const scanRingGroup = new THREE.Group();
  scene.add(scanRingGroup);

  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.02, 12, 56),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc }),
  );
  scanRing.rotation.x = Math.PI / 2;
  scanRingGroup.add(scanRing);

  const scanGlowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 42),
    new THREE.MeshBasicMaterial({
      color: 0x00b8ff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    }),
  );
  scanGlowDisc.rotation.x = Math.PI / 2;
  scanRingGroup.add(scanGlowDisc);

  // Floating ambient cyan particles
  const particleCount = 64;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.9 + Math.random() * 1.4;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.random() * 2.8;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
    }),
  );
  scene.add(particles);

  let smoothScan = 0.15;
  let smoothX = 0;

  return {
    render(elapsed, pointerX, _pointerY, scrollProgress) {
      const targetScan = THREE.MathUtils.clamp(scrollProgress, 0.04, 1);
      smoothScan += (targetScan - smoothScan) * 0.1;
      smoothX += (pointerX - smoothX) * 0.07;

      // Sweep scan Y from pedestal (0.12) to above head (2.52)
      const scanY = 0.12 + smoothScan * 2.4;
      solidClipPlane.constant = -scanY;
      holoClipPlane.constant = scanY;

      scanRingGroup.position.y = scanY;
      const ringPulse = 1 + Math.sin(elapsed * 5) * 0.025;
      scanRingGroup.scale.set(ringPulse, 1, ringPulse);

      // Gentle turntable rotation + pointer tracking
      const rotY = Math.sin(elapsed * 0.45) * 0.25 + smoothX * 0.42;
      avatarRig.rotation.y = rotY;
      avatarRig.position.y = 0.12 + Math.sin(elapsed * 1.8) * 0.03;

      const headYaw = smoothX * 0.22;
      solidAvatar.headGroup.rotation.y = headYaw;
      holoAvatarFill.headGroup.rotation.y = headYaw;
      holoAvatarWire.headGroup.rotation.y = headYaw;

      // Animate floating particles upward
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + 0.004;
        if (y > 2.8) y = 0.1;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.14;

      outerRing.rotation.z = elapsed * 0.35;
      renderer.render(scene, camera);
    },
    resize(width, height) {
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    },
  };
}
