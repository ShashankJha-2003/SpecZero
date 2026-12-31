import * as THREE from 'three';

/**
 * Genuine procedural Three.js PBR 3D hardware models.
 * Used as high-detail 3D showroom models whenever authentic OEM .glb/.gltf
 * CAD files are not yet supplied in modelRegistry.js.
 */

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createExtrudedSlab(width, depth, thickness, radius = 0.06, bevel = 0.012) {
  const shape = createRoundedRectShape(width, depth, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, thickness - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  // Rotate so slab lies horizontally on XZ plane (width = X, thickness = Y, depth = Z)
  geo.rotateX(-Math.PI / 2);
  return geo;
}

// Shared cache for procedurally generated CanvasTextures so identical textures
// across Shop by Category, Featured Picks, and Just Added are painted once on CPU
// and uploaded once to GPU memory instead of being rebuilt per model instance.
const SHARED_TEXTURE_CACHE = new Map();

function makeCanvasTexture(width, height, drawFn, { srgb = true, cacheKey = '' } = {}) {
  if (cacheKey && SHARED_TEXTURE_CACHE.has(cacheKey)) {
    return SHARED_TEXTURE_CACHE.get(cacheKey);
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  if (cacheKey) {
    tex.userData.shared = true;
    SHARED_TEXTURE_CACHE.set(cacheKey, tex);
  }
  return tex;
}

function createScreenTexture(variant = 'laptop') {
  return makeCanvasTexture(
    512,
    320,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      if (variant === 'monitor') {
        bg.addColorStop(0, '#070c18');
        bg.addColorStop(0.45, '#11254f');
        bg.addColorStop(0.75, '#164d7c');
        bg.addColorStop(1, '#090d16');
      } else if (variant === 'silver') {
        bg.addColorStop(0, '#0a1020');
        bg.addColorStop(0.5, '#1a386d');
        bg.addColorStop(1, '#0b1426');
      } else {
        bg.addColorStop(0, '#060911');
        bg.addColorStop(0.48, '#102247');
        bg.addColorStop(1, '#090e1c');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle Apple-style luminous silk waves
      const drawWave = (yBase, amp, colorA, colorB, blur) => {
        ctx.save();
        ctx.filter = `blur(${blur}px)`;
        const grad = ctx.createLinearGradient(0, yBase - 70, w, yBase + 70);
        grad.addColorStop(0, colorA);
        grad.addColorStop(0.5, colorB);
        grad.addColorStop(1, 'rgba(32,197,232,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 16) {
          const t = x / w;
          const y =
            yBase + Math.sin(t * Math.PI * 2.1) * amp + Math.cos(t * Math.PI * 3.4) * (amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      drawWave(h * 0.56, 36, 'rgba(57,132,255,0.55)', 'rgba(32,197,232,0.52)', 14);
      drawWave(h * 0.64, 26, 'rgba(36,87,214,0.45)', 'rgba(130,205,255,0.38)', 10);

      // Subtle specular ribbon line
      ctx.strokeStyle = 'rgba(205,236,255,0.48)';
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const t = x / w;
        const y = h * 0.54 + Math.sin(t * Math.PI * 2.1) * 31;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Minimalist OS dock silhouette at bottom center
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      const dockW = 120;
      const dockH = 13;
      ctx.beginPath();
      ctx.roundRect((w - dockW) / 2, h - 24, dockW, dockH, 7);
      ctx.fill();
    },
    { cacheKey: `screen:${variant}` }
  );
}

function createKeyboardTexture({ isThinkPad = true, isSilver = false } = {}) {
  return makeCanvasTexture(
    512,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = isSilver ? '#272b33' : '#111419';
      ctx.fillRect(0, 0, w, h);

      const rows = [14, 14, 13, 12, 8];
      const padX = 14;
      const padY = 12;
      const gap = 4;
      const usableH = h - padY * 2;
      const rowH = (usableH - gap * (rows.length - 1)) / rows.length;

      rows.forEach((cols, rIdx) => {
        const y = padY + rIdx * (rowH + gap);
        const usableW = w - padX * 2;
        const colW = (usableW - gap * (cols - 1)) / cols;
        for (let c = 0; c < cols; c += 1) {
          let kx = padX + c * (colW + gap);
          let kw = colW;
          if (rIdx === 4 && c === 3) {
            kw = colW * 2.2;
          } else if (rIdx === 4 && c > 3) {
            kx += colW * 1.2;
            if (kx + kw > w - padX) continue;
          }

          ctx.fillStyle = isSilver ? '#1c2026' : '#1b1f26';
          ctx.beginPath();
          ctx.roundRect(kx, y, kw, rowH, 3);
          ctx.fill();

          ctx.strokeStyle = isThinkPad ? 'rgba(220,232,255,0.22)' : 'rgba(255,255,255,0.20)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    },
    { cacheKey: `kb:${isThinkPad ? 'tp' : 'std'}:${isSilver ? 'silver' : 'dark'}` }
  );
}

function createHoneycombTexture() {
  return makeCanvasTexture(
    256,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#1e232e';
      ctx.fillRect(0, 0, w, h);

      const r = 6.5;
      const dx = r * 1.82;
      const dy = r * 1.58;
      ctx.fillStyle = '#07090d';
      ctx.strokeStyle = '#4a556a';
      ctx.lineWidth = 1.1;

      for (let row = 0; row < h / dy + 2; row += 1) {
        for (let col = 0; col < w / dx + 2; col += 1) {
          const cx = col * dx + (row % 2 ? dx / 2 : 0);
          const cy = row * dy;
          ctx.beginPath();
          for (let i = 0; i < 6; i += 1) {
            const ang = (Math.PI / 3) * i + Math.PI / 6;
            const vx = cx + (r - 1.1) * Math.cos(ang);
            const vy = cy + (r - 1.1) * Math.sin(ang);
            if (i === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
    },
    { cacheKey: 'tower:honeycomb' }
  );
}

function createNvmePcbTexture() {
  return makeCanvasTexture(
    512,
    160,
    (ctx, w, h) => {
      ctx.fillStyle = '#0d1822';
      ctx.fillRect(0, 0, w, h);

      // Fine copper traces
      ctx.strokeStyle = 'rgba(56, 132, 198, 0.28)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 28; i += 1) {
        const y = 13 + i * 5;
        ctx.beginPath();
        ctx.moveTo(42, y);
        ctx.lineTo(140 + (i % 6) * 14, y);
        ctx.lineTo(155 + (i % 6) * 14, y + (i % 2 ? 6 : -6));
        ctx.lineTo(w - 25, y + (i % 2 ? 6 : -6));
        ctx.stroke();
      }

      // Gold M.2 M-key contact pins on left edge
      ctx.fillStyle = '#d9b25f';
      for (let i = 0; i < 16; i += 1) {
        if (i === 11 || i === 12) continue;
        ctx.fillRect(3, 11 + i * 8.5, 27, 5);
      }

      // Subtle mounting half-circle notch on right edge
      ctx.fillStyle = '#d9b25f';
      ctx.beginPath();
      ctx.arc(w - 7, h / 2, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#080b10';
      ctx.beginPath();
      ctx.arc(w - 7, h / 2, 8, 0, Math.PI * 2);
      ctx.fill();
    },
    { cacheKey: 'nvme:pcb' }
  );
}

function createNvmeStickerTexture() {
  return makeCanvasTexture(
    512,
    186,
    (ctx, w, h) => {
      ctx.fillStyle = '#e8edf5';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#182235';
      ctx.fillRect(0, 0, w, 35);

      ctx.fillStyle = '#f5f6fa';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('KIOXIA · NVMe PCIe Gen4 x4', 18, 24);

      ctx.fillStyle = '#0e1420';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('512GB M.2 2280', 18, 86);

      ctx.fillStyle = '#2457d6';
      ctx.font = 'bold 16px monospace';
      ctx.fillText('SOLID STATE DRIVE · 3.3V', 18, 118);

      ctx.fillStyle = '#1e2636';
      for (let x = 18; x < 280; x += 8) {
        const bw = x % 16 === 0 ? 4 : 2;
        ctx.fillRect(x, 140, bw, 28);
      }
      ctx.fillStyle = '#475569';
      ctx.font = '13px monospace';
      ctx.fillText('SPECZERO VERIFIED', 314, 160);
    },
    { cacheKey: 'nvme:sticker' }
  );
}

function createRearIoTexture() {
  return makeCanvasTexture(
    256,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#161a21';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#08090c';
      ctx.beginPath();
      ctx.arc(w * 0.62, h * 0.26, 49, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2b313d';
      ctx.lineWidth = 2;
      for (let r = 12; r <= 48; r += 11) {
        ctx.beginPath();
        ctx.arc(w * 0.62, h * 0.26, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#232833';
      ctx.fillRect(27, 65, 59, 140);
      ctx.fillStyle = '#0b0d12';
      for (let y = 76; y < 190; y += 17) {
        ctx.fillRect(37, y, 39, 9);
      }

      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = '#252a34';
        ctx.fillRect(30, 240 + i * 22, 120, 13);
        ctx.fillStyle = '#0a0c10';
        ctx.fillRect(40, 244 + i * 22, 95, 5);
      }

      ctx.fillStyle = '#0f1218';
      ctx.fillRect(27, 392, 198, 88);
      ctx.fillStyle = '#252b36';
      ctx.fillRect(46, 420, 46, 31);
    },
    { cacheKey: 'tower:reario' }
  );
}

/**
 * 1. GENUINE 3D LAPTOP MODEL (Flagship Prototype: Business Carbon & Aluminum Silver)
 */
export function createLaptopModel({ variant = 'business-black' } = {}) {
  const isSilver = variant === 'aluminum-silver';
  const group = new THREE.Group();
  group.name = `laptop-${variant}`;

  const chassisMat = new THREE.MeshStandardMaterial({
    color: isSilver ? 0xc8ced8 : 0x1e222a,
    metalness: isSilver ? 0.86 : 0.45,
    roughness: isSilver ? 0.26 : 0.42,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0d1016,
    metalness: 0.35,
    roughness: 0.48,
  });

  const trackpadMat = new THREE.MeshPhysicalMaterial({
    color: isSilver ? 0xb4bcc8 : 0x242933,
    metalness: 0.25,
    roughness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });

  const baseW = 2.28;
  const baseD = 1.54;
  const baseH = 0.082;

  // Base chassis (bevelled extruded aluminum/carbon body)
  const baseGeo = createExtrudedSlab(baseW, baseD, baseH, 0.075, 0.014);
  const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Subtle front thumb-scoop notch
  const notchMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.024, 0.04), darkTrimMat);
  notchMesh.position.set(0, 0.025, baseD / 2 - 0.012);
  group.add(notchMesh);

  // Keyboard recessed deck
  const kbTex = createKeyboardTexture({ isThinkPad: !isSilver, isSilver });
  const kbMat = new THREE.MeshStandardMaterial({
    map: kbTex,
    roughness: 0.62,
    metalness: 0.15,
  });
  const kbDeck = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.018, 0.78), kbMat);
  kbDeck.position.set(0, baseH / 2 + 0.002, -0.14);
  group.add(kbDeck);

  // ThinkPad signature TrackPoint nub (only on business carbon variant)
  if (!isSilver) {
    const nubMat = new THREE.MeshStandardMaterial({
      color: 0xd92638,
      roughness: 0.55,
      metalness: 0.08,
    });
    const nub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.026, 18), nubMat);
    nub.position.set(-0.04, baseH / 2 + 0.014, -0.11);
    group.add(nub);
  }

  // Precision Glass Trackpad
  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.012, 0.44), trackpadMat);
  trackpad.position.set(0, baseH / 2 + 0.003, 0.49);
  group.add(trackpad);

  // Side I/O Ports (Left & Right edges for true 360-degree realism)
  const portMat = new THREE.MeshStandardMaterial({ color: 0x050608, metalness: 0.8, roughness: 0.3 });
  [-0.44, -0.26, -0.04].forEach((zPos, i) => {
    const port = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.024, i === 2 ? 0.12 : 0.085),
      portMat
    );
    port.position.set(-baseW / 2 - 0.002, 0, zPos);
    group.add(port);
  });
  [-0.36, -0.16].forEach((zPos) => {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.022, 0.09), portMat);
    port.position.set(baseW / 2 + 0.002, 0, zPos);
    group.add(port);
  });

  // Underside rubber feet & intake grille (visible during 360-degree vertical tilt)
  const footGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.016, 16);
  [
    [-0.9, -0.58],
    [0.9, -0.58],
    [-0.9, 0.58],
    [0.9, 0.58],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, darkTrimMat);
    foot.position.set(fx, -baseH / 2 - 0.006, fz);
    group.add(foot);
  });

  // Dual Precision Cylindrical Hinges
  const hingeMat = new THREE.MeshStandardMaterial({
    color: isSilver ? 0x9aa2b0 : 0x323846,
    metalness: 0.9,
    roughness: 0.22,
  });
  const hingeGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.34, 18);
  hingeGeo.rotateZ(Math.PI / 2);
  [-0.68, 0.68].forEach((hx) => {
    const hinge = new THREE.Mesh(hingeGeo, hingeMat);
    hinge.position.set(hx, baseH / 2 + 0.018, -baseD / 2 + 0.06);
    group.add(hinge);
  });

  // Hinged Open Display Lid Assembly (Open ~108 degrees)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, baseH / 2 + 0.02, -baseD / 2 + 0.05);
  lidPivot.rotation.x = -0.34; // Natural ergonomic ~110° open angle

  const lidW = 2.26;
  const lidH = 1.44;
  const lidT = 0.044;

  // Outer metallic/carbon lid shell (rotated vertical)
  const lidGeo = createExtrudedSlab(lidW, lidH, lidT, 0.065, 0.009);
  lidGeo.rotateX(Math.PI / 2);
  const lidShell = new THREE.Mesh(lidGeo, chassisMat);
  lidShell.position.set(0, lidH / 2, 0);
  lidShell.castShadow = true;
  lidPivot.add(lidShell);

  // Matte black inner display bezel
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(lidW - 0.04, lidH - 0.04, 0.01), darkTrimMat);
  bezel.position.set(0, lidH / 2, lidT / 2 + 0.002);
  lidPivot.add(bezel);

  // Luminous QHD Glass Display Panel
  const screenTex = createScreenTexture(isSilver ? 'silver' : 'laptop');
  const screenMat = new THREE.MeshPhysicalMaterial({
    map: screenTex,
    emissive: new THREE.Color(0x1f4f9c),
    emissiveMap: screenTex,
    emissiveIntensity: 0.42,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const screenPanel = new THREE.Mesh(new THREE.PlaneGeometry(lidW - 0.14, lidH - 0.16), screenMat);
  screenPanel.position.set(0, lidH / 2 + 0.02, lidT / 2 + 0.009);
  lidPivot.add(screenPanel);

  // Subtle rear metallic accent emblem on lid back (visible when rotated 180°)
  const rearBadgeMat = new THREE.MeshStandardMaterial({
    color: isSilver ? 0xe5e9f0 : 0x5c667a,
    metalness: 0.95,
    roughness: 0.18,
  });
  const rearBadge = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.008), rearBadgeMat);
  rearBadge.position.set(0, lidH * 0.56, -lidT / 2 - 0.004);
  lidPivot.add(rearBadge);

  group.add(lidPivot);
  // Center vertical height nicely for orbital framing
  group.position.set(0, -0.34, 0.12);

  const root = new THREE.Group();
  root.add(group);
  return root;
}

