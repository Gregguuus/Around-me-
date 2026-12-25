import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './style.css';
import {
  angleDiff,
  bearingBetween,
  distanceBetween,
  elevationAngleDeg,
  formatDistance,
  fovPosition,
  isInFieldOfView,
  skyPositionPercent,
} from './geo';
import { fetchPlaces, type Place } from './pois';
import { fetchCurrentCommune } from './commune';
import { currentHeading, requestOrientationPermission } from './orientation';
import { startCamera, stopCamera } from './camera';
import { fetchElevations, gridPoints } from './terrain';
import { createTerrainScene, type TerrainScene } from './scene3d';

const FOV_DEG = 60;
const RADIUS_M = 20000;
const MAX_LIST_ITEMS = 20;
const MAX_OVERLAY_LABELS = 8;
const TERRAIN_SPAN_KM = 14;
const TERRAIN_GRID_N = 16;
const HORIZON_PCT = 55;
const VERTICAL_FOV_DEG = 60;
const MAX_ELEVATION_PLACES = 50;

const state = {
  lat: null as number | null,
  lon: null as number | null,
  heading: null as number | null,
  places: [] as Place[],
  stream: null as MediaStream | null,
  terrainScene: null as TerrainScene | null,
  userElevation: null as number | null,
  placeElevations: new Map<string, number>(),
};

function el<T extends HTMLElement>(selector: string): T {
  return document.querySelector<T>(selector)!;
}

const communeEl = el<HTMLParagraphElement>('#commune');
const headingEl = el<HTMLSpanElement>('#heading');
const statusEl = el<HTMLSpanElement>('#status');
const listEl = el<HTMLUListElement>('#places-list');
const btnOrientation = el<HTMLButtonElement>('#btn-orientation');
const btnLocate = el<HTMLButtonElement>('#btn-locate');
const btnCamera = el<HTMLButtonElement>('#btn-camera');
const btn3d = el<HTMLButtonElement>('#btn-3d');
const cameraVideo = el<HTMLVideoElement>('#camera');
const overlayEl = el<HTMLDivElement>('#fov-overlay');
const container3d = el<HTMLDivElement>('#container-3d');

const views = {
  viseur: el<HTMLElement>('#view-viseur'),
  carte: el<HTMLElement>('#view-carte'),
  '3d': el<HTMLElement>('#view-3d'),
};
const tabs = {
  viseur: el<HTMLButtonElement>('#tab-viseur'),
  carte: el<HTMLButtonElement>('#tab-carte'),
  '3d': el<HTMLButtonElement>('#tab-3d'),
};
type ViewName = keyof typeof views;

const map = L.map('map').setView([46.6, 2.4], 6);
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);
const satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { maxZoom: 19, attribution: 'Imagery &copy; Esri' },
);

const baseLayers: Record<string, L.TileLayer> = {
  OpenStreetMap: osm,
  Satellite: satellite,
};

const ignKey = import.meta.env.VITE_IGN_API_KEY as string | undefined;
if (ignKey) {
  baseLayers['IGN satellite'] = L.tileLayer(
    `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/jpeg&tk=${ignKey}`,
    { maxZoom: 19, attribution: 'Fond: IGN Géoportail' },
  );
}
L.control.layers(baseLayers).addTo(map);

const userDot = L.circleMarker([46.6, 2.4], {
  radius: 8,
  color: '#2563eb',
  fillColor: '#2563eb',
  fillOpacity: 0.9,
}).addTo(map);
userDot.bindTooltip('Vous êtes ici');

const placesLayer = L.layerGroup().addTo(map);

interface RankedPlace {
  place: Place;
  bearing: number;
  distance: number;
  relative: number;
}

function rankPlaces(): RankedPlace[] {
  if (state.lat === null || state.lon === null) return [];
  const lat = state.lat;
  const lon = state.lon;
  return state.places
    .map((place) => {
      const bearing = bearingBetween(lat, lon, place.lat, place.lon);
      return {
        place,
        bearing,
        distance: distanceBetween(lat, lon, place.lat, place.lon),
        relative: state.heading === null ? 0 : angleDiff(bearing, state.heading),
      };
    })
    .filter((item) =>
      state.heading === null || isInFieldOfView(item.bearing, state.heading, FOV_DEG),
    )
    .sort((a, b) => {
      if (state.heading !== null) return Math.abs(a.relative) - Math.abs(b.relative);
      return a.distance - b.distance;
    });
}

