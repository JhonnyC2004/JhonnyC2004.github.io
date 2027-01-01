import * as THREE from 'three';
import { buildAvatar } from './avatarBuilder';

export interface SceneController {
  render: (elapsed: number, pointerX: number, pointerY: number, scrollProgress: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

function createCodeTexture(variant: 'editor' | 'tree'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1e2433';
    ctx.fillRect(0, 0, 512, 320);

    // Top bar
    ctx.fillStyle = '#161b26';
    ctx.fillRect(0, 0, 512, 28);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(18 + idx * 16, 14, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    if (variant === 'editor') {
      const palette = ['#ff8000', '#38bdf8', '#a78bfa', '#34d399', '#facc15', '#cbd5e1'];
      for (let row = 0; row < 15; row++) {
        const y = 44 + row * 17;
        const indent = ((row % 4) === 0 ? 0 : (row % 3) * 18) + 28;
        let x = indent;
        const segs = 2 + (row % 4);
        for (let s = 0; s < segs; s++) {
          const w = 36 + ((row * 17 + s * 29) % 72);
          ctx.fillStyle = palette[(row + s) % palette.length];
          ctx.beginPath();
          ctx.roundRect(x, y, Math.min(w, 480 - x), 7, 3);
          ctx.fill();
          x += w + 10;
          if (x > 460) break;
        }
      }
    } else {
      // Sidebar file tree + preview panel
      ctx.fillStyle = '#171c28';
      ctx.fillRect(0, 28, 152, 292);
      for (let i = 0; i < 11; i++) {
        const y = 48 + i * 21;
        ctx.fillStyle = i === 2 || i === 6 ? '#ff8000' : '#64748b';
        ctx.beginPath();
        ctx.roundRect(18 + (i % 3 === 0 ? 0 : 14), y, 70 + ((i * 23) % 45), 7, 3);
        ctx.fill();
      }
      // Architecture diagram card on right half
      ctx.fillStyle = '#262f42';
      ctx.beginPath();
      ctx.roundRect(178, 52, 306, 112, 12);
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.roundRect(198, 76, 82, 26, 6);
      ctx.fill();

      ctx.fillStyle = '#ff8000';
      ctx.beginPath();
      ctx.roundRect(298, 76, 82, 26, 6);
      ctx.fill();

      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.roundRect(396, 76, 68, 26, 6);
      ctx.fill();

      ctx.fillStyle = '#19202e';
      ctx.beginPath();
      ctx.roundRect(178, 184, 306, 108, 12);
      ctx.fill();
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = j === 0 ? '#34d399' : '#94a3b8';
        ctx.fillRect(198, 206 + j * 18, 160 + (j % 2) * 70, 6);
      }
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
    ctx.fillStyle = '#ffbe3b';
    ctx.fillRect(42, 42, 428, 428);
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(92, 92, 328, 328);
    ctx.fillStyle = '#fff099';
    ctx.fillRect(148, 148, 216, 216);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHeroWorkstationScene(renderer: THREE.WebGLRenderer): SceneController {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(2.9, 2.75, 5.2);
  camera.lookAt(0.05, 1.05, 0);

  // Soft studio lighting
  const hemi = new THREE.HemisphereLight(0xfffaf0, 0xe8d5ba, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.45);
  keyLight.position.set(4.5, 7.2, 5.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -4.2;
  keyLight.shadow.camera.right = 4.2;
  keyLight.shadow.camera.top = 4.2;
  keyLight.shadow.camera.bottom = -4.2;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6eb6ff, 0.52);
  rimLight.position.set(-4.5, 3.2, -3.5);
  scene.add(rimLight);

  const root = new THREE.Group();
  root.position.set(0.08, -0.25, 0);
  scene.add(root);

  // Materials
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.42 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xc99663, roughness: 0.65 });
  const darkBezelMat = new THREE.MeshStandardMaterial({ color: 0x2a2f3d, roughness: 0.35 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff8000, roughness: 0.45 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0d339e, roughness: 0.45 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.42 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x43b549, roughness: 0.55 });
  const potMat = new THREE.MeshStandardMaterial({ color: 0xdfd3c3, roughness: 0.62 });

  const disposables: Array<{ dispose: () => void }> = [];

  // Floor shadow catcher + Orange/yellow rug
  const rugTex = createRugTexture();
  disposables.push(rugTex);
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.035, 3.0),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.85 }),
  );
  rug.position.set(-0.15, 0.02, 0.25);
  rug.rotation.y = -0.18;
  rug.receiveShadow = true;
  root.add(rug);

  // Minimalist desk
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0.18, 0, -0.32);
  root.add(deskGroup);

  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.1, 1.15), whiteMat);
  tabletop.position.y = 1.02;
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  deskGroup.add(tabletop);

  // 4 Tapered wood legs
  const legGeo = new THREE.CylinderGeometry(0.042, 0.032, 1.0, 14);
  [
    [-1.22, -0.44],
    [1.22, -0.44],
    [-1.22, 0.44],
    [1.22, 0.44],
  ].forEach(([x, z]) => {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(x, 0.5, z);
    leg.castShadow = true;
    deskGroup.add(leg);
  });

  // Dual Monitors
  const editorTex = createCodeTexture('editor');
  const treeTex = createCodeTexture('tree');
  disposables.push(editorTex, treeTex);

  const buildMonitor = (tex: THREE.CanvasTexture, width: number, height: number): THREE.Group => {
    const mGroup = new THREE.Group();
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.065), darkBezelMat);
    bezel.position.y = height / 2 + 0.2;
    bezel.castShadow = true;
    mGroup.add(bezel);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(width - 0.08, height - 0.08),
      new THREE.MeshBasicMaterial({ map: tex }),
    );
    screen.position.set(0, height / 2 + 0.2, 0.036);
    mGroup.add(screen);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.06), darkBezelMat);
    neck.position.set(0, 0.12, -0.02);
    mGroup.add(neck);

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.22), darkBezelMat);
    base.position.y = 0.015;
    mGroup.add(base);

    return mGroup;
  };

  const rightMonitor = buildMonitor(editorTex, 1.12, 0.68);
  rightMonitor.position.set(0.36, 1.07, -0.22);
  rightMonitor.rotation.y = -0.18;
  deskGroup.add(rightMonitor);

  const leftMonitor = buildMonitor(treeTex, 0.96, 0.62);
  leftMonitor.position.set(-0.66, 1.07, -0.15);
  leftMonitor.rotation.y = 0.26;
  deskGroup.add(leftMonitor);

  // Keyboard & Mouse
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.028, 0.19), darkBezelMat);
  keyboard.position.set(-0.02, 1.085, 0.25);
  keyboard.castShadow = true;
  deskGroup.add(keyboard);

  const mouse = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.06, 8, 12), whiteMat);
  mouse.rotation.x = Math.PI / 2;
  mouse.position.set(0.42, 1.09, 0.27);
  mouse.castShadow = true;
  deskGroup.add(mouse);

  // Jhonny's Coffee Mug + animated steam
  const mugGroup = new THREE.Group();
  mugGroup.position.set(-0.98, 1.07, 0.22);
  deskGroup.add(mugGroup);

  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.18, 20), whiteMat);
  mugBody.position.y = 0.09;
  mugBody.castShadow = true;
  mugGroup.add(mugBody);

  const coffeeTop = new THREE.Mesh(
    new THREE.CircleGeometry(0.072, 18),
    new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.2 }),
  );
  coffeeTop.rotation.x = -Math.PI / 2;
  coffeeTop.position.y = 0.175;
  mugGroup.add(coffeeTop);

  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.016, 10, 18, Math.PI),
    orangeMat,
  );
  mugHandle.position.set(-0.08, 0.095, 0);
  mugHandle.rotation.z = Math.PI / 2;
  mugGroup.add(mugHandle);

  const steamSpheres: THREE.Mesh[] = [];
  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.55,
    roughness: 1,
  });
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.032 - i * 0.004, 10, 10), steamMat);
    s.position.set((i - 1) * 0.02, 0.24 + i * 0.09, 0);
    mugGroup.add(s);
    steamSpheres.push(s);
  }

  // Yellow desk speaker + floating notes
  const speaker = new THREE.Group();
  speaker.position.set(1.02, 1.07, 0.12);
  speaker.rotation.y = -0.35;
  deskGroup.add(speaker);

  const speakerBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.2), yellowMat);
  speakerBox.position.y = 0.15;
  speakerBox.castShadow = true;
  speaker.add(speakerBox);

  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 20), darkBezelMat);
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

  // Mini Rubik's Cube
  const rubik = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), blueMat);
  rubik.position.set(0.76, 1.14, 0.26);
  rubik.rotation.y = 0.4;
  rubik.castShadow = true;
  deskGroup.add(rubik);

  // Wall corkboard with pinned notes
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0.32, 2.38, -0.98);
  root.add(boardGroup);

  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.92, 0.06), woodMat);
  boardFrame.castShadow = true;
  boardGroup.add(boardFrame);

  const cork = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.78, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x9b7e62, roughness: 0.9 }),
  );
  boardGroup.add(cork);

  const note1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.42, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.7 }),
  );
  note1.position.set(-0.28, 0.04, 0.045);
  note1.rotation.z = 0.08;
  boardGroup.add(note1);

  const note2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.02), whiteMat);
  note2.position.set(0.28, -0.06, 0.045);
  note2.rotation.z = -0.09;
  boardGroup.add(note2);

  const pinMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });
  const pin1 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pinMat);
  pin1.position.set(-0.28, 0.2, 0.075);
  const pin2 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pinMat);
  pin2.position.set(0.28, 0.08, 0.075);
  boardGroup.add(pin1, pin2);

  // Wall Shelf with books & mini cactus
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-1.12, 2.22, -0.92);
  root.add(shelfGroup);

  const shelfBoard = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.28), woodMat);
  shelfBoard.castShadow = true;
  shelfGroup.add(shelfBoard);

  const bookColors = [0x93c5fd, 0xff8000, 0x0d339e];
  bookColors.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.34 - i * 0.02, 0.2),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 }),
    );
    book.position.set(-0.3 + i * 0.105, 0.2, 0);
    book.castShadow = true;
    shelfGroup.add(book);
  });

  const miniPot = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.14, 16), whiteMat);
  miniPot.position.set(0.24, 0.105, 0);
  shelfGroup.add(miniPot);

  const cactus = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.13, 8, 12), greenMat);
  cactus.position.set(0.24, 0.24, 0);
  shelfGroup.add(cactus);

  // Floor potted plant on right
  const plantGroup = new THREE.Group();
  plantGroup.position.set(1.62, 0, 0.62);
  root.add(plantGroup);

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.44, 20), potMat);
  pot.position.y = 0.22;
  pot.castShadow = true;
  plantGroup.add(pot);

  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 8, 12), greenMat);
    const angle = (i / 5) * Math.PI * 2;
    leaf.position.set(Math.cos(angle) * 0.14, 0.58 + (i % 2) * 0.08, Math.sin(angle) * 0.14);
    leaf.rotation.set(Math.sin(angle) * 0.55, angle, -Math.cos(angle) * 0.55);
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }

  // Modern white swivel chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0.02, 0, 0.54);
  chairGroup.rotation.y = Math.PI - 0.72;
  root.add(chairGroup);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.62), whiteMat);
  seat.position.y = 0.64;
  seat.castShadow = true;
  chairGroup.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.66, 0.08), whiteMat);
  backrest.position.set(0, 0.99, -0.28);
  backrest.rotation.x = -0.08;
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const chairPost = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 12), darkBezelMat);
  chairPost.position.y = 0.36;
  chairGroup.add(chairPost);

  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.05), darkBezelMat);
    arm.position.y = 0.1;
    arm.rotation.y = (i * Math.PI) / 4;
    chairGroup.add(arm);
  }

  // Developer Avatar sitting at the desk, facing monitors and looking toward viewer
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

      // Avatar turns head softly toward viewer/cursor
      avatar.headGroup.rotation.y = -1.88 + smoothX * 0.32;
      avatar.headGroup.rotation.x = 0.06 + smoothY * 0.16;

      // Subtle typing hand cadence
      avatar.leftArm.rotation.x = -0.95 + Math.sin(elapsed * 6.5) * 0.05;
      avatar.rightArm.rotation.x = -0.95 + Math.cos(elapsed * 7.2) * 0.05;

      // Coffee steam rising smoothly
      steamSpheres.forEach((s, idx) => {
        const cycle = (elapsed * 0.55 + idx * 0.33) % 1;
        s.position.y = 0.22 + cycle * 0.32;
        s.position.x = Math.sin(elapsed * 2 + idx) * 0.025;
        const scale = 0.65 + cycle * 0.55;
        s.scale.setScalar(scale);
      });

      // Music notes bobbing
      notes.forEach((n, idx) => {
        n.position.y = 0.42 + idx * 0.16 + Math.sin(elapsed * 2.4 + idx * 1.4) * 0.06;
        n.rotation.y = elapsed * 1.5;
      });

      // Subtle camera parallax
      camera.position.x = 2.85 + smoothX * 0.45;
      camera.position.y = 2.72 - smoothY * 0.22;
      camera.lookAt(0.05, 1.05, 0);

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
