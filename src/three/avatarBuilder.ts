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
 * Redesigned stylized 3D developer character ("designer-vinyl" proportions):
 * Warm olive/tan skin, textured layered dark hair with side fade, minimalist glasses,
 * studio headphones around the neck, open cobalt overshirt over cream tee,
 * rolled sleeves with smartwatch, tapered dark chinos, and two-tone sneakers.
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

  // New curated skin & outfit palette matching portfolio colors
  const skinMat = makeMat(0xe5b38a, 0.46, 0.02);
  const hairMat = makeMat(0x19171a, 0.52, 0.08);
  const teeMat = makeMat(0xfaf5eb, 0.65, 0.02);
  const jacketMat = makeMat(0x0d339e, 0.54, 0.08);
  const orangeMat = makeMat(0xff8000, 0.34, 0.1);
  const pantsMat = makeMat(0x1e2536, 0.68, 0.04);
  const shoeMainMat = makeMat(0xfaf5eb, 0.38, 0.04);
  const shoeAccentMat = makeMat(0x0d339e, 0.4, 0.08);
  const frameMat = makeMat(0x14171f, 0.22, 0.45);
  const headphoneMat = makeMat(0x1f2636, 0.32, 0.35);
  const eyeMat = makeMat(0x151317, 0.12, 0.15);
  const eyeWhiteMat = makeMat(0xffffff, 0.1, 0.05);
  const cheekMat = makeMat(0xe08d72, 0.62, 0.0);

  // =========================================
  // Torso: Cream Tee + Open Cobalt Overshirt
  // =========================================
  const innerTorso = new THREE.Mesh(
    new RoundedBoxGeometry(0.54, 0.72, 0.36, 4, 0.12),
    teeMat,
  );
  innerTorso.position.set(0, 1.08, 0.01);
  innerTorso.castShadow = true;
  innerTorso.receiveShadow = true;
  group.add(innerTorso);

  // Jacket back panel
  const jacketBack = new THREE.Mesh(
    new RoundedBoxGeometry(0.6, 0.74, 0.24, 4, 0.1),
    jacketMat,
  );
  jacketBack.position.set(0, 1.09, -0.09);
  jacketBack.castShadow = true;
  group.add(jacketBack);

  // Jacket left & right open front lapels (reveals cream tee in center)
  [-0.21, 0.21].forEach((x) => {
    const sidePanel = new THREE.Mesh(
      new RoundedBoxGeometry(0.22, 0.73, 0.34, 4, 0.08),
      jacketMat,
    );
    sidePanel.position.set(x, 1.09, 0.025);
    sidePanel.castShadow = true;
    group.add(sidePanel);
  });

  // Jacket collar & orange chest pocket accent
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.045, 10, 22, Math.PI * 1.4),
    jacketMat,
  );
  collar.rotation.x = Math.PI / 2;
  collar.rotation.z = Math.PI * 0.8;
  collar.position.set(0, 1.44, -0.01);
  group.add(collar);

  const pocketTrim = new THREE.Mesh(
    new RoundedBoxGeometry(0.12, 0.032, 0.03, 2, 0.01),
    orangeMat,
  );
  pocketTrim.position.set(0.19, 1.21, 0.195);
  group.add(pocketTrim);

  // Studio Headphones resting around neck (cobalt cups + orange ring)
  const neckBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.032, 10, 24, Math.PI * 1.25),
    headphoneMat,
  );
  neckBand.rotation.x = Math.PI / 2 + 0.25;
  neckBand.rotation.z = Math.PI * 0.88;
  neckBand.position.set(0, 1.44, 0.02);
  group.add(neckBand);

  [-0.19, 0.19].forEach((x, idx) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 20), headphoneMat);
    cup.position.set(x, 1.4, 0.16);
    cup.rotation.set(0.4, idx === 0 ? 0.45 : -0.45, Math.PI / 2);
    cup.castShadow = true;
    group.add(cup);

    const cupAccent = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.012, 8, 20), orangeMat);
    cupAccent.position.set(x + (idx === 0 ? -0.028 : 0.028), 1.4, 0.17);
    cupAccent.rotation.y = idx === 0 ? 1.1 : -1.1;
    group.add(cupAccent);
  });

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.118, 0.18, 18), skinMat);
  neck.position.set(0, 1.5, 0);
  group.add(neck);

  // =========================================
  // Head Group (Stylized Face, Glasses & Hair)
  // =========================================
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.88, 0);
  group.add(headGroup);

  // Sculpted stylized head (slightly elongated, refined proportions)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.395, 32, 26), skinMat);
  head.scale.set(0.98, 1.04, 0.96);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Subtle sculpted chin / jaw taper
  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), skinMat);
  chin.position.set(0, -0.2, 0.07);
  chin.scale.set(1.02, 0.78, 0.92);
  headGroup.add(chin);

  // Subtle rounded nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), skinMat);
  nose.position.set(0, -0.04, 0.375);
  nose.scale.set(0.85, 1.05, 1.15);
  headGroup.add(nose);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.082, 14, 14);
  [-0.385, 0.385].forEach((x) => {
    const ear = new THREE.Mesh(earGeo, skinMat);
    ear.position.set(x, -0.02, 0.0);
    ear.scale.set(0.65, 1.08, 0.85);
    headGroup.add(ear);
  });

  // Modern Textured Fade / Side-Swept Hair
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.415, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat,
  );
  hairCrown.position.set(0, 0.07, -0.01);
  hairCrown.rotation.x = -0.14;
  hairCrown.castShadow = true;
  headGroup.add(hairCrown);

  // Layered textured top locks (swept diagonally for fresh modern look)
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

  // Clean tapered back hair fade
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.355, 22, 18), hairMat);
  hairBack.position.set(0, 0.01, -0.12);
  hairBack.scale.set(0.96, 0.92, 0.88);
  headGroup.add(hairBack);

  // Expressive Eyes with Double Specular Catchlights
  const eyes: THREE.Mesh[] = [];
  const eyeGeo = new THREE.SphereGeometry(0.058, 16, 16);
  const hlBigGeo = new THREE.SphereGeometry(0.02, 10, 10);
  const hlSmallGeo = new THREE.SphereGeometry(0.01, 8, 8);

  [-0.135, 0.135].forEach((x) => {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(x, 0.01, 0.355);
    eye.scale.set(0.95, 1.15, 0.58);
    headGroup.add(eye);
    eyes.push(eye);

    const hl1 = new THREE.Mesh(hlBigGeo, eyeWhiteMat);
    hl1.position.set(x + 0.02, 0.036, 0.39);
    const hl2 = new THREE.Mesh(hlSmallGeo, eyeWhiteMat);
    hl2.position.set(x - 0.018, -0.012, 0.392);
    headGroup.add(hl1, hl2);
  });

  // Minimalist Modern Glasses
  const lensRingGeo = new THREE.TorusGeometry(0.105, 0.013, 10, 28);
  [-0.145, 0.145].forEach((x) => {
    const rim = new THREE.Mesh(lensRingGeo, frameMat);
    rim.position.set(x, 0.01, 0.398);
    rim.scale.set(1.06, 0.92, 1);
    headGroup.add(rim);
  });

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.015, 0.016), frameMat);
  bridge.position.set(0, 0.028, 0.4);
  headGroup.add(bridge);

  [-0.258, 0.258].forEach((x, idx) => {
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.016, 0.34), frameMat);
    temple.position.set(x + (idx === 0 ? -0.05 : 0.05), 0.022, 0.23);
    temple.rotation.y = idx === 0 ? -0.22 : 0.22;
    headGroup.add(temple);
  });

  // Clean eyebrows
  const browGeo = new THREE.CapsuleGeometry(0.016, 0.088, 6, 10);
  [-0.145, 0.145].forEach((x, idx) => {
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(x, 0.14, 0.365);
    brow.rotation.z = idx === 0 ? 1.48 : -1.48;
    headGroup.add(brow);
  });

  // Subtle warm cheeks & relaxed smile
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
  // Articulated Arms (Rolled Sleeves + Smartwatch)
  // =========================================
  const buildArm = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.37, 1.34, 0);

    // Rolled cobalt overshirt sleeve
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.2, 10, 14), jacketMat);
    sleeve.position.y = -0.13;
    sleeve.castShadow = true;
    pivot.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.022, 8, 18), teeMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.25;
    pivot.add(cuff);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.23, 10, 14), skinMat);
    forearm.position.set(0, -0.39, 0.07);
    forearm.rotation.x = -0.45;
    forearm.castShadow = true;
    pivot.add(forearm);

    // Minimalist smartwatch on left wrist
    if (side === -1) {
      const watchBand = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.014, 8, 18), frameMat);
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
  // Legs & Two-Tone Designer Sneakers
  // =========================================
  const buildSneaker = (): THREE.Group => {
    const s = new THREE.Group();
    const upper = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.105, 0.29, 3, 0.03), shoeMainMat);
    upper.castShadow = true;
    s.add(upper);

    const heel = new THREE.Mesh(new RoundedBoxGeometry(0.186, 0.085, 0.11, 3, 0.024), shoeAccentMat);
    heel.position.set(0, 0.01, -0.095);
    s.add(heel);

    const tongue = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.032, 0.09, 2, 0.01), orangeMat);
    tongue.position.set(0, 0.056, 0.03);
    s.add(tongue);

    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.195, 0.044, 0.31, 3, 0.018), teeMat);
    sole.position.set(0, -0.055, 0);
    s.add(sole);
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

      const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.38, 10, 14), pantsMat);
      calf.position.set(0, -0.24, 0.4);
      calf.castShadow = true;
      legGroup.add(calf);

      const shoe = buildSneaker();
      shoe.position.set(0, -0.49, 0.46);
      legGroup.add(shoe);
    } else {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.108, 0.49, 10, 14), pantsMat);
      leg.position.y = -0.28;
      leg.castShadow = true;
      legGroup.add(leg);

      const shoe = buildSneaker();
      shoe.position.set(0, -0.63, 0.06);
      legGroup.add(shoe);
    }

    return legGroup;
  };

  group.add(buildLeg(-1), buildLeg(1));

  return { group, headGroup, leftArm, rightArm, eyes };
}
