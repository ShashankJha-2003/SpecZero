import * as THREE from 'three';
import { buildProceduralHardwareModel } from './hardwareModels';

/**
 * Authentic GLB/GLTF Model Registry & Cache.
 * ---------------------------------------------------------------------------
 * Drop authentic OEM .glb/.gltf model paths into AUTHENTIC_GLB_MODELS keyed by
 * product ID (or supply `product.modelUrl` from the backend API).
 * When an authentic GLB file is registered, GLTFLoader is imported on demand
 * and caches the normalized scene for reuse. Until OEM CAD models are provided,
 * the loader builds high-detail genuine Three.js PBR procedural 3D hardware
 * models and marks `isAuthenticGlb: false` transparently.
 */
export const AUTHENTIC_GLB_MODELS = {
  // Example when OEM models become available:
  // 'tp-x1c-gen8-01': '/models/thinkpad-x1-carbon-gen8.glb',
};

let gltfLoaderPromise = null;
const glbTemplateCache = new Map();

async function getGltfLoader() {
  if (!gltfLoaderPromise) {
    gltfLoaderPromise = import('three/examples/jsm/loaders/GLTFLoader.js').then(
      ({ GLTFLoader }) => new GLTFLoader()
    );
  }
  return gltfLoaderPromise;
}

function normalizeModelToUnitScale(object3d, targetMaxExtent = 2.35) {
  const wrapper = new THREE.Group();
  wrapper.add(object3d);

  const box = new THREE.Box3().setFromObject(object3d);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxAxis = Math.max(size.x, size.y, size.z, 0.001);
  const scale = targetMaxExtent / maxAxis;
  object3d.scale.multiplyScalar(scale);

  // Re-center after scaling
  const scaledBox = new THREE.Box3().setFromObject(object3d);
  scaledBox.getCenter(center);
  object3d.position.sub(center);

  return wrapper;
}

async function loadCachedGlb(url) {
  if (!glbTemplateCache.has(url)) {
    const promise = getGltfLoader()
      .then((loader) => loader.loadAsync(url))
      .then((gltf) => gltf.scene);
    glbTemplateCache.set(url, promise);
  }
  const template = await glbTemplateCache.get(url);
  return template.clone(true);
}

/**
 * Loads a genuine 3D hardware model for a SpecZero product.
 * Supports authentic GLB/GLTF via product.modelUrl or AUTHENTIC_GLB_MODELS,
 * falling back cleanly to genuine PBR procedural 3D hardware geometry.
 */
export async function loadProduct3DModel(product) {
  const modelUrl = product?.modelUrl || AUTHENTIC_GLB_MODELS[product?.id] || '';

  if (modelUrl) {
    try {
      const glbScene = await loadCachedGlb(modelUrl);
      const normalized = normalizeModelToUnitScale(glbScene, 2.35);
      normalized.userData.isAuthenticGlb = true;
      return { object3d: normalized, isAuthenticGlb: true };
    } catch {
      // Fall back gracefully to procedural PBR 3D geometry if remote/local GLB fails
    }
  }

  const procedural = buildProceduralHardwareModel(product);
  const normalized = normalizeModelToUnitScale(procedural, 2.35);
  normalized.userData.isAuthenticGlb = false;
  return { object3d: normalized, isAuthenticGlb: false };
}