/**
 * 2. GENUINE 3D WORKSTATION DESKTOP TOWER (ThinkStation P520 Style)
 */
export function createWorkstationTowerModel() {
  const root = new THREE.Group();
  root.name = 'workstation-tower';

  const bodyW = 0.96;
  const bodyH = 1.92;
  const bodyD = 1.66;

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x1c2028,
    metalness: 0.58,
    roughness: 0.36,
  });
  const sideMetalMat = new THREE.MeshStandardMaterial({
    color: 0x262b35,
    metalness: 0.72,
    roughness: 0.28,
  });
  const redAccentMat = new THREE.MeshStandardMaterial({
    color: 0xd62839,
    metalness: 0.35,
    roughness: 0.35,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d12,
    metalness: 0.4,
    roughness: 0.5,
  });

  // Main tower steel body
  const towerGeo = createExtrudedSlab(bodyW, bodyD, bodyH, 0.05, 0.016);
  const towerMesh = new THREE.Mesh(towerGeo, chassisMat);
  towerMesh.castShadow = true;
  root.add(towerMesh);

  // Recessed side aluminum panels
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.02, bodyH - 0.16, bodyD - 0.16), sideMetalMat);
    panel.position.set(side * (bodyW / 2 + 0.002), 0, 0);
    root.add(panel);
  });

  // Honeycomb front grille
  const meshTex = createHoneycombTexture();
  const frontGrille = new THREE.Mesh(
    new THREE.PlaneGeometry(bodyW - 0.1, bodyH - 0.14),
    new THREE.MeshStandardMaterial({ map: meshTex, metalness: 0.45, roughness: 0.45 })
  );
  frontGrille.position.set(0, 0, bodyD / 2 + 0.004);
  root.add(frontGrille);

  // Front drive bays & I/O header bar
  const ioBar = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.08, 0.24, 0.03), darkMat);
  ioBar.position.set(0, bodyH * 0.34, bodyD / 2 + 0.01);
  root.add(ioBar);

  // Workstation signature red horizontal accent stripe & power LED
  const accentStrip = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.14, 0.026, 0.036), redAccentMat);
  accentStrip.position.set(0, bodyH * 0.19, bodyD / 2 + 0.014);
  root.add(accentStrip);

  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.018, 0.012),
    new THREE.MeshBasicMaterial({ color: 0x20c5e8 })
  );
  led.position.set(bodyW * 0.3, bodyH * 0.34, bodyD / 2 + 0.026);
  root.add(led);

  // Top sculpted carry handles (front + rear)
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x343b49, metalness: 0.78, roughness: 0.28 });
  [-0.56, 0.56].forEach((zPos) => {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.18, 0.06, 0.12), handleMat);
    handle.position.set(0, bodyH / 2 + 0.02, zPos);
    root.add(handle);
  });

  // Rear I/O panel texture for full 360-degree inspection
  const rearTex = createRearIoTexture();
  const rearPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(bodyW - 0.08, bodyH - 0.1),
    new THREE.MeshStandardMaterial({ map: rearTex, metalness: 0.5, roughness: 0.42 })
  );
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, 0, -bodyD / 2 - 0.004);
  root.add(rearPanel);

  // Rubber workstation feet
  const footGeo = new THREE.CylinderGeometry(0.065, 0.072, 0.04, 16);
  [
    [-0.34, -0.62],
    [0.34, -0.62],
    [-0.34, 0.62],
    [0.34, 0.62],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, darkMat);
    foot.position.set(fx, -bodyH / 2 - 0.02, fz);
    root.add(foot);
  });

  return root;
}

