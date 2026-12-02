import type { APIRoute } from "astro";
import { DEFAULT_SITE_ORIGIN, PORTFOLIO_CONTENT } from "../data/portfolio";

export const GET: APIRoute = ({ site }) => {
	const origin = site
		? site.toString().replace(/\/$/, "")
		: DEFAULT_SITE_ORIGIN;
	const en = PORTFOLIO_CONTENT.en;

	const lines = [
		"# Mahdi Elmi",
		"",
		"> Full-Stack and Mobile Software Engineer based in Isfahan, Iran (working remotely worldwide). Builds production web apps, native iOS/Android Expo apps, AI automation/scraping pipelines, and self-hosted Docker/VPS/Cloudflare infrastructure.",
		"",
		`- Status: ${en.hero.availability}`,
		`- Email: ${en.brand.email}`,
		`- GitHub: ${en.brand.githubUrl}`,
		`- LinkedIn: ${en.brand.linkedinUrl}`,
		`- Languages: ${en.experienceSection.languagesValue}`,
		`- Education: ${en.experienceSection.educationValue}`,
		"",
		"## Machine-Readable Career Endpoints",
		"",
		`- [Complete Career Dossier (Markdown)](${origin}/llms-full.txt): Full up-to-date biography, availability, experience timeline, flagship projects, backend systems, capabilities, and tech stack.`,
		`- [Structured Career Profile (JSON)](${origin}/career.json): Typed JSON export of the same data for scripts, personal AIs, and automated tools.`,
		`- [English Portfolio (HTML)](${origin}/): Bilingual portfolio default route.`,
		`- [Persian Portfolio (HTML, RTL)](${origin}/fa/): Persian version of the portfolio.`,
		`- [English Resume (PDF)](${origin}${en.brand.resumeEnHref}): One-page A4 resume in English.`,
		`- [Persian Resume (PDF)](${origin}${en.brand.resumeFaHref}): One-page A4 resume in Persian (RTL).`,
		"",
		"## Selected Production & Recent Work",
		"",
		...en.workSection.items.map(
			(p) =>
				`- **${p.title}** (${p.status}, ${p.period})${p.liveUrl ? ` - ${p.liveUrl}` : ""}: ${p.summary}`,
		),
		"",
		"## Backend, AI & Systems Engineering",
		"",
		...en.systemsSection.items.map(
			(s) => `- **${s.title}** (${s.period}, ${s.ownership}): ${s.headline}`,
		),
		"",
	];

	const plain = lines
		.join("\n")
		.replace(/\u2060/g, "")
		.replace(/\u00A0/g, " ");

	return new Response(plain, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
