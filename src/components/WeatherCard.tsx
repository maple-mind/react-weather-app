import { getWeatherInfo } from "../lib/weatherCode";
import type { WeatherResponse } from "../schemas/weather";

type Props = {
	city: string;
	data: WeatherResponse;
};

export function WeatherCard({ city, data }: Props) {
	const { temperature_2m, relative_humidity_2m, weather_code, wind_speed_10m } = data.current;

	const { label, Icon } = getWeatherInfo(weather_code);

	return (
		<div className="rounded-2xl bg-white p-6 shadow-md">
			<h2 className="text-lg font-semibold text-gray-700">{city}</h2>

			<div className="mt-3 flex items-center gap-3">
				<Icon className="h-12 w-12 text-blue-500" aria-hidden="true" />
				<div>
					<p className="text-4xl font-bold">{temperature_2m}°C</p>
					<p className="text-gray-500">{label}</p>
				</div>
			</div>

			<dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-gray-600">
				<div>
					<dt className="text-gray-400">湿度</dt>
					<dd>{relative_humidity_2m}%</dd>
				</div>
				<div>
					<dt className="text-gray-400">風速</dt>
					<dd>{wind_speed_10m} km/h</dd>
				</div>
			</dl>
		</div>
	);
}