/**
 * 3. GENUINE 3D GRAPHICS CARD MODEL (Founders Edition Dual-Fan RTX Style)
 */
export function createGraphicsCardModel() {
  const root = new THREE.Group();
  root.name = 'graphics-card';

  const gpuW = 2.34;
  const gpuH = 0.92;
  const gpuD = 0.38;

  const shroudMat = new THREE.MeshStandardMaterial({
    color: 0x161920,
    metalness: 0.68,
    roughness: 0.32,
  });
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b4,
    metalness: 0.92,
    roughness: 0.22,
  });
  const finMat = new THREE.MeshStandardMaterial({
    color: 0x2a303b,
    metalness: 0.84,
    roughness: 0.28,
  });
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0xb8c2d0,
    metalness: 0.94,
    roughness: 0.24,
  });

  // Main GPU Shroud Body
  const shroudGeo = createExtrudedSlab(gpuW, gpuH, gpuD, 0.14, 0.022);
  shroudGeo.rotateX(Math.PI / 2);
  const shroud = new THREE.Mesh(shroudGeo, shroudMat);
  shroud.castShadow = true;
  root.add(shroud);

  // Real 3D aluminum heatsink fin array visible along the central bridge & rear exhaust
  const finGeo = new THREE.BoxGeometry(0.016, gpuH - 0.14, gpuD + 0.004);
  for (let i = -3; i <= 3; i += 1) {
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.position.set(i * 0.052, 0, 0);
    root.add(fin);
  }

  // Sculpted Titanium Hourglass X-Frame Trim on front & back
  const createXFrame = (zSign) => {
    const frameGroup = new THREE.Group();
    const diagA = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.96, 0.026), titaniumMat);
    diagA.rotation.z = 0.62;
    diagA.position.set(0, 0, zSign * (gpuD / 2 + 0.005));
    frameGroup.add(diagA);

    const diagB = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.96, 0.026), titaniumMat);
    diagB.rotation.z = -0.62;
    diagB.position.set(0, 0, zSign * (gpuD / 2 + 0.005));
    frameGroup.add(diagB);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(gpuW - 0.28, 0.042, 0.032), titaniumMat);
    topRail.position.set(0, gpuH / 2 - 0.02, zSign * (gpuD / 2 - 0.01));
    frameGroup.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(gpuW - 0.28, 0.042, 0.032), titaniumMat);
    botRail.position.set(0, -gpuH / 2 + 0.02, zSign * (gpuD / 2 - 0.01));
    frameGroup.add(botRail);
    return frameGroup;
  };
  root.add(createXFrame(1));
  root.add(createXFrame(-1));

  // Sculpted Spinning Dual Front Axial Fans + Rear Flow-Through Exhaust Fan
  const buildFan = (xPos, zPos, flip = false) => {
    const fanGroup = new THREE.Group();
    fanGroup.position.set(xPos, 0, zPos);
    if (flip) fanGroup.rotation.y = Math.PI;

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.024, 12, 32), titaniumMat);
    fanGroup.add(ring);

    const recess = new THREE.Mesh(
      new THREE.CylinderGeometry(0.33, 0.33, 0.04, 28),
      new THREE.MeshStandardMaterial({ color: 0x07080b, roughness: 0.7 })
    );
    recess.rotation.x = Math.PI / 2;
    recess.position.z = -0.018;
    fanGroup.add(recess);

    const spinner = new THREE.Group();
    spinner.userData.spinFan = true;

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.046, 20), titaniumMat);
    hub.rotation.x = Math.PI / 2;
    spinner.add(hub);

    const bladeGeo = new THREE.BoxGeometry(0.23, 0.064, 0.012);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x202631,
      metalness: 0.58,
      roughness: 0.26,
    });
    for (let b = 0; b < 9; b += 1) {
      const holder = new THREE.Group();
      holder.rotation.z = (b / 9) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(0.19, 0, 0.004);
      blade.rotation.x = 0.42;
      holder.add(blade);
      spinner.add(holder);
    }

    fanGroup.add(spinner);
    return fanGroup;
  };
  root.add(buildFan(-0.62, gpuD / 2 + 0.008, false));
  root.add(buildFan(0.62, gpuD / 2 + 0.008, false));
  root.add(buildFan(0.62, -gpuD / 2 - 0.008, true));

  // Left Dual-Slot Stainless I/O Bracket + Mounting Flange
  const ioPlate = new THREE.Mesh(new THREE.BoxGeometry(0.036, gpuH + 0.06, gpuD + 0.04), bracketMat);
  ioPlate.position.set(-gpuW / 2 - 0.018, 0.02, 0);
  root.add(ioPlate);

  const flange = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, gpuD + 0.04), bracketMat);
  flange.position.set(-gpuW / 2 - 0.085, gpuH / 2 + 0.04, 0);
  root.add(flange);

  // Bottom PCIe x16 Connector Edge with Gold Contacts
  const pcieMat = new THREE.MeshStandardMaterial({
    color: 0xd4ad52,
    metalness: 0.92,
    roughness: 0.24,
  });
  const pcieTab = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.095, 0.032), pcieMat);
  pcieTab.position.set(-0.34, -gpuH / 2 - 0.044, 0);
  root.add(pcieTab);

  // Subtle top edge illuminated status strip
  const topGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.018, 0.028),
    new THREE.MeshBasicMaterial({ color: 0x3984ff })
  );
  topGlow.position.set(-0.38, gpuH / 2 + 0.008, gpuD / 2 - 0.07);
  root.add(topGlow);

  return root;
}

