import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './style.css';
import {
  angleDiff,
  bearingBetween,
  distanceBetween,
  formatDistance,
  isInFieldOfView,
} from './geo';
import { fetchPlaces, type Place } from './pois';
import { fetchCurrentCommune } from './commune';
import { currentHeading, requestOrientationPermission } from './orientation';

const FOV_DEG = 60;
const RADIUS_M = 20000;
const MAX_LIST_ITEMS = 20;

const state = {
  lat: null as number | null,
  lon: null as number | null,
  heading: null as number | null,
  places: [] as Place[],
};

const communeEl = document.querySelector<HTMLParagraphElement>('#commune')!;
const headingEl = document.querySelector<HTMLSpanElement>('#heading')!;
const statusEl = document.querySelector<HTMLSpanElement>('#status')!;
const listEl = document.querySelector<HTMLUListElement>('#places-list')!;
const btnOrientation = document.querySelector<HTMLButtonElement>('#btn-orientation')!;
const btnLocate = document.querySelector<HTMLButtonElement>('#btn-locate')!;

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
  'OpenStreetMap': osm,
  'Satellite': satellite,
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
  return state.places
    .map((place) => ({
      place,
      bearing: bearingBetween(state.lat!, state.lon!, place.lat, place.lon),
      distance: distanceBetween(state.lat!, state.lon!, place.lat, place.lon),
      relative: state.heading === null ? 0 : angleDiff(
        bearingBetween(state.lat!, state.lon!, place.lat, place.lon),
        state.heading,
      ),
    }))
    .filter((item) =>
      state.heading === null || isInFieldOfView(item.bearing, state.heading, FOV_DEG),
    )
    .sort((a, b) => {
      if (state.heading !== null) return Math.abs(a.relative) - Math.abs(b.relative);
      return a.distance - b.distance;
    });
}

function refreshList(): void {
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

async function onPosition(lat: number, lon: number): Promise<void> {
  state.lat = lat;
  state.lon = lon;
  userDot.setLatLng([lat, lon]);
  map.setView([lat, lon], 13);
  statusEl.textContent = 'Position à jour';
  communeEl.textContent = (await fetchCurrentCommune(lat, lon)) ?? 'Commune inconnue';
  try {
    state.places = await fetchPlaces(lat, lon, RADIUS_M);
    drawPlaceMarkers();
  } catch {
    statusEl.textContent = 'Impossible de charger les lieux';
  }
  refreshList();
}

btnLocate.addEventListener('click', () => {
  if (!navigator.geolocation) {
    statusEl.textContent = 'Géolocalisation non supportée';
    return;
  }
  statusEl.textContent = 'Localisation…';
  navigator.geolocation.getCurrentPosition(
    (position) => void onPosition(position.coords.latitude, position.coords.longitude),
    () => { statusEl.textContent = 'Localisation refusée ou indisponible'; },
    { enableHighAccuracy: true, timeout: 15000 },
  );
  navigator.geolocation.watchPosition((position) =>
    void onPosition(position.coords.latitude, position.coords.longitude),
  );
});

btnOrientation.addEventListener('click', () => {
  void requestOrientationPermission().then((granted) => {
    if (!granted) {
      statusEl.textContent = 'Permission boussole refusée';
      return;
    }
    statusEl.textContent = 'Boussole active';
  });
});

window.addEventListener('deviceorientation', (event) => {
  const heading = currentHeading(event);
  if (heading === null) return;
  state.heading = heading;
  headingEl.textContent = `${Math.round(heading)}°`;
  refreshList();
});

refreshList();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js');
  });
}
