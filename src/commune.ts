const GEO_API_URL = 'https://geo.api.gouv.fr/communes';

export async function fetchCurrentCommune(lat: number, lon: number): Promise<string | null> {
  try {
    const url = `${GEO_API_URL}?lat=${lat}&lon=${lon}&fields=nom&format=json&geometry=centre`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = (await response.json()) as { nom?: string }[];
    return data[0]?.nom ?? null;
  } catch {
    return null;
  }
}
