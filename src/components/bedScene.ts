import {
  ACESFilmicToneMapping,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const mattress = { width: 2.9, depth: 3.56, top: 0.94 };
const startingView = { angle: 0.58, elevation: 0.52, zoom: 0 };

function weaveTexture() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const context = tile.getContext("2d")!;
  const pixels = context.createImageData(tile.width, tile.height);
  const thread = 16;
  for (let y = 0; y < tile.height; y++) {
    for (let x = 0; x < tile.width; x++) {
      const warp = Math.floor(x / thread);
      const weft = Math.floor(y / thread);
      const crossing = (warp + 2 * weft) % 5 === 0;
      const yarn = (crossing ? y : x) / thread;
      const ridge = Math.sin(Math.PI * (yarn % 1));
      const value = 224 + 27 * ridge + 3 * Math.sin(x * 2.36 + y * 1.85);
      const offset = (y * tile.width + x) * 4;
      pixels.data.set([value, value, value, 255], offset);
    }
  }
  context.putImageData(pixels, 0, 0);
  const texture = new CanvasTexture(tile);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(25, 25);
  return texture;
}

function bedSheet() {
  const geometry = new PlaneGeometry(1, 1, 100, 84);
  const positions = geometry.attributes.position;
  for (let index = 0; index < positions.count; index++) {
    const across = positions.getX(index) * 2;
    const length = 0.5 - positions.getY(index);
    const sideAngle = Math.max(Math.abs(across) - 0.78, 0) / 0.22 * Math.PI / 2;
    const footAngle = Math.max(length - 0.87, 0) / 0.13 * Math.PI / 2;
    const sideDrape = 1 - Math.cos(sideAngle);
    const footDrape = 1 - Math.cos(footAngle);
    const turnedHem = 0.052 * Math.exp(-Math.pow((length - 0.027) / 0.022, 2));
    const folds = Math.sin(across * 13 + length * 9) + 0.38 * Math.sin(across * 25 - length * 12);
    const looseFold = 0.05 * Math.exp(-Math.pow((across - 0.3 + 0.47 * length) / 0.16, 2));
    const sheetEdge = 1.4 * Math.min(Math.abs(across) / 0.78, 1);
    const x = Math.sign(across) * (sheetEdge + 0.18 * Math.sin(sideAngle))
      + 0.046 * Math.sin(length * 7) * sideDrape;
    const y = mattress.top + 0.034 + turnedHem + looseFold
      + folds * (0.019 + 0.022 * sideDrape + 0.013 * footDrape)
      - 0.33 * Math.max(sideDrape, footDrape);
    const z = -0.77 + Math.min(length / 0.87, 1) * 2.49 + 0.19 * Math.sin(footAngle)
      + 0.048 * Math.sin(across * 9) * footDrape + 0.012 * Math.sin(across * 4);
    positions.setXYZ(index, x, y, z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createBedScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  const scene = new Scene();
  const camera = new PerspectiveCamera(39, 1, 0.015, 35);
  const cottonTexture = weaveTexture();
  const sateen = new MeshPhysicalMaterial({
    color: "#f4e7d1",
    roughness: 0.46,
    sheen: 0.8,
    sheenColor: new Color("#f4e5cb"),
    sheenRoughness: 0.66,
    map: cottonTexture,
    bumpMap: cottonTexture,
    bumpScale: 0.008,
    side: DoubleSide,
  });
  const fitted = sateen.clone();
  fitted.color.set("#e6d5b9");
  const wood = new MeshStandardMaterial({ color: "#5e3d2b", roughness: 0.73 });
  const piping = new MeshStandardMaterial({ color: "#ccba9e", roughness: 0.78 });
  const geometries: RoundedBoxGeometry[] = [];

  function box(
    material: MeshStandardMaterial,
    size: [number, number, number],
    position: [number, number, number],
    radius: number,
  ) {
    const geometry = new RoundedBoxGeometry(...size, 4, radius);
    geometries.push(geometry);
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...position);
    scene.add(mesh);
    return mesh;
  }

  box(wood, [3.05, 0.25, 3.7], [0, 0.33, 0], 0.048);
  box(wood, [3.05, 1.18, 0.14], [0, 1, -1.8], 0.065);
  for (const x of [-1.25, 1.25]) {
    for (const z of [-1.53, 1.53]) {
      box(wood, [0.18, 0.23, 0.18], [x, 0.115, z], 0.024);
    }
  }
  box(fitted, [mattress.width, 0.49, mattress.depth], [0, mattress.top - 0.245, 0], 0.15);
  box(piping, [2.86, 0.017, 3.52], [0, 0.54, 0], 0.008);

  const sheet = bedSheet();
  scene.add(new Mesh(sheet, sateen));
  for (const x of [-0.68, 0.68]) {
    const pillow = box(sateen, [1.23, 0.29, 0.7], [x, 1.12, -1.22], 0.14);
    const positions = pillow.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const breadth = positions.getX(i) / 0.615;
      const depth = positions.getZ(i) / 0.35;
      const loft = 1.16 - 0.57 * Math.max(Math.abs(breadth), Math.abs(depth)) ** 3;
      positions.setY(i, positions.getY(i) * loft + 0.009 * Math.cos(breadth * 15) * Math.abs(depth) ** 3);
    }
    pillow.geometry.computeVertexNormals();
    pillow.rotation.x = 0.29;
    pillow.rotation.y = x * -0.08;
  }

  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 128;
  const shadowContext = shadowCanvas.getContext("2d")!;
  const gradient = shadowContext.createRadialGradient(64, 64, 16, 64, 64, 62);
  gradient.addColorStop(0, "rgba(75, 48, 31, 0.43)");
  gradient.addColorStop(0.65, "rgba(75, 48, 31, 0.21)");
  gradient.addColorStop(1, "rgba(75, 48, 31, 0)");
  shadowContext.fillStyle = gradient;
  shadowContext.fillRect(0, 0, 128, 128);
  const shadowTexture = new CanvasTexture(shadowCanvas);
  const shadowMaterial = new MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
  const shadowGeometry = new PlaneGeometry(5.2, 6.2);
  const shadow = new Mesh(shadowGeometry, shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  scene.add(new HemisphereLight("#fff6e6", "#a0836f", 1.45));
  const key = new DirectionalLight("#fff0d9", 2.65);
  key.position.set(-4, 5, 3);
  scene.add(key);
  const fill = new DirectionalLight("#f2eaff", 0.65);
  fill.position.set(4, 3, -4);
  scene.add(fill);

  const target = new Vector3();
  const desired = { ...startingView };
  const current = { ...startingView };
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function render(snap = false) {
    cancelAnimationFrame(frame);
    const easing = snap || motion.matches ? 1 : 0.24;
    current.angle = MathUtils.lerp(current.angle, desired.angle, easing);
    current.elevation = MathUtils.lerp(current.elevation, desired.elevation, easing);
    current.zoom = MathUtils.lerp(current.zoom, desired.zoom, easing);
    const zoom = current.zoom;
    const closeUp = MathUtils.smoothstep(zoom, 0, 0.86);
    const distance = MathUtils.lerp(camera.aspect < 1 ? 8.2 / camera.aspect : 7.4, 0.24, zoom);
    target.set(0.69 * closeUp, MathUtils.lerp(0.75, 0.967, closeUp), 1.23 * closeUp);
    const horizontal = distance * Math.cos(current.elevation);
    camera.position.set(
      target.x + horizontal * Math.sin(current.angle),
      target.y + distance * Math.sin(current.elevation),
      target.z + horizontal * Math.cos(current.angle),
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (
      Math.abs(current.zoom - desired.zoom) > 0.0002 ||
      Math.abs(current.angle - desired.angle) > 0.0002 ||
      Math.abs(current.elevation - desired.elevation) > 0.0002
    ) frame = requestAnimationFrame(() => render());
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    render(true);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    rotate(horizontal: number, vertical: number) {
      desired.angle -= horizontal;
      desired.elevation = MathUtils.clamp(desired.elevation + vertical, 0.17, 1.36);
      render(true);
    },
    zoom(amount: number, snap = false) {
      desired.zoom = MathUtils.clamp(desired.zoom + amount, 0, 1);
      render(snap);
    },
    reset() {
      // Choose the closest equivalent angle so a reset never spins through full turns.
      desired.angle = current.angle + MathUtils.euclideanModulo(startingView.angle - current.angle + Math.PI, Math.PI * 2) - Math.PI;
      desired.elevation = startingView.elevation;
      desired.zoom = startingView.zoom;
      render();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      geometries.forEach((geometry) => geometry.dispose());
      sheet.dispose();
      shadowGeometry.dispose();
      [sateen, fitted, wood, piping, shadowMaterial].forEach((material) => material.dispose());
      cottonTexture.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    },
  };
}