function updateOverlay(): void {
  overlayEl.innerHTML = '';
  if (state.heading === null || state.stream === null) return;
  const horizon = document.createElement('div');
  horizon.className = 'horizon-line';
  horizon.style.top = `${HORIZON_PCT}%`;
  overlayEl.appendChild(horizon);
  for (const item of rankPlaces().slice(0, MAX_OVERLAY_LABELS)) {
    const x = fovPosition(item.bearing, state.heading, FOV_DEG);
    if (x === null) continue;
    const placeElevation = state.placeElevations.get(item.place.id);
    const angle =
      state.userElevation !== null && placeElevation !== undefined
        ? elevationAngleDeg(placeElevation, state.userElevation, item.distance)
        : 0;
    const y = skyPositionPercent(angle, HORIZON_PCT, VERTICAL_FOV_DEG);
    const left = `${50 + x * 50}%`;
    const label = document.createElement('div');
    label.className = 'sky-label';
    label.style.left = left;
    label.style.top = `${y}%`;
    label.textContent =
      placeElevation !== undefined
        ? `${item.place.name} ${Math.round(placeElevation)} m`
        : item.place.name;
    overlayEl.appendChild(label);
    const line = document.createElement('div');
    line.className = 'sky-line';
    line.style.left = left;
    line.style.top = `calc(${y}% + 1.4rem)`;
    line.style.height = `${Math.max(0, HORIZON_PCT - y)}%`;
    overlayEl.appendChild(line);
  }
}

function refreshList(): void {
  updateOverlay();
  const ranked = rankPlaces();
  listEl.innerHTML = '';
  if (state.lat === null) {
    listEl.innerHTML = '<li class="empty">Localisez-vous pour voir les lieux autour de vous.</li>';
    return;
  }
  if (state.heading === null) {
    listEl.innerHTML = '<li class="empty">Activez la boussole pour filtrer par direction.</li>';
  }
  if (ranked.length === 0) {
    listEl.innerHTML += '<li class="empty">Aucun lieu nommé dans cette direction.</li>';
    return;
  }
  for (const item of ranked.slice(0, MAX_LIST_ITEMS)) {
    const li = document.createElement('li');
    const direction = state.heading === null ? '' : ` · ${Math.round(item.bearing)}°`;
    li.textContent = `${item.place.name} — ${item.place.kind} — ${formatDistance(item.distance)}${direction}`;
    listEl.appendChild(li);
  }
}

function drawPlaceMarkers(): void {
  placesLayer.clearLayers();
  for (const place of state.places) {
    const marker = L.circleMarker([place.lat, place.lon], {
      radius: 6,
      color: '#dc2626',
      fillColor: '#dc2626',
      fillOpacity: 0.8,
    });
    marker.bindTooltip(`${place.name} (${place.kind})`);
    placesLayer.addLayer(marker);
  }
}

let lastLoaded: { lat: number; lon: number } | null = null;

async function onPosition(lat: number, lon: number): Promise<void> {
  state.lat = lat;
  state.lon = lon;
  userDot.setLatLng([lat, lon]);
  if (
    lastLoaded !== null &&
    distanceBetween(lastLoaded.lat, lastLoaded.lon, lat, lon) < 200
  ) {
    refreshList();
    return;
  }
  const firstLoad = lastLoaded === null;
  lastLoaded = { lat, lon };
  if (firstLoad) map.setView([lat, lon], 13);
  statusEl.textContent = 'Position à jour';
  communeEl.textContent = (await fetchCurrentCommune(lat, lon)) ?? 'Commune inconnue';
  try {
    state.places = await fetchPlaces(lat, lon, RADIUS_M);
  } catch {
    statusEl.textContent = 'Impossible de charger les lieux';
  }
  drawPlaceMarkers();
  const nearest = [...state.places]
    .sort(
      (a, b) =>
        distanceBetween(lat, lon, a.lat, a.lon) -
        distanceBetween(lat, lon, b.lat, b.lon),
    )
    .slice(0, MAX_ELEVATION_PLACES);
  try {
    const elevations = await fetchElevations([
      { lat, lon },
      ...nearest.map((p) => ({ lat: p.lat, lon: p.lon })),
    ]);
    state.userElevation = elevations[0]?.elevation ?? null;
    state.placeElevations = new Map(
      nearest.map(
        (p, i) => [p.id, elevations[i + 1]?.elevation ?? 0] as [string, number],
      ),
    );
  } catch {
    state.userElevation = null;
    state.placeElevations = new Map();
  }
  refreshList();
}

