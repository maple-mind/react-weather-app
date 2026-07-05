import type { WeatherResponse } from "../schemas/weather";

export type WeatherState =
	| { status: "idle" }
	| { status: "loading" }
	| { status: "success"; data: WeatherResponse }
	| { status: "error"; message: string };