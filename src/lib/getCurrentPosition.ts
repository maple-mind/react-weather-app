export function getCurrentPosition(): Promise<GeolocationCoordinates> {
	return new Promise((resolve, reject) => {
		if (!navigator.geolocation) {
			reject(new Error("この端末では位置情報が使えません"));
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => resolve(position.coords),
			(error) => {
			    const messages: Record<number, string> = {
			        1: "位置情報の利用が許可されていません",
			        2: "位置情報を取得できませんでした",
			        3: "位置情報の取得がタイムアウトしました",
			    };
			    reject(new Error(messages[error.code] ?? "位置情報の取得に失敗しました"));
			},
			{ timeout: 10000 },
		);
	});
}