import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Move3d } from 'lucide-react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { loadProduct3DModel } from './modelRegistry';
import { disposeObject3D } from './hardwareModels';
import { cn } from '@/utils/cn';

const AUTO_ROTATE_INTERVAL_MS = 3500;
const ORBIT_TRANSITION_MS = 1050;
const INTERACTION_RESUME_DELAY_MS = 2200;
const REVEAL_DURATION_MS = 1080;
const REVERSE_DURATION_MS = 680;

/**
 * Section-specific 3D showroom composition presets.
 * Preserves identical interaction & animation timing while tailoring scale,
 * circular orbit tightness, camera framing, and vertical rhythm to each
 * section's hardware profile (7-item category ring, flagship large systems,
 * or compact/low-profile recent arrivals).
 */
const COMPOSITION_PRESETS = {
  categories: {
    stageClass: 'h-[330px] sm:h-[395px] lg:h-[455px] xl:h-[490px]',
    captionOffsetClass: 'mt-4 sm:mt-5 lg:mt-6',
    yCenter: 0.20,
    rearLift: 0.28,
    shadowY: -1.22,
    shadowSize: 3.7,
    minScale: 0.40,
    scalePower: 1.48,
    opacityMin: 0.20,
    opacityPower: 1.38,
    desktop: { radiusX: 4.35, radiusZ: 2.90, baseScale: 1.08, camZ: 8.10, camY: 0.66, fov: 34 },
    tablet: { radiusX: 3.32, radiusZ: 2.52, baseScale: 1.00, camZ: 8.15, camY: 0.62, fov: 35 },
    mobile: { radiusX: 2.62, radiusZ: 2.35, baseScale: 0.94, camZ: 8.48, camY: 0.58, fov: 37 },
  },
  featured: {
    stageClass: 'h-[340px] sm:h-[405px] lg:h-[465px] xl:h-[500px]',
    captionOffsetClass: 'mt-4 sm:mt-5 lg:mt-6',
    yCenter: 0.20,
    rearLift: 0.26,
    shadowY: -1.24,
    shadowSize: 3.9,
    minScale: 0.54,
    scalePower: 1.22,
    opacityMin: 0.28,
    opacityPower: 1.12,
    desktop: { radiusX: 3.95, radiusZ: 2.45, baseScale: 1.12, camZ: 7.70, camY: 0.62, fov: 34 },
    tablet: { radiusX: 3.10, radiusZ: 2.18, baseScale: 1.04, camZ: 7.82, camY: 0.58, fov: 35 },
    mobile: { radiusX: 2.38, radiusZ: 1.98, baseScale: 0.96, camZ: 8.10, camY: 0.54, fov: 37 },
  },
  recent: {
    stageClass: 'h-[315px] sm:h-[375px] lg:h-[435px] xl:h-[465px]',
    captionOffsetClass: 'mt-5 sm:mt-6 lg:mt-6',
    yCenter: 0.20,
    rearLift: 0.24,
    shadowY: -1.10,
    shadowSize: 3.6,
    minScale: 0.54,
    scalePower: 1.20,
    opacityMin: 0.28,
    opacityPower: 1.12,
    desktop: { radiusX: 4.35, radiusZ: 2.45, baseScale: 1.22, camZ: 7.35, camY: 0.58, fov: 34 },
    tablet: { radiusX: 3.42, radiusZ: 2.18, baseScale: 1.12, camZ: 7.48, camY: 0.54, fov: 35 },
    mobile: { radiusX: 2.58, radiusZ: 1.95, baseScale: 1.02, camZ: 7.82, camY: 0.50, fov: 37 },
  },
};

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function normalizeAngle(rad) {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function createSoftShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.32)');
  grad.addColorStop(0.78, 'rgba(0, 0, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

let cachedWebGLSupport = null;

function checkWebGLSupport() {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined') return false;
  try {
    if (!window.WebGLRenderingContext) {
      cachedWebGLSupport = false;
      return false;
    }
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cachedWebGLSupport = Boolean(gl);
    // Immediately release the probe context so it never holds a browser WebGL context slot
    gl?.getExtension?.('WEBGL_lose_context')?.loseContext?.();
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

const defaultGetItemLink = (item) => (item?.id ? `/products/${item.id}` : '/products');

export default function CircularProductGallery3D({
  products = [],
  variant = 'featured',
  ariaLabel = 'Interactive 3D floating product gallery',
  getItemLink = defaultGetItemLink,
  hintText = 'Drag 360° to inspect · Click product name to open',
  prevLabel = 'Previous 3D product',
  nextLabel = 'Next 3D product',
  eagerWebGL = false,
  className = '',
}) {
  const preset = COMPOSITION_PRESETS[variant] || COMPOSITION_PRESETS.featured;
  const navigate = useNavigate();
  const stageRef = useRef(null);
  const canvasHostRef = useRef(null);

  const count = products.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [nameTransition, setNameTransition] = useState({
    key: 0,
    direction: 1,
    leavingName: '',
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isInspecting, setIsInspecting] = useState(false);
  const [webglReady, setWebglReady] = useState(() => checkWebGLSupport());
  const [modelsLoaded, setModelsLoaded] = useState(false);

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [hasRevealed, setHasRevealed] = useState(() => reducedMotion);
  const [shouldInitWebGL, setShouldInitWebGL] = useState(Boolean(eagerWebGL));
  const wakeLoopRef = useRef(null);

  // Defer WebGL context & PMREM shader compilation until the gallery approaches the viewport
  // (keeps initial Hero load completely free of off-screen WebGL startup work while pre-warming silently)
  useEffect(() => {
    if (!webglReady || shouldInitWebGL || count === 0) return undefined;
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldInitWebGL(true);
      return undefined;
    }

    const r = node.getBoundingClientRect();
    if (r.top < (window.innerHeight || 900) + 320) {
      setShouldInitWebGL(true);
      return undefined;
    }

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldInitWebGL(true);
          prewarmObserver.disconnect();
        }
      },
      { rootMargin: '360px 0px' }
    );
    prewarmObserver.observe(node);
    return () => prewarmObserver.disconnect();
  }, [webglReady, shouldInitWebGL, count]);

  // Mutable animation engine state (zero per-frame React re-renders)
  const engineRef = useRef({
    activeIndex: 0,
    orbitAngle: 0,
    animatingOrbit: false,
    orbitStartAngle: 0,
    orbitTargetAngle: 0,
    orbitStartTime: 0,
    isVisible: false,
    hasRevealed: false,
    revealStartTime: 0,
    isTabHidden: false,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragLastX: 0,
    dragLastY: 0,
    dragDistance: 0,
    pointerNormX: 0,
    pointerNormY: 0,
    pauseUntil: 0,
    // Per-slot independent 360 inspection angles & inertia
    inspectAngles: [],
    lastAutoStep: 0,
  });

  // Reset active index safely if product count changes
  useEffect(() => {
    if (count === 0) return;
    if (activeIndex >= count) {
      setActiveIndex(0);
      engineRef.current.activeIndex = 0;
      engineRef.current.orbitAngle = 0;
    }
  }, [count, activeIndex]);

  const stepToIndex = useCallback(
    (nextIdxRaw, preferredDirection = 1) => {
      if (count <= 1) return;
      const eng = engineRef.current;
      const prevIdx = eng.activeIndex;
      const nextIdx = ((nextIdxRaw % count) + count) % count;
      if (nextIdx === prevIdx) return;

      const slotStep = (Math.PI * 2) / count;
      const targetSlotAngle = nextIdx * slotStep;
      let delta = normalizeAngle(targetSlotAngle - eng.orbitAngle);

      // Respect explicit prev/next direction when equidistant (e.g. 2 items)
      if (Math.abs(Math.abs(delta) - Math.PI) < 0.01) {
        delta = preferredDirection >= 0 ? Math.PI : -Math.PI;
      }

      const direction = delta >= 0 ? 1 : -1;
      eng.activeIndex = nextIdx;
      eng.orbitStartAngle = eng.orbitAngle;
      eng.orbitTargetAngle = eng.orbitAngle + delta;
      eng.orbitStartTime = performance.now();
      eng.animatingOrbit = true;
      eng.lastAutoStep = performance.now();

      const prevName = products[prevIdx]?.name || '';
      setActiveIndex(nextIdx);
      setNameTransition((prev) => ({
        key: prev.key + 1,
        direction,
        leavingName: prevName,
      }));
      wakeLoopRef.current?.();
    },
    [count, products]
  );

  const handlePrev = useCallback(() => {
    engineRef.current.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
    stepToIndex(engineRef.current.activeIndex - 1, -1);
  }, [stepToIndex]);

  const handleNext = useCallback(() => {
    engineRef.current.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
    stepToIndex(engineRef.current.activeIndex + 1, 1);
  }, [stepToIndex]);

  // Core Three.js Circular 3D Orbit Scene
  useEffect(() => {
    if (!webglReady || !shouldInitWebGL || !canvasHostRef.current || count === 0) return undefined;

    const host = canvasHostRef.current;
    const eng = engineRef.current;
    eng.activeIndex = 0;
    eng.orbitAngle = 0;
    eng.animatingOrbit = false;
    eng.isVisible = false;
    eng.hasRevealed = reducedMotion;
    eng.revealStartTime = reducedMotion ? performance.now() - REVEAL_DURATION_MS * 2 : 0;
    eng.lastAutoStep = performance.now();
    if (!reducedMotion) {
      setHasRevealed(false);
    }
    eng.inspectAngles = products.map(() => ({
      yaw: 0.32,
      pitch: 0.14,
      velYaw: 0,
      velPitch: 0,
    }));

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Realistic PBR Studio Reflections via RoomEnvironment (128px cubemap is 4x faster to
    // generate & blur with identical soft diffuse reflections; dispose scratch targets immediately)
    const roomEnv = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(roomEnv, 0.04, 0.1, 100, { size: 128 });
    roomEnv.dispose();
    pmrem.dispose();
    scene.environment = envTarget.texture;
    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = 0.82;
    }

    const camera = new THREE.PerspectiveCamera(preset.desktop.fov, 1, 0.1, 45);
    camera.position.set(0, preset.desktop.camY, preset.desktop.camZ);
    camera.lookAt(0, 0.04, 0);

    // Showroom Lighting: Balanced studio key + hemisphere fill + restrained blue/cyan rim lighting
    // for crisp material readability on dark hardware chassis without neon glare
    const ambientLight = new THREE.AmbientLight(0x384866, 0.78);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xdce8ff, 0x152236, 0.56);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8faff, 2.05);
    keyLight.position.set(2.4, 5.1, 5.8);
    scene.add(keyLight);

    const blueRim = new THREE.DirectionalLight(0x3984ff, 1.55);
    blueRim.position.set(-4.8, 2.5, -1.5);
    scene.add(blueRim);

    const cyanRim = new THREE.DirectionalLight(0x20c5e8, 1.25);
    cyanRim.position.set(4.6, 1.6, -2.6);
    scene.add(cyanRim);

    const frontBounce = new THREE.PointLight(0x5ca0ff, 0.62, 9.5);
    frontBounce.position.set(0, -1.75, 3.6);
    scene.add(frontBounce);

    // Soft floating ground contact shadow plane under front spotlight
    const shadowTex = createSoftShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(preset.shadowSize, preset.shadowSize),
      shadowMat
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, preset.shadowY, preset.desktop.radiusZ);
    scene.add(shadowPlane);

    // Orbit container holding each product's genuine 3D slot
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const slots = products.map((product, idx) => {
      const slotGroup = new THREE.Group();
      const modelRig = new THREE.Group();
      slotGroup.add(modelRig);
      slotGroup.userData.productIndex = idx;
      slotGroup.userData.productId = product.id;
      orbitGroup.add(slotGroup);
      return {
        index: idx,
        product,
        slotGroup,
        modelRig,
        materials: [],
        fans: [],
        revealLinear: reducedMotion ? 1 : 0,
      };
    });

    let disposed = false;
    setModelsLoaded(false);

    // Load all genuine 3D models lazily & cache normalized geometries
    Promise.all(
      slots.map(async (slot) => {
        const { object3d } = await loadProduct3DModel(slot.product);
        if (disposed) {
          disposeObject3D(object3d);
          return;
        }
        // Collect unique materials & animated fan subtrees for depth opacity & idle realism
        const matSet = new Set();
        object3d.traverse((child) => {
          if (child.userData?.spinFan) {
            slot.fans.push(child);
          }
          if (child.isMesh) {
            child.userData.productIndex = slot.index;
            const list = Array.isArray(child.material) ? child.material : [child.material];
            list.forEach((m) => {
              if (m) {
                matSet.add(m);
              }
            });
          }
        });
        slot.materials = [...matSet];
        slot.modelRig.add(object3d);
      })
    ).then(() => {
      if (!disposed) {
        setModelsLoaded(true);
        wakeLoopRef.current?.();
      }
    });

    // Responsive sizing & section-specific orbital geometry parameters
    const layout = {
      width: host.clientWidth || 960,
      height: host.clientHeight || 480,
      ...preset.desktop,
    };

    let cachedDomRect = null;
    const refreshDomRect = () => {
      cachedDomRect = renderer.domElement.getBoundingClientRect();
      return cachedDomRect;
    };

    const updateSize = () => {
      const w = Math.max(260, host.clientWidth || 320);
      const h = Math.max(280, host.clientHeight || 400);
      layout.width = w;
      layout.height = h;

      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const cfg = isMobile ? preset.mobile : isTablet ? preset.tablet : preset.desktop;

      layout.radiusX = cfg.radiusX;
      layout.radiusZ = cfg.radiusZ;
      layout.baseScale = cfg.baseScale;
      layout.camZ = cfg.camZ;
      layout.camY = cfg.camY;
      camera.fov = cfg.fov;

      // Adaptive DPR ceiling reduces GPU fill-rate on high-DPI mobile/desktop displays with crisp AA
      const maxDpr = isMobile ? 1.25 : 1.75;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      shadowPlane.position.z = layout.radiusZ;
      cachedDomRect = null;
      wakeLoopRef.current?.();
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(host);

    // Demand-driven animation loop controls (0 rAF callbacks when off-screen or hidden)
    let rafId = 0;
    let prevTime = performance.now();

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (disposed || rafId || eng.isTabHidden) return;
      prevTime = performance.now();
      rafId = window.requestAnimationFrame(animate);
    };

    wakeLoopRef.current = startLoop;

    // Pause WebGL render loop cleanly when scrolled far off-screen or tab hidden
    // (generous 240px margin keeps smooth reverse glide-out animating as user scrolls up)
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        eng.isVisible = Boolean(entry?.isIntersecting);
        if (eng.isVisible) {
          if (eng.hasRevealed) {
            eng.lastAutoStep = performance.now();
          }
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '240px 0px' }
    );
    if (stageRef.current) io.observe(stageRef.current);

    // Reversible scroll-reveal observer with clean hysteresis (zero flicker):
    // Reveals when scrolled down into view; smoothly reverses when scrolled back up
    // so the gallery drops below the lower reveal line, ready to reveal again.
    let revealObserver = null;

    const triggerReveal = () => {
      if (eng.hasRevealed) return;
      const nowTs = performance.now();
      eng.hasRevealed = true;
      eng.isVisible = true;
      eng.revealStartTime = nowTs;
      // Start automatic 3.5s orbital rotation cleanly after entrance finishes
      eng.lastAutoStep = nowTs + REVEAL_DURATION_MS;
      updateSize();
      setHasRevealed(true);
      startLoop();
    };

    const reverseReveal = () => {
      if (!eng.hasRevealed || reducedMotion) return;
      eng.hasRevealed = false;
      eng.revealStartTime = performance.now();
      setHasRevealed(false);
      startLoop();
    };

    const onScrollRevealCheck = () => {
      cachedDomRect = null;
      if (!stageRef.current || reducedMotion) return;
      const r = stageRef.current.getBoundingClientRect();
      if (r.height <= 0) return;
      if (!eng.hasRevealed) {
        if ((r.top < window.innerHeight - 60 && r.bottom > 40) || r.bottom <= 0) {
          triggerReveal();
        }
      } else if (r.top >= window.innerHeight - 30) {
        reverseReveal();
      }
    };

    if (!reducedMotion && stageRef.current && typeof IntersectionObserver !== 'undefined') {
      const initialRect = stageRef.current.getBoundingClientRect();
      if (
        initialRect.height > 0 &&
        (initialRect.bottom <= 0 ||
          (initialRect.top < (window.innerHeight || 900) - 55 && initialRect.bottom > 40))
      ) {
        // Already in view or scrolled past when WebGL lazily initialized — reveal immediately
        triggerReveal();
      }
      revealObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const r = entry.boundingClientRect;
          if (entry.isIntersecting || (r.height > 0 && r.bottom <= 0)) {
            triggerReveal();
          } else if (r.height > 0 && r.top > 0) {
            reverseReveal();
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -55px 0px' }
      );
      revealObserver.observe(stageRef.current);
      window.addEventListener('scroll', onScrollRevealCheck, { passive: true });
    } else {
      triggerReveal();
    }

    const onVisibilityChange = () => {
      eng.isTabHidden = document.hidden;
      if (document.hidden) {
        stopLoop();
      } else {
        eng.lastAutoStep = performance.now();
        if (eng.isVisible) startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Pointer Interaction: 360-degree active model drag + raycast click-to-focus / click-to-open
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    const dom = renderer.domElement;

    const onPointerEnter = () => {
      refreshDomRect();
    };

    const onPointerDown = (event) => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
      refreshDomRect();
      eng.isDragging = true;
      eng.dragStartX = event.clientX;
      eng.dragStartY = event.clientY;
      eng.dragLastX = event.clientX;
      eng.dragLastY = event.clientY;
      eng.dragDistance = 0;
      eng.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
      setIsInspecting(true);
      dom.setPointerCapture?.(event.pointerId);
      startLoop();
    };

    const onPointerMove = (event) => {
      const rect = cachedDomRect || refreshDomRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        eng.pointerNormX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        eng.pointerNormY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      }

      if (!eng.isDragging) return;
      const dx = event.clientX - eng.dragLastX;
      const dy = event.clientY - eng.dragLastY;
      eng.dragLastX = event.clientX;
      eng.dragLastY = event.clientY;
      eng.dragDistance += Math.hypot(dx, dy);

      const state = eng.inspectAngles[eng.activeIndex];
      if (state) {
        state.yaw += dx * 0.011;
        state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch + dy * 0.008));
        state.velYaw = dx * 0.0045;
        state.velPitch = dy * 0.003;
      }

      if (eng.dragDistance > 6) {
        setHasInteracted(true);
      }
      eng.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
      startLoop();
    };

    const onPointerUp = (event) => {
      if (!eng.isDragging) return;
      eng.isDragging = false;
      setIsInspecting(false);
      eng.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
      dom.releasePointerCapture?.(event.pointerId);

      // Short tap/click (< 7px movement): raycast to orbit side product or open active product details
      if (eng.dragDistance < 7) {
        const rect = refreshDomRect();
        pointerVec.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointerVec.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(pointerVec, camera);
        const hits = raycaster.intersectObjects(orbitGroup.children, true);
        if (hits.length > 0) {
          let obj = hits[0].object;
          while (obj && obj.userData?.productIndex === undefined) {
            obj = obj.parent;
          }
          const hitIndex = obj?.userData?.productIndex;
          if (typeof hitIndex === 'number') {
            if (hitIndex !== eng.activeIndex) {
              stepToIndex(hitIndex, 1);
            } else {
              const targetProduct = products[hitIndex];
              const dest = targetProduct ? getItemLink(targetProduct) : '';
              if (dest) {
                navigate(dest);
              }
            }
          }
        }
      }
    };

    const onPointerLeave = () => {
      eng.pointerNormX = 0;
      eng.pointerNormY = 0;
    };

    dom.addEventListener('pointerenter', onPointerEnter, { passive: true });
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove, { passive: true });
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Demand-driven animation loop (stops scheduling rAF completely when off-screen or hidden)
    function animate(now) {
      rafId = 0;
      if (disposed || eng.isTabHidden) return;

      const hasPendingReveal = !reducedMotion && slots.some((s) => (eng.hasRevealed ? s.revealLinear < 1 : s.revealLinear > 0));
      if (!eng.isVisible && !hasPendingReveal) {
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      // 1. Automatic 3.5s orbital carousel advancement (only after scroll reveal & paused during drag)
      if (
        !reducedMotion &&
        eng.hasRevealed &&
        count > 1 &&
        !eng.isDragging &&
        !eng.animatingOrbit &&
        now >= eng.pauseUntil &&
        now - eng.lastAutoStep >= AUTO_ROTATE_INTERVAL_MS
      ) {
        stepToIndex(eng.activeIndex + 1, 1);
      }

      // 2. Smooth 1.05s cubic ease-in-out circular orbit interpolation
      if (eng.animatingOrbit) {
        const progress = Math.min(1, (now - eng.orbitStartTime) / ORBIT_TRANSITION_MS);
        const eased = easeInOutCubic(progress);
        eng.orbitAngle = eng.orbitStartAngle + (eng.orbitTargetAngle - eng.orbitStartAngle) * eased;
        if (progress >= 1) {
          eng.orbitAngle = normalizeAngle(eng.orbitTargetAngle);
          eng.animatingOrbit = false;
        }
      }

      // 3. Restrained desktop mouse-responsive camera perspective parallax
      const targetCamX = eng.isDragging ? 0 : eng.pointerNormX * 0.28;
      const targetCamY = layout.camY + (eng.isDragging ? 0 : eng.pointerNormY * 0.14);
      camera.position.x += (targetCamX - camera.position.x) * 0.055;
      camera.position.y += (targetCamY - camera.position.y) * 0.055;
      camera.position.z += (layout.camZ - camera.position.z) * 0.08;
      camera.lookAt(0, 0.04, 0);

      // 4. Position & shade each 3D hardware model along the circular orbit
      const slotStep = (Math.PI * 2) / count;
      const tSec = now * 0.001;
      const stateElapsed = Math.max(0, now - eng.revealStartTime);
      let heroRevealEased = reducedMotion ? 1 : 0;

      slots.forEach((slot, i) => {
        const relAngle = normalizeAngle(i * slotStep - eng.orbitAngle);
        const frontFactor = (Math.cos(relAngle) + 1) * 0.5; // 1 = front-center, 0 = rear

        // Continuous reversible per-object 3D slide-in / slide-back choreography
        let revealEased = 1;
        if (!reducedMotion) {
          if (eng.hasRevealed) {
            const slotStaggerMs = (1 - frontFactor) * 240;
            if (stateElapsed >= slotStaggerMs) {
              slot.revealLinear = Math.min(1, slot.revealLinear + dt / (REVEAL_DURATION_MS / 1000));
            }
          } else {
            const reverseStaggerMs = frontFactor * 110;
            if (stateElapsed >= reverseStaggerMs) {
              slot.revealLinear = Math.max(0, slot.revealLinear - dt / (REVERSE_DURATION_MS / 1000));
            }
          }
          revealEased = easeOutCubic(slot.revealLinear);
        }
        if (i === eng.activeIndex) {
          heroRevealEased = revealEased;
        }
        const revealInv = 1 - revealEased;

        // True circular 3D orbital coordinates + smooth scroll-reveal slide offset
        const sinRel = Math.sin(relAngle);
        const x = sinRel * layout.radiusX + sinRel * 1.18 * revealInv;
        const z = Math.cos(relAngle) * layout.radiusZ - 0.72 * frontFactor * revealInv;
        const floatBob = reducedMotion ? 0 : Math.sin(tSec * 1.45 + i * 1.55) * 0.05;
        const rearLift = (1 - frontFactor) * preset.rearLift;
        const revealSlideY = -0.96 * revealInv;
        slot.slotGroup.position.set(x, preset.yCenter + rearLift + floatBob + revealSlideY, z);

        // Depth-proportional prominence scaling tuned per section composition
        const revealScale = 0.78 + 0.22 * revealEased;
        const prominenceScale =
          (preset.minScale + (1 - preset.minScale) * Math.pow(frontFactor, preset.scalePower)) *
          layout.baseScale *
          revealScale;
        slot.slotGroup.scale.setScalar(prominenceScale);

        // Independent 360° rotation + gentle idle spin + inertia release
        const inspect = eng.inspectAngles[i];
        const isActive = i === eng.activeIndex;
        if (inspect) {
          if (isActive) {
            if (!eng.isDragging) {
              inspect.yaw += inspect.velYaw;
              inspect.pitch = Math.max(-0.85, Math.min(0.85, inspect.pitch + inspect.velPitch));
              inspect.velYaw *= 0.92;
              inspect.velPitch *= 0.9;
              if (!reducedMotion && eng.hasRevealed && now >= eng.pauseUntil - 1000) {
                // Smooth subtle idle rotation + gentle return to showcase pitch
                inspect.yaw += dt * 0.28;
                inspect.pitch += (0.14 - inspect.pitch) * Math.min(1, dt * 1.4);
              }
            }
          } else {
            // Side and rear products maintain subtle slow exhibition drift
            if (!reducedMotion && eng.hasRevealed) {
              inspect.yaw += dt * 0.16;
            }
            inspect.pitch += (0.12 - inspect.pitch) * Math.min(1, dt * 2.0);
          }

          // Subtle kinetic entrance yaw twist that settles cleanly to 0 on reveal completion
          slot.modelRig.rotation.y = inspect.yaw - 0.46 * revealInv;
          slot.modelRig.rotation.x = inspect.pitch + 0.12 * revealInv;
        }

        // Spin GPU cooling fans smoothly for live mechanical realism
        if (!reducedMotion && slot.fans.length > 0) {
          slot.fans.forEach((fan) => {
            fan.rotation.z -= dt * (isActive ? 2.4 : 0.9);
          });
        }

        // Smooth depth opacity: active front item stays 100% opaque (clean Z-buffer),
        // side & rear items gracefully fade into the dark showroom atmosphere.
        const baseOpacity =
          preset.opacityMin +
          (1 - preset.opacityMin) * Math.pow(frontFactor, preset.opacityPower);
        const targetOpacity = baseOpacity * revealEased;
        const shouldBeTransparent = targetOpacity < 0.97;
        slot.materials.forEach((mat) => {
          if (mat.transparent !== shouldBeTransparent) {
            mat.transparent = shouldBeTransparent;
            mat.depthWrite = !shouldBeTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity = shouldBeTransparent ? targetOpacity : 1;
        });
      });

      // Breathe soft contact shadow subtly in sync with active model float & reversible scroll reveal
      const heroReveal = reducedMotion ? 1 : heroRevealEased;
      const activeBob = reducedMotion ? 0 : Math.sin(tSec * 1.45 + eng.activeIndex * 1.55);
      const shadowScale = (1 - activeBob * 0.04) * (0.7 + 0.3 * heroReveal);
      shadowPlane.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = (0.68 - activeBob * 0.06) * heroReveal;

      renderer.render(scene, camera);

      // Keep scheduling next frame only while actively visible or finishing a transition
      const activeInspect = eng.inspectAngles[eng.activeIndex];
      const hasInertia =
        activeInspect &&
        (Math.abs(activeInspect.velYaw) > 0.0005 || Math.abs(activeInspect.velPitch) > 0.0005);
      const stillSettling =
        eng.animatingOrbit ||
        eng.isDragging ||
        hasInertia ||
        (!reducedMotion &&
          slots.some((s) => (eng.hasRevealed ? s.revealLinear < 1 : s.revealLinear > 0)));

      if (!reducedMotion ? eng.isVisible || stillSettling : stillSettling) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    startLoop();

    return () => {
      disposed = true;
      wakeLoopRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener('scroll', onScrollRevealCheck);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      dom.removeEventListener('pointerenter', onPointerEnter);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);

      slots.forEach((s) => disposeObject3D(s.modelRig));
      shadowPlane.geometry.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (dom.parentNode === host) {
        host.removeChild(dom);
      }
    };
  }, [products, count, preset, webglReady, shouldInitWebGL, reducedMotion, navigate, stepToIndex, getItemLink]);

  const activeProduct = products[activeIndex] || products[0] || null;
  if (!activeProduct) return null;

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="3D circular showcase"
      aria-label={ariaLabel}
      data-revealed={hasRevealed ? 'true' : 'false'}
      className={cn('relative select-none', className)}
    >
      {/* Refined Two-Layer Radial Studio Illumination Behind Active 3D Hardware */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-1/2 top-[43%] h-[320px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-1000 ease-[var(--ease-apple)] sm:h-[420px] sm:w-[540px] lg:h-[470px] lg:w-[660px]',
          hasRevealed ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        )}
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(57, 132, 255, 0.22) 0%, rgba(32, 197, 232, 0.11) 38%, rgba(20, 32, 54, 0.05) 64%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-1/2 top-[42%] h-[200px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-all duration-1000 ease-[var(--ease-apple)] sm:h-[260px] sm:w-[340px] lg:h-[300px] lg:w-[400px]',
          hasRevealed ? 'scale-100 opacity-90' : 'scale-75 opacity-0'
        )}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(125, 182, 255, 0.15) 0%, rgba(32, 197, 232, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Genuine 3D WebGL Circular Orbit Stage (Scroll-Revealed Slide-In) */}
      {webglReady ? (
        <div
          style={{ contain: 'layout style' }}
          className={cn(
            'reveal-transition reveal-fade-up relative mx-auto w-full',
            preset.stageClass,
            hasRevealed && 'reveal-visible',
            isInspecting ? 'cursor-grabbing' : 'cursor-grab'
          )}
        >
          <div ref={canvasHostRef} className="h-full w-full" />
          {shouldInitWebGL && !modelsLoaded ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#303744] border-t-[#3984ff]" />
            </div>
          ) : null}
        </div>
      ) : (
        /* Graceful fallback ONLY if WebGL is disabled in the browser */
        <div
          className={cn(
            'reveal-transition reveal-fade-up relative mx-auto flex h-[320px] max-w-md flex-col items-center justify-center gap-3 text-center',
            hasRevealed && 'reveal-visible'
          )}
        >
          {activeProduct.image ? (
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="max-h-56 w-auto object-contain"
            />
          ) : null}
          <p className="text-xs text-ink-muted">
            WebGL 3D view unavailable on this device — showing static preview.
          </p>
        </div>
      )}

      {/* Synchronized Cinematic Product Name ONLY (Staggered Scroll-Reveal Slide-In) */}
      <div
        style={{ transitionDelay: hasRevealed ? '180ms' : '0ms' }}
        className={cn(
          'reveal-transition reveal-fade-up relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center',
          preset.captionOffsetClass,
          hasRevealed && 'reveal-visible'
        )}
      >
        <div
          className="relative flex min-h-[3.25rem] w-full items-center justify-center overflow-hidden px-4 py-1 sm:min-h-[4.25rem]"
          aria-live="polite"
        >
          {nameTransition.leavingName ? (
            <span
              key={`out-${nameTransition.key}`}
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-x-4 text-center font-display text-[20px] font-semibold leading-[1.2] tracking-tight text-[#f5f6fa] sm:text-[25px] lg:text-[29px]',
                nameTransition.direction >= 0
                  ? 'gallery3d-name-exit-left'
                  : 'gallery3d-name-exit-right'
              )}
            >
              {nameTransition.leavingName}
            </span>
          ) : null}

          <Link
            key={`in-${nameTransition.key}-${activeProduct.id || activeProduct.slug || activeIndex}`}
            to={getItemLink(activeProduct)}
            className={cn(
              'inline-block font-display text-[20px] font-semibold leading-[1.2] tracking-tight text-[#f5f6fa] transition-colors duration-200 hover:text-[#3984ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20c5e8] sm:text-[25px] lg:text-[29px]',
              nameTransition.key > 0
                ? nameTransition.direction >= 0
                  ? 'gallery3d-name-enter-right'
                  : 'gallery3d-name-enter-left'
                : ''
            )}
          >
            {activeProduct.name}
          </Link>
        </div>

        {/* Refined Orbital Navigation Controls & Accessible Touch Pagination */}
        <div className="mt-3.5 inline-flex items-center justify-center gap-2.5 rounded-full border border-[#303744]/75 bg-[#10131a]/80 px-2 py-1.5 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md sm:gap-3 sm:px-2.5">
          {count > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={prevLabel}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#303744]/85 bg-[#151923]/90 text-[#c5cbd5] transition-all duration-200 hover:border-[#3984ff]/80 hover:bg-[#192338] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] cursor-pointer sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          <div
            className="flex items-center gap-1 px-1"
            role="tablist"
            aria-label="Select showcase item"
          >
            {products.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id || item.slug || idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View ${item.name}`}
                  onClick={() => {
                    engineRef.current.pauseUntil = performance.now() + INTERACTION_RESUME_DELAY_MS;
                    stepToIndex(idx, idx > activeIndex ? 1 : -1);
                  }}
                  className="group/dot inline-flex h-7 items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#20c5e8] cursor-pointer"
                >
                  <span
                    className={cn(
                      'block h-1.5 rounded-full transition-all duration-400 ease-[var(--ease-apple)]',
                      isCurrent
                        ? 'w-7 bg-gradient-to-r from-[#3984ff] to-[#20c5e8] shadow-[0_0_10px_rgba(57,132,255,0.65)]'
                        : 'w-1.5 bg-[#3e4656] group-hover/dot:bg-[#8994a5]'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {count > 1 ? (
            <button
              type="button"
              onClick={handleNext}
              aria-label={nextLabel}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#303744]/85 bg-[#151923]/90 text-[#c5cbd5] transition-all duration-200 hover:border-[#3984ff]/80 hover:bg-[#192338] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] cursor-pointer sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {webglReady ? (
          <p
            className={cn(
              'mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-wide text-[#929baa] transition-opacity duration-500',
              hasInteracted ? 'opacity-50' : 'opacity-90'
            )}
          >
            <Move3d className="h-3.5 w-3.5 text-[#20c5e8]/80" aria-hidden="true" />
            <span>{hintText}</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
