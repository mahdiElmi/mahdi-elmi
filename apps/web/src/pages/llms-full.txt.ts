import type { APIRoute } from "astro";
import {
	DEFAULT_SITE_ORIGIN,
	PORTFOLIO_CONTENT,
	PORTFOLIO_UPDATED_AT,
} from "../data/portfolio";

export const GET: APIRoute = ({ site }) => {
	const origin = site
		? site.toString().replace(/\/$/, "")
		: DEFAULT_SITE_ORIGIN;
	const en = PORTFOLIO_CONTENT.en;
	const updatedAt = PORTFOLIO_UPDATED_AT;

	const sections: string[] = [
		"# Mahdi Elmi - Full Career Context (LLM-Ready)",
		"",
		`Last generated: ${updatedAt}`,
		`Canonical site: ${origin}/`,
		`JSON API: ${origin}/career.json`,
		"",
		"## Identity & Contact",
		"",
		"- Name: Mahdi Elmi (Persian: مهدی علمی)",
		"- Title: Full-Stack and Mobile Software Engineer",
		`- Availability: ${en.hero.availability}`,
		"- Primary Focus: Freelance and remote contract product engineering (international and Iran), open to strong remote engineering engagements.",
		"- Location: Isfahan, Iran (Remote worldwide)",
		`- Email: ${en.brand.email}`,
		`- GitHub: ${en.brand.githubUrl}`,
		`- LinkedIn: ${en.brand.linkedinUrl}`,
		`- English Resume PDF: ${origin}${en.brand.resumeEnHref}`,
		`- Persian Resume PDF: ${origin}${en.brand.resumeFaHref}`,
		`- Education: ${en.experienceSection.educationValue}`,
		`- Languages: ${en.experienceSection.languagesValue}`,
		"",
		"## Positioning & Workflow",
		"",
		`Full-stack and mobile engineer (${en.hero.colophonDateRange} commercial delivery record) taking products end-to-end from PRDs, Figma specs, or legacy codebases through architecture, implementation, automated tests, and self-hosted production deployment. Works effectively with modern AI-assisted / agentic engineering workflows while directly owning technical decisions, review, debugging, testing, integration, and delivery.`,
		"",
		"## Services & Capabilities",
		"",
		...en.servicesSection.items.flatMap((cap) => [
			`### ${cap.title}`,
			cap.description,
			`- Deliverables: ${cap.deliverables.join(", ")}`,
			"",
		]),
		"## Experience Timeline",
		"",
		...en.experienceSection.items.flatMap((exp) => [
			`### ${exp.role} - ${exp.company} (${exp.location} | ${exp.period})`,
			exp.summary,
			...exp.highlights.map((h) => `- ${h}`),
			"",
		]),
		"## Selected Projects",
		"",
		...en.workSection.items.flatMap((p) => {
			const arch =
				p.layout === "architecture" ? en.workSection.memoryArchitecture : null;
			return [
				`### ${p.title}`,
				`- Role: ${p.role}`,
				`- Status: ${p.status}`,
				`- Period: ${p.period}`,
				...(p.liveUrl ? [`- Live URL: ${p.liveUrl}`] : []),
				`- Tech Stack: ${p.stack.join(", ")}`,
				`- Summary: ${p.summary}`,
				`- Engineering Impact: ${p.impact}`,
				...(arch
					? [
							`- Architecture Topology (${arch.deploymentTag}): ${arch.takeaway}`,
							`  - ${arch.stageIngestTitle} (${arch.stageIngestSub}): ${arch.stageIngestSpecs.join("; ")}`,
							`  - ${arch.stageSemanticTitle} (${arch.stageSemanticSub} | ${arch.stageSemanticBoundary}): ${arch.stageSemanticSpecs.join("; ")}`,
							`  - ${arch.stageVisionTitle} (${arch.stageVisionSub} | ${arch.stageVisionBadge}): ${arch.stageVisionSpecs.join("; ")}`,
							`  - ${arch.stageOutputTitle}: ${arch.stageOutputSpecs.join("; ")}`,
						]
					: []),
				"",
			];
		}),
		"## Systems, AI & Backend Engineering",
		"",
		...en.systemsSection.items.flatMap((s) => [
			`### ${s.title}`,
			`- Organization: ${s.organization}`,
			`- Period: ${s.period}`,
			`- Ownership: ${s.ownership}`,
			`- Tech Stack: ${s.stack.join(", ")}`,
			`- Overview: ${s.headline}`,
			...s.highlights.map((h) => `- ${h}`),
			"",
		]),
	];

	const plain = sections
		.join("\n")
		.replace(/\u2060/g, "")
		.replace(/\u00A0/g, " ");

	return new Response(plain, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
