import type { APIRoute } from "astro";
import { DEFAULT_SITE_ORIGIN } from "../data/portfolio";

export const GET: APIRoute = ({ site }) => {
	const origin = site
		? site.toString().replace(/\/$/, "")
		: DEFAULT_SITE_ORIGIN;

	const body = [
		"User-agent: *",
		"Allow: /",
		"",
		`Sitemap: ${origin}/sitemap-index.xml`,
		"",
	].join("\n");

	return new Response(body, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
