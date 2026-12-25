export interface Place {
  id: string;
  name: string;
  kind: string;
  lat: number;
  lon: number;
}

interface OverpassElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

function kindLabel(tags: Record<string, string>): string | null {
  if (tags.natural === 'peak') return 'Sommet';
  if (tags.historic === 'monument' || tags.historic === 'memorial') return 'Monument';
  if (tags.historic === 'castle') return 'Château';
  if (tags.historic === 'ruins') return 'Ruines';
  if (tags.tourism === 'viewpoint') return 'Belvédère';
  if (tags.tourism === 'attraction') return 'Attraction';
  if (tags.tourism === 'museum') return 'Musée';
  if (tags.tourism === 'artwork') return 'Œuvre';
  if (tags.man_made === 'lighthouse') return 'Phare';
  if (tags.place === 'city') return 'Ville';
  if (tags.place === 'town') return 'Ville';
  if (tags.place === 'village') return 'Village';
  if (tags.place === 'hamlet') return 'Lieu-dit';
  return null;
}

function toPlace(element: OverpassElement): Place | null {
  const tags = element.tags ?? {};
  const name = tags['name:fr'] ?? tags.name;
  const kind = kindLabel(tags);
  const lat = element.lat ?? element.center?.lat;
  const lon = element.lon ?? element.center?.lon;
  if (!name || !kind || lat === undefined || lon === undefined) return null;
  return { id: `${element.type}/${element.id}`, name, kind, lat, lon };
}

export async function fetchPlaces(lat: number, lon: number, radiusM: number): Promise<Place[]> {
  const query = [
    '[out:json][timeout:25];',
    '(',
    `node["natural"="peak"](around:${radiusM},${lat},${lon});`,
    `node["historic"~"^(monument|memorial|castle|ruins)$"](around:${radiusM},${lat},${lon});`,
    `node["tourism"~"^(attraction|viewpoint|museum|artwork)$"](around:${radiusM},${lat},${lon});`,
    `node["man_made"="lighthouse"](around:${radiusM},${lat},${lon});`,
    `node["place"~"^(city|town|village|hamlet)$"](around:${radiusM},${lat},${lon});`,
    ');',
    'out body;',
  ].join('\n');

  const response = await fetch(OVERPASS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!response.ok) {
    throw new Error(`Overpass API: HTTP ${response.status}`);
  }
  const data = (await response.json()) as { elements?: OverpassElement[] };
  const places = (data.elements ?? [])
    .map(toPlace)
    .filter((place): place is Place => place !== null);
  const seen = new Set<string>();
  return places.filter((place) => {
    if (seen.has(place.id)) return false;
    seen.add(place.id);
    return true;
  });
}
