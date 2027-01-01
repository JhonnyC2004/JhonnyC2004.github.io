import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildAvatar } from './avatarBuilder';

export interface SceneController {
  render: (elapsed: number, pointerX: number, pointerY: number, scrollProgress: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
  setAudioPlaying?: (playing: boolean) => void;
  onPointerHover?: (ndcX: number, ndcY: number) => boolean;
  onPointerClick?: (ndcX: number, ndcY: number) => string | null;
}

function createCodeDisplayTexture(variant: 'primary' | 'secondary'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 640, 400);

    // Editor header bar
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

      // Left file tree
      ctx.fillStyle = '#131c31';
      ctx.fillRect(0, 34, 178, 366);
      for (let i = 0; i < 11; i++) {
        ctx.fillStyle = i === 1 || i === 5 ? '#ff8000' : '#475569';
        ctx.beginPath();
        ctx.roundRect(22 + (i % 3 === 0 ? 0 : 14), 56 + i * 28, 72 + ((i * 23) % 56), 8, 4);
        ctx.fill();
      }

      // Architecture boundary cards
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

      // Terminal pass checks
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

export function createHeroWorkstationScene(
  renderer: THREE.WebGLRenderer,
  envMap?: THREE.Texture,
): SceneController {
  const scene = new THREE.Scene();
  if (envMap) {
    scene.environment = envMap;
    scene.environmentIntensity = 0.58;
  }

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 45);
  camera.position.set(3.05, 2.68, 5.1);
  camera.lookAt(0.05, 1.08, 0.04);

  const hemi = new THREE.HemisphereLight(0xfffaf2, 0xe4d1b8, 1.0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.5);
  keyLight.position.set(4.8, 7.5, 5.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -4.2;
  keyLight.shadow.camera.right = 4.2;
  keyLight.shadow.camera.top = 4.2;
  keyLight.shadow.camera.bottom = -4.2;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6eb6ff, 0.55);
  rimLight.position.set(-4.5, 3.4, -3.5);
  scene.add(rimLight);

  const root = new THREE.Group();
  root.position.set(0.05, -0.22, 0);
  scene.add(root);

  const ceramicWhite = new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.36, metalness: 0.04 });
  const oakWood = new THREE.MeshStandardMaterial({ color: 0xc99663, roughness: 0.6 });
  const darkSlate = new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.28, metalness: 0.2 });
  const brushedAluminum = new THREE.MeshStandardMaterial({ color: 0xd4dbe6, roughness: 0.25, metalness: 0.62 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff8000, roughness: 0.38 });
  const royalBlueMat = new THREE.MeshStandardMaterial({ color: 0x0d339e, roughness: 0.4 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x34a862, roughness: 0.5 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xd97a4a, roughness: 0.58 });

  const disposables: Array<{ dispose: () => void }> = [];

  // Warm striped rounded rug
  const rugTex = createRugTexture();
  disposables.push(rugTex);
  const rug = new THREE.Mesh(
    new RoundedBoxGeometry(3.85, 0.04, 3.05, 4, 0.018),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.85 }),
  );
  rug.position.set(-0.12, 0.02, 0.25);
  rug.rotation.y = -0.16;
  rug.receiveShadow = true;
  root.add(rug);

  // Minimalist rounded white desk with oak legs
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0.16, 0, -0.34);
  root.add(deskGroup);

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

  // Dual beveled monitors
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

  // Mechanical Keyboard + Mouse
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

  // Jhonny's Coffee Mug + Animated Steam Rings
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

  // Yellow desk speaker + floating notes
  const speaker = new THREE.Group();
  speaker.position.set(1.06, 1.07, 0.12);
  speaker.rotation.y = -0.35;
  deskGroup.add(speaker);

  const speakerBox = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.3, 0.2, 4, 0.035), yellowMat);
  speakerBox.position.y = 0.15;
  speakerBox.castShadow = true;
  speaker.add(speakerBox);

  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 20), darkSlate);
  cone.rotation.x = Math.PI / 2;
  cone.position.set(0, 0.16, 0.095);
  speaker.add(cone);

  const notes: THREE.Mesh[] = [];
  [0x38bdf8, 0xff8000].forEach((color, idx) => {
    const note = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.042),
      new THREE.MeshStandardMaterial({ color, roughness: 0.3 }),
    );
    note.position.set(0.04 + idx * 0.12, 0.42 + idx * 0.18, 0);
    speaker.add(note);
    notes.push(note);
  });

  // Wall corkboard with pinned notes
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0.35, 2.4, -0.98);
  root.add(boardGroup);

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

  // Wall shelf with books & mini cactus
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-1.12, 2.24, -0.92);
  root.add(shelfGroup);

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

  // Floor potted plant (right corner)
  const plantGroup = new THREE.Group();
  plantGroup.position.set(1.62, 0, 0.62);
  root.add(plantGroup);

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

  // Sleek Beveled Ergonomic Swivel Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0.02, 0, 0.54);
  chairGroup.rotation.y = Math.PI - 0.72;
  root.add(chairGroup);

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

  // Redesigned Developer Avatar ("otro chico") sitting at the desk
  const avatar = buildAvatar('seated');
  avatar.group.position.set(0.02, 0.08, 0.46);
  avatar.group.rotation.y = Math.PI - 0.72;
  root.add(avatar.group);

  let smoothX = 0;
  let smoothY = 0;

  return {
    render(elapsed, pointerX, pointerY) {
      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      // Natural head greeting toward viewer + cursor follow
      avatar.headGroup.rotation.y = -1.86 + smoothX * 0.32;
      avatar.headGroup.rotation.x = 0.05 + smoothY * 0.16;

      // Subtle natural eye blink every ~4 seconds
      const blinkCycle = elapsed % 4.2;
      const eyeScaleY = blinkCycle > 4.04 ? 0.12 : 1.0;
      avatar.eyes.forEach((eye) => {
        eye.scale.y = eyeScaleY;
      });

      // Rhythmic typing hands
      avatar.leftArm.rotation.x = -0.92 + Math.sin(elapsed * 6.5) * 0.045;
      avatar.rightArm.rotation.x = -0.92 + Math.cos(elapsed * 7.1) * 0.045;

      // Coffee steam rising smoothly
      steamRings.forEach((r, idx) => {
        const cycle = (elapsed * 0.5 + idx * 0.33) % 1;
        r.position.y = 0.22 + cycle * 0.3;
        r.position.x = Math.sin(elapsed * 2 + idx) * 0.022;
        const sc = 0.65 + cycle * 0.75;
        r.scale.set(sc, sc, 1);
      });

      notes.forEach((n, idx) => {
        n.position.y = 0.42 + idx * 0.16 + Math.sin(elapsed * 2.4 + idx * 1.4) * 0.06;
        n.rotation.y = elapsed * 1.5;
      });

      camera.position.x = 3.05 + smoothX * 0.42;
      camera.position.y = 2.68 - smoothY * 0.22;
      camera.lookAt(0.05, 1.08, 0.04);

      renderer.render(scene, camera);
    },
    resize(width, height) {
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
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
