import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildAvatar } from './avatarBuilder';
import type { SceneController } from './HeroWorkstationScene';

export function createContactDeliveryScene(
  renderer: THREE.WebGLRenderer,
  envMap?: THREE.Texture,
): SceneController {
  const scene = new THREE.Scene();
  if (envMap) {
    scene.environment = envMap;
    scene.environmentIntensity = 0.6;
  }

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 45);
  camera.position.set(1.25, 1.88, 4.8);
  camera.lookAt(0, 1.1, 0);

  const hemi = new THREE.HemisphereLight(0xfffaf0, 0x3b5998, 1.2);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.45);
  keyLight.position.set(4, 6, 4.5);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const blueFill = new THREE.DirectionalLight(0x38bdf8, 0.72);
  blueFill.position.set(-4, 3, 2);
  scene.add(blueFill);

  const root = new THREE.Group();
  root.position.set(0.15, -0.1, 0);
  scene.add(root);

  // Redesigned Avatar giving a friendly wave
  const avatar = buildAvatar('contact');
  avatar.group.position.set(-0.34, 0.12, 0);
  avatar.group.rotation.y = 0.22;
  root.add(avatar.group);

  // Beveled delivery boxes + floating sealed envelopes
  const boxMat1 = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.76 });
  const boxMat2 = new THREE.MeshStandardMaterial({ color: 0xc6915f, roughness: 0.78 });
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0xf4e3c9, roughness: 0.5 });
  const sealMat = new THREE.MeshStandardMaterial({ color: 0xff8000, roughness: 0.32 });
  const envelopeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38 });

  const makeBox = (w: number, h: number, d: number, mat: THREE.Material): THREE.Group => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, 0.03), mat);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const tape = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.03, 0.12), tapeMat);
    tape.position.y = h / 2 - 0.005;
    g.add(tape);

    const label = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.12, 0.016, 2, 0.006), envelopeMat);
    label.position.set(w * 0.16, 0.04, d / 2 + 0.006);
    g.add(label);

    return g;
  };

  const b1 = makeBox(0.76, 0.58, 0.68, boxMat1);
  b1.position.set(0.72, 0.38, -0.1);
  b1.rotation.y = -0.22;
  root.add(b1);

  const b2 = makeBox(0.56, 0.44, 0.52, boxMat2);
  b2.position.set(0.76, 0.89, -0.08);
  b2.rotation.y = 0.16;
  root.add(b2);

  const b3 = makeBox(0.42, 0.32, 0.42, boxMat1);
  b3.position.set(0.28, 0.25, 0.52);
  b3.rotation.y = 0.35;
  root.add(b3);

  const envelopes: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];
  const envPositions: Array<[number, number, number, number]> = [
    [-1.12, 1.54, 0.38, 0.2],
    [0.98, 1.56, 0.35, -0.26],
    [0.2, 2.28, -0.35, 0.15],
  ];

  envPositions.forEach(([x, y, z, rz], idx) => {
    const eg = new THREE.Group();
    eg.position.set(x, y, z);
    eg.rotation.set(0.18, -0.25 + idx * 0.3, rz);

    const card = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.29, 0.028, 3, 0.012), envelopeMat);
    card.castShadow = true;
    eg.add(card);

    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.032, 20), sealMat);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.01, 0.014);
    eg.add(seal);

    root.add(eg);
    envelopes.push({ group: eg, baseY: y, phase: idx * 1.9 });
  });

  let smoothX = 0;
  let smoothY = 0;

  return {
    render(elapsed, pointerX, pointerY) {
      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      avatar.headGroup.rotation.y = smoothX * 0.38;
      avatar.headGroup.rotation.x = smoothY * 0.18;
      avatar.group.position.y = 0.12 + Math.sin(elapsed * 1.6) * 0.025;

      // Subtle breathing motion in confident crossed-arm pose
      avatar.leftArm.rotation.x = -0.88 + Math.sin(elapsed * 1.6) * 0.02;
      avatar.rightArm.rotation.x = -0.82 + Math.sin(elapsed * 1.6) * 0.02;

      const blinkCycle = elapsed % 4.5;
      const eyeScaleY = blinkCycle > 4.35 ? 0.12 : 1.0;
      avatar.eyes.forEach((eye) => {
        eye.scale.y = eyeScaleY;
      });

      envelopes.forEach((item) => {
        item.group.position.y = item.baseY + Math.sin(elapsed * 1.9 + item.phase) * 0.09;
        item.group.rotation.y = Math.sin(elapsed * 0.9 + item.phase) * 0.28;
      });

      renderer.render(scene, camera);
    },
    resize(width, height) {
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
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
