import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildAvatar } from './avatarBuilder';
import type { SceneController } from './HeroWorkstationScene';

function createCodeDisplayTexture(variant: 'primary' | 'secondary'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 640, 400);

    ctx.fillStyle = '#162038';
    ctx.fillRect(0, 0, 640, 34);
    ['#ef4444', '#f59e0b', '#22c55e'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(20 + idx * 17, 17, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    if (variant === 'primary') {
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('portfolio.architecture.ts', 86, 21);

      const palette = ['#38bdf8', '#ff8000', '#a78bfa', '#34d399', '#e2e8f0', '#fbbf24'];
      for (let row = 0; row < 15; row++) {
        const y = 54 + row * 22;
        let x = 28 + (row % 3 === 0 ? 0 : (row % 3) * 20);
        const tokens = 2 + (row % 4);
        for (let t = 0; t < tokens; t++) {
          const w = 44 + ((row * 29 + t * 41) % 92);
          ctx.fillStyle = palette[(row + t) % palette.length];
          ctx.beginPath();
          ctx.roundRect(x, y, Math.min(w, 600 - x), 8, 4);
          ctx.fill();
          x += w + 12;
          if (x > 580) break;
        }
      }
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('system.status', 86, 21);

      ctx.fillStyle = '#131c31';
      ctx.fillRect(0, 34, 178, 366);
      for (let i = 0; i < 11; i++) {
        ctx.fillStyle = i === 1 || i === 5 ? '#ff8000' : '#475569';
        ctx.beginPath();
        ctx.roundRect(22 + (i % 3 === 0 ? 0 : 14), 56 + i * 28, 72 + ((i * 23) % 56), 8, 4);
        ctx.fill();
      }

      ctx.fillStyle = '#16223d';
      ctx.beginPath();
      ctx.roundRect(204, 56, 408, 152, 14);
      ctx.fill();

      [
        { label: 'UI', x: 226, color: '#38bdf8' },
        { label: 'API', x: 354, color: '#ff8000' },
        { label: 'DB', x: 482, color: '#34d399' },
      ].forEach((node) => {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(node.x, 96, 102, 72, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = node.color;
        ctx.font = 'bold 16px monospace';
        ctx.fillText(node.label, node.x + 36, 138);
      });

      ctx.fillStyle = '#16223d';
      ctx.beginPath();
      ctx.roundRect(204, 228, 408, 144, 14);
      ctx.fill();
      ['✓ build · 0 errors', '✓ tests · passed', '● aws ecs · healthy'].forEach((line, idx) => {
        ctx.fillStyle = idx === 2 ? '#ff8000' : '#34d399';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(line, 226, 266 + idx * 34);
      });
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRugTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ff8c1a';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#ffb838';
    ctx.fillRect(42, 42, 428, 428);
    ctx.fillStyle = '#ffd966';
    ctx.fillRect(92, 92, 328, 328);
    ctx.fillStyle = '#ffebb3';
    ctx.fillRect(148, 148, 216, 216);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Unified Full-Viewport Sticky Intro Scene (Hero Workstation -> Camera Glide -> Hologram Scanner):
 * Replicates the seamless scroll-choreographed transition of the reference portfolio on a single WebGL canvas.
 *
 * Scroll timeline (p in 0..1):
 * - 0.00 -> 0.22: Hero desk on right side (desktop) with seated avatar, steam, music notes
 * - 0.16 -> 0.42: Camera smoothly arcs & zooms into center stage; workstation lifts/recedes out;
 *                 hologram floor grid, glowing pedestal, and standing avatar glide cleanly into view
 * - 0.42 -> 0.84: Cyan scan ring sweeps from feet to head, transforming solid matte clay avatar into
 *                 glowing cyan wireframe hologram with rising particles
 * - 0.84 -> 1.00: Full hologram showcase holds & subtly pulls up as Skills glides over via curved notch
 */
export function createUnifiedIntroScene(
  renderer: THREE.WebGLRenderer,
  envMap?: THREE.Texture,
): SceneController {
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  if (envMap) {
    scene.environment = envMap;
    scene.environmentIntensity = 0.55;
  }

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(2.4, 2.7, 5.9);

  // Dynamic lights that blend smoothly from warm studio (Hero) -> sci-fi cobalt/cyan (Hologram)
  const hemi = new THREE.HemisphereLight(0xfffaf2, 0xe4d1b8, 1.05);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.48);
  keyLight.position.set(4.8, 7.6, 5.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 24;
  keyLight.shadow.camera.left = -5;
  keyLight.shadow.camera.right = 5;
  keyLight.shadow.camera.top = 5;
  keyLight.shadow.camera.bottom = -5;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6eb6ff, 0.6);
  rimLight.position.set(-4.5, 3.4, -3.5);
  scene.add(rimLight);

  const cyanPedestalLight = new THREE.PointLight(0x00b8ff, 0, 10);
  cyanPedestalLight.position.set(0, 0.45, 1.2);
  scene.add(cyanPedestalLight);

  const disposables: Array<{ dispose: () => void }> = [];

  // =========================================================================
  // GROUP A: HERO WORKSTATION (Positioned on right side in full-width canvas)
  // =========================================================================
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const ceramicWhite = new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.38, metalness: 0.04 });
  const oakWood = new THREE.MeshStandardMaterial({ color: 0xc99663, roughness: 0.62 });
  const darkSlate = new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.3, metalness: 0.2 });
  const brushedAluminum = new THREE.MeshStandardMaterial({ color: 0xd4dbe6, roughness: 0.26, metalness: 0.6 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff8000, roughness: 0.38 });
  const royalBlueMat = new THREE.MeshStandardMaterial({ color: 0x0d339e, roughness: 0.4 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x34a862, roughness: 0.52 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xd97a4a, roughness: 0.58 });

  const rugTex = createRugTexture();
  disposables.push(rugTex);
  const rug = new THREE.Mesh(
    new RoundedBoxGeometry(3.85, 0.04, 3.05, 4, 0.018),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.85 }),
  );
  rug.position.set(-0.12, 0.02, 0.25);
  rug.rotation.y = -0.16;
  rug.receiveShadow = true;
  heroGroup.add(rug);

  // Desk
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0.16, 0, -0.34);
  heroGroup.add(deskGroup);

  const tabletop = new THREE.Mesh(new RoundedBoxGeometry(2.85, 0.1, 1.18, 4, 0.036), ceramicWhite);
  tabletop.position.y = 1.02;
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  deskGroup.add(tabletop);

  const legGeo = new THREE.CylinderGeometry(0.044, 0.032, 1.0, 16);
  [
    [-1.24, -0.44],
    [1.24, -0.44],
    [-1.24, 0.44],
    [1.24, 0.44],
  ].forEach(([x, z]) => {
    const leg = new THREE.Mesh(legGeo, oakWood);
    leg.position.set(x, 0.5, z);
    leg.castShadow = true;
    deskGroup.add(leg);
  });

  // Monitors
  const primaryTex = createCodeDisplayTexture('primary');
  const secondaryTex = createCodeDisplayTexture('secondary');
  disposables.push(primaryTex, secondaryTex);

  const buildMonitor = (tex: THREE.CanvasTexture, width: number, height: number): THREE.Group => {
    const mGroup = new THREE.Group();
    const bezel = new THREE.Mesh(new RoundedBoxGeometry(width, height, 0.068, 4, 0.024), darkSlate);
    bezel.position.y = height / 2 + 0.2;
    bezel.castShadow = true;
    mGroup.add(bezel);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(width - 0.08, height - 0.08),
      new THREE.MeshBasicMaterial({ map: tex }),
    );
    screen.position.set(0, height / 2 + 0.2, 0.036);
    mGroup.add(screen);

    const neck = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.24, 0.06, 2, 0.015), brushedAluminum);
    neck.position.set(0, 0.12, -0.02);
    mGroup.add(neck);

    const base = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.03, 0.22, 3, 0.012), brushedAluminum);
    base.position.y = 0.015;
    mGroup.add(base);

    return mGroup;
  };

  const rightMonitor = buildMonitor(primaryTex, 1.18, 0.7);
  rightMonitor.position.set(0.38, 1.07, -0.22);
  rightMonitor.rotation.y = -0.18;
  deskGroup.add(rightMonitor);

  const leftMonitor = buildMonitor(secondaryTex, 0.98, 0.64);
  leftMonitor.position.set(-0.68, 1.07, -0.14);
  leftMonitor.rotation.y = 0.28;
  deskGroup.add(leftMonitor);

  // Keyboard + Mouse
  const keyboard = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.032, 0.2, 3, 0.012), darkSlate);
  keyboard.position.set(0.02, 1.086, 0.26);
  keyboard.castShadow = true;
  deskGroup.add(keyboard);

  const escKey = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.02, 0.045, 2, 0.006), orangeMat);
  escKey.position.set(-0.22, 1.105, 0.21);
  deskGroup.add(escKey);

  const mouse = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.042, 0.16, 4, 0.018), ceramicWhite);
  mouse.position.set(0.46, 1.09, 0.28);
  mouse.castShadow = true;
  deskGroup.add(mouse);

  // Coffee Mug + Animated Steam
  const mugGroup = new THREE.Group();
  mugGroup.position.set(-1.02, 1.07, 0.24);
  deskGroup.add(mugGroup);

  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.08, 0.19, 22), ceramicWhite);
  mugBody.position.y = 0.095;
  mugBody.castShadow = true;
  mugGroup.add(mugBody);

  const coffeeTop = new THREE.Mesh(
    new THREE.CircleGeometry(0.075, 20),
    new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.18 }),
  );
  coffeeTop.rotation.x = -Math.PI / 2;
  coffeeTop.position.y = 0.184;
  mugGroup.add(coffeeTop);

  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.056, 0.016, 10, 18, Math.PI),
    orangeMat,
  );
  mugHandle.position.set(-0.082, 0.098, 0);
  mugHandle.rotation.z = Math.PI / 2;
  mugGroup.add(mugHandle);

  const steamRings: THREE.Mesh[] = [];
  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.52,
    roughness: 1,
  });
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.008, 8, 18), steamMat);
    r.rotation.x = Math.PI / 2;
    r.position.y = 0.24 + i * 0.09;
    mugGroup.add(r);
    steamRings.push(r);
  }

  // Interactive yellow desk speaker + sculpted 3D musical notes + hit area
  const speaker = new THREE.Group();
  speaker.position.set(1.06, 1.07, 0.14);
  speaker.rotation.y = -0.35;
  deskGroup.add(speaker);

  const speakerMat = yellowMat.clone();
  const speakerBox = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.33, 0.22, 4, 0.04), speakerMat);
  speakerBox.position.y = 0.165;
  speakerBox.castShadow = true;
  speaker.add(speakerBox);

  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.032, 24), darkSlate);
  cone.rotation.x = Math.PI / 2;
  cone.position.set(0, 0.175, 0.102);
  speaker.add(cone);

  const coneCenter = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 14), orangeMat);
  coneCenter.scale.set(1, 1, 0.55);
  coneCenter.position.set(0, 0.175, 0.115);
  speaker.add(coneCenter);

  const speakerLedMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.2,
  });
  const speakerLed = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 12), speakerLedMat);
  speakerLed.position.set(0.082, 0.28, 0.108);
  speaker.add(speakerLed);

  // Invisible generous hitbox for effortless clicking on the 3D speaker
  const speakerHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.56, 0.48),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
  );
  speakerHitbox.position.set(0, 0.22, 0.04);
  speaker.add(speakerHitbox);

  // Sculpted 3D musical eighth-notes (♪) that float upward when music is playing
  const buildMusicNote = (color: number): THREE.Group => {
    const ng = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.25,
      roughness: 0.25,
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), mat);
    head.scale.set(1.2, 0.85, 0.7);
    head.rotation.z = 0.3;
    ng.add(head);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.125, 8), mat);
    stem.position.set(0.03, 0.062, 0);
    ng.add(stem);

    const flag = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.045, 6, 8), mat);
    flag.position.set(0.052, 0.106, 0);
    flag.rotation.z = -0.85;
    ng.add(flag);
    return ng;
  };

  const notes: THREE.Group[] = [];
  [0x38bdf8, 0xff8000, 0x0d339e].forEach((color, idx) => {
    const note = buildMusicNote(color);
    note.position.set((idx - 1) * 0.09, 0.44 + idx * 0.14, 0.02);
    note.scale.setScalar(0.001);
    speaker.add(note);
    notes.push(note);
  });

  // Corkboard
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0.35, 2.4, -0.98);
  heroGroup.add(boardGroup);

  const boardFrame = new THREE.Mesh(new RoundedBoxGeometry(1.56, 0.94, 0.065, 3, 0.025), oakWood);
  boardFrame.castShadow = true;
  boardGroup.add(boardFrame);

  const cork = new THREE.Mesh(
    new RoundedBoxGeometry(1.42, 0.8, 0.072, 3, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x9b7e62, roughness: 0.9 }),
  );
  boardGroup.add(cork);

  const note1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.42, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.7 }),
  );
  note1.position.set(-0.28, 0.04, 0.046);
  note1.rotation.z = 0.07;
  boardGroup.add(note1);

  const note2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.02), ceramicWhite);
  note2.position.set(0.28, -0.06, 0.046);
  note2.rotation.z = -0.08;
  boardGroup.add(note2);

  const pinMat = new THREE.MeshStandardMaterial({ color: 0xff8000, roughness: 0.3 });
  const pin1 = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), pinMat);
  pin1.position.set(-0.28, 0.2, 0.075);
  const pin2 = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), pinMat);
  pin2.position.set(0.28, 0.08, 0.075);
  boardGroup.add(pin1, pin2);

  // Wall shelf with books & cactus
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-1.12, 2.24, -0.92);
  heroGroup.add(shelfGroup);

  const shelfBoard = new THREE.Mesh(new RoundedBoxGeometry(0.94, 0.07, 0.28, 3, 0.02), oakWood);
  shelfBoard.castShadow = true;
  shelfGroup.add(shelfBoard);

  [0x93c5fd, 0xff8000, 0x0d339e].forEach((col, i) => {
    const book = new THREE.Mesh(
      new RoundedBoxGeometry(0.09, 0.34 - i * 0.02, 0.2, 2, 0.012),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }),
    );
    book.position.set(-0.3 + i * 0.105, 0.2, 0);
    book.castShadow = true;
    shelfGroup.add(book);
  });

  const miniPot = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.14, 18), ceramicWhite);
  miniPot.position.set(0.24, 0.105, 0);
  shelfGroup.add(miniPot);

  const cactus = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.13, 8, 12), greenMat);
  cactus.position.set(0.24, 0.24, 0);
  shelfGroup.add(cactus);

  // Floor potted plant
  const plantGroup = new THREE.Group();
  plantGroup.position.set(1.62, 0, 0.62);
  heroGroup.add(plantGroup);

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.44, 24), terracottaMat);
  pot.position.y = 0.22;
  pot.castShadow = true;
  plantGroup.add(pot);

  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.36, 8, 12), greenMat);
    const angle = (i / 5) * Math.PI * 2;
    leaf.position.set(Math.cos(angle) * 0.14, 0.58 + (i % 2) * 0.08, Math.sin(angle) * 0.14);
    leaf.rotation.set(Math.sin(angle) * 0.55, angle, -Math.cos(angle) * 0.55);
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }

  // Swivel chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0.02, 0, 0.54);
  chairGroup.rotation.y = Math.PI - 0.72;
  heroGroup.add(chairGroup);

  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.095, 0.64, 4, 0.036), ceramicWhite);
  seat.position.y = 0.64;
  seat.castShadow = true;
  chairGroup.add(seat);

  const backrest = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.74, 0.09, 4, 0.036), ceramicWhite);
  backrest.position.set(0, 1.03, -0.28);
  backrest.rotation.x = -0.08;
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const backAccent = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.055, 0.03, 2, 0.014), royalBlueMat);
  backAccent.position.set(0, 1.18, -0.335);
  chairGroup.add(backAccent);

  const chairPost = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 16), brushedAluminum);
  chairPost.position.y = 0.36;
  chairGroup.add(chairPost);

  for (let i = 0; i < 5; i++) {
    const arm = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.042, 0.05, 2, 0.014), darkSlate);
    arm.position.y = 0.1;
    arm.rotation.y = (i * Math.PI * 2) / 5;
    chairGroup.add(arm);
  }

  // Seated Avatar inside Hero Workstation
  const seatedAvatar = buildAvatar('seated');
  seatedAvatar.group.position.set(0.02, 0.08, 0.46);
  seatedAvatar.group.rotation.y = Math.PI - 0.72;
  heroGroup.add(seatedAvatar.group);

  // =========================================================================
  // GROUP B: HOLOGRAM STAGE (Pedestal, Perspective Grid, Standing Scan Avatar)
  // =========================================================================
  const holoStageGroup = new THREE.Group();
  holoStageGroup.visible = false;
  scene.add(holoStageGroup);

  const grid = new THREE.GridHelper(22, 34, 0x00b8ff, 0x0b4fc9);
  grid.position.y = -0.02;
  const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
  gridMaterials.forEach((mat) => {
    mat.transparent = true;
    mat.opacity = 0.34;
  });
  holoStageGroup.add(grid);

  const pedestalGroup = new THREE.Group();
  holoStageGroup.add(pedestalGroup);

  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.16, 1.28, 0.11, 52),
    new THREE.MeshStandardMaterial({
      color: 0x052882,
      emissive: 0x003399,
      emissiveIntensity: 0.7,
      roughness: 0.28,
    }),
  );
  baseDisc.position.y = 0.045;
  pedestalGroup.add(baseDisc);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.2, 0.028, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x00d8ff }),
  );
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = 0.11;
  pedestalGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.016, 12, 56),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.78 }),
  );
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = 0.12;
  pedestalGroup.add(innerRing);

  const solidClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const holoClipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);

  const standingRig = new THREE.Group();
  standingRig.position.y = 0.13;
  holoStageGroup.add(standingRig);

  const solidStanding = buildAvatar('standing', (baseColor) => {
    const isWhite = baseColor === 0xffffff;
    return new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: isWhite ? 0.45 : 0.76,
      metalness: 0.0,
      emissive: isWhite ? 0xffffff : 0x000000,
      emissiveIntensity: isWhite ? 0.22 : 0,
      clippingPlanes: [solidClipPlane],
    });
  });
  standingRig.add(solidStanding.group);

  const holoFillMat = new THREE.MeshStandardMaterial({
    color: 0x00b8ff,
    emissive: 0x00b8ff,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.3,
    roughness: 0.2,
    clippingPlanes: [holoClipPlane],
  });

  const holoWireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.68,
    clippingPlanes: [holoClipPlane],
  });

  const holoStandingFill = buildAvatar('standing', holoFillMat);
  const holoStandingWire = buildAvatar('standing', holoWireMat);
  holoStandingWire.group.scale.setScalar(1.008);
  standingRig.add(holoStandingFill.group, holoStandingWire.group);

  const scanRingGroup = new THREE.Group();
  holoStageGroup.add(scanRingGroup);

  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.8, 0.022, 12, 60),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc }),
  );
  scanRing.rotation.x = Math.PI / 2;
  scanRingGroup.add(scanRing);

  const scanGlowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.78, 44),
    new THREE.MeshBasicMaterial({
      color: 0x00b8ff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    }),
  );
  scanGlowDisc.rotation.x = Math.PI / 2;
  scanRingGroup.add(scanGlowDisc);

  // Rising cyan telemetry particles
  const particleCount = 68;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.95 + Math.random() * 1.45;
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
  holoStageGroup.add(particles);

  let smoothX = 0;
  let smoothY = 0;
  let smoothProgress = 0;
  let viewportAspect = 1.6;
  let audioPlaying = false;
  let speakerHovered = false;
  let speakerScaleSmooth = 1;
  let notePowerSmooth = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const isHittingSpeaker = (ndcX: number, ndcY: number): boolean => {
    if (!heroGroup.visible || smoothProgress > 0.24) return false;
    pointerNdc.set(ndcX, ndcY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObject(speakerHitbox, false);
    return hits.length > 0;
  };

  // Color helpers for smooth light transitions
  const warmSky = new THREE.Color(0xfffaf2);
  const holoSky = new THREE.Color(0x8fd8ff);
  const warmGround = new THREE.Color(0xe4d1b8);
  const holoGround = new THREE.Color(0x031854);
  const camPos = new THREE.Vector3();
  const camTarget = new THREE.Vector3();

  return {
    render(elapsed, pointerX, pointerY, scrollProgress) {
      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;
      smoothProgress += (THREE.MathUtils.clamp(scrollProgress, 0, 1) - smoothProgress) * 0.1;

      const p = smoothProgress;
      const isMobile = viewportAspect < 0.95;

      // 1. Transition weights across the unified timeline
      const stageBlend = smoothstep(0.14, 0.36, p); // 0 = Hero, 1 = Hologram Stage
      const heroExit = smoothstep(0.12, 0.34, p);
      const holoEnter = smoothstep(0.22, 0.4, p);
      const scanRatio = smoothstep(0.38, 0.84, p); // 0 -> 1 scan sweep
      const exitLift = smoothstep(0.88, 1.0, p);

      // Blend lighting smoothly from warm studio cream -> deep cobalt hologram
      hemi.color.copy(warmSky).lerp(holoSky, stageBlend);
      hemi.groundColor.copy(warmGround).lerp(holoGround, stageBlend);
      cyanPedestalLight.intensity = holoEnter * 3.6;

      // 2. Hero workstation placement & smooth scroll departure
      // On desktop, offset desk cleanly to the right half of the full-viewport canvas
      const heroBaseX = isMobile ? 0.0 : 1.38;
      const heroBaseY = isMobile ? -0.82 : -0.28;
      heroGroup.visible = heroExit < 0.99;
      if (heroGroup.visible) {
        heroGroup.position.set(
          heroBaseX + heroExit * 0.85,
          heroBaseY + heroExit * 2.1,
          -heroExit * 2.2,
        );
        heroGroup.rotation.y = -heroExit * 0.42;
        const heroScale = Math.max(0.01, (isMobile ? 0.78 : 0.98) * (1 - heroExit * 0.38));
        heroGroup.scale.setScalar(heroScale);

        seatedAvatar.headGroup.rotation.y = -1.86 + smoothX * 0.32;
        seatedAvatar.headGroup.rotation.x = 0.05 + smoothY * 0.16;
        seatedAvatar.leftArm.rotation.x = -0.92 + Math.sin(elapsed * 6.5) * 0.045;
        seatedAvatar.rightArm.rotation.x = -0.92 + Math.cos(elapsed * 7.1) * 0.045;

        const blink = elapsed % 4.2 > 4.04 ? 0.12 : 1.0;
        seatedAvatar.eyes.forEach((eye) => {
          eye.scale.y = blink;
        });

        steamRings.forEach((r, idx) => {
          const cycle = (elapsed * 0.5 + idx * 0.33) % 1;
          r.position.y = 0.22 + cycle * 0.3;
          r.position.x = Math.sin(elapsed * 2 + idx) * 0.022;
          const sc = 0.65 + cycle * 0.75;
          r.scale.set(sc, sc, 1);
        });

        // Interactive 3D Speaker: hover lift, beat pulse at 76 BPM, LED & floating notes
        const targetSpeakerScale = speakerHovered ? 1.13 : 1.0;
        speakerScaleSmooth += (targetSpeakerScale - speakerScaleSmooth) * 0.14;
        notePowerSmooth += ((audioPlaying ? 1 : 0) - notePowerSmooth) * 0.1;

        const beatPhase = elapsed * (76 / 60) * Math.PI * 2;
        const beatBump = audioPlaying ? Math.pow(Math.max(0, Math.sin(beatPhase)), 4) : 0;

        speaker.scale.set(
          speakerScaleSmooth * (1 + beatBump * 0.045),
          speakerScaleSmooth * (1 + beatBump * 0.03),
          speakerScaleSmooth * (1 + beatBump * 0.045),
        );
        cone.position.z = 0.102 + beatBump * 0.016;
        coneCenter.position.z = 0.115 + beatBump * 0.02;

        speakerMat.emissive.setHex(speakerHovered ? 0xff8000 : 0x000000);
        speakerMat.emissiveIntensity = speakerHovered ? 0.18 : 0;

        speakerLedMat.color.setHex(audioPlaying ? 0x34d399 : 0x64748b);
        speakerLedMat.emissive.setHex(audioPlaying ? 0x10b981 : 0x000000);
        speakerLedMat.emissiveIntensity = audioPlaying ? 1.4 : 0;

        notes.forEach((n, idx) => {
          const cycle = (elapsed * 0.42 + idx * 0.33) % 1;
          n.position.y = 0.42 + cycle * 0.56;
          n.position.x = (idx - 1) * 0.09 + Math.sin(elapsed * 2.4 + idx * 1.6) * 0.05;
          n.rotation.y = Math.sin(elapsed * 1.8 + idx) * 0.6;
          const envelope = Math.sin(cycle * Math.PI);
          const sc = Math.max(0.0001, notePowerSmooth * envelope * 1.05);
          n.scale.setScalar(sc);
          n.visible = notePowerSmooth > 0.02;
        });
      }

      // 3. Hologram stage arrival, scan sweep & smooth exit
      holoStageGroup.visible = holoEnter > 0.01;
      if (holoStageGroup.visible) {
        const riseOffset = (1 - holoEnter) * -2.2 + exitLift * 1.05;
        holoStageGroup.position.set(0, riseOffset, 0);
        const holoScale = THREE.MathUtils.lerp(0.84, isMobile ? 0.84 : 1.0, holoEnter);
        holoStageGroup.scale.setScalar(holoScale);

        // Clipping plane sweep in world Y (account for holoStageGroup.position.y!)
        const localScanY = 0.1 + scanRatio * 2.52;
        const worldScanY = riseOffset + localScanY * holoScale;
        solidClipPlane.constant = -worldScanY;
        holoClipPlane.constant = worldScanY;

        scanRingGroup.position.y = localScanY;
        scanRingGroup.visible = scanRatio > 0.01 && scanRatio < 0.995;
        const ringPulse = 1 + Math.sin(elapsed * 5.2) * 0.025;
        scanRingGroup.scale.set(ringPulse, 1, ringPulse);

        // Standing avatar rotation + subtle float + cursor look + blink
        standingRig.rotation.y =
          (1 - holoEnter) * 1.1 + Math.sin(elapsed * 0.45) * 0.24 + smoothX * 0.42;
        standingRig.position.y = 0.13 + Math.sin(elapsed * 1.8) * 0.028;

        const headYaw = smoothX * 0.22;
        solidStanding.headGroup.rotation.y = headYaw;
        holoStandingFill.headGroup.rotation.y = headYaw;
        holoStandingWire.headGroup.rotation.y = headYaw;

        const holoBlink = elapsed % 4.5 > 4.35 ? 0.12 : 1.0;
        solidStanding.eyes.forEach((eye) => {
          eye.scale.y = holoBlink;
        });

        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + 0.0045;
          if (y > 2.8) y = 0.1;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
        particles.rotation.y = elapsed * 0.14;
        outerRing.rotation.z = elapsed * 0.35;
      }

      // 4. Unified cinematic camera path: Hero isometric -> Centered Hologram Stage
      const heroCamX = (isMobile ? 2.1 : 2.35) + smoothX * 0.35;
      const heroCamY = (isMobile ? 2.55 : 2.62) - smoothY * 0.2;
      const heroCamZ = isMobile ? 6.4 : 5.75;

      const holoCamX = smoothX * 0.38;
      const holoCamY = 1.66 - smoothY * 0.16 + exitLift * 0.35;
      const holoCamZ = (isMobile ? 5.9 : 5.25) - scanRatio * 0.25;

      camPos.set(
        THREE.MathUtils.lerp(heroCamX, holoCamX, stageBlend),
        THREE.MathUtils.lerp(heroCamY, holoCamY, stageBlend),
        THREE.MathUtils.lerp(heroCamZ, holoCamZ, stageBlend),
      );
      camera.position.copy(camPos);

      camTarget.set(
        THREE.MathUtils.lerp(isMobile ? 0 : 0.08, 0, stageBlend),
        THREE.MathUtils.lerp(isMobile ? 0.65 : 1.02, 1.18 + exitLift * 0.25, stageBlend),
        0,
      );
      camera.lookAt(camTarget);

      renderer.render(scene, camera);
    },
    resize(width, height) {
      viewportAspect = width / Math.max(height, 1);
      camera.aspect = viewportAspect;
      camera.updateProjectionMatrix();
    },
    setAudioPlaying(playing) {
      audioPlaying = playing;
    },
    onPointerHover(ndcX, ndcY) {
      speakerHovered = isHittingSpeaker(ndcX, ndcY);
      return speakerHovered;
    },
    onPointerClick(ndcX, ndcY) {
      return isHittingSpeaker(ndcX, ndcY) ? 'speaker' : null;
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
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
