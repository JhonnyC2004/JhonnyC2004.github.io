import * as THREE from 'three';

export type AvatarPose = 'seated' | 'standing' | 'contact';

export interface BuiltAvatar {
  group: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
}

export function buildAvatar(
  pose: AvatarPose,
  materialOverride?: THREE.Material | ((baseColor: number) => THREE.Material),
): BuiltAvatar {
  const makeMat = (color: number, roughness = 0.58, metalness = 0.04): THREE.Material => {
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

  const skinMat = makeMat(0xf4c7a1, 0.52);
  const hairMat = makeMat(0x2c201b, 0.65);
  const shirtMat = makeMat(0x1f2430, 0.72);
  const accentShirtMat = makeMat(0xff8000, 0.45);
  const pantsMat = makeMat(0x181c24, 0.76);
  const shoeMat = makeMat(0x252830, 0.55);
  const soleMat = makeMat(0xfaf5eb, 0.45);
  const eyeMat = makeMat(0x15171c, 0.2);
  const eyeWhiteMat = makeMat(0xffffff, 0.15);
  const cheekMat = makeMat(0xf39c88, 0.65);

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.42, 12, 20), shirtMat);
  torso.position.y = 1.08;
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);

  // Subtle orange hoodie lace / pocket accent
  const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), accentShirtMat);
  chestStripe.position.set(0.11, 1.18, 0.3);
  group.add(chestStripe);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.16, 16), skinMat);
  neck.position.y = 1.5;
  group.add(neck);

  // Head group (tracks pointer)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.85, 0);
  group.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 24), skinMat);
  head.scale.set(1.04, 0.96, 0.98);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.09, 14, 14);
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.position.set(-0.42, -0.02, 0.02);
  const rightEar = new THREE.Mesh(earGeo, skinMat);
  rightEar.position.set(0.42, -0.02, 0.02);
  headGroup.add(leftEar, rightEar);

  // Stylized sculpted clay hair cap
  const hairTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.445, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat,
  );
  hairTop.position.set(0, 0.04, -0.02);
  hairTop.rotation.x = -0.18;
  hairTop.castShadow = true;
  headGroup.add(hairTop);

  // Hair front bangs / volume sweep
  const bang1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.24, 10, 16), hairMat);
  bang1.position.set(-0.14, 0.27, 0.31);
  bang1.rotation.set(0.2, 0.15, 1.18);
  headGroup.add(bang1);

  const bang2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.22, 10, 16), hairMat);
  bang2.position.set(0.15, 0.28, 0.3);
  bang2.rotation.set(0.22, -0.2, -1.25);
  headGroup.add(bang2);

  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 18), hairMat);
  hairBack.position.set(0, -0.05, -0.15);
  headGroup.add(hairBack);

  // Eyes
  const eyeGeo = new THREE.SphereGeometry(0.068, 16, 16);
  const eyeHighlightGeo = new THREE.SphereGeometry(0.022, 10, 10);

  [-0.145, 0.145].forEach((x) => {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(x, -0.02, 0.37);
    eye.scale.set(0.92, 1.12, 0.65);
    headGroup.add(eye);

    const hl = new THREE.Mesh(eyeHighlightGeo, eyeWhiteMat);
    hl.position.set(x + 0.022, 0.015, 0.415);
    headGroup.add(hl);
  });

  // Eyebrows
  const browGeo = new THREE.CapsuleGeometry(0.018, 0.085, 6, 10);
  [-0.15, 0.15].forEach((x, idx) => {
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(x, 0.11, 0.39);
    brow.rotation.z = idx === 0 ? 1.48 : -1.48;
    headGroup.add(brow);
  });

  // Soft cheeks
  const cheekGeo = new THREE.SphereGeometry(0.055, 12, 12);
  [-0.24, 0.24].forEach((x) => {
    const cheek = new THREE.Mesh(cheekGeo, cheekMat);
    cheek.position.set(x, -0.11, 0.33);
    cheek.scale.set(1.2, 0.6, 0.4);
    headGroup.add(cheek);
  });

  // Friendly smile arc
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.065, 0.014, 10, 18, Math.PI),
    hairMat,
  );
  smile.position.set(0, -0.14, 0.385);
  smile.rotation.z = Math.PI;
  headGroup.add(smile);

  // Arms
  const buildArm = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.39, 1.32, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.22, 10, 14), shirtMat);
    sleeve.position.y = -0.14;
    sleeve.castShadow = true;
    pivot.add(sleeve);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.22, 10, 14), skinMat);
    forearm.position.set(0, -0.37, 0.08);
    forearm.rotation.x = -0.45;
    forearm.castShadow = true;
    pivot.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 14), skinMat);
    hand.position.set(0, -0.49, 0.18);
    pivot.add(hand);

    return pivot;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  if (pose === 'seated') {
    leftArm.rotation.set(-0.95, 0.18, 0.15);
    rightArm.rotation.set(-0.95, -0.18, -0.15);
  } else if (pose === 'contact') {
    leftArm.rotation.set(-0.82, 0.55, 0.42);
    rightArm.rotation.set(-0.78, -0.58, -0.42);
  } else {
    leftArm.rotation.set(0.08, 0, 0.16);
    rightArm.rotation.set(0.08, 0, -0.16);
  }

  group.add(leftArm, rightArm);

  // Legs + Sneakers
  const buildLeg = (side: -1 | 1): THREE.Group => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.155, 0.72, 0);

    if (pose === 'seated') {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.34, 10, 14), pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(0, 0, 0.2);
      thigh.castShadow = true;
      legGroup.add(thigh);

      const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.38, 10, 14), pantsMat);
      calf.position.set(0, -0.24, 0.4);
      calf.castShadow = true;
      legGroup.add(calf);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
      shoe.position.set(0, -0.49, 0.46);
      shoe.castShadow = true;
      legGroup.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.04, 0.3), soleMat);
      sole.position.set(0, -0.54, 0.46);
      legGroup.add(sole);
    } else {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.112, 0.48, 10, 14), pantsMat);
      leg.position.y = -0.28;
      leg.castShadow = true;
      legGroup.add(leg);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.29), shoeMat);
      shoe.position.set(0, -0.63, 0.06);
      shoe.castShadow = true;
      legGroup.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.195, 0.042, 0.31), soleMat);
      sole.position.set(0, -0.685, 0.06);
      legGroup.add(sole);
    }

    return legGroup;
  };

  group.add(buildLeg(-1), buildLeg(1));

  return { group, headGroup, leftArm, rightArm };
}
