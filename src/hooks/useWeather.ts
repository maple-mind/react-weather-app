import { useQuery } from "@tanstack/react-query";
import { searchCity } from "../api/geocoding";
import { fetchWeather } from "../api/weather";

export type WeatherQuery =
	| { type: "city"; city: string }
	| { type: "coords"; latitude: number; longitude: number };

export function useWeather(query: WeatherQuery) {
	return useQuery({
		queryKey: [
			"weather",
			query.type === "city"
				? query.city
				: `${query.latitude},${query.longitude}`,
		],
		queryFn: async ({ signal }) => {
			let latitude: number;
			let longitude: number;

			if (query.type === "city") {
				const location = await searchCity(query.city, signal);
				latitude = location.latitude;
				longitude = location.longitude;
			} else {
				latitude = query.latitude;
				longitude = query.longitude;
			}

			return fetchWeather(latitude, longitude, signal);
		},
	});
}