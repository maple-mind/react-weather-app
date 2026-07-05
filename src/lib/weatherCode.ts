import {
	Sun,
	Cloud,
	CloudSun,
	CloudFog,
	CloudDrizzle,
	CloudRain,
	CloudSnow,
	CloudLightning,
	type LucideIcon,
} from "lucide-react";

type WeatherInfo = {
	label: string;
	Icon: LucideIcon;
};

const weatherCodeMap: Record<number, WeatherInfo> = {
	0: { label: "快晴", Icon: Sun },
	1: { label: "晴れ", Icon: CloudSun },
	2: { label: "一部曇り", Icon: CloudSun },
	3: { label: "曇り", Icon: Cloud },
	45: { label: "霧", Icon: CloudFog },
	48: { label: "霧", Icon: CloudFog },
	51: { label: "霧雨", Icon: CloudDrizzle },
	53: { label: "霧雨", Icon: CloudDrizzle },
	55: { label: "霧雨", Icon: CloudDrizzle },
	61: { label: "雨", Icon: CloudRain },
	63: { label: "雨", Icon: CloudRain },
	65: { label: "強い雨", Icon: CloudRain },
	71: { label: "雪", Icon: CloudSnow },
	73: { label: "雪", Icon: CloudSnow },
	75: { label: "大雪", Icon: CloudSnow },
	80: { label: "にわか雨", Icon: CloudRain },
	81: { label: "にわか雨", Icon: CloudRain },
	82: { label: "激しいにわか雨", Icon: CloudRain },
	95: { label: "雷雨", Icon: CloudLightning },
};

export function getWeatherInfo(code: number): WeatherInfo {
	return weatherCodeMap[code] ?? { label: "不明", Icon: Cloud };
}