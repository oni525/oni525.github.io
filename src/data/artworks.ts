import type { ImageMetadata } from "astro";

export interface Artwork {
	title: string;
	src: ImageMetadata;
	alt: string;
	year?: number;
	pixivUrl: string;
}

import magic from "../assets/images/magic.png";
import amber from "../assets/images/amber.jpg";

export const artworks: Artwork[]= [
	{
		title: "まほう",
		src: magic,
		alt: "秋の草原と魔法を使う犬のイラスト",
		pixivUrl: "https://www.pixiv.net/artworks/119971885"
	},
	{
		title: "アンバー",
		src: amber,
		alt: "アンバーファンアート",
		pixivUrl: "https://www.pixiv.net/artworks/92189739"
	}
];
