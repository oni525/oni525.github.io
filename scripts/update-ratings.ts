import { writeFile } from "node:fs/promises";
import { fetchAtCoderRating } from "../src/lib/atcoder.ts";
import { fetchCodeforcesRating } from "../src/lib/codeforces.ts";

const [atcoderRating, codeforcesRating ] = await Promise.all([
	fetchAtCoderRating("kuratsuji"),
	fetchCodeforcesRating("kuratsuji")
]);

const ratings = {
	atcoder: atcoderRating,
	codeforces: codeforcesRating
};

await writeFile(
	"src/data/ratings.json",
	JSON.stringify(ratings, null, 2) + "\n"
);

console.log(ratings);
