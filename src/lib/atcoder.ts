export function getAtCoderColor(rating: number): string {
	if (rating < 400) return "#aaaaaa";
	if (rating < 800) return "#bf916b";
	if (rating < 1200) return "#69b96c";
	if (rating < 1600) return "#68cbd1";
	if (rating < 2000) return "#7596ef";
	if (rating < 2400) return "#e5d65e";
	if (rating < 2800) return "#f2a34a";
	return "#ef6969";
}

interface AtCoderHistory {
	IsRated: boolean;
	NewRating: number;
}

export async function fetchAtCoderRating(handle: string): Promise<number> {
	const url = `https://atcoder.jp/users/${handle}/history/json`;

	const response = await fetch(url);

	if(!response.ok) {
		throw new Error(`HTTP error: ${response.status}`);
	}

	const data: AtCoderHistory[] = await response.json();

	const rated = data.filter(h => h.IsRated);
	const latest = rated.at(-1);

	if(!latest) {
		throw new Error("No rated contests");
	}
	if (typeof latest.NewRating !== "number") {
		throw new Error("Rating is unacailable");
	}

	return latest.NewRating;
}