/**
 * 4. GENUINE 3D STUDIO MONITOR MODEL (27" QHD Slim-Bezel IPS)
 */
export function createMonitorModel() {
  const root = new THREE.Group();
  root.name = 'studio-monitor';

  const panelW = 2.42;
  const panelH = 1.42;
  const panelD = 0.078;

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xc2c8d4,
    metalness: 0.88,
    roughness: 0.22,
  });
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x0b0e14,
    metalness: 0.35,
    roughness: 0.38,
  });

  // Main slim aluminum panel enclosure
  const bodyGeo = createExtrudedSlab(panelW, panelH, panelD, 0.045, 0.012);
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, aluMat);
  body.position.set(0, 0.34, 0);
  body.castShadow = true;
  root.add(body);

  // Front black glass bezel
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(panelW - 0.025, panelH - 0.025, 0.012), bezelMat);
  bezel.position.set(0, 0.34, panelD / 2 + 0.004);
  root.add(bezel);

  // Vivid QHD IPS Display Panel with clearcoat glass reflection
  const displayTex = createScreenTexture('monitor');
  const displayMat = new THREE.MeshPhysicalMaterial({
    map: displayTex,
    emissive: new THREE.Color(0x1f5ca8),
    emissiveMap: displayTex,
    emissiveIntensity: 0.45,
    roughness: 0.07,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(panelW - 0.11, panelH - 0.11), displayMat);
  screen.position.set(0, 0.34, panelD / 2 + 0.012);
  root.add(screen);

  // Rear VESA mount hub & USB-C port strip
  const vesaHub = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.04), aluMat);
  vesaHub.position.set(0, 0.3, -panelD / 2 - 0.014);
  root.add(vesaHub);

  // Sculpted angled aluminum stand neck
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.96, 0.055), aluMat);
  neck.position.set(0, -0.18, -0.18);
  neck.rotation.x = 0.24;
  root.add(neck);

  // Weighted chamfered aluminum baseplate
  const footGeo = createExtrudedSlab(0.84, 0.64, 0.038, 0.04, 0.008);
  const foot = new THREE.Mesh(footGeo, aluMat);
  foot.position.set(0, -0.64, -0.06);
  root.add(foot);

  return root;
}

