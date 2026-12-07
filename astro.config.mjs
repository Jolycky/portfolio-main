import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// Set SITE_URL (e.g. https://example.com) at build time to get absolute
// canonical/Open Graph URLs and a sitemap.
const site = process.env.SITE_URL;

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [tailwind(), ...(site ? [sitemap()] : [])],
});
