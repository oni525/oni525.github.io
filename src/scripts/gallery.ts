import { getSiteName } from "../lib/url";

const IMAGE_FADE_MS = 400;
const CAPTION_FADE_MS = 600;
const CAPTION_DELAY_MS = 1000;
const SWIPE_THRESHOLD_PX = 50;

function getElement<T extends HTMLElement>(selector: string): T {
	const element = document.querySelector<T>(selector);

	if (!element) {
		throw new Error(`Element not found: ${selector}`);
	}

	return element;
}

const dialog = getElement<HTMLDialogElement>("#artwork-dialog");
const preview = getElement<HTMLImageElement>("#preview-image");
const closeButton = getElement<HTMLButtonElement>("#close-dialog");
const buttons = document.querySelectorAll<HTMLButtonElement>(".artwork-button");
const previewTitle = getElement<HTMLHeadingElement>("#preview-title");
const previewDate = getElement<HTMLTimeElement>("#preview-date");
const previewDescription  = getElement<HTMLParagraphElement>("#preview-description");
const previewPixiv = getElement<HTMLAnchorElement>("#preview-pixiv");
const previewInfo = getElement<HTMLDivElement>(".preview-info");
const previewError = getElement<HTMLParagraphElement>("#preview-error");

const preloadImage = async (src: string): Promise<boolean> => {
	const image = new Image();
	image.src = src;

	try {
		await image.decode();
		return true;
	} catch {
		return false;
	}
};

let currentIndex = 0;
let loadId = 0;

const renderDescription = (description: string): void => {
	const urlPattern = /(https?:\/\/[^\s]+)/g;
	const parts = description.split(urlPattern);
				
	previewDescription.replaceChildren();
	previewDescription.hidden = !description;

	parts.forEach(part => {
		if (part.startsWith("https://") || part.startsWith("http://")) {
			const link = document.createElement("a");

			link.href = part;
			link.textContent = `${getSiteName(part)}↗︎`;
			link.target = "_blank";
			link.rel = "noopener noreferrer";

			previewDescription.append(link);
		} else {
			previewDescription.append(part);
		}
	});
};

const updateCaption = (button: HTMLButtonElement): void => {
	previewTitle.textContent = button.dataset.title ?? "";

	const date = button.dataset.date ?? "";

	previewDate.dateTime = date;
	previewDate.textContent = date.replace("-", ".");

	renderDescription(button.dataset.description ?? "");

	const pixivUrl = button.dataset.pixivUrl ?? "";

	previewPixiv.href = pixivUrl;
	previewPixiv.hidden = !pixivUrl;
};

const resetPreview = (): void => {
	for (const element of [preview, previewInfo]) {
		element.getAnimations().forEach(animation => {
			animation.cancel();
		});

		element.style.visibility = "hidden";
	}

	preview.hidden = false;
	previewError.hidden = true;
};

const playAnimation = (): void => {
	const motion = window.matchMedia(
		"(prefers-reduced-motion: no-preference)"
	);

	if (!motion.matches) return;

	preview.animate(
		[
			{ opacity: 0 },
			{ opacity: 1 }
		],
		{
			duration: IMAGE_FADE_MS,
			easing: "ease-out"
		}
	);
	
	previewInfo.animate(
		[
			{ opacity: 0 },
			{ opacity: 1 }
		],
		{
			duration: CAPTION_FADE_MS,
			delay: CAPTION_DELAY_MS,
			easing: "ease-out",
			fill: "backwards"
		}
	);
};

const showArtwork = async (index: number): Promise<void> => {
	const button = buttons[index];

	if (!button) return;

	const image = button.querySelector("img");

	if (!image) return;

	currentIndex = index;

	const id = ++loadId;

	resetPreview();

	const thumbnailSrc = image.currentSrc || image.src;
	const fullSrc = button.dataset.fullSrc ?? image.src;

	const fullReady = preloadImage(fullSrc);

	preview.src = thumbnailSrc;
	preview.alt = image.alt;
	
	updateCaption(button);
	
	dialog.scrollTop = 0;

	try {
		await preview.decode();
	} catch {
		if (id !== loadId) return;

		const loaded = await fullReady;

		if (id !== loadId) return;
		if (!loaded) {
			preview.hidden = true;
			previewError.hidden = false;
			previewInfo.style.visibility = "visible";
			return;
		}

		preview.src = fullSrc;
	}

	if (id !== loadId) return;

	preview.style.visibility = "visible";
	previewInfo.style.visibility = "visible";

	playAnimation();

	if (await fullReady) {
		if (id !== loadId) return;

		preview.src = fullSrc;
	}
};

const moveArtwork = (direction: 1 | -1): void => {
	const n = buttons.length;
	showArtwork((currentIndex + direction + n) % n);
};

buttons.forEach((button, index) => {
	button.addEventListener("click", () => {
		showArtwork(index);
		dialog.showModal();
	});
});

closeButton.addEventListener("click", () => {
	dialog.close();
});

dialog.addEventListener("click", event => {
	if ( event.target === dialog ) {
		dialog.close();
	}
});

dialog.addEventListener("keydown", event => {
	if (event.ctrlKey || event.metaKey || event.altKey) return;

	if (event.key === "ArrowRight" || event.key === "l") {
		event.preventDefault();
		moveArtwork(1);
	}

	if (event.key === "ArrowLeft" || event.key === "h") {
		event.preventDefault();
		moveArtwork(-1);
	}
});

let startX = 0;
let startY = 0;
let isSwiping = false;

preview.addEventListener("touchstart", event => {
	isSwiping = event.touches.length === 1;

	if (!isSwiping) return;

	const touch = event.touches[0];

	startX = touch.clientX;
	startY = touch.clientY;
});

preview.addEventListener("touchend", event => {
	if (!isSwiping) return;

	isSwiping = false;

	const touch = event.changedTouches[0];

	const dx = touch.clientX - startX;
	const dy = touch.clientY - startY;

	if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
	if (Math.abs(dx) < Math.abs(dy)) return;
	
	moveArtwork(dx < 0 ? 1 : -1);
});

preview.addEventListener("touchcancel", () => {
	isSwiping = false;
});

dialog.addEventListener("close", () => {
	if (dialog.open) return;

	loadId++;

	preview.style.visibility = "hidden";
	previewInfo.style.visibility = "hidden";
});
