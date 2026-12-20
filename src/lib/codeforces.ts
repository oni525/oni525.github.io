export function getCodeforcesColor(rating: number): string {
	if (rating < 1200) return "#aaaaaa";
	if (rating < 1400) return "#69b96c";
	if (rating < 1600) return "#68cbd1";
	if (rating < 1900) return "#7596ef";
	if (rating < 2100) return "#b38ae8";
	if (rating < 2400) return "#f2a34a";
	return "#ef6969";
}

interface CodeforcesUser {
	rating?: number;
}

interface CodeforcesResponse {
	status: "OK" | "FAILED";
	result?: CodeforcesUser[];
	comment?: string;
}

export async function fetchCodeforcesRating(handle: string): Promise<number> {
	const url = `https://codeforces.com/api/user.info?handles=${handle}`;
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`HTTP error: ${response.status}`);
	}
	const data: CodeforcesResponse = await response.json();

	if (data.status !== "OK") {
		throw new Error(data.comment ?? "Codeforces API error");
	}

	const rating = data.result?.[0]?.rating;
	
	if (typeof rating !== "number") {
		throw new Error("Rating is unavailable");
	}

	return rating;
}
