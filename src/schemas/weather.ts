import * as z from "zod";

export const CurrentWeatherSchema = z.object({
	time: z.string(),
	temperature_2m: z.number(),
	relative_humidity_2m: z.number(),
	weather_code: z.number(),
	wind_speed_10m: z.number(),
});

export const WeatherResponseSchema = z.object({
	latitude: z.number(),
	longitude: z.number(),
	current: CurrentWeatherSchema,
});

export type WeatherResponse = z.infer<typeof WeatherResponseSchema>;