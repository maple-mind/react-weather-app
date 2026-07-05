import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../lib/favorites";

export function useFavorites() {
	const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());

	useEffect(() => {
		saveFavorites(favorites);
	}, [favorites]);

	function addFavorite(city: string) {
		setFavorites((prev) => {
			if (prev.includes(city)) {
				return prev;
			}
			return [...prev, city];
		});
	}

	function removeFavorite(city: string) {
		setFavorites((prev) => prev.filter((c) => c !== city));
	}

	return { favorites, addFavorite, removeFavorite };
}