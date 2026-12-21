import type { ImageMetadata } from "astro";

export interface Artwork {
	title: string;
	src: ImageMetadata;
	alt: string;
	date: string;
	description?: string;
	pixivUrl: string;
}

import amber from "../assets/images/amber.jpg";
import amber2 from "../assets/images/amber2.png";
import ao from "../assets/images/ao.png";
import fiction from "../assets/images/fiction.png";
import toocold from "../assets/images/toocold.png";
import hi from "../assets/images/hi.png";
import flower from "../assets/images/flower.png";
import magic from "../assets/images/magic.png";
import distance from "../assets/images/distance.png";
import clouds from "../assets/images/clouds.jpg";

export const artworks: Artwork[]= [
	{
		title: "アンバー",
		src: amber,
		alt: "アンバーファンアート",
		date: "2021-08",
		description: `鍵山厄人さんのファンアートです．
		2021年11月のライブ配信(全24回)のサムネイルとして使用いただいていました．
		https://www.youtube.com/watch?v=0Ds-R360XvQ `,
		pixivUrl: "https://www.pixiv.net/artworks/92189739"
	},
	{
		title: "アンバー",
		src: amber2,
		alt: "アンバーファンアート",
		date: "2021-12",
		description: "鍵山厄人さんのファンアートです．",
		pixivUrl: "https://www.pixiv.net/artworks/95087722"
	},
	{
		title: "ao",
		src: ao,
		alt: "3年記念イラスト",
		date: "2022-04",
		description: "絵を描き始めて3年",
		pixivUrl: "https://www.pixiv.net/artworks/98000514"
	},
	{
		title: "フィクション",
		src: fiction,
		alt: "道路でダンスする女の子",
		date: "2022-08",
		description: "pixiv高校生イラコン2022",
		pixivUrl: "https://www.pixiv.net/artworks/101165569"
	},
	{
		title: "寒い夜には",
		src: toocold,
		alt: "ぼっち・ざ・ろっくのひとりが公園のブランコに座っている",
		date: "2023-01",
		description: "クリスマス企画",
		pixivUrl: "https://www.pixiv.net/artworks/104623627"
	},
	{
		title: "ひとまず休憩",
		src: hi,
		alt: "バッグについている犬のぬいぐるみ",
		date: "2023-07",
		description: "早稲田大学絵画会7月展「可愛すぎ展」に展示したものになります",
		pixivUrl: "https://www.pixiv.net/artworks/111809919"
	},
	{
		title: "花が散る",
		src: flower,
		alt: "青い雲",
		date: "2023-11",
		description: "近いのに触れられない",
		pixivUrl: "https://www.pixiv.net/artworks/113229453"
	},
	{
		title: "まほう",
		src: magic,
		alt: "秋の草原と魔法を使う犬のイラスト",
		date: "2024-06",
		description: "ちっぽけなこの光で",
		pixivUrl: "https://www.pixiv.net/artworks/119971885"
	},
	{
		title: "距離",
		src: distance,
		alt: "階段の上に立つ女の子",
		date: "2024-11",
		description: "「元気で」そう呟いた私は手紙をそっと閉まった。",
		pixivUrl: "https://www.pixiv.net/artworks/124009923"
	},
	{
		title: "自由！",
		src: clouds,
		alt: "雲と草原",
		date: "2025-02",
		description: "『背景の作画教室』（出雲寺ぜんすけ, 2024)のサンプルとして示されている絵を練習として描かせていただいた上でアレンジを加えています．",
		pixivUrl: "https://www.pixiv.net/artworks/153087265"
	}
	
];
