import * as THREE from 'three';
import { localOffset, type ElevationPoint } from './terrain';
import type { Place } from './pois';

export interface TerrainScene {
  updateHeading(headingDeg: number): void;
  refresh(): void;
  dispose(): void;
}

function makeLabel(text: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.font = '48px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas) }),
  );
  sprite.scale.set(700, 175, 1);
  return sprite;
}

export function createTerrainScene(
  container: HTMLElement,
  origin: { lat: number; lon: number },
  grid: ElevationPoint[],
  gridSize: number,
  places: (Place & { elevation: number })[],
  userElevation: number,
): TerrainScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0f172a');
  scene.fog = new THREE.Fog('#0f172a', 9000, 22000);

  const width = container.clientWidth || 300;
  const height = container.clientHeight || 200;
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.5, 40000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight('#ffffff', '#334155', 1.2));
  const sun = new THREE.DirectionalLight('#ffffff', 1.5);
  sun.position.set(1, 2, 1);
  scene.add(sun);

  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const color = new THREE.Color();
  for (const point of grid) {
    const { dx, dy } = localOffset(point.lat, point.lon, origin.lat, origin.lon);
    positions.push(dx, point.elevation, -dy);
    const t = Math.min(1, Math.max(0, point.elevation / 2500));
    color.setHSL(0.33 - 0.33 * t, 0.45, 0.25 + 0.45 * t);
    colors.push(color.r, color.g, color.b);
  }
  for (let r = 0; r < gridSize - 1; r++) {
    for (let c = 0; c < gridSize - 1; c++) {
      const a = r * gridSize + c;
      const b = a + 1;
      const d = a + gridSize;
      const e = d + 1;
      indices.push(a, d, b, b, d, e);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  scene.add(
    new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    ),
  );

  const userMarker = new THREE.Mesh(
    new THREE.SphereGeometry(40, 16, 16),
    new THREE.MeshBasicMaterial({ color: '#2563eb' }),
  );
  userMarker.position.set(0, userElevation + 40, 0);
  scene.add(userMarker);

  for (const place of places) {
    const { dx, dy } = localOffset(place.lat, place.lon, origin.lat, origin.lon);
    if (Math.abs(dx) > 8000 || Math.abs(dy) > 8000) continue;
    const marker = new THREE.Mesh(
      new THREE.ConeGeometry(50, 150, 16),
      new THREE.MeshBasicMaterial({ color: '#dc2626' }),
    );
    marker.position.set(dx, place.elevation + 75, -dy);
    scene.add(marker);
    const label = makeLabel(place.name);
    label.position.set(dx, place.elevation + 220, -dy);
    scene.add(label);
  }

  const eyeHeight = userElevation + 2;
  camera.position.set(0, eyeHeight, 0);
  let currentHeading = 0;

  function render(): void {
    const h = (currentHeading * Math.PI) / 180;
    camera.lookAt(Math.sin(h) * 1000, eyeHeight, -Math.cos(h) * 1000);
    renderer.render(scene, camera);
  }

  function onResize(): void {
    const w = container.clientWidth || 300;
    const h = container.clientHeight || 200;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    render();
  }
  window.addEventListener('resize', onResize);
  render();

  return {
    updateHeading(headingDeg: number): void {
      currentHeading = headingDeg;
      render();
    },
    refresh(): void {
      onResize();
    },
    dispose(): void {
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
