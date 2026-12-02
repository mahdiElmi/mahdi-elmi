import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = resolve(__dirname, "dist");
const publicResumeDir = resolve(rootDir, "apps", "web", "public", "resume");

mkdirSync(distDir, { recursive: true });
mkdirSync(publicResumeDir, { recursive: true });

function findBrowserExecutable() {
	const candidates = [
		"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
		"C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
		"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
		"C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
	];
	for (const candidate of candidates) {
		if (existsSync(candidate)) {
			return candidate;
		}
	}
	throw new Error(
		"No Chromium/Chrome/Edge executable found for PDF rendering.",
	);
}

function toDataUri(filePath) {
	const bytes = readFileSync(filePath);
	return `data:font/woff2;base64,${bytes.toString("base64")}`;
}

function buildFontCss() {
	const nm = resolve(rootDir, "apps", "web", "node_modules");
	const sansWoff2 = resolve(
		nm,
		"@fontsource-variable",
		"ibm-plex-sans",
		"files",
		"ibm-plex-sans-latin-wght-normal.woff2",
	);
	const mono400Woff2 = resolve(
		nm,
		"@fontsource",
		"ibm-plex-mono",
		"files",
		"ibm-plex-mono-latin-400-normal.woff2",
	);
	const mono500Woff2 = resolve(
		nm,
		"@fontsource",
		"ibm-plex-mono",
		"files",
		"ibm-plex-mono-latin-500-normal.woff2",
	);
	const vazirArabicWoff2 = resolve(
		nm,
		"@fontsource-variable",
		"vazirmatn",
		"files",
		"vazirmatn-arabic-wght-normal.woff2",
	);

	const rules = [];
	if (existsSync(sansWoff2)) {
		rules.push(`@font-face {
      font-family: "IBM Plex Sans Variable";
      src: url("${toDataUri(sansWoff2)}") format("woff2");
      font-weight: 100 700;
      font-style: normal;
      font-display: block;
    }`);
	}
	if (existsSync(mono400Woff2)) {
		rules.push(`@font-face {
      font-family: "IBM Plex Mono";
      src: url("${toDataUri(mono400Woff2)}") format("woff2");
      font-weight: 400;
      font-style: normal;
      font-display: block;
    }`);
	}
	if (existsSync(mono500Woff2)) {
		rules.push(`@font-face {
      font-family: "IBM Plex Mono";
      src: url("${toDataUri(mono500Woff2)}") format("woff2");
      font-weight: 500;
      font-style: normal;
      font-display: block;
    }`);
	}
	if (existsSync(vazirArabicWoff2)) {
		rules.push(`@font-face {
      font-family: "Vazirmatn Variable";
      src: url("${toDataUri(vazirArabicWoff2)}") format("woff2");
      font-weight: 100 900;
      font-style: normal;
      font-display: block;
      unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
    }`);
	}
	return rules.join("\n");
}

const fontCss = buildFontCss();
const executablePath = findBrowserExecutable();

const targets = [
	{
		label: "English",
		htmlPath: resolve(__dirname, "en", "resume-en.html"),
		pdfName: "Mahdi_Elmi_Resume_EN.pdf",
	},
	{
		label: "Persian",
		htmlPath: resolve(__dirname, "fa", "resume-fa.html"),
		pdfName: "Mahdi_Elmi_Resume_FA.pdf",
	},
];

const browser = await chromium.launch({
	executablePath,
	headless: true,
});

try {
	for (const target of targets) {
		const page = await browser.newPage({
			viewport: { width: 794, height: 1123 },
		});
		const rawHtml = readFileSync(target.htmlPath, "utf8");
		const html = rawHtml.replace(
			"/* FONT_FACES_INJECTED_BY_BUILD_SCRIPT */",
			fontCss,
		);
		await page.setContent(html, { waitUntil: "networkidle" });
		await page.evaluate(() => document.fonts.ready);

		const overflow = await page.evaluate(() => {
			const main = document.querySelector(".page");
			if (!main) return { scrollHeight: 0, clientHeight: 0 };
			return {
				scrollHeight: main.scrollHeight,
				clientHeight: main.clientHeight,
			};
		});

		const outPdf = resolve(distDir, target.pdfName);
		await page.pdf({
			path: outPdf,
			format: "A4",
			printBackground: true,
			margin: { top: "0", right: "0", bottom: "0", left: "0" },
			preferCSSPageSize: true,
		});
		copyFileSync(outPdf, resolve(publicResumeDir, target.pdfName));
		console.log(
			`[OK] ${target.label} PDF -> ${outPdf} (content ${overflow.scrollHeight}px / box ${overflow.clientHeight}px)`,
		);
		await page.close();
	}
} finally {
	await browser.close();
}
