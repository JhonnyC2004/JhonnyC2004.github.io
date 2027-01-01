import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type AvatarPose = 'seated' | 'standing' | 'contact';

export interface BuiltAvatar {
  group: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  eyes: THREE.Object3D[];
}

/**
 * Clean matte-clay 3D developer character matching the uploaded face reference:
 * - Soft wide rounded head, smooth nose-free & blush-free face
 * - Crisp flush white sclera eyes with large espresso-brown pupils & upper-right white glint
 * - Short rounded eyebrows and small curved smile
 * - Sculpted chestnut-brown side-swept hair wave with side part and clean sideburns
 * - Olive-green t-shirt, cuffed dark trousers, white socks, Converse-style sneakers, no glasses
 */
export function buildAvatar(
  pose: AvatarPose,
  materialOverride?: THREE.Material | ((baseColor: number) => THREE.Material),
): BuiltAvatar {
  const makeMat = (
    color: number,
    roughness = 0.78,
    metalness = 0.0,
    emissive = 0x000000,
    emissiveIntensity = 0,
  ): THREE.Material => {
    if (typeof materialOverride === 'function') {
      return materialOverride(color);
    }
    if (materialOverride) {
      return materialOverride;
    }
    return new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      emissive,
      emissiveIntensity,
    });
  };

  const group = new THREE.Group();

  // Soft matte clay materials matching the reference's velvety finish
  const skinMat = makeMat(0xf5c8a2, 0.76, 0.0);
  const hairMat = makeMat(0x734e38, 0.82, 0.0);
  const darkFeatureMat = makeMat(0x3f241d, 0.65, 0.0);
  const eyeWhiteMat = makeMat(0xffffff, 0.45, 0.0, 0xffffff, 0.22);
  const oliveTeeMat = makeMat(0x5b6f3e, 0.82, 0.0);
  const oliveTrimMat = makeMat(0x4b5c32, 0.85, 0.0);
  const pantsMat = makeMat(0x25262b, 0.84, 0.0);
  const pantsCuffMat = makeMat(0x34363d, 0.82, 0.0);
  const sockWhiteMat = makeMat(0xf4f1ec, 0.8, 0.0);
  const canvasMat = makeMat(0x4d4e52, 0.78, 0.0);
  const rubberWhiteMat = makeMat(0xfaf8f5, 0.48, 0.0, 0xffffff, 0.08);
  const foxingLineMat = makeMat(0x232429, 0.6, 0.0);

  // =========================================
  // Torso: Clean Matte Olive-Green T-Shirt
  // =========================================
  const torso = new THREE.Mesh(
    new RoundedBoxGeometry(0.56, 0.68, 0.36, 6, 0.16),
    oliveTeeMat,
  );
  torso.position.set(0, 1.07, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);

  // Soft rounded shoulder dome for seamless chibi-clay neck transition
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.29, 24, 18), oliveTeeMat);
  shoulders.scale.set(1.06, 0.52, 0.72);
  shoulders.position.set(0, 1.37, 0);
  shoulders.castShadow = true;
  group.add(shoulders);

  // Subtle neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.15, 18), skinMat);
  neck.position.set(0, 1.49, 0);
  group.add(neck);

  // =========================================
  // Head Group — Exact Reference Clay Face & Hair
  // =========================================
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.88, 0);
  group.add(headGroup);

  // Wide, smoothly rounded clay head (no chin bump, no nose bump)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.41, 36, 30), skinMat);
  head.scale.set(1.1, 0.94, 0.95);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Cute rounded side ears
  const earGeo = new THREE.SphereGeometry(0.088, 18, 16);
  [-0.445, 0.445].forEach((x) => {
    const ear = new THREE.Mesh(earGeo, skinMat);
    ear.position.set(x, -0.055, -0.01);
    ear.scale.set(0.68, 1.02, 0.78);
    ear.castShadow = true;
    headGroup.add(ear);
  });

  // -----------------------------------------
  // Sculpted Chestnut-Brown Side-Swept Hair
  // -----------------------------------------
  // Smooth back & upper crown cap
  const hairBackDome = new THREE.Mesh(new THREE.SphereGeometry(0.425, 32, 26), hairMat);
  hairBackDome.scale.set(1.09, 0.95, 0.95);
  hairBackDome.position.set(0, 0.05, -0.055);
  hairBackDome.castShadow = true;
  headGroup.add(hairBackDome);

  // Main big smooth swept hair wave across top-left to right-part
  const mainWave = new THREE.Mesh(new THREE.SphereGeometry(0.36, 34, 26), hairMat);
  mainWave.scale.set(1.22, 0.66, 0.96);
  mainWave.position.set(-0.075, 0.285, 0.085);
  mainWave.rotation.set(0.14, 0.08, 0.14);
  mainWave.castShadow = true;
  headGroup.add(mainWave);

  // Sculpted swoop crest over forehead (creates the crisp diagonal hairline & overhang on viewer's left)
  const foreheadSwoop = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.34, 14, 22), hairMat);
  foreheadSwoop.scale.set(1.0, 1.0, 0.85);
  foreheadSwoop.position.set(-0.15, 0.21, 0.23);
  foreheadSwoop.rotation.set(0.22, 0.2, 1.46);
  foreheadSwoop.castShadow = true;
  headGroup.add(foreheadSwoop);

  // Right temple hair section (cleanly meets the side-part on viewer's right)
  const rightTemple = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 20), hairMat);
  rightTemple.scale.set(0.84, 1.08, 1.04);
  rightTemple.position.set(0.295, 0.14, 0.03);
  rightTemple.rotation.z = -0.22;
  rightTemple.castShadow = true;
  headGroup.add(rightTemple);

  // Clean tapered sideburns hugging both sides in front of the ears
  const sideburnGeo = new THREE.CapsuleGeometry(0.068, 0.22, 10, 16);
  const leftSideburn = new THREE.Mesh(sideburnGeo, hairMat);
  leftSideburn.position.set(-0.405, 0.0, 0.085);
  leftSideburn.rotation.set(0.08, 0.1, -0.14);
  leftSideburn.castShadow = true;
  headGroup.add(leftSideburn);

  const rightSideburn = new THREE.Mesh(sideburnGeo, hairMat);
  rightSideburn.position.set(0.405, 0.0, 0.085);
  rightSideburn.rotation.set(0.08, -0.1, 0.14);
  rightSideburn.castShadow = true;
  headGroup.add(rightSideburn);

  // -----------------------------------------
  // Crisp Flush Reference Eyes, Eyebrows & Smile
  // -----------------------------------------
  const eyes: THREE.Object3D[] = [];

  const buildFlushEye = (side: -1 | 1) => {
    const eyePivot = new THREE.Group();
    // Placed right on the front curvature of the rounded face
    eyePivot.position.set(side * 0.155, -0.02, 0.365);
    eyePivot.rotation.y = side * 0.28;
    eyePivot.rotation.x = 0.03;
    headGroup.add(eyePivot);
    eyes.push(eyePivot);

    // 1. Crisp white circular sclera
    const sclera = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.018, 28), eyeWhiteMat);
    sclera.rotation.x = Math.PI / 2;
    eyePivot.add(sclera);

    // 2. Large espresso-brown iris/pupil
    const iris = new THREE.Mesh(
      new THREE.CylinderGeometry(0.064, 0.064, 0.02, 28),
      darkFeatureMat,
    );
    iris.rotation.x = Math.PI / 2;
    iris.position.set(0, -0.002, 0.005);
    eyePivot.add(iris);

    // 3. Signature large crisp upper-right white catchlight (matching the reference's gleaming eye look)
    const glint = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.022, 20), eyeWhiteMat);
    glint.rotation.x = Math.PI / 2;
    glint.position.set(0.026, 0.022, 0.009);
    eyePivot.add(glint);
  };

  buildFlushEye(-1);
  buildFlushEye(1);

  // Short, thick rounded dark-brown eyebrows sitting cleanly above each eye
  const browGeo = new THREE.CapsuleGeometry(0.019, 0.062, 8, 12);
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(browGeo, darkFeatureMat);
    brow.position.set(side * 0.155, 0.105, 0.358);
    brow.rotation.set(0.05, side * 0.28, Math.PI / 2 + side * 0.08);
    headGroup.add(brow);
  });

  // Small minimalist dark-brown curved smile
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.054, 0.015, 10, 22, Math.PI * 0.72),
    darkFeatureMat,
  );
  smile.position.set(0, -0.145, 0.365);
  smile.rotation.z = Math.PI + 0.44;
  headGroup.add(smile);

  // =========================================
  // Articulated Arms (Olive Short Sleeves)
  // =========================================
  const buildArm = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 1.32, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.112, 0.18, 12, 16), oliveTeeMat);
    sleeve.position.y = -0.11;
    sleeve.castShadow = true;
    pivot.add(sleeve);

    const sleeveRim = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.018, 8, 18), oliveTrimMat);
    sleeveRim.rotation.x = Math.PI / 2;
    sleeveRim.position.y = -0.22;
    pivot.add(sleeveRim);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.24, 10, 16), skinMat);
    forearm.position.set(0, -0.38, 0.07);
    forearm.rotation.x = -0.45;
    forearm.castShadow = true;
    pivot.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.084, 16, 16), skinMat);
    hand.position.set(0, -0.5, 0.18);
    pivot.add(hand);

    return pivot;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  if (pose === 'seated') {
    leftArm.rotation.set(-0.92, 0.16, 0.12);
    rightArm.rotation.set(-0.92, -0.16, -0.12);
  } else if (pose === 'contact') {
    // Relaxed friendly crossed-arm / confident pose like the uploaded reference
    leftArm.rotation.set(-0.88, 0.62, 0.36);
    rightArm.rotation.set(-0.82, -0.64, -0.36);
  } else {
    leftArm.rotation.set(0.08, 0, 0.16);
    rightArm.rotation.set(0.08, 0, -0.16);
  }

  group.add(leftArm, rightArm);

  // =========================================
  // Legs (Cuffed Dark Trousers + White Socks + Converse Sneakers)
  // =========================================
  const buildConverse = (side: -1 | 1): THREE.Group => {
    const s = new THREE.Group();

    // Crisp white vulcanized rubber sole + subtle dark foxing stripe
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.198, 0.056, 0.32, 4, 0.022), rubberWhiteMat);
    sole.position.set(0, -0.052, 0.008);
    sole.castShadow = true;
    s.add(sole);

    const foxing = new THREE.Mesh(
      new RoundedBoxGeometry(0.202, 0.011, 0.324, 2, 0.005),
      foxingLineMat,
    );
    foxing.position.set(0, -0.036, 0.008);
    s.add(foxing);

    // Charcoal canvas upper
    const upper = new THREE.Mesh(new RoundedBoxGeometry(0.178, 0.1, 0.24, 4, 0.03), canvasMat);
    upper.position.set(0, 0.014, -0.022);
    upper.castShadow = true;
    s.add(upper);

    // High-top ankle cuff + crisp white sock collar peeking above
    const highTop = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.1, 20), canvasMat);
    highTop.position.set(0, 0.085, -0.052);
    highTop.castShadow = true;
    s.add(highTop);

    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.085, 0.095, 20), sockWhiteMat);
    sock.position.set(0, 0.155, -0.052);
    s.add(sock);

    // Big smooth white rubber Converse toe cap (like the reference!)
    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.094, 20, 16), rubberWhiteMat);
    toeCap.scale.set(0.98, 0.68, 1.08);
    toeCap.position.set(0, -0.002, 0.105);
    toeCap.castShadow = true;
    s.add(toeCap);

    // Clean white laces across tongue
    for (let i = 0; i < 3; i++) {
      const lace = new THREE.Mesh(new RoundedBoxGeometry(0.086, 0.014, 0.02, 2, 0.006), rubberWhiteMat);
      lace.position.set(0, 0.048 + i * 0.024, 0.048 - i * 0.016);
      lace.rotation.x = 0.42;
      s.add(lace);
    }

    // Classic circular white Converse ankle patch
    const patch = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 18), rubberWhiteMat);
    patch.rotation.z = Math.PI / 2;
    patch.position.set(side * -0.09, 0.085, -0.05);
    s.add(patch);

    return s;
  };

  const buildLeg = (side: -1 | 1): THREE.Group => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.15, 0.72, 0);

    if (pose === 'seated') {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.112, 0.34, 12, 16), pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(0, 0, 0.2);
      thigh.castShadow = true;
      legGroup.add(thigh);

      const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.098, 0.31, 12, 16), pantsMat);
      calf.position.set(0, -0.2, 0.4);
      calf.castShadow = true;
      legGroup.add(calf);

      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.018, 8, 18), pantsCuffMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(0, -0.35, 0.4);
      legGroup.add(cuff);

      const shoe = buildConverse(side);
      shoe.position.set(0, -0.49, 0.46);
      legGroup.add(shoe);
    } else {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 12, 16), pantsMat);
      leg.position.y = -0.22;
      leg.castShadow = true;
      legGroup.add(leg);

      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.106, 0.02, 8, 20), pantsCuffMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -0.42;
      legGroup.add(cuff);

      const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.08, 16), skinMat);
      ankle.position.y = -0.465;
      legGroup.add(ankle);

      const shoe = buildConverse(side);
      shoe.position.set(0, -0.63, 0.06);
      legGroup.add(shoe);
    }

    return legGroup;
  };

  group.add(buildLeg(-1), buildLeg(1));

  return { group, headGroup, leftArm, rightArm, eyes };
}
