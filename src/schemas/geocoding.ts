import * as z from "zod";

export const LocationSchema = z.object({
	name: z.string(),
	latitude: z.number(),
	longitude: z.number(),
	country: z.string(),
});

export const GeocodingResponseSchema = z.object({
	results: z.array(LocationSchema).optional(),
});

export type Location = z.infer<typeof LocationSchema>;