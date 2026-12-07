import type { ImageMetadata } from "astro";

// Images referenced from the JSON collections live in src/assets/images so
// Astro can optimize them. JSON keeps the "/assets/images/..." path; this maps
// it to the processed asset.
const images = import.meta.glob<{ default: ImageMetadata }>(
	"/src/assets/images/**/*.{png,jpg,jpeg,webp}",
	{ eager: true },
);

export function resolveImage(path: string): ImageMetadata {
	const image = images[`/src${path}`];
	if (!image) {
		throw new Error(`Image not found: ${path} (expected under src/assets/images)`);
	}
	return image.default;
}