/**
 * 5. GENUINE 3D M.2 2280 NVMe SSD MODEL
 */
export function createNvmeSsdModel() {
  const root = new THREE.Group();
  root.name = 'nvme-ssd';

  const pcbW = 2.3;
  const pcbH = 0.64;
  const pcbD = 0.044;

  const pcbTex = createNvmePcbTexture();
  const pcbFrontMat = new THREE.MeshStandardMaterial({
    map: pcbTex,
    metalness: 0.28,
    roughness: 0.42,
  });
  const pcbBackMat = new THREE.MeshStandardMaterial({
    color: 0x0d1822,
    metalness: 0.35,
    roughness: 0.45,
  });

  // Main multi-layer PCB slab
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(pcbW, pcbH, pcbD),
    [pcbBackMat, pcbBackMat, pcbBackMat, pcbBackMat, pcbFrontMat, pcbBackMat]
  );
  pcb.castShadow = true;
  root.add(pcb);

  // Raised 3D Metallic Controller IC + Dual NAND Flash Packages
  const controllerMat = new THREE.MeshStandardMaterial({
    color: 0xbac2cf,
    metalness: 0.92,
    roughness: 0.22,
  });
  const nandMat = new THREE.MeshStandardMaterial({
    color: 0x161920,
    metalness: 0.28,
    roughness: 0.52,
  });

  const controller = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.036), controllerMat);
  controller.position.set(-0.66, 0, pcbD / 2 + 0.018);
  root.add(controller);

  [0.06, 0.64].forEach((xPos) => {
    const nand = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.4, 0.038), nandMat);
    nand.position.set(xPos, 0, pcbD / 2 + 0.019);
    root.add(nand);
  });

  // Crisp raised thermal product sticker sitting cleanly across the NAND packages
  const stickerTex = createNvmeStickerTexture();
  const stickerMat = new THREE.MeshStandardMaterial({
    map: stickerTex,
    roughness: 0.36,
    metalness: 0.12,
  });
  const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.44), stickerMat);
  sticker.position.set(0.35, 0, pcbD / 2 + 0.041);
  root.add(sticker);

  // Tiny gold SMD capacitors along edge
  const smdMat = new THREE.MeshStandardMaterial({ color: 0xc8a45c, metalness: 0.85, roughness: 0.3 });
  for (let i = 0; i < 6; i += 1) {
    const smd = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.028, 0.022), smdMat);
    smd.position.set(-0.85 + i * 0.11, -0.24, pcbD / 2 + 0.012);
    root.add(smd);
  }

  return root;
}

/**
 * 6. GENUINE 3D ERGONOMIC WIRELESS MOUSE MODEL (MX Master 3S Style)
 */
