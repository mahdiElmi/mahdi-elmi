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
	const fa = PORTFOLIO_CONTENT.fa;

	const payload = {
		schemaVersion: "1.0",
		updatedAt: PORTFOLIO_UPDATED_AT,
		person: {
			name: "Mahdi Elmi",
			nameFa: "مهدی علمی",
			title: "Full-Stack and Mobile Software Engineer",
			titleFa: "مهندس نرم‌افزار فول‌استک و موبایل",
			location: "Isfahan, Iran",
			remote: true,
			availability: {
				openForWork: true,
				primaryFocus: "freelance_and_contract",
				summaryEn: en.hero.availability,
				summaryFa: fa.hero.availability,
			},
			contact: {
				email: en.brand.email,
				github: en.brand.githubUrl,
				linkedin: en.brand.linkedinUrl,
				websiteEn: `${origin}/`,
				websiteFa: `${origin}/fa/`,
			},
			resumes: {
				en: `${origin}${en.brand.resumeEnHref}`,
				fa: `${origin}${en.brand.resumeFaHref}`,
			},
			education: en.experienceSection.educationValue,
			languages: [
				{ language: "Persian", level: "Native" },
				{ language: "English", level: "C1" },
			],
		},
		agentEndpoints: {
			llmsSummary: `${origin}/llms.txt`,
			llmsFull: `${origin}/llms-full.txt`,
			careerJson: `${origin}/career.json`,
		},
		capabilities: en.servicesSection.items.map((item) => ({
			title: item.title,
			description: item.description,
			deliverables: item.deliverables,
		})),
		experience: en.experienceSection.items,
		selectedWork: en.workSection.items.map((p) => ({
			id: p.id,
			title: p.title,
			role: p.role,
			status: p.status,
			period: p.period,
			liveUrl: p.liveUrl ?? null,
			summary: p.summary,
			impact: p.impact,
			stack: p.stack,
			...(p.layout === "architecture"
				? {
						architecture: {
							deployment: en.workSection.memoryArchitecture.deploymentTag,
							takeaway: en.workSection.memoryArchitecture.takeaway,
							stages: [
								{
									title: en.workSection.memoryArchitecture.stageIngestTitle,
									stack: en.workSection.memoryArchitecture.stageIngestSub,
									specs: en.workSection.memoryArchitecture.stageIngestSpecs,
								},
								{
									title: en.workSection.memoryArchitecture.stageSemanticTitle,
									stack: en.workSection.memoryArchitecture.stageSemanticSub,
									boundary:
										en.workSection.memoryArchitecture.stageSemanticBoundary,
									specs: en.workSection.memoryArchitecture.stageSemanticSpecs,
								},
								{
									title: en.workSection.memoryArchitecture.stageVisionTitle,
									stack: en.workSection.memoryArchitecture.stageVisionSub,
									boundary: en.workSection.memoryArchitecture.stageVisionBadge,
									specs: en.workSection.memoryArchitecture.stageVisionSpecs,
								},
								{
									title: en.workSection.memoryArchitecture.stageOutputTitle,
									specs: en.workSection.memoryArchitecture.stageOutputSpecs,
								},
							],
						},
					}
				: {}),
		})),
		systems: en.systemsSection.items,
	};

	const json = JSON.stringify(payload, null, 2)
		.replace(/\u2060/g, "")
		.replace(/\u00A0/g, " ");

	return new Response(json, {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
};
