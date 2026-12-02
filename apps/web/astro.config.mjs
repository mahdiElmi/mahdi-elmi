// @ts-check
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

const site = process.env.SITE_URL ?? "https://mahdi-elmi.pages.dev";

/** Build-time guardrail: syncs dist/_headers script-src SHA-256 hashes from compiled EN/FA HTML. */
function cspHeadersSync() {
	return {
		name: "csp-headers-sync",
		hooks: {
			/** @param {{ dir: URL; logger: { info: (msg: string) => void } }} opts */
			"astro:build:done": ({ dir, logger }) => {
				const distRoot = fileURLToPath(dir);
				const htmlPaths = [
					`${distRoot}index.html`,
					`${distRoot}fa/index.html`,
				].filter((p) => existsSync(p));
				const hashSet = new Set();
				for (const htmlPath of htmlPaths) {
					const html = readFileSync(htmlPath, "utf8");
					for (const match of html.matchAll(
						/<script(?![^>]*type="application\/ld\+json")(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g,
					)) {
						const digest = createHash("sha256")
							.update(match[1], "utf8")
							.digest("base64");
						hashSet.add(`'sha256-${digest}'`);
					}
				}
				const headersPath = `${distRoot}_headers`;
				if (hashSet.size > 0 && existsSync(headersPath)) {
					const hashes = Array.from(hashSet).sort().join(" ");
					const current = readFileSync(headersPath, "utf8");
					const updated = current.replace(
						/script-src 'self'[^;]*;/,
						`script-src 'self' ${hashes};`,
					);
					if (updated !== current) {
						writeFileSync(headersPath, updated, "utf8");
					}
					logger.info(
						`Synced CSP script-src hashes in dist/_headers: ${hashes}`,
					);
				}
			},
		},
	};
}

export default defineConfig({
	site,
	output: "static",
	integrations: [
		icon(),
		sitemap({
			i18n: {
				defaultLocale: "en",
				locales: { en: "en", fa: "fa" },
			},
		}),
		cspHeadersSync(),
	],
	i18n: {
		defaultLocale: "en",
		locales: ["en", "fa"],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