export function createErgonomicMouseModel() {
  const root = new THREE.Group();
  root.name = 'ergonomic-mouse';

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x262c36,
    metalness: 0.26,
    roughness: 0.54,
  });
  const clickPaddleMat = new THREE.MeshStandardMaterial({
    color: 0x2c3340,
    metalness: 0.3,
    roughness: 0.44,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x13171e,
    metalness: 0.34,
    roughness: 0.48,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd5dce8,
    metalness: 0.94,
    roughness: 0.18,
  });

  // Asymmetric ergonomic mouse shell: higher palm hump at rear, sloped sculpted click nose at front
  const shellGeo = new THREE.SphereGeometry(0.74, 40, 30);
  shellGeo.scale(0.78, 0.58, 1.38);
  const posAttr = shellGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i += 1) {
    let x = posAttr.getX(i);
    let y = posAttr.getY(i);
    const z = posAttr.getZ(i);

    // Taper front nose downward ergonomically (z < 0 is front)
    if (z < 0 && y > -0.1) {
      const noseFactor = Math.min(1, Math.abs(z) / 1.02);
      y -= noseFactor * 0.16 * Math.max(0, y + 0.14);
    }
    // Slight ergonomic right-hand tilt (left ridge slightly higher)
    if (y > -0.1) {
      y += -x * 0.09;
    }
    // Slight waist pinch on left thumb side
    if (x < -0.28 && z > -0.25 && z < 0.45) {
      x += 0.055;
    }
    // Crisp flat underside
    if (y < -0.14) {
      y = -0.14;
    }
    posAttr.setXYZ(i, x, y, z);
  }
  shellGeo.computeVertexNormals();
  const shell = new THREE.Mesh(shellGeo, bodyMat);
  shell.castShadow = true;
  root.add(shell);

  // Sculpted left & right primary click paddles flush over the front nose
  const paddleGeo = createExtrudedSlab(0.24, 0.52, 0.045, 0.08, 0.012);
  [-0.145, 0.145].forEach((px, idx) => {
    const paddle = new THREE.Mesh(paddleGeo, clickPaddleMat);
    paddle.position.set(px, 0.215 + (idx === 0 ? 0.012 : -0.008), -0.58);
    paddle.rotation.x = 0.38;
    paddle.rotation.z = idx === 0 ? -0.1 : 0.1;
    root.add(paddle);
  });

  // Recessed dark scroll-wheel channel between click paddles
  const well = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.34), darkMat);
  well.position.set(0, 0.245, -0.54);
  well.rotation.x = 0.34;
  root.add(well);

  // Machined Steel MagSpeed Vertical Scroll Wheel snugly seated inside the channel
  const wheelGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.064, 28);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheel = new THREE.Mesh(wheelGeo, steelMat);
  wheel.position.set(0, 0.255, -0.54);
  root.add(wheel);

  // Mode-shift button right behind the scroll wheel
  const modeBtn = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.032, 0.11), darkMat);
  modeBtn.position.set(0, 0.31, -0.32);
  modeBtn.rotation.x = 0.2;
  root.add(modeBtn);

  // Ergonomic textured thumb rest wing flush along left flank
  const wingGeo = createExtrudedSlab(0.36, 0.88, 0.11, 0.15, 0.032);
  const wing = new THREE.Mesh(wingGeo, darkMat);
  wing.position.set(-0.5, -0.075, 0.08);
  wing.rotation.z = -0.12;
  root.add(wing);

  // Horizontal Machined Steel Thumb Wheel tucked snugly into left brow ridge
  const thumbWheelGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.14, 24);
  thumbWheelGeo.rotateX(Math.PI / 2);
  const thumbWheel = new THREE.Mesh(thumbWheelGeo, steelMat);
  thumbWheel.position.set(-0.46, 0.05, -0.16);
  root.add(thumbWheel);

  // Underside PTFE glide pads & optical sensor ring
  const glideMat = new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.25, metalness: 0.1 });
  const frontPad = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.2), glideMat);
  frontPad.position.set(0, -0.146, -0.58);
  root.add(frontPad);
  const rearPad = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.015, 0.2), glideMat);
  rearPad.position.set(0, -0.146, 0.6);
  root.add(rearPad);

  return root;
}

/**
 * 7. GENUINE 3D BRUSHED ALUMINUM THUNDERBOLT 4 HUB DOCK
 */
export function createThunderboltDockModel() {
  const root = new THREE.Group();
  root.name = 'tb4-dock';

  const dockW = 2.28;
  const dockH = 0.26;
  const dockD = 0.68;

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xcbd1dc,
    metalness: 0.9,
    roughness: 0.24,
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: 0x161920,
    metalness: 0.4,
    roughness: 0.45,
  });
  const portMat = new THREE.MeshStandardMaterial({
    color: 0x06070a,
    metalness: 0.7,
    roughness: 0.3,
  });
  const plugMat = new THREE.MeshStandardMaterial({
    color: 0xdce2ec,
    metalness: 0.95,
    roughness: 0.16,
  });

  // Main brushed aluminum extruded hub enclosure
  const bodyGeo = createExtrudedSlab(dockW * 0.84, dockD, dockH, 0.16, 0.025);
  const body = new THREE.Mesh(bodyGeo, aluMat);
  body.position.set(dockW * 0.08, 0, 0);
  body.castShadow = true;
  root.add(body);

  // Anodized black end-cap
  const capGeo = createExtrudedSlab(dockW * 0.2, dockD - 0.01, dockH - 0.004, 0.12, 0.018);
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.set(-dockW * 0.4, 0, 0);
  root.add(cap);

  // Dual machined USB-C host connectors along rear edge
  [-0.56, -0.26].forEach((xPos) => {
    const plug = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.068, 0.22), plugMat);
    plug.position.set(xPos, 0, -dockD / 2 - 0.08);
    root.add(plug);
  });

  // Front recessed Thunderbolt / USB-A / HDMI / SD ports
  [
    { x: -0.64, w: 0.15, h: 0.06 },
    { x: -0.28, w: 0.24, h: 0.095 },
    { x: 0.18, w: 0.24, h: 0.095 },
    { x: 0.68, w: 0.30, h: 0.11 },
  ].forEach((p) => {
    const port = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, 0.03), portMat);
    port.position.set(p.x, 0, dockD / 2 + 0.002);
    root.add(port);
  });

  // Subtle status LED pinpoint
  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x20c5e8 })
  );
  led.position.set(-0.88, 0.04, dockD / 2 + 0.004);
  root.add(led);

  return root;
}

