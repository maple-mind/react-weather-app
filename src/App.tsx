import { useState } from "react";
import { useWeather, type WeatherQuery } from "./hooks/useWeather";
import { useFavorites } from "./hooks/useFavorites";
import { WeatherCard } from "./components/WeatherCard";
import { getCurrentPosition } from "./lib/getCurrentPosition";

function App() {
	const [query, setQuery] = useState("Tokyo");
	const [weatherQuery, setWeatherQuery] = useState<WeatherQuery>({
		type: "city",
		city: "Tokyo",
	});
	const [geoError, setGeoError] = useState<string | null>(null);
	const [isLocating, setIsLocating] = useState(false);
	const weather = useWeather(weatherQuery);
	const { favorites, addFavorite, removeFavorite } = useFavorites();

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
		setGeoError(null);
		const trimmed = query.trim();
		if (trimmed) {
			setWeatherQuery({ type: "city", city: trimmed });
		}
	}

	async function handleCurrentLocation() {
		setGeoError(null);
		setIsLocating(true);
		try {
			const coords = await getCurrentPosition();
			setWeatherQuery({
				type: "coords",
				latitude: coords.latitude,
				longitude: coords.longitude,
			});
		} catch (error) {
			setGeoError(error instanceof Error ? error.message : "エラーが発生しました");
		} finally {
			setIsLocating(false);
		}
	}

	function handleSelectFavorite(city: string) {
		setGeoError(null);
		setQuery(city);
		setWeatherQuery({ type: "city", city: city });
	}

	return (
		<div className="min-h-screen bg-gray-100 p-8">
			<h1 className="text-2xl font-bold">お天気アプリ</h1>

			<form onSubmit={handleSubmit} className="mt-4 flex gap-2">
				<label htmlFor="city-input" className="sr-only">
					都市名
				</label>
				<input
					id="city-input"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="都市名（例: Tokyo, Osaka）"
					className="rounded border px-3 py-2"
				/>
				<button
					type="submit"
					className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
				>
					検索
				</button>
				<button
					type="button"
					onClick={handleCurrentLocation}
					disabled={isLocating}
					className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300 disabled:opacity-50"
				>
					{isLocating ? "取得中…" : "現在地"}
				</button>
			</form>

			{/* お気に入り一覧 */}
			{favorites.length > 0 && (
				<div className="mt-4">
					<h2 className="text-sm font-semibold text-gray-500">お気に入り</h2>
					<ul className="mt-2 flex flex-wrap gap-2">
						{favorites.map((city) => (
							<li key={city} className="flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow-sm">
								<button
									type="button"
									onClick={() => handleSelectFavorite(city)}
									className="text-blue-600 hover:underline"
								>
									{city}
								</button>
								<button
									type="button"
									onClick={() => removeFavorite(city)}
									aria-label={`${city}をお気に入りから削除`}
									className="text-gray-400 hover:text-red-500"
								>
									×
								</button>
							</li>
						))}
					</ul>
				</div>
			)}

			<div
        className="mt-6 max-w-sm"
        aria-live="polite"
        aria-busy={weather.status === "pending"}
      >
        {geoError && (
          <p role="alert" className="text-red-600">エラー: {geoError}</p>
        )}
        {weather.status === "pending" && <p>読み込み中…</p>}
        {weather.status === "error" && (
          <p role="alert" className="text-red-600">エラー: {weather.error.message}</p>
        )}
        {weather.status === "success" && (
          <div>
            <WeatherCard
              city={weatherQuery.type === "city" ? weatherQuery.city : "現在地"}
              data={weather.data}
            />
            {weatherQuery.type === "city" && !favorites.includes(weatherQuery.city) && (
              <button
                type="button"
                onClick={() => addFavorite(weatherQuery.city)}
                className="mt-2 text-sm text-blue-600 hover:underline"
              >
                ⭐ お気に入りに追加
              </button>
            )}
          </div>
        )}
      </div>
		</div>
	);
}

export default App;