async function toggleCamera(force?: boolean): Promise<void> {
  const shouldStart = force ?? state.stream === null;
  if (shouldStart && state.stream === null) {
    try {
      state.stream = await startCamera(cameraVideo);
      document.body.classList.add('camera-fullscreen');
      btnCamera.textContent = 'Fermer la caméra';
      statusEl.textContent = 'Caméra active';
      refreshList();
    } catch {
      statusEl.textContent = 'Caméra impossible à ouvrir (permission ou navigateur)';
    }
  } else if (!shouldStart && state.stream !== null) {
    stopCamera(state.stream);
    state.stream = null;
    document.body.classList.remove('camera-fullscreen');
    cameraVideo.srcObject = null;
    btnCamera.textContent = 'Ouvrir la caméra';
    updateOverlay();
  }
}

async function loadTerrain3d(): Promise<void> {
  if (state.lat === null || state.lon === null) {
    statusEl.textContent = 'Localisez-vous d\'abord pour la vue 3D';
    return;
  }
  if (state.terrainScene) {
    state.terrainScene.refresh();
    return;
  }
  statusEl.textContent = 'Chargement du relief 3D…';
  try {
    const origin = { lat: state.lat, lon: state.lon };
    const grid = gridPoints(origin.lat, origin.lon, TERRAIN_SPAN_KM, TERRAIN_GRID_N);
    const placePoints = state.places.map((p) => ({ lat: p.lat, lon: p.lon }));
    const elevations = await fetchElevations([...grid, origin, ...placePoints]);
    const gridElevations = elevations.slice(0, grid.length);
    const userElevation = elevations[grid.length]?.elevation ?? 0;
    const placeElevations = elevations.slice(grid.length + 1);
    const places3d = state.places.map((place, i) => ({
      ...place,
      elevation: placeElevations[i]?.elevation ?? userElevation,
    }));
    state.terrainScene = createTerrainScene(
      container3d,
      origin,
      gridElevations,
      TERRAIN_GRID_N,
      places3d,
      userElevation,
    );
    state.terrainScene.updateHeading(state.heading ?? 0);
    statusEl.textContent = 'Vue 3D chargée';
  } catch {
    statusEl.textContent = 'Impossible de charger le relief 3D';
  }
}

function showView(name: ViewName): void {
  for (const key of Object.keys(views) as ViewName[]) {
    views[key].classList.toggle('hidden', key !== name);
    tabs[key].classList.toggle('active', key === name);
  }
  if (name === 'carte') map.invalidateSize();
  if (name === '3d') state.terrainScene?.refresh();
  if (name !== 'viseur' && state.stream !== null) void toggleCamera(false);
}

tabs.viseur.addEventListener('click', () => showView('viseur'));
tabs.carte.addEventListener('click', () => showView('carte'));
tabs['3d'].addEventListener('click', () => {
  showView('3d');
  void loadTerrain3d();
});

btnCamera.addEventListener('click', () => void toggleCamera());
btn3d.addEventListener('click', () => {
  state.terrainScene?.dispose();
  state.terrainScene = null;
  void loadTerrain3d();
});

btnLocate.addEventListener('click', () => {
  if (!navigator.geolocation) {
    statusEl.textContent = 'Géolocalisation non supportée';
    return;
  }
  statusEl.textContent = 'Localisation…';
  navigator.geolocation.getCurrentPosition(
    (position) => void onPosition(position.coords.latitude, position.coords.longitude),
    () => {
      statusEl.textContent = 'Localisation refusée ou indisponible';
    },
    { enableHighAccuracy: true, timeout: 15000 },
  );
  navigator.geolocation.watchPosition((position) =>
    void onPosition(position.coords.latitude, position.coords.longitude),
  );
});

btnOrientation.addEventListener('click', () => {
  void requestOrientationPermission().then((granted) => {
    statusEl.textContent = granted ? 'Boussole active' : 'Permission boussole refusée';
  });
});

window.addEventListener('deviceorientation', (event) => {
  const heading = currentHeading(event);
  if (heading === null) return;
  state.heading = heading;
  headingEl.textContent = `${Math.round(heading)}°`;
  refreshList();
  state.terrainScene?.updateHeading(heading);
});

showView('viseur');
refreshList();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js');
  });
}