/**
 * 8. GENUINE 3D MECHANICAL KEYBOARD MODEL (75% Compact Aluminum + Red Esc Key)
 */
function createMechKeyDeckTexture() {
  return makeCanvasTexture(
    512,
    220,
    (ctx, w, h) => {
      ctx.fillStyle = '#0e1117';
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createLinearGradient(0, 0, w, 0);
      glow.addColorStop(0, 'rgba(57, 132, 255, 0.28)');
      glow.addColorStop(0.5, 'rgba(32, 197, 232, 0.24)');
      glow.addColorStop(1, 'rgba(57, 132, 255, 0.28)');
      ctx.fillStyle = glow;
      ctx.fillRect(7, 7, w - 14, h - 14);
    },
    { cacheKey: 'mech:deck' }
  );
}

export function createMechanicalKeyboardModel() {
  const root = new THREE.Group();
  root.name = 'mechanical-keyboard';

  const frameW = 2.38;
  const frameD = 0.96;
  const frameH = 0.14;

  const aluFrameMat = new THREE.MeshStandardMaterial({
    color: 0x222732,
    metalness: 0.78,
    roughness: 0.28,
  });
  const plateTex = createMechKeyDeckTexture();
  const plateMat = new THREE.MeshStandardMaterial({
    map: plateTex,
    emissive: new THREE.Color(0x1f5ca8),
    emissiveMap: plateTex,
    emissiveIntensity: 0.45,
    roughness: 0.45,
    metalness: 0.35,
  });
  const darkKeyMat = new THREE.MeshStandardMaterial({
    color: 0x282e3a,
    metalness: 0.18,
    roughness: 0.52,
  });
  const modKeyMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f28,
    metalness: 0.22,
    roughness: 0.48,
  });
  const escRedMat = new THREE.MeshStandardMaterial({
    color: 0xe0323f,
    metalness: 0.2,
    roughness: 0.42,
  });
  const accentEnterMat = new THREE.MeshStandardMaterial({
    color: 0x2a66e8,
    metalness: 0.24,
    roughness: 0.38,
  });
  const knobMat = new THREE.MeshStandardMaterial({
    color: 0xcbd2de,
    metalness: 0.94,
    roughness: 0.18,
  });
  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d12,
    metalness: 0.4,
    roughness: 0.5,
  });

  const deckGroup = new THREE.Group();
  // Subtle ergonomic typing angle tilted toward viewer so every sculpted 3D keycap catches light
  deckGroup.rotation.x = 0.22;

  // Machined CNC aluminum keyboard case
  const frameGeo = createExtrudedSlab(frameW, frameD, frameH, 0.065, 0.018);
  const frame = new THREE.Mesh(frameGeo, aluFrameMat);
  frame.castShadow = true;
  deckGroup.add(frame);

  // Subtle metallic chamfer top bezel lip
  const bezelLip = new THREE.Mesh(
    new THREE.BoxGeometry(frameW - 0.12, 0.016, frameD - 0.12),
    plateMat
  );
  bezelLip.position.set(0, frameH / 2 + 0.002, 0);
  deckGroup.add(bezelLip);

  // Real 3D sculpted mechanical keycaps across 5 rows (75% compact layout)
  const keyRows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4], // Row 0: Esc + F-keys + Del
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6, 1], // Row 1: Numbers + Backspace + Home
    [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.2, 1], // Row 2: Tab + QWERTY + PgUp
    [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.0, 1], // Row 3: Caps + ASDF + Enter + PgDn
    [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1, 1], // Row 4: Shift + ZXCV + Shift + Up + End
    [1.25, 1.25, 1.25, 6.2, 1, 1, 1, 1, 1, 1], // Row 5: Modifiers + Spacebar + Arrows
  ];

  const usableW = frameW - 0.22;
  const usableD = frameD - 0.2;
  const rowGap = 0.016;
  const colGap = 0.016;
  const rowDepth = (usableD - rowGap * (keyRows.length - 1)) / keyRows.length;

  keyRows.forEach((row, rIdx) => {
    const totalUnits = row.reduce((sum, u) => sum + u, 0);
    const unitW = (usableW - colGap * (row.length - 1)) / totalUnits;
    const zPos = -usableD / 2 + rowDepth / 2 + rIdx * (rowDepth + rowGap);
    // Sculpted Cherry-profile row heights
    const keyH = rIdx === 0 ? 0.068 : rIdx === 5 ? 0.056 : 0.062;
    let cursorX = -usableW / 2;

    row.forEach((units, cIdx) => {
      const kw = unitW * units;
      const cx = cursorX + kw / 2;
      cursorX += kw + colGap;

      // Leave top-right slot open for rotary aluminum media knob
      if (rIdx === 0 && cIdx === row.length - 1) {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.078, 24), knobMat);
        knob.position.set(cx, frameH / 2 + 0.042, zPos);
        deckGroup.add(knob);
        return;
      }

      let mat = darkKeyMat;
      if (rIdx === 0 && cIdx === 0) {
        mat = escRedMat; // Signature red Esc keycap
      } else if (rIdx === 3 && cIdx === row.length - 2) {
        mat = accentEnterMat; // Electric blue Enter accent key
      } else if (cIdx === 0 || cIdx === row.length - 1 || (rIdx === 5 && cIdx !== 3)) {
        mat = modKeyMat;
      }

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(Math.max(0.04, kw - 0.01), keyH, Math.max(0.04, rowDepth - 0.01)),
        mat
      );
      cap.position.set(cx, frameH / 2 + keyH / 2 + 0.005, zPos);
      deckGroup.add(cap);
    });
  });

  // Rear USB-C port & angled aluminum kick-feet (visible during 360-degree drag)
  const usbc = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.036, 0.025), darkTrimMat);
  usbc.position.set(-frameW * 0.32, 0, -frameD / 2 - 0.004);
  deckGroup.add(usbc);

  [-0.86, 0.86].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.08), darkTrimMat);
    foot.position.set(fx, -frameH / 2 - 0.014, -frameD / 2 + 0.14);
    deckGroup.add(foot);
  });

  root.add(deckGroup);
  return root;
}

