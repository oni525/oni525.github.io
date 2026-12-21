const siteNames: Record<string, string> = {
	"youtube.com": "YouTube",
	"youtu.be": "YouTube",
	"pixiv.net": "pixiv",
	"x.com": "X",
	"github.com": "GitHub"
};

export function getSiteName(text: string): string {
	try {
		const url = new URL(text);
		const hostname = url.hostname.replace(/^www\./,"");

		return siteNames[hostname] ?? hostname;
	} catch {
		return text;
	}
}
