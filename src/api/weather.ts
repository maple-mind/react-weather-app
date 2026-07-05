import { WeatherResponseSchema, type WeatherResponse } from "../schemas/weather";

export async function fetchWeather(
	latitude: number,
	longitude: number,
  signal: AbortSignal,
): Promise<WeatherResponse> {
	const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

	const response = await fetch(url, { signal });

	if (!response.ok) {
		throw new Error(`API error: ${response.status}`);
	}

	const json = await response.json();

	const result = WeatherResponseSchema.safeParse(json);

	if (!result.success) {
		throw new Error("レスポンスの形式が不正です");
	}

	return result.data;
}