/**
 * 9. GENUINE 3D PERFORMANCE DDR4/DDR5 RAM MODULE (Corsair Dominator Style)
 */
function createRamDecalTexture() {
  return makeCanvasTexture(
    512,
    146,
    (ctx, w, h) => {
      ctx.fillStyle = '#141820';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1.5;
      for (let x = -h; x < w + h; x += 12) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
      }

      ctx.fillStyle = '#e6ecf5';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('DOMINATOR DDR4', 37, 68);

      ctx.fillStyle = '#3984ff';
      ctx.font = 'bold 17px monospace';
      ctx.fillText('32GB (2×16GB) · 3200MHz CL16', 37, 102);

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(13, 13, w - 26, h - 26);
    },
    { cacheKey: 'ram:decal' }
  );
}

export function createRamModuleModel() {
  const root = new THREE.Group();
  root.name = 'ram-module';

  const ramW = 2.38;
  const ramH = 0.72;
  const ramD = 0.15;

  const spreaderMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f28,
    metalness: 0.78,
    roughness: 0.28,
  });
  const topBarMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7e3,
    metalness: 0.94,
    roughness: 0.18,
  });
  const finMat = new THREE.MeshStandardMaterial({
    color: 0x2c3340,
    metalness: 0.88,
    roughness: 0.24,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xdcb456,
    metalness: 0.92,
    roughness: 0.22,
  });
  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x0b0f17,
    metalness: 0.35,
    roughness: 0.45,
  });
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x3984ff });

  // Main anodized aluminum heatspreader body
  const bodyGeo = createExtrudedSlab(ramW, ramH, ramD, 0.045, 0.014);
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, spreaderMat);
  body.castShadow = true;
  root.add(body);

  // Front & back technical silkscreen plates
  const decalTex = createRamDecalTexture();
  const decalMat = new THREE.MeshStandardMaterial({
    map: decalTex,
    metalness: 0.45,
    roughness: 0.36,
  });
  [-1, 1].forEach((zSide) => {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(ramW - 0.18, ramH - 0.2), decalMat);
    plate.position.set(0, -0.02, zSide * (ramD / 2 + 0.003));
    if (zSide < 0) plate.rotation.y = Math.PI;
    root.add(plate);
  });

  // Sculpted Machined Silver Top Diffuser Bar + Cooling Fin Slots
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(ramW - 0.04, 0.12, ramD + 0.022), topBarMat);
  topBar.position.set(0, ramH / 2 + 0.04, 0);
  root.add(topBar);

  // Real 3D machined heatsink teeth & illuminated micro-LED segments along upper collar
  for (let i = -8; i <= 8; i += 1) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.09, ramD + 0.03), finMat);
    tooth.position.set(i * 0.132, ramH / 2 - 0.035, 0);
    root.add(tooth);

    if (i % 2 === 0 && Math.abs(i) <= 6) {
      const pip = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.026, ramD + 0.028), ledMat);
      pip.position.set(i * 0.132, ramH / 2 + 0.048, 0);
      root.add(pip);
    }
  }

  // Lower dark PCB skirt + split Gold DIMM Contact Pins with center keying notch
  const pcbSkirt = new THREE.Mesh(new THREE.BoxGeometry(ramW - 0.08, 0.11, 0.04), pcbMat);
  pcbSkirt.position.set(0, -ramH / 2 - 0.04, 0);
  root.add(pcbSkirt);

  const leftPins = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.09, 0.048), goldMat);
  leftPins.position.set(-0.56, -ramH / 2 - 0.085, 0);
  root.add(leftPins);

  const rightPins = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.09, 0.048), goldMat);
  rightPins.position.set(0.62, -ramH / 2 - 0.085, 0);
  root.add(rightPins);

  return root;
}

/**
 * Resolve appropriate genuine 3D procedural hardware model for any SpecZero product or category record.
 */
export function buildProceduralHardwareModel(product = {}) {
  const id = String(product.id || '').toLowerCase();
  const name = String(product.name || '').toLowerCase();
  const cat = String(product.category || product.slug || '').toLowerCase();

  if (cat === 'laptops' || name.includes('laptop') || name.includes('ultrabook')) {
    const isSilver =
      id === 'cat-laptops' ||
      id.includes('surface') ||
      name.includes('surface') ||
      name.includes('aluminum') ||
      name.includes('macbook');
    return createLaptopModel({ variant: isSilver ? 'aluminum-silver' : 'business-black' });
  }
  if (cat === 'graphics-cards' || name.includes('rtx') || name.includes('gpu') || name.includes('graphics')) {
    return createGraphicsCardModel();
  }
  if (cat === 'monitors' || name.includes('monitor') || name.includes('display')) {
    return createMonitorModel();
  }
  if (cat === 'desktops' || name.includes('desktop') || name.includes('workstation') || name.includes('tower')) {
    return createWorkstationTowerModel();
  }
  if (name.includes('nvme') || name.includes('ssd')) {
    return createNvmeSsdModel();
  }
  if (cat === 'ram-storage' || name.includes('ddr') || name.includes('ram')) {
    return createRamModuleModel();
  }
  if (cat === 'keyboards-mouse' || name.includes('keyboard') || name.includes('mouse')) {
    if (name.includes('mouse') && !name.includes('keyboard')) {
      return createErgonomicMouseModel();
    }
    return createMechanicalKeyboardModel();
  }
  if (cat === 'accessories' || name.includes('dock') || name.includes('hub')) {
    return createThunderboltDockModel();
  }

  return createLaptopModel({ variant: 'business-black' });
}

/**
 * Safely dispose all GPU geometries, materials, and textures owned by a Three.js Object3D subtree.
 */
export function disposeObject3D(object) {
  if (!object) return;
  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((mat) => {
        if (!mat) return;
        ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap'].forEach((k) => {
          const tex = mat[k];
          if (tex && !tex.userData?.shared && typeof tex.dispose === 'function') {
            tex.dispose();
          }
        });
        mat.dispose();
      });
    }
  });
}
