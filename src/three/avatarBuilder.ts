import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type AvatarPose = 'seated' | 'standing' | 'contact';

export interface BuiltAvatar {
  group: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  eyes: THREE.Mesh[];
}

/**
 * Stylized 3D developer character:
 * Warm skin tone, layered chestnut-brown hair, no glasses, studio headphones around the neck,
 * olive-green t-shirt, smartwatch on left wrist, tapered dark chinos, and classic Converse-style sneakers.
 */
export function buildAvatar(
  pose: AvatarPose,
  materialOverride?: THREE.Material | ((baseColor: number) => THREE.Material),
): BuiltAvatar {
  const makeMat = (color: number, roughness = 0.48, metalness = 0.05): THREE.Material => {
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
    });
  };

  const group = new THREE.Group();

  // Curated materials: chestnut brown hair, olive green tee, Converse canvas/rubber
  const skinMat = makeMat(0xe5b38a, 0.46, 0.02);
  const hairMat = makeMat(0x5c3a21, 0.54, 0.06);
  const oliveTeeMat = makeMat(0x556b2f, 0.68, 0.02);
  const oliveCollarMat = makeMat(0x475a26, 0.72, 0.02);
  const orangeMat = makeMat(0xff8000, 0.34, 0.1);
  const pantsMat = makeMat(0x1e2536, 0.68, 0.04);
  const canvasMat = makeMat(0x1c1f26, 0.74, 0.02);
  const rubberWhiteMat = makeMat(0xfaf7f2, 0.34, 0.02);
  const foxingStripeMat = makeMat(0x181a20, 0.45, 0.04);
  const headphoneMat = makeMat(0x1f2636, 0.32, 0.35);
  const watchBandMat = makeMat(0x161922, 0.35, 0.25);
  const eyeMat = makeMat(0x1a1412, 0.12, 0.15);
  const eyeWhiteMat = makeMat(0xffffff, 0.1, 0.05);
  const cheekMat = makeMat(0xe08d72, 0.62, 0.0);

  // =========================================
  // Torso: Clean Fitted Olive-Green T-Shirt
  // =========================================
  const torso = new THREE.Mesh(
    new RoundedBoxGeometry(0.56, 0.74, 0.36, 5, 0.14),
    oliveTeeMat,
  );
  torso.position.set(0, 1.08, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);

  // Subtle ribbed crew-neck collar
  const crewCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.032, 10, 24),
    oliveCollarMat,
  );
  crewCollar.rotation.x = Math.PI / 2;
  crewCollar.position.set(0, 1.435, 0.01);
  group.add(crewCollar);

  // Studio Headphones resting around neck (dark cups + subtle orange ring)
  const neckBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.03, 10, 24, Math.PI * 1.25),
    headphoneMat,
  );
  neckBand.rotation.x = Math.PI / 2 + 0.25;
  neckBand.rotation.z = Math.PI * 0.88;
  neckBand.position.set(0, 1.44, 0.02);
  group.add(neckBand);

  [-0.19, 0.19].forEach((x, idx) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.084, 0.064, 20), headphoneMat);
    cup.position.set(x, 1.395, 0.16);
    cup.rotation.set(0.4, idx === 0 ? 0.45 : -0.45, Math.PI / 2);
    cup.castShadow = true;
    group.add(cup);

    const cupAccent = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.011, 8, 20), orangeMat);
    cupAccent.position.set(x + (idx === 0 ? -0.028 : 0.028), 1.395, 0.17);
    cupAccent.rotation.y = idx === 0 ? 1.1 : -1.1;
    group.add(cupAccent);
  });

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.118, 0.18, 18), skinMat);
  neck.position.set(0, 1.5, 0);
  group.add(neck);

  // =========================================
  // Head Group (Chestnut Hair, Clean Face, No Glasses)
  // =========================================
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.88, 0);
  group.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.395, 32, 26), skinMat);
  head.scale.set(0.98, 1.04, 0.96);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), skinMat);
  chin.position.set(0, -0.2, 0.07);
  chin.scale.set(1.02, 0.78, 0.92);
  headGroup.add(chin);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), skinMat);
  nose.position.set(0, -0.04, 0.375);
  nose.scale.set(0.85, 1.05, 1.15);
  headGroup.add(nose);

  const earGeo = new THREE.SphereGeometry(0.082, 14, 14);
  [-0.385, 0.385].forEach((x) => {
    const ear = new THREE.Mesh(earGeo, skinMat);
    ear.position.set(x, -0.02, 0.0);
    ear.scale.set(0.65, 1.08, 0.85);
    headGroup.add(ear);
  });

  // Layered Chestnut-Brown Hair with Textured Side Sweep
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.415, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat,
  );
  hairCrown.position.set(0, 0.07, -0.01);
  hairCrown.rotation.x = -0.14;
  hairCrown.castShadow = true;
  headGroup.add(hairCrown);

  const lockSpecs: Array<[number, number, number, number, number, number, number, number]> = [
    [-0.18, 0.36, 0.16, 0.105, 0.24, 0.25, 0.25, 1.05],
    [-0.02, 0.4, 0.2, 0.115, 0.28, 0.2, 0.15, 1.18],
    [0.16, 0.37, 0.18, 0.105, 0.25, 0.22, -0.1, 1.28],
    [0.26, 0.27, 0.06, 0.095, 0.2, 0.1, -0.35, -0.6],
    [-0.27, 0.26, 0.04, 0.09, 0.2, 0.1, 0.35, 0.6],
    [0.0, 0.33, -0.14, 0.14, 0.28, -0.35, 0, 1.55],
  ];
  lockSpecs.forEach(([x, y, z, r, len, rx, ry, rz]) => {
    const lock = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 10, 14), hairMat);
    lock.position.set(x, y, z);
    lock.rotation.set(rx, ry, rz);
    lock.castShadow = true;
    headGroup.add(lock);
  });

  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.355, 22, 18), hairMat);
  hairBack.position.set(0, 0.01, -0.12);
  hairBack.scale.set(0.96, 0.92, 0.88);
  headGroup.add(hairBack);

  // Expressive Eyes with Double Specular Catchlights (no glasses)
  const eyes: THREE.Mesh[] = [];
  const eyeGeo = new THREE.SphereGeometry(0.06, 16, 16);
  const hlBigGeo = new THREE.SphereGeometry(0.021, 10, 10);
  const hlSmallGeo = new THREE.SphereGeometry(0.01, 8, 8);

  [-0.135, 0.135].forEach((x) => {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(x, 0.01, 0.355);
    eye.scale.set(0.95, 1.15, 0.58);
    headGroup.add(eye);
    eyes.push(eye);

    const hl1 = new THREE.Mesh(hlBigGeo, eyeWhiteMat);
    hl1.position.set(x + 0.02, 0.036, 0.392);
    const hl2 = new THREE.Mesh(hlSmallGeo, eyeWhiteMat);
    hl2.position.set(x - 0.018, -0.012, 0.394);
    headGroup.add(hl1, hl2);
  });

  // Matching Chestnut-Brown Eyebrows
  const browGeo = new THREE.CapsuleGeometry(0.017, 0.09, 6, 10);
  [-0.142, 0.142].forEach((x, idx) => {
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(x, 0.135, 0.362);
    brow.rotation.z = idx === 0 ? 1.48 : -1.48;
    headGroup.add(brow);
  });

  const cheekGeo = new THREE.SphereGeometry(0.048, 12, 12);
  [-0.22, 0.22].forEach((x) => {
    const cheek = new THREE.Mesh(cheekGeo, cheekMat);
    cheek.position.set(x, -0.095, 0.32);
    cheek.scale.set(1.2, 0.55, 0.35);
    headGroup.add(cheek);
  });

  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.013, 10, 20, Math.PI * 0.92),
    hairMat,
  );
  smile.position.set(0, -0.145, 0.36);
  smile.rotation.z = Math.PI + 0.12;
  headGroup.add(smile);

  // =========================================
  // Articulated Arms (Olive Short Sleeves + Smartwatch)
  // =========================================
  const buildArm = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.355, 1.34, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.102, 0.18, 10, 14), oliveTeeMat);
    sleeve.position.y = -0.11;
    sleeve.castShadow = true;
    pivot.add(sleeve);

    const sleeveHem = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.016, 8, 18), oliveCollarMat);
    sleeveHem.rotation.x = Math.PI / 2;
    sleeveHem.position.y = -0.22;
    pivot.add(sleeveHem);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.25, 10, 14), skinMat);
    forearm.position.set(0, -0.39, 0.07);
    forearm.rotation.x = -0.45;
    forearm.castShadow = true;
    pivot.add(forearm);

    if (side === -1) {
      const watchBand = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.014, 8, 18), watchBandMat);
      watchBand.position.set(0, -0.46, 0.13);
      watchBand.rotation.x = Math.PI / 2 - 0.45;
      pivot.add(watchBand);

      const watchFace = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.065, 0.02, 2, 0.01), orangeMat);
      watchFace.position.set(-0.07, -0.46, 0.15);
      watchFace.rotation.y = -0.8;
      pivot.add(watchFace);
    }

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 14), skinMat);
    hand.position.set(0, -0.52, 0.18);
    pivot.add(hand);

    return pivot;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  if (pose === 'seated') {
    leftArm.rotation.set(-0.92, 0.16, 0.12);
    rightArm.rotation.set(-0.92, -0.16, -0.12);
  } else if (pose === 'contact') {
    leftArm.rotation.set(0.12, 0.08, 0.2);
    rightArm.rotation.set(-2.35, -0.18, -0.35);
  } else {
    leftArm.rotation.set(0.08, 0, 0.16);
    rightArm.rotation.set(0.08, 0, -0.16);
  }

  group.add(leftArm, rightArm);

  // =========================================
  // Legs & Classic Converse-Style High-Top Sneakers
  // =========================================
  const buildConverse = (side: -1 | 1): THREE.Group => {
    const s = new THREE.Group();

    // Thick white vulcanized rubber midsole + dark foxing line
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.195, 0.056, 0.32, 3, 0.02), rubberWhiteMat);
    sole.position.set(0, -0.052, 0.005);
    sole.castShadow = true;
    s.add(sole);

    const foxingStripe = new THREE.Mesh(
      new RoundedBoxGeometry(0.199, 0.012, 0.324, 2, 0.005),
      foxingStripeMat,
    );
    foxingStripe.position.set(0, -0.036, 0.005);
    s.add(foxingStripe);

    // Classic dark canvas upper (low body + high-top ankle collar)
    const upper = new THREE.Mesh(new RoundedBoxGeometry(0.172, 0.095, 0.24, 3, 0.026), canvasMat);
    upper.position.set(0, 0.012, -0.025);
    upper.castShadow = true;
    s.add(upper);

    const highTopCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.086, 0.092, 0.115, 18),
      canvasMat,
    );
    highTopCollar.position.set(0, 0.09, -0.055);
    highTopCollar.castShadow = true;
    s.add(highTopCollar);

    // Iconic rounded white rubber toe cap
    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), rubberWhiteMat);
    toeCap.scale.set(0.98, 0.62, 1.05);
    toeCap.position.set(0, -0.005, 0.105);
    toeCap.castShadow = true;
    s.add(toeCap);

    // Crisp white laces running up the canvas tongue
    for (let i = 0; i < 4; i++) {
      const lace = new THREE.Mesh(new RoundedBoxGeometry(0.082, 0.012, 0.018, 2, 0.005), rubberWhiteMat);
      lace.position.set(0, 0.042 + i * 0.024, 0.052 - i * 0.016);
      lace.rotation.x = 0.45;
      s.add(lace);
    }

    // Iconic circular white Converse ankle patch on inner/outer side
    const patch = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.008, 18), rubberWhiteMat);
    patch.rotation.z = Math.PI / 2;
    patch.position.set(side * -0.088, 0.092, -0.052);
    s.add(patch);

    return s;
  };

  const buildLeg = (side: -1 | 1): THREE.Group => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.155, 0.72, 0);

    if (pose === 'seated') {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.34, 10, 14), pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(0, 0, 0.2);
      thigh.castShadow = true;
      legGroup.add(thigh);

      const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.35, 10, 14), pantsMat);
      calf.position.set(0, -0.22, 0.4);
      calf.castShadow = true;
      legGroup.add(calf);

      const shoe = buildConverse(side);
      shoe.position.set(0, -0.49, 0.46);
      legGroup.add(shoe);
    } else {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.108, 0.46, 10, 14), pantsMat);
      leg.position.y = -0.26;
      leg.castShadow = true;
      legGroup.add(leg);

      const shoe = buildConverse(side);
      shoe.position.set(0, -0.63, 0.06);
      legGroup.add(shoe);
    }

    return legGroup;
  };

  group.add(buildLeg(-1), buildLeg(1));

  return { group, headGroup, leftArm, rightArm, eyes };
}
