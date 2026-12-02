import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const outDir = resolve(rootDir, "apps", "web", "public", "projects");

mkdirSync(outDir, { recursive: true });

function findBrowserExecutable() {
	const candidates = [
		"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
		"C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
		"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
		"C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
	];
	for (const c of candidates) {
		if (existsSync(c)) return c;
	}
	throw new Error("No Chromium/Chrome/Edge executable found.");
}

const liveTargets = [
	{
		name: "pilot-trax",
		url: "https://pilottrax.net",
		viewport: { width: 1440, height: 900 },
		waitMs: 2500,
	},
	{
		name: "brandcenter-web",
		url: "https://bc.dibino.tech",
		viewport: { width: 1440, height: 900 },
		waitMs: 5000,
	},
	{
		name: "limak-en",
		url: "https://limakfix.com/en/",
		viewport: { width: 1440, height: 900 },
		waitMs: 2000,
	},
	{
		name: "limak-fa",
		url: "https://limakfix.com/fa/",
		viewport: { width: 1440, height: 900 },
		waitMs: 2000,
	},
];

const browser = await chromium.launch({
	executablePath: findBrowserExecutable(),
	headless: true,
});

try {
	for (const t of liveTargets) {
		const context = await browser.newContext({
			viewport: t.viewport,
			deviceScaleFactor: 2,
			colorScheme: "dark",
		});
		const page = await context.newPage();
		try {
			await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 25000 });
			await page.waitForTimeout(t.waitMs);
			await page.evaluate(() => document.fonts.ready);
			const pngBuf = await page.screenshot({ type: "png" });
			const dest = resolve(outDir, `${t.name}.webp`);
			await sharp(pngBuf)
				.resize({ width: 1440, withoutEnlargement: true })
				.webp({ quality: 86 })
				.toFile(dest);
			console.log(`[OK] Captured ${t.name} -> ${dest}`);
		} catch (err) {
			console.error(`[ERR] Failed ${t.name} (${t.url}):`, err.message);
		} finally {
			await context.close();
		}
	}
} finally {
	await browser.close();
}

const bcAssetsDir = process.env.BC_ASSETS_DIR;
const localAssets = bcAssetsDir
	? [
			{
				src: resolve(bcAssetsDir, "onboarding-home.jpg"),
				dest: resolve(outDir, "brandcenter-mobile.webp"),
				width: 1440,
			},
			{
				src: resolve(bcAssetsDir, "search-favorites.jpg"),
				dest: resolve(outDir, "brandcenter-mobile-detail.webp"),
				width: 1440,
			},
		]
	: [];

for (const asset of localAssets) {
	if (existsSync(asset.src)) {
		await sharp(asset.src)
			.resize({ width: asset.width, withoutEnlargement: true })
			.webp({ quality: 86 })
			.toFile(asset.dest);
		console.log(`[OK] Optimized local asset -> ${asset.dest}`);
	} else {
		console.log(`[SKIP] Missing ${asset.src}`);
	}
}
