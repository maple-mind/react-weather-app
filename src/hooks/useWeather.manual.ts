import { useEffect, useState } from "react";
import { searchCity } from "../api/geocoding";
import { fetchWeather } from "../api/weather";
import type { WeatherState } from "../types/weatherState";

export type WeatherQuery =
	| { type: "city"; city: string }
	| { type: "coords"; latitude: number; longitude: number };

export function useWeather(query: WeatherQuery): WeatherState {
	const [state, setState] = useState<WeatherState>({ status: "idle" });

	const queryKey =
		query.type === "city"
			? `${query.city}`
			: `${query.latitude},${query.longitude}`;


	useEffect(() => {
		const controller = new AbortController();

		async function load() {
			setState({ status: "loading" });

			try {
				let latitude: number;
				let longitude: number;

				if (query.type === "city") {
					const location = await searchCity(query.city, controller.signal);
					latitude = location.latitude;
					longitude = location.longitude;
				} else {
					latitude = query.latitude;
					longitude = query.longitude;
				}

				const data = await fetchWeather(latitude, longitude, controller.signal);
				setState({ status: "success", data });
			} catch (error) {
				if (error instanceof DOMException && error.name === "AbortError") {
					return;
				}
				const message =
					error instanceof Error ? error.message : "Unknown error";
				setState({ status: "error", message });
			}
		}

		load();

		return () => {
			controller.abort();
		};
	}, [queryKey]); // eslint-disable-line react-hooks/exhaustive-deps -- queryKey が query の全プロパティの変化を包含しているため

	return state;
}