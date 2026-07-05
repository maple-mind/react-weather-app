import { GeocodingResponseSchema, type Location } from "../schemas/geocoding";

export async function searchCity(
  city: string,
  signal: AbortSignal,
): Promise<Location> {
	const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ja&format=json`;

	const response = await fetch(url, { signal });

	if (!response.ok) {
		throw new Error(`Geocoding error: ${response.status}`);
	}

	const json = await response.json();
	const result = GeocodingResponseSchema.safeParse(json);

	if (!result.success) {
		throw new Error("検索結果の形式が不正です");
	}

	const first = result.data.results?.[0];

	if (!first) {
		throw new Error(`「${city}」が見つかりませんでした`);
	}

	return first;
}