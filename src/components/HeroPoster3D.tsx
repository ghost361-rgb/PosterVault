import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroPoster3DProps {
  imageUrl: string;
  onUnsupported: () => void;
  onReady?: () => void;
}

function detectSoftwareGl(): { supported: boolean; isSoftware: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftware: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: true };
  }
}

function createBrushedGrainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 112 + Math.floor(Math.sin(y * 1.7) * 14 + ((y * 37) % 18));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAcrylicSheenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    const grad = ctx.createLinearGradient(0, 0, 210, 210);
    grad.addColorStop(0, 'rgba(224, 242, 254, 0.14)');
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.045)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroPoster3D({
  imageUrl,
  onUnsupported,
  onReady,
}: HeroPoster3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const onUnsupportedRef = useRef(onUnsupported);
  const onReadyRef = useRef(onReady);
  const initialImageRef = useRef(imageUrl);
  const artMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const requestDrawRef = useRef<(() => void) | null>(null);
  const maxAnisoRef = useRef<number>(4);

  onUnsupportedRef.current = onUnsupported;
  onReadyRef.current = onReady;

  // Mount Three.js renderer & composite 8-part framed poster once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftware: isSoftwareGl } = detectSoftwareGl();
    if (!supported) {
      onUnsupportedRef.current();
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onUnsupportedRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);
    maxAnisoRef.current = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const scene = new THREE.Scene();

    // Restrained procedural studio reflections via RoomEnvironment so dark frames stay obsidian
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.24;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.02, 4.85);

    // Calibrated showroom 3-point lighting with crisp electric-blue bevel rim
    const hemi = new THREE.HemisphereLight(0x9ec8ff, 0x05060a, 0.42);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6eb, 1.55);
    keyLight.position.set(2.8, 3.4, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLightLeft = new THREE.DirectionalLight(0x00b4ff, 2.8);
    rimLightLeft.position.set(-3.8, 1.6, -1.4);
    scene.add(rimLightLeft);

    const rimLightRight = new THREE.DirectionalLight(0x38bdf8, 1.15);
    rimLightRight.position.set(3.4, -0.8, 0.6);
    scene.add(rimLightRight);

    const fillLight = new THREE.DirectionalLight(0xe0ecff, 0.45);
    fillLight.position.set(-2.2, -0.2, 4.2);
    scene.add(fillLight);

    // Composite 8-part framed poster assembly (3:4 art ratio)
    const posterGroup = new THREE.Group();
    scene.add(posterGroup);

    const artW = 1.76;
    const artH = 2.34;
    const matBorder = 0.08;
    const frameBorder = 0.1;
    const frameDepth = 0.15;
    const outerW = artW + (matBorder + frameBorder) * 2;
    const outerH = artH + (matBorder + frameBorder) * 2;
    const innerW = artW + matBorder * 2;
    const innerH = artH + matBorder * 2;

    const grainTex = createBrushedGrainTexture();
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c11,
      roughness: 0.48,
      metalness: 0.34,
      envMapIntensity: 0.38,
      bumpMap: grainTex,
      bumpScale: 0.003,
    });

    // Part 1: Beveled outer frame surround via ExtrudeGeometry with cutout
    const outerShape = new THREE.Shape();
    outerShape.moveTo(-outerW / 2, -outerH / 2);
    outerShape.lineTo(outerW / 2, -outerH / 2);
    outerShape.lineTo(outerW / 2, outerH / 2);
    outerShape.lineTo(-outerW / 2, outerH / 2);
    outerShape.closePath();

    const holePath = new THREE.Path();
    holePath.moveTo(-innerW / 2, -innerH / 2);
    holePath.lineTo(-innerW / 2, innerH / 2);
    holePath.lineTo(innerW / 2, innerH / 2);
    holePath.lineTo(innerW / 2, -innerH / 2);
    holePath.closePath();
    outerShape.holes.push(holePath);

    const frameGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: frameDepth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    frameGeo.translate(0, 0, -frameDepth / 2);
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = !isSoftwareGl;
    frameMesh.receiveShadow = true;
    posterGroup.add(frameMesh);

    // Part 2: Brushed dark anodized metallic inner fillet trim
    const filletShape = new THREE.Shape();
    const fOutW = innerW + 0.008;
    const fOutH = innerH + 0.008;
    filletShape.moveTo(-fOutW / 2, -fOutH / 2);
    filletShape.lineTo(fOutW / 2, -fOutH / 2);
    filletShape.lineTo(fOutW / 2, fOutH / 2);
    filletShape.lineTo(-fOutW / 2, fOutH / 2);
    filletShape.closePath();
    const fHole = new THREE.Path();
    fHole.moveTo(-innerW / 2 + 0.014, -innerH / 2 + 0.014);
    fHole.lineTo(-innerW / 2 + 0.014, innerH / 2 - 0.014);
    fHole.lineTo(innerW / 2 - 0.014, innerH / 2 - 0.014);
    fHole.lineTo(innerW / 2 - 0.014, -innerH / 2 + 0.014);
    fHole.closePath();
    filletShape.holes.push(fHole);
    const filletGeo = new THREE.ExtrudeGeometry(filletShape, {
      depth: 0.022,
      bevelEnabled: false,
    });
    const filletMat = new THREE.MeshStandardMaterial({
      color: 0x263140,
      roughness: 0.24,
      metalness: 0.78,
      envMapIntensity: 0.55,
    });
    const filletMesh = new THREE.Mesh(filletGeo, filletMat);
    filletMesh.position.z = 0.026;
    posterGroup.add(filletMesh);

    // Part 3: Deep obsidian matte gallery mat board (high roughness contrast vs frame bevel)
    const matGeo = new THREE.PlaneGeometry(innerW + 0.01, innerH + 0.01);
    const matBoardMat = new THREE.MeshStandardMaterial({
      color: 0x050508,
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.05,
    });
    const matBoard = new THREE.Mesh(matGeo, matBoardMat);
    matBoard.position.z = 0.024;
    matBoard.receiveShadow = true;
    posterGroup.add(matBoard);

    // Part 4: Archival luster artwork print surface (true blacks, zero milky washout)
    const artGeo = new THREE.PlaneGeometry(artW, artH);
    const artMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.0,
      envMapIntensity: 0.08,
    });
    artMaterialRef.current = artMat;
    const artMesh = new THREE.Mesh(artGeo, artMat);
    artMesh.position.z = 0.038;
    posterGroup.add(artMesh);

    // Part 5: Directional diagonal anti-glare acrylic catchlight (preserves deep print blacks)
    const sheenTex = createAcrylicSheenTexture();
    const glassGeo = new THREE.PlaneGeometry(innerW - 0.012, innerH - 0.012);
    const glassMat = new THREE.MeshBasicMaterial({
      map: sheenTex,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.z = 0.064;
    glassMesh.renderOrder = 2;
    posterGroup.add(glassMesh);

    // Part 6: Sealed rear MDF backing board
    const backGeo = new THREE.BoxGeometry(outerW - 0.06, outerH - 0.06, 0.035);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x17161c,
      roughness: 0.88,
      metalness: 0.04,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.z = -frameDepth / 2 + 0.01;
    posterGroup.add(backMesh);

    // Part 7: Rear brushed-steel sawtooth hanger bracket & corner corner-clips
    const hangerGeo = new THREE.BoxGeometry(0.42, 0.055, 0.018);
    const hangerMesh = new THREE.Mesh(hangerGeo, filletMat);
    hangerMesh.position.set(0, outerH / 2 - 0.28, -frameDepth / 2 - 0.012);
    posterGroup.add(hangerMesh);

    // Part 8: Restrained recessed electric-blue halo strip on rear perimeter
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x00b4ff,
      transparent: true,
      opacity: 0.42,
    });
    const haloLeft = new THREE.Mesh(new THREE.BoxGeometry(0.016, outerH - 0.18, 0.014), haloMat);
    haloLeft.position.set(-outerW / 2 + 0.025, 0, -frameDepth / 2 - 0.008);
    posterGroup.add(haloLeft);
    const haloRight = haloLeft.clone();
    haloRight.position.x = outerW / 2 - 0.025;
    posterGroup.add(haloRight);

    // Soft floating grounding shadow disc below the frame
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.35, 0.82);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -1.68, 0);
    scene.add(shadowDisc);

    // Initial elegant 3/4 pose
    posterGroup.rotation.set(0.04, -0.26, 0);

    // Load initial texture
    const loader = new THREE.TextureLoader();
    let currentArtTex: THREE.Texture | null = null;
    loader.load(initialImageRef.current, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisoRef.current;
      artMat.map = tex;
      artMat.needsUpdate = true;
      currentArtTex?.dispose();
      currentArtTex = tex;
      onReadyRef.current?.();
      renderOnce();
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Gentle pointer parallax & drag rotation with exponential damping
    let pointerX = 0;
    let pointerY = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastClientX = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isDragging = true;
      lastClientX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        lastClientX = e.clientX;
        dragOffsetY = THREE.MathUtils.clamp(dragOffsetY + dx * 0.0085, -1.1, 1.1);
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerLeave = () => {
      isDragging = false;
      pointerX = 0;
      pointerY = 0;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderOnce();
    });
    resizeObserver.observe(container);

    // Pause when scrolled out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion) {
          scheduleNext();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let disposed = false;
    let frameId = 0;
    let scheduled = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 160);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 160);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function renderOnce() {
      if (disposed) return;
      renderer.render(scene, camera);
    }
    requestDrawRef.current = renderOnce;

    function tick() {
      scheduled = false;
      if (disposed || !isVisible) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Gentle continuous showroom rotation & float, returning smoothly after drag
      if (!isDragging) {
        dragOffsetY = THREE.MathUtils.damp(dragOffsetY, 0, 2.2, dt);
      }
      const autoYaw = reducedMotion ? -0.26 : Math.sin(elapsed * 0.55) * 0.36;
      const autoPitch = reducedMotion ? 0.04 : Math.cos(elapsed * 0.4) * 0.05;
      const targetYaw = autoYaw + pointerX * 0.14 + dragOffsetY;
      const targetPitch = autoPitch + pointerY * 0.08;
      const targetFloatY = reducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.075;

      posterGroup.rotation.y = THREE.MathUtils.damp(posterGroup.rotation.y, targetYaw, 5, dt);
      posterGroup.rotation.x = THREE.MathUtils.damp(posterGroup.rotation.x, targetPitch, 5, dt);
      posterGroup.position.y = THREE.MathUtils.damp(posterGroup.position.y, targetFloatY, 5, dt);

      const shadowScale = 1 - targetFloatY * 0.9;
      shadowDisc.scale.set(shadowScale, shadowScale, 1);

      renderer.render(scene, camera);

      if (!reducedMotion) {
        if (isSoftwareGl) {
          scheduled = true;
          afterDraw(tick);
        } else {
          scheduled = true;
          frameId = requestAnimationFrame(tick);
        }
      }
    }

    function scheduleNext() {
      if (disposed || scheduled) return;
      scheduled = true;
      frameId = requestAnimationFrame(tick);
    }

    // Immediate first frame
    renderOnce();
    if (!reducedMotion) {
      scheduleNext();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      currentArtTex?.dispose();
      artMat.map?.dispose();
      artMat.dispose();
      artGeo.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      grainTex.dispose();
      filletGeo.dispose();
      filletMat.dispose();
      matGeo.dispose();
      matBoardMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      sheenTex.dispose();
      backGeo.dispose();
      backMat.dispose();
      hangerGeo.dispose();
      haloLeft.geometry.dispose();
      haloMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      artMaterialRef.current = null;
      requestDrawRef.current = null;
    };
  }, []);

  // Swap artwork texture smoothly when user picks another hero preview without recreating renderer
  useEffect(() => {
    const mat = artMaterialRef.current;
    if (!mat || !imageUrl) return;
    const loader = new THREE.TextureLoader();
    let cancelled = false;
    loader.load(imageUrl, (tex) => {
      if (cancelled || !artMaterialRef.current) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisoRef.current;
      const prev = artMaterialRef.current.map;
      artMaterialRef.current.map = tex;
      artMaterialRef.current.needsUpdate = true;
      if (prev && prev !== tex) prev.dispose();
      requestDrawRef.current?.();
    });
    return () => {
      cancelled = true;
    };
  }, [imageUrl]);

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      aria-label="Interactive 3D rotating framed poster showcase"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
