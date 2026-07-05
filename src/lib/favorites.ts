import * as z from "zod";

const STORAGE_KEY = "weather-favorites";

const FavoritesSchema = z.array(z.string());

export function loadFavorites(): string[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			return [];
		}

		const parsed = JSON.parse(raw);
		const result = FavoritesSchema.safeParse(parsed);

		if (!result.success) {
			return [];
		}

		return result.data;
	} catch {
		return [];
	}
}

export function saveFavorites(favorites: string[]): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}