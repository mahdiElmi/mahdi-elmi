export type Locale = "en" | "fa";
export type ProjectStatusKind = "live" | "shipped" | "private" | "personal";

export const DEFAULT_SITE_ORIGIN = "https://mahdi-elmi.pages.dev";
export const PORTFOLIO_UPDATED_AT = "2026-12-01";

/** Shared locale-invariant URLs, IDs, and media paths so EN and FA trees stay structurally locked. */
const SHARED_BRAND = {
	email: "mahdi.azim.elmi@gmail.com",
	githubUrl: "https://github.com/mahdiElmi",
	sourceUrl: "https://github.com/mahdiElmi/mahdi-elmi",
	linkedinUrl: "https://www.linkedin.com/in/mahdi-elmi/",
	resumeEnHref: "/resume/Mahdi_Elmi_Resume_EN.pdf",
	resumeFaHref: "/resume/Mahdi_Elmi_Resume_FA.pdf",
} as const;

const SHARED_MEDIA = {
	brandCenterDetail: "/projects/brandcenter-mobile-detail.webp",
	brandCenterMobileFocus: "/projects/brandcenter-mobile-focus.webp",
	brandCenterHome: "/projects/brandcenter-mobile.webp",
	brandCenterWeb: "/projects/brandcenter-web.webp",
} as const;

const SHARED_WORK_META = {
	brandCenter: {
		id: "brand-center",
		layout: "flagship" as const,
		statusKind: "shipped" as const,
		liveDomain: "bc.dibino.tech",
		stack: [
			"React Native",
			"Expo",
			"NestJS",
			"React",
			"MongoDB",
			"Tailwind v4",
		],
	},
	pilotTrax: {
		id: "pilot-trax",
		layout: "paired" as const,
		statusKind: "live" as const,
		liveDomain: "pilottrax.net",
		stack: [
			"Next.js",
			"TypeScript",
			"Prisma",
			"PostgreSQL",
			"S3",
			"Playwright",
		],
	},
	limakFix: {
		id: "limak-fix",
		layout: "paired" as const,
		statusKind: "live" as const,
		liveDomain: "limakfix.com",
		stack: [
			"Astro",
			"TypeScript",
			"Tailwind v4",
			"Paraglide i18n",
			"Cloudflare",
		],
	},
	memoryGallery: {
		id: "memory-gallery",
		layout: "architecture" as const,
		statusKind: "private" as const,
		stack: [
			"TanStack Start",
			"Convex",
			"Python",
			"FastAPI",
			"OpenCV",
			"Docker",
		],
	},
};

const SHARED_SYSTEM_META = {
	poroshatErp: {
		id: "poroshat-erp",
		stack: [
			"NestJS",
			"MongoDB",
			"tRPC",
			"Wireshark",
			"C#",
			"Python",
			"Node.js",
			"React",
			"Hapi.js",
			"Rsbuild",
		],
	},
	armanSnaker: {
		id: "arman-snaker",
		stack: [
			"Playwright",
			"OpenAI",
			"FFmpeg",
			"PostgreSQL",
			"Dokploy",
			"SvelteKit",
			"Elysia",
			"Bun",
			"Drizzle",
			"Docker",
		],
	},
	dotaHiddenTide: {
		id: "dota-hidden-tide",
		stack: [
			"PartyServer",
			"Cloudflare Durable Objects",
			"Convex",
			"TanStack Start",
			"Zod",
			"React 19",
			"Better Auth",
		],
	},
	curationLab: {
		id: "dibino-breadth",
		stack: [
			"WXT Chrome MV3",
			"Convex",
			"TanStack Router",
			"Readability",
			"OpenRouter",
			"Turndown",
			"IMAP",
		],
	},
};

export interface ProjectFrame {
	label: string;
	src: string;
	fullSrc?: string;
	width: number;
	height: number;
	fullWidth?: number;
	fullHeight?: number;
	mobileSrc?: string;
	alt: string;
	caption: string;
	captionLtr?: boolean;
}

export interface VisualProject {
	id: string;
	index: string;
	layout: "flagship" | "paired" | "architecture";
	title: string;
	role: string;
	status: string;
	statusKind: ProjectStatusKind;
	period: string;
	summary: string;
	impact: string;
	privateNote?: string;
	walkthroughLabel?: string;
	walkthroughSubject?: string;
	stack: string[];
	image?: string;
	imageWidth?: number;
	imageHeight?: number;
	imageAlt?: string;
	frames?: ProjectFrame[];
	liveUrl?: string;
	liveLabel?: string;
	livePrefix?: string;
	liveDomain?: string;
}

export interface SystemMetric {
	value: string;
	note?: string;
	label: string;
	primary?: boolean;
}

export interface SystemCaseNote {
	constraint: string;
	decision: string;
	outcome: string;
	evidenceTag?: string;
	metrics?: SystemMetric[];
}

export interface SystemCase {
	id: string;
	title: string;
	organization: string;
	scopeBadge: string;
	period: string;
	ownership: string;
	headline: string;
	caseNote: SystemCaseNote;
	/** Detailed bullets consumed by machine-readable endpoints (/llms-full.txt & /career.json) */
	highlights: string[];
	stack: string[];
}

export interface Capability {
	index: string;
	title: string;
	description: string;
	handoff: string;
	proofProject: string;
	proofHref: string;
	secondaryProofProject?: string;
	secondaryProofHref?: string;
	/** Structured deliverables consumed by /llms-full.txt & /career.json */
	deliverables: string[];
}

export interface ExperienceItem {
	role: string;
	company: string;
	location: string;
	period: string;
	current?: boolean;
	summary: string;
	/** Detailed bullets consumed by /llms-full.txt & /career.json */
	highlights: string[];
}

export interface ProofMetric {
	value: string;
	label: string;
	attribution?: string;
	mobileAttribution?: string;
	detail: string;
	href: string;
	valueLtr?: boolean;
	valueBilingual?: boolean;
}

export interface SectionMarginalia {
	num: string;
	parallel: string;
}

export interface ArchitecturePlateCopy {
	eyebrow: string;
	deploymentTag: string;
	takeaway: string;
	parallelGroupLabel: string;
	stageIngestTitle: string;
	stageIngestSub: string;
	stageIngestSpecs: string[];
	stageSemanticTitle: string;
	stageSemanticSub: string;
	stageSemanticSpecs: string[];
	stageSemanticBoundary: string;
	stageVisionTitle: string;
	stageVisionBadge: string;
	stageVisionSub: string;
	stageVisionSpecs: string[];
	stageOutputTitle: string;
	stageOutputSpecs: string[];
	footerLeft: string;
	footerRight: string;
}

export interface PortfolioContent {
	locale: Locale;
	dir: "ltr" | "rtl";
	meta: {
		title: string;
		description: string;
		ogLocale: string;
		ogImageAlt: string;
		switchHref: string;
		switchLabel: string;
		switchAriaLabel: string;
	};
	brand: {
		name: string;
		altName: string;
		email: string;
		githubUrl: string;
		sourceUrl: string;
		linkedinUrl: string;
		resumeEnHref: string;
		resumeFaHref: string;
	};
	nav: {
		ariaLabel: string;
		drawerLabel: string;
		skipToContent: string;
		work: string;
		systems: string;
		services: string;
		experience: string;
		contactCta: string;
		menuLabel: string;
		closeMenuLabel: string;
	};
	hero: {
		location: string;
		availability: string;
		headlineBefore: string;
		headlineLine2Before?: string;
		headlineEmphasis: string;
		headlineAfter: string;
		subtext: string;
		primaryCta: string;
		secondaryCta: string;
		secondaryHref: string;
		colophonLabel: string;
		colophonDateRange: string;
		proofMetrics: ProofMetric[];
	};
	workSection: {
		marginalia: SectionMarginalia;
		title: string;
		subtitle: string;
		visitLabel: string;
		liveShortLabel: string;
		inspectLabel: string;
		expandLabel: string;
		closeLightboxLabel: string;
		prevFrameLabel: string;
		nextFrameLabel: string;
		zoomInLabel: string;
		zoomOutLabel: string;
		canvasLabel: string;
		loadErrorLabel: string;
		initialLoadErrorLabel: string;
		openDirectLabel: string;
		impactLabel: string;
		items: VisualProject[];
		memoryArchitecture: ArchitecturePlateCopy;
	};
	systemsSection: {
		marginalia: SectionMarginalia;
		title: string;
		subtitle: string;
		expandLabel: string;
		collapseLabel: string;
		constraintLabel: string;
		decisionLabel: string;
		outcomeLabel: string;
		moreStackLabel: string;
		walkthroughLabel: string;
		walkthroughSubjectSuffix: string;
		publicCodeNote: string;
		publicCodeDomain: string;
		items: SystemCase[];
	};
	servicesSection: {
		marginalia: SectionMarginalia;
		title: string;
		subtitle: string;
		handoffHeading: string;
		proofHeading: string;
		items: Capability[];
	};
	experienceSection: {
		marginalia: SectionMarginalia;
		title: string;
		subtitle: string;
		items: ExperienceItem[];
		educationLabel: string;
		educationValue: string;
		languagesLabel: string;
		languagesValue: string;
	};
	contactSection: {
		marginalia: SectionMarginalia;
		title: string;
		body: string;
		logistics?: string;
		emailAction: string;
		copyAction: string;
		copiedAction: string;
		manualCopyFallback: string;
		resumeHeading: string;
		resumeEnLabel: string;
		resumeFaLabel: string;
		socialHeading: string;
	};
	footer: {
		copyright: string;
		location: string;
	};
}

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
	en: {
		locale: "en",
		dir: "ltr",
		meta: {
			title: "Mahdi Elmi | Full-Stack and Mobile Software Engineer",
			description:
				"Full-stack and mobile software engineer building production web apps, native iOS/Android apps, AI automation pipelines, and self-hosted cloud infrastructure.",
			ogLocale: "en_US",
			ogImageAlt:
				"Mahdi Elmi — Full-Stack and Mobile Software Engineer bilingual portfolio card",
			switchHref: "/fa/",
			switchLabel: "فارسی",
			switchAriaLabel: "Switch to Persian version",
		},
		brand: {
			name: "Mahdi Elmi",
			altName: "مهدی علمی",
			...SHARED_BRAND,
		},
		nav: {
			ariaLabel: "Primary navigation",
			drawerLabel: "Navigation menu",
			skipToContent: "Skip to main content",
			work: "Work",
			systems: "Systems",
			services: "Services",
			experience: "Experience",
			contactCta: "Contact",
			menuLabel: "Open navigation menu",
			closeMenuLabel: "Close navigation menu",
		},
		hero: {
			location: "Full-Stack & Mobile Engineer · Remote",
			availability: "Available for freelance & contract",
			headlineBefore: "Web\u00A0apps, native\u00A0mobile,",
			headlineLine2Before: "and the ",
			headlineEmphasis: "systems",
			headlineAfter: " underneath.",
			subtext:
				"I take over an existing codebase or start from a specification, then stay responsible through testing and self-hosted deployment.",
			primaryCta: "Start a project",
			secondaryCta: "Resume (PDF)",
			secondaryHref: SHARED_BRAND.resumeEnHref,
			colophonLabel: "SHIPPED RECORD",
			colophonDateRange: "2024–2026",
			proofMetrics: [
				{
					value: "iOS & Android",
					label: "Native mobile",
					attribution: "Brand Center",
					mobileAttribution: "Brand Center mobile app",
					detail: "Private Expo release: wallets, tickets & OAuth",
					href: "#brand-center",
					valueLtr: true,
				},
				{
					value: "VPS only",
					label: "Face biometrics",
					attribution: "Memory Gallery",
					mobileAttribution: "On-VPS face biometrics",
					detail: "Local YuNet/SFace · Gemini scenes & audio",
					href: "#memory-gallery",
				},
				{
					value: "~40% lower",
					label: "API latency",
					attribution: "Poroshat ERP",
					mobileAttribution: "Poroshat ERP latency",
					detail: "Internal before/after across ERP routes",
					href: "#poroshat-erp",
				},
				{
					value: "EN / FA",
					label: "Bilingual craft",
					attribution: "Pilot Trax & LimakFix",
					mobileAttribution: "Bilingual LTR/RTL sites",
					detail: "B.A. Translation · live LTR & RTL sites",
					href: "#pilot-trax",
					valueLtr: true,
					valueBilingual: true,
				},
			],
		},
		workSection: {
			marginalia: { num: "01", parallel: "Case Studies" },
			title: "Selected work",
			subtitle:
				"Mobile apps, full-stack platforms, and bilingual sites shipped end-to-end.",
			visitLabel: "Visit live",
			liveShortLabel: "Live",
			inspectLabel: "Inspect screenshot",
			expandLabel: "Expand fullscreen viewer",
			closeLightboxLabel: "Close preview",
			prevFrameLabel: "Previous screen",
			nextFrameLabel: "Next screen",
			zoomInLabel: "Zoom to 100%",
			zoomOutLabel: "Fit to screen",
			canvasLabel: "Screenshot canvas",
			loadErrorLabel: "Could not load screenshot — keeping previous frame.",
			initialLoadErrorLabel: "Could not load full-resolution screenshot.",
			openDirectLabel: "Open image directly",
			impactLabel: "Outcome",
			memoryArchitecture: {
				eyebrow: "CLIENT ARCHITECTURE · SYSTEM TOPOLOGY",
				deploymentTag: "Self-hosted on Dokploy",
				takeaway:
					"Family archive: Gemini indexes scenes & audio; face embeddings stay on the VPS",
				parallelGroupLabel: "02 · Parallel Processing",
				stageIngestTitle: "01 · Durable Ingestion",
				stageIngestSub: "TanStack Start + Resumable Queue",
				stageIngestSpecs: [
					"Resumable chunked uploads · FFmpeg keyframes & EXIF",
					"Perceptual-hash (pHash) near-duplicate collapse",
				],
				stageSemanticTitle: "02A · Scene & Audio Search",
				stageSemanticSub: "Convex Vector Search",
				stageSemanticSpecs: [
					"Scene keyframes → Gemini embeddings & natural-language retrieval",
					"Video audio → timed speech transcription & clip subtitles",
				],
				stageSemanticBoundary: "External · Gemini scenes & audio",
				stageVisionTitle: "02B · Local Biometrics",
				stageVisionBadge: "Face embeddings stay on VPS",
				stageVisionSub: "Python · FastAPI · OpenCV",
				stageVisionSpecs: [
					"On-VPS YuNet detection & SFace embeddings",
					"Offline quality gating & calibration fixtures",
				],
				stageOutputTitle: "03 · Episode Album Engine",
				stageOutputSpecs: [
					"Merges EXIF chronology, semantic clusters & local faces into event albums",
				],
				footerLeft: "Offline QA Benchmarks · Self-hosted",
				footerRight: "Docker / GHCR",
			},
			items: [
				{
					...SHARED_WORK_META.brandCenter,
					index: "01",
					title: "Brand Center Ecosystem",
					role: "Mobile & Full-Stack Dev · via Dibino",
					status: "Client-shipped",
					period: "Shipped Nov 2026",
					summary:
						"Built the client's Expo iOS and Android app (private release) for event discovery, artist follows, ticketing, and wallets alongside its live web portal and NestJS/MongoDB admin backend.",
					impact:
						"Delivered both mobile platforms from one TypeScript codebase, eliminated concurrent media-upload overwrites with atomic MongoDB updates, and shipped a human-reviewed AI event importer with WebP processing.",
					image: SHARED_MEDIA.brandCenterDetail,
					imageWidth: 1152,
					imageHeight: 720,
					imageAlt:
						"Brand Center native mobile app event search filters and saved favorites screens",
					frames: [
						{
							label: "Search",
							src: SHARED_MEDIA.brandCenterDetail,
							width: 1152,
							height: 720,
							mobileSrc: SHARED_MEDIA.brandCenterMobileFocus,
							alt: "Brand Center native mobile app event search filters and saved favorites screens",
							caption: "Filters · Artists · Saved",
							captionLtr: true,
						},
						{
							label: "Home",
							src: SHARED_MEDIA.brandCenterHome,
							width: 1152,
							height: 720,
							alt: "Brand Center native mobile app onboarding and home event discovery screens",
							caption: "iOS · Android · Expo",
							captionLtr: true,
						},
						{
							label: "Web Portal",
							src: SHARED_MEDIA.brandCenterWeb,
							width: 1152,
							height: 720,
							alt: "Brand Center live web portal country selector and navigation hub at bc.dibino.tech",
							caption: "Live web portal · bc.dibino.tech",
							captionLtr: true,
						},
					],
					liveUrl: "https://bc.dibino.tech",
					liveLabel: "Web portal · bc.dibino.tech",
					livePrefix: "Web portal",
				},
				{
					...SHARED_WORK_META.pilotTrax,
					index: "02",
					title: "Pilot Trax",
					role: "Lead Full-Stack Engineer · via Dibino",
					status: "Live · Rolling out",
					period: "2026 · Multi-phase",
					summary:
						"Turned a quiz prototype into a bilingual aviation trainer where each exam locks its questions and loops missed topics into targeted practice.",
					impact:
						"Shipped one bilingual study loop: timed exam locks, missed-topic drills, courses, live IRIMO/NOAA weather & NOTAMs, E6B tools, and Playwright-tested subscriptions.",
					image: "/projects/pilot-trax-demo-en.webp",
					imageWidth: 1600,
					imageHeight: 1000,
					imageAlt:
						"Pilot Trax interactive aviation exam simulator showing verified answer state and 50% progress ring",
					frames: [
						{
							label: "Exam Simulator",
							src: "/projects/pilot-trax-demo-en.webp",
							width: 1600,
							height: 1000,
							mobileSrc: "/projects/pilot-trax-demo-en-mobile.webp",
							alt: "Pilot Trax interactive aviation exam simulator showing verified answer state and 50% progress ring",
							caption: "Live exam · Instant scoring",
							captionLtr: true,
						},
						{
							label: "Overview",
							src: "/projects/pilot-trax-en.webp",
							width: 1440,
							height: 900,
							alt: "Pilot Trax English landing overview with live UTC flight clock",
							caption: "EN/FA storefront · UTC clock",
							captionLtr: true,
						},
					],
					liveUrl: "https://pilottrax.net/en",
					liveLabel: "pilottrax.net",
				},
				{
					...SHARED_WORK_META.limakFix,
					index: "03",
					title: "LimakFix",
					role: "Sole Designer & Developer · Freelance",
					status: "Live",
					period: "Shipped Sep 2026",
					summary:
						"Built a bilingual Persian/English industrial site whose live estimator lets contractors compute adhesive weight and bag counts on-page.",
					impact:
						"Shipped a static Astro build unifying five brand domains under Cloudflare redirects, with reciprocal EN/FA hreflang, JSON-LD, and instant on-page yield math.",
					image: "/projects/limak-estimator-en.webp",
					imageWidth: 1280,
					imageHeight: 800,
					imageAlt:
						"LimakFix live tile adhesive quantity estimator calculating 294 kg and 15 bags for 42 square meters",
					frames: [
						{
							label: "Estimator",
							src: "/projects/limak-estimator-en.webp",
							fullSrc: "/projects/limak-estimator-en-full.webp",
							width: 1280,
							height: 800,
							fullWidth: 2368,
							fullHeight: 1480,
							mobileSrc: "/projects/limak-estimator-en-mobile.webp",
							alt: "LimakFix live tile adhesive quantity estimator calculating 294 kg and 15 bags for 42 square meters",
							caption: "42 m² = 294 kg · 15 bags",
							captionLtr: true,
						},
						{
							label: "Showcase",
							src: "/projects/limak-en.webp",
							width: 1440,
							height: 900,
							alt: "LimakFix bilingual industrial tile adhesive product showcase website",
							caption: "Astro EN/FA · 5 domains",
							captionLtr: true,
						},
					],
					liveUrl: "https://limakfix.com/en/",
					liveLabel: "limakfix.com",
				},
				{
					...SHARED_WORK_META.memoryGallery,
					index: "04",
					title: "Memory Gallery",
					role: "Sole Engineer · Direct Contract",
					status: "Confidential build",
					period: "Shipped Oct 2026",
					summary:
						"A founder needed a private family archive with cloud-grade search—without sending facial biometrics to third-party APIs.",
					impact:
						"Owned the build solo from PRD to self-hosted production: split cloud/VPS trust boundary, offline recall benchmarks, and automated releases.",
					privateNote: "Client-owned repository",
					walkthroughLabel: "Request walkthrough",
					walkthroughSubject: "Memory Gallery Architecture Walkthrough",
				},
			],
		},
		systemsSection: {
			marginalia: { num: "02", parallel: "Architecture" },
			title: "Systems & backend engineering",
			subtitle:
				"Automation pipelines, hardware protocol reverse-engineering, deterministic realtime engines, and self-hosted infrastructure behind the interface.",
			expandLabel: "Details",
			collapseLabel: "Hide",
			constraintLabel: "Constraint",
			decisionLabel: "Architecture",
			outcomeLabel: "Outcome",
			moreStackLabel: "Also used",
			walkthroughLabel: "Request architecture notes",
			walkthroughSubjectSuffix: "Architecture Notes",
			publicCodeNote:
				"Public code sample: this bilingual Astro & TypeScript site is open source",
			publicCodeDomain: "github.com/mahdiElmi/mahdi-elmi",
			items: [
				{
					...SHARED_SYSTEM_META.poroshatErp,
					title: "Poroshat Filter Enterprise ERP & Hardware Integration",
					organization: "Poroshat Filter",
					scopeBadge: "Internal system",
					period: "Sep 2024 – Sep 2025",
					ownership: "Full-Stack Developer",
					headline:
						"Backend query overhaul, automated KPI dashboard, and direct ZKTeco terminal sync for a live manufacturing ERP.",
					caseNote: {
						constraint:
							"Sequential MongoDB reads slowed high-traffic ERP routes, Jira/GitHub KPIs were compiled manually, and ZKTeco terminals spoke an undocumented TCP protocol.",
						decision:
							"Parallelized MongoDB aggregations, built an internal tRPC/Bun KPI platform, and reverse-engineered the ZKTeco TCP handshake with Wireshark, C#, and Python for Node.js.",
						outcome:
							"Measured ~40% lower average API latency across Sales, Purchasing, and Production (up to ~90% on slowest multi-join queries), ~90% less manual KPI assembly, and ~35% faster CI deploys after moving to Rsbuild and Blacksmith.",
						evidenceTag: "Internal pre/post comparison · private ERP",
						metrics: [
							{
								value: "~40%",
								primary: true,
								note: "measured · up to ~90% on multi-joins",
								label:
									"Lower average ERP API latency vs. sequential MongoDB reads",
							},
							{
								value: "~90%",
								note: "estimated · tRPC/Bun KPI hub",
								label: "Less weekly manual Jira & GitHub reporting effort",
							},
							{
								value: "~35%",
								note: "measured · Rsbuild + Blacksmith CI",
								label: "Faster CI/CD deploys vs. legacy CRA + GitHub runner",
							},
						],
					},
					highlights: [
						"Architected and rebuilt an internal team performance dashboard aggregating Jira and GitHub data (tRPC, React, Bun, MongoDB), cutting manual reporting effort by ~90%.",
						"Reverse-engineered a ZKTeco biometric attendance terminal's proprietary TCP protocol using Wireshark, C#, and Python to uncover its authentication flow, then shipped the production Node.js service.",
						"Parallelized database queries and restructured MongoDB aggregation pipelines, reducing high-traffic API response times by ~40% on average and up to 90% in worst-case paths.",
						"Led the Create React App to Rsbuild (Rspack) migration, moved GitHub Actions to Blacksmith (~35% faster deploys), and refactored legacy notifications (~80% fewer erroneous alerts).",
					],
				},
				{
					...SHARED_SYSTEM_META.armanSnaker,
					title: "Arman CNC / Snaker & Async Video Pipeline",
					organization: "Contract via Dibino",
					scopeBadge: "Client system",
					period: "2025 – 2026",
					ownership: "Sole architect & developer",
					headline:
						"Replaced manual machinery listing entry with automated multi-site ingestion and duplicate-safe four-channel publishing.",
					caseNote: {
						constraint:
							"Auction listings expired and reappeared while Cloudflare timeouts during WooCommerce publishing created duplicates and manual cleanup.",
						decision:
							"Built scheduled Playwright crawlers with tested lifecycle states, Zod-validated OpenAI extraction with undoable watermark removal, and an async yt-dlp/FFmpeg worker.",
						outcome:
							"Completed row-count-verified SQLite → PostgreSQL/Drizzle migration, moved media from self-hosted MinIO to managed S3, and added live WebSocket/Telegram progress tracking for async FFmpeg jobs on Hetzner.",
						evidenceTag: "Verified production migration",
					},
					highlights: [
						"Built scheduled Playwright multi-site crawlers with pagination, deduplication, concurrency controls, and tested lifecycle logic for sold listings and reappearing auctions.",
						"Engineered schema-driven OpenAI and Zod specification extraction with token tracking, selective field filling, watermark removal with undo, and WooCommerce Cloudflare-timeout duplicate recovery.",
						"Integrated WordPress/WooCommerce, Notion, Telegram, WhatsApp, and a companion async yt-dlp/FFmpeg video transcoding worker with live WebSocket and Telegram progress updates.",
						"Migrated data from SQLite to PostgreSQL/Drizzle with row-count verification, moved object storage from self-hosted MinIO to managed S3, and operated the stack on Hetzner via Docker/Dokploy.",
					],
				},
				{
					...SHARED_SYSTEM_META.dotaHiddenTide,
					title: "Dota Hidden Tide Realtime Game Engine",
					organization: "Independent",
					scopeBadge: "Personal · Private repo",
					period: "Started Jul 2026",
					ownership: "Sole software developer",
					headline:
						"Server-authoritative 18-player social-deduction engine that makes hidden-role leaks structurally impossible.",
					caseNote: {
						constraint:
							"Social-deduction matches break if hidden roles or night actions leak in client payloads or desync across multi-tab reconnects.",
						decision:
							"Isolated versioned reducers in a framework-free package with explicit clock/RNG inputs and allowlisted per-viewer projections in PartyServer Durable Objects.",
						outcome:
							"Full game phases replay deterministically from command logs with seeded RNG/clock injection, safely arbitrating multi-tab reconnects across PartyServer Durable Objects, Convex persistence, and Better Auth.",
						evidenceTag: "Deterministic test suite",
					},
					highlights: [
						"Isolated deterministic game rules, versioned rule definitions, commands, and reducers inside a framework-independent package with explicit clock and RNG inputs.",
						"Enforced allowlisted per-viewer projection schemas on the server so private roles, actions, and faction states cannot leak to clients.",
						"Built PartyServer/Durable Object rooms supporting up to 18 players plus a non-playing coordinator, with multi-tab reconnect control, Convex persistence, and Better Auth.",
					],
				},
				{
					...SHARED_SYSTEM_META.curationLab,
					title: "Curation Lab: Chrome MV3 Extension & AI Reader",
					organization: "Contract via Dibino",
					scopeBadge: "Client tool",
					period: "Shipped 2026",
					ownership: "Sole engineer",
					headline:
						"Unified scattered browser saves and email newsletters into one deduplicated, auto-scored reading queue.",
					caseNote: {
						constraint:
							"Research links lived across browser tabs and newsletters with no shared extraction, deduplication, or relevance triage.",
						decision:
							"Paired a WXT Chrome MV3 extension with IMAP ingestion via Readability/Turndown, feeding a reactive Convex and TanStack Router reader with async OpenRouter scoring.",
						outcome:
							"Consolidates browser saves and email digests into one canonical Markdown archive with URL deduplication, background relevance ranking, and live sync—eliminating tab sprawl and manual newsletter triage.",
						evidenceTag: "Shipped extension & reader",
					},
					highlights: [
						"Solely built a WXT Chrome MV3 extension for one-click page capture with URL normalization and deduplication.",
						"Engineered IMAP email newsletter ingestion converting HTML digests into clean canonical Markdown via Mozilla Readability and Turndown.",
						"Delivered a reactive Convex and TanStack Router reading queue with asynchronous OpenRouter relevance scoring and live sync.",
					],
				},
			],
		},
		servicesSection: {
			marginalia: { num: "03", parallel: "Capabilities" },
			title: "When to bring me in",
			subtitle:
				"Best fit when you need one end-to-end engineer to own architecture, app code, and self-hosted deployment—without splitting across hires.",
			handoffHeading: "Handoff",
			proofHeading: "Shipped example",
			items: [
				{
					index: "01",
					title: "Full-stack web apps & SaaS",
					description:
						"Taking a PRD, Figma spec, or early prototype to a production web platform with typed schemas and billing.",
					handoff: "Typed repo, migrations, Playwright suite & deploy runbook",
					proofProject: "Pilot Trax",
					proofHref: "#pilot-trax",
					deliverables: [
						"Data schemas & auth",
						"Admin & billing flows",
						"Playwright E2E coverage",
					],
				},
				{
					index: "02",
					title: "Native iOS & Android apps",
					description:
						"Shipping a single production Expo client on top of your existing API without hiring two separate mobile teams.",
					handoff: "iOS & Android Expo builds, native auth & release pipeline",
					proofProject: "Brand Center Ecosystem",
					proofHref: "#brand-center",
					deliverables: [
						"Expo iOS & Android releases",
						"Apple & Google Auth",
						"Wallets & push notifications",
					],
				},
				{
					index: "03",
					title: "AI automation & media pipelines",
					description:
						"Replacing manual catalog entry, brittle scrapers, or cloud privacy blockers with local workers and typed extraction.",
					handoff: "Docker workers, Zod schemas & offline QA fixtures",
					proofProject: "Arman CNC / Snaker",
					proofHref: "#arman-snaker",
					secondaryProofProject: "Memory Gallery",
					secondaryProofHref: "#memory-gallery",
					deliverables: [
						"Resilient crawlers & extraction",
						"Local OpenCV & FFmpeg workers",
						"Telegram & WhatsApp bots",
					],
				},
				{
					index: "04",
					title: "Bilingual RTL/LTR & self-hosted ops",
					description:
						"Launching Persian and English web products with native typographic parity, technical SEO, and predictable VPS ops.",
					handoff: "Bilingual build, Cloudflare SEO/DNS & Dokploy setup",
					proofProject: "LimakFix",
					proofHref: "#limak-fix",
					deliverables: [
						"Native RTL/LTR & technical SEO",
						"Multi-domain Cloudflare DNS",
						"Docker & Dokploy VPS ops",
					],
				},
			],
		},
		experienceSection: {
			marginalia: { num: "04", parallel: "Background" },
			title: "Experience",
			subtitle:
				"Full-stack and mobile engineering across product studios, enterprise ERP, and independent client builds.",
			items: [
				{
					role: "Contract Full-Stack & Mobile Engineer",
					company: "Dibino",
					location: "Remote",
					period: "Sep 2025 – Present",
					current: true,
					summary:
						"Primary implementation engineer at a boutique product studio, partnering with leads and QA to ship client mobile apps, internal Elysia/Drizzle workspaces with grammY Telegram bots, AI pipelines, and hardened Docker/Dokploy VPS releases.",
					highlights: [
						"Owned solo end-to-end execution across mobile, web, browser-extension, and AI media engagements.",
						"Dot Accounting & Dot Media: Built typed Elysia + Eden + TanStack Router + Drizzle/PostgreSQL business workspaces with Better Auth, price history, Persian calendar views, and grammY Telegram bots.",
						"AI Publishing & Procurement: Contributed pipeline quality gates to an automated RSS-to-WordPress AI writer and hardened Docker/Deepfy production releases for subsequent client engineering on Poroshat Filter's AI supplier sourcing system.",
					],
				},
				{
					role: "Full-Stack Developer",
					company: "Poroshat Filter",
					location: "Isfahan, Iran",
					period: "Sep 2024 – Sep 2025",
					summary:
						"Full-time engineer across the modern NestJS/React monorepo and legacy Hapi.js ERP serving Sales, Purchasing, and Production teams.",
					highlights: [
						"Led backend latency tuning, internal KPI automation, build modernization, and attendance hardware integration.",
					],
				},
				{
					role: "Freelance Full-Stack Developer",
					company: "Rastak Shipping",
					location: "Remote",
					period: "Spring 2024",
					summary:
						"Independently built and launched a four-language (Persian, English, Arabic, Russian) corporate site and custom MDX CMS with NextAuth admin editing.",
					highlights: [
						"Delivered full RTL/LTR parity, S3 uploads, and cloud deployment on Liara.",
					],
				},
			],
			educationLabel: "Education",
			educationValue:
				"B.A. English–Persian Translation, Islamic Azad University of Isfahan (2019\u2060–\u20602024)",
			languagesLabel: "Languages",
			languagesValue: "Persian (Native) · English (C1)",
		},
		contactSection: {
			marginalia: { num: "05", parallel: "Inquiries" },
			title: "Start a project",
			body: "Available for fixed-scope product builds or embedded contract roles across web, React Native, AI pipelines, and bilingual sites. Send a short note with scope and timeline.",
			logistics: "UTC+3:30 · EU & US morning overlap · replies within 24h",
			emailAction: "Send email",
			copyAction: "Copy email",
			copiedAction: "Copied",
			manualCopyFallback: "Email selected — press Ctrl+C or Cmd+C to copy.",
			resumeHeading: "Resumes",
			resumeEnLabel: "English resume (PDF)",
			resumeFaLabel: "Persian resume (PDF)",
			socialHeading: "Elsewhere",
		},
		footer: {
			copyright: "Mahdi Elmi",
			location: "Isfahan, Iran · Remote worldwide",
		},
	},
	fa: {
		locale: "fa",
		dir: "rtl",
		meta: {
			title: "مهدی علمی | مهندس نرم‌افزار فول‌استک و موبایل",
			description:
				"مهندس نرم‌افزار فول‌استک و موبایل متخصص در توسعه وب‌اپلیکیشن‌ها، اپلیکیشن‌های بومی iOS و Android، سیستم‌های هوش مصنوعی و زیرساخت‌های خودمیزبان.",
			ogLocale: "fa_IR",
			ogImageAlt:
				"مهدی علمی — کارت معرفی پورتفولیوی مهندسی نرم‌افزار فول‌استک و موبایل",
			switchHref: "/",
			switchLabel: "English",
			switchAriaLabel: "تغییر به نسخه انگلیسی",
		},
		brand: {
			name: "مهدی علمی",
			altName: "Mahdi Elmi",
			...SHARED_BRAND,
		},
		nav: {
			ariaLabel: "ناوبری اصلی",
			drawerLabel: "منوی ناوبری",
			skipToContent: "رفتن به محتوای اصلی",
			work: "پروژه‌ها",
			systems: "سیستم‌ها",
			services: "خدمات",
			experience: "سوابق",
			contactCta: "تماس",
			menuLabel: "باز کردن منوی ناوبری",
			closeMenuLabel: "بستن منوی ناوبری",
		},
		hero: {
			location: "مهندس فول‌استک و موبایل · دورکاری",
			availability: "آماده همکاری پروژه‌ای و قراردادی",
			headlineBefore: "محصولات وب\u00A0و\u00A0موبایل؛ ",
			headlineEmphasis: "معماری دقیق",
			headlineAfter: " در\u00A0پشت\u00A0صحنه.",
			subtext:
				"چه از روی مستندات شروع کنم، چه روی کدبیس موجود کار کنم، مسئولیت ساخت، تست و استقرار روی سرور را خودم به عهده می‌گیرم.",
			primaryCta: "شروع همکاری",
			secondaryCta: "رزومه (PDF)",
			secondaryHref: SHARED_BRAND.resumeFaHref,
			colophonLabel: "کارنامه اجرایی",
			colophonDateRange: "۱۴۰۳ تا ۱۴۰۵",
			proofMetrics: [
				{
					value: "iOS & Android",
					label: "اپلیکیشن بومی",
					attribution: "برندسنتر",
					mobileAttribution: "اپلیکیشن موبایل برندسنتر",
					detail: "نسخه اختصاصی Expo: کیف پول، بلیط و OAuth",
					href: "#brand-center",
					valueLtr: true,
				},
				{
					value: "فقط روی سرور",
					label: "بیومتریک چهره",
					attribution: "Memory Gallery",
					mobileAttribution: "بیومتریک سرور اختصاصی",
					detail: "YuNet و SFace محلی · صحنه و صدا با Gemini",
					href: "#memory-gallery",
				},
				{
					value: "حدود ۴۰٪ کاهش",
					label: "تأخیر API",
					attribution: "پروشات فیلتر",
					mobileAttribution: "تأخیر API پروشات",
					detail: "مقایسه داخلی قبل و بعد در مسیرهای ERP",
					href: "#poroshat-erp",
				},
				{
					value: "فارسی / انگلیسی",
					label: "توسعه دوزبانه",
					attribution: "پایلوت‌ترکس و لیماک",
					mobileAttribution: "سایت‌های دوزبانه",
					detail: "کارشناسی مترجمی · طراحی بومی فارسی و انگلیسی",
					href: "#pilot-trax",
					valueBilingual: true,
				},
			],
		},
		workSection: {
			marginalia: { num: "۰۱", parallel: "نمونه‌کارها" },
			title: "پروژه‌های منتخب",
			subtitle:
				"اپلیکیشن‌های موبایل، پلتفرم‌های فول‌استک و سایت‌های دوزبانه از طراحی تا استقرار.",
			visitLabel: "مشاهده نسخه زنده",
			liveShortLabel: "زنده",
			inspectLabel: "بزرگ‌نمایی تصویر",
			expandLabel: "نمایش تمام‌صفحه",
			closeLightboxLabel: "بستن پیش‌نمایش",
			prevFrameLabel: "تصویر قبلی",
			nextFrameLabel: "تصویر بعدی",
			zoomInLabel: "بزرگ‌نمایی ۱۰۰٪",
			zoomOutLabel: "تناسب با صفحه",
			canvasLabel: "بوم نمایش تصویر",
			loadErrorLabel: "بارگذاری تصویر ناموفق بود؛ تصویر قبلی نمایش داده می‌شود.",
			initialLoadErrorLabel: "بارگذاری تصویر با کیفیت کامل ممکن نشد.",
			openDirectLabel: "باز کردن مستقیم تصویر",
			impactLabel: "نتیجه",
			memoryArchitecture: {
				eyebrow: "معماری سیستم · استقرار اختصاصی",
				deploymentTag: "استقرار خودمیزبان روی Dokploy",
				takeaway:
					"آرشیو خانوادگی اختصاصی: ایندکس صحنه و صدا با Gemini، اما بردار چهره هرگز از سرور خارج نمی‌شود",
				parallelGroupLabel: "۰۲ · پردازش موازی",
				stageIngestTitle: "۰۱ · دریافت پایدار رسانه",
				stageIngestSub: "TanStack Start و صف قابل ادامه",
				stageIngestSpecs: [
					"آپلود قطعه‌ای قابل ادامه · فریم FFmpeg و EXIF",
					"حذف تکراری‌ها با هش ادراکی (pHash)",
				],
				stageSemanticTitle: "۰۲ الف · جستجوی صحنه و صدا",
				stageSemanticSub: "جستجوی برداری در Convex",
				stageSemanticSpecs: [
					"فریم‌های صحنه ← بردار معنایی و جستجوی طبیعی با Gemini",
					"صدای ویدیو ← رونویسی گفتار و زیرنویس زمان‌دار",
				],
				stageSemanticBoundary: "API خارجی · Gemini (فقط صحنه و صدا)",
				stageVisionTitle: "۰۲ ب · بینایی ماشین محلی",
				stageVisionBadge: "فقط سرور محلی · بردار چهره روی VPS",
				stageVisionSub: "Python · FastAPI · OpenCV",
				stageVisionSpecs: [
					"تشخیص YuNet و بردار چهره SFace روی سرور",
					"فیلتر کیفیت و کالیبراسیون آفلاین",
				],
				stageOutputTitle: "۰۳ · موتور پیشنهاد آلبوم رویداد",
				stageOutputSpecs: [
					"ترکیب EXIF\u200F، خوشه‌های معنایی و چهره‌های محلی در آلبوم خودکار",
				],
				footerLeft: "بنچمارک آفلاین · خودمیزبان",
				footerRight: "Docker / GHCR",
			},
			items: [
				{
					...SHARED_WORK_META.brandCenter,
					index: "۰۱",
					title: "اکوسیستم برندسنتر",
					role: "توسعه‌دهنده موبایل و فول‌استک · تیم دیبینو",
					status: "تحویل به کارفرما",
					period: "تحویل آذر ۱۴۰۵",
					summary:
						"اپلیکیشن بومی iOS و Android با Expo (نسخه اختصاصی کارفرما) برای کشف رویدادها، هنرمندان، بلیط و کیف پول را همراه با پورتال زنده وب و پنل NestJS/MongoDB توسعه دادم.",
					impact:
						"هر دو نسخه موبایل را با یک کدبیس واحد تحویل دادم، خطای هم‌زمانی آپلود را با عملیات اتمیک رفع کردم و پایپ‌لاین WebP و دستیار هوشمند ورود رویداد با بازبینی انسانی را ساختم.",
					image: SHARED_MEDIA.brandCenterDetail,
					imageWidth: 1152,
					imageHeight: 720,
					imageAlt:
						"صفحات جستجو، فیلترها و علاقه‌مندی‌ها در اپلیکیشن موبایل برندسنتر",
					frames: [
						{
							label: "جستجو",
							src: SHARED_MEDIA.brandCenterDetail,
							width: 1152,
							height: 720,
							mobileSrc: SHARED_MEDIA.brandCenterMobileFocus,
							alt: "صفحات جستجو، فیلترها و علاقه‌مندی‌ها در اپلیکیشن موبایل برندسنتر",
							caption: "فیلتر جستجو · هنرمندان · علاقه‌مندی‌ها",
						},
						{
							label: "صفحه اصلی",
							src: SHARED_MEDIA.brandCenterHome,
							width: 1152,
							height: 720,
							alt: "صفحات ورود و کشف رویداد در اپلیکیشن موبایل برندسنتر",
							caption: "iOS · Android · Expo",
							captionLtr: true,
						},
						{
							label: "پورتال وب",
							src: SHARED_MEDIA.brandCenterWeb,
							width: 1152,
							height: 720,
							alt: "پورتال زنده وب برندسنتر با انتخاب کشور و ناوبری اصلی در bc.dibino.tech",
							caption: "پورتال زنده وب · bc.dibino.tech",
						},
					],
					liveUrl: "https://bc.dibino.tech",
					liveLabel: "پورتال وب · bc.dibino.tech",
					livePrefix: "پورتال وب",
				},
				{
					...SHARED_WORK_META.pilotTrax,
					index: "۰۲",
					title: "پایلوت‌ترکس",
					role: "مهندس اصلی فول‌استک · تیم دیبینو",
					status: "زنده · در حال انتشار",
					period: "۱۴۰۵ · چندفازی",
					summary:
						"نمونه اولیه آزمون را به پلتفرم دوزبانه هوانوردی تبدیل کردم؛ سؤال‌های هر آزمون ثابت می‌مانند و مباحث غلط به تمرین هدفمند برمی‌گردند.",
					impact:
						"چرخه مطالعه دوزبانه را عملیاتی کردم: قفل آزمون و مرور نقاط ضعف، دوره ویدیویی، هواشناسی IRIMO/NOAA و NOTAM\u200F، ابزار E6B و اشتراک با تست Playwright.",
					image: "/projects/pilot-trax-demo-fa.webp",
					imageWidth: 1600,
					imageHeight: 1000,
					imageAlt:
						"شبیه‌ساز آزمون تعاملی پایلوت‌ترکس با ارزیابی لحظه‌ای پاسخ و نمودار پیشرفت ۵۰ درصد",
					frames: [
						{
							label: "شبیه‌ساز آزمون",
							src: "/projects/pilot-trax-demo-fa.webp",
							width: 1600,
							height: 1000,
							mobileSrc: "/projects/pilot-trax-demo-fa-mobile.webp",
							alt: "شبیه‌ساز آزمون تعاملی پایلوت‌ترکس با ارزیابی لحظه‌ای پاسخ و نمودار پیشرفت ۵۰ درصد",
							caption: "آزمون تعاملی · ارزیابی لحظه‌ای",
						},
						{
							label: "نمای اصلی",
							src: "/projects/pilot-trax.webp",
							width: 1440,
							height: 900,
							alt: "صفحه اصلی پلتفرم آزمون هوانوردی پایلوت‌ترکس",
							caption: "نسخه دوزبانه · ساعت UTC",
						},
					],
					liveUrl: "https://pilottrax.net",
					liveLabel: "pilottrax.net",
				},
				{
					...SHARED_WORK_META.limakFix,
					index: "۰۳",
					title: "لیماک",
					role: "طراح و توسعه‌دهنده · مستقل",
					status: "زنده",
					period: "انتشار شهریور ۱۴۰۵",
					summary:
						"سایت دوزبانه مصالح ساختمانی با محاسبه‌گر زنده تا پیمانکاران وزن دقیق چسب و تعداد کیسه هر متراژ را در لحظه حساب کنند.",
					impact:
						"پنج دامنه برند را با ریدایرکت Cloudflare، مسیریابی دوطرفه hreflang و \u2066JSON\u2011LD\u2069 یکپارچه کردم تا نسخه‌های فارسی و انگلیسی بدون تداخل ایندکس شوند.",
					image: "/projects/limak-estimator-fa.webp",
					imageWidth: 1280,
					imageHeight: 800,
					imageAlt:
						"محاسبه‌گر مصرف چسب کاشی لیماک با محاسبه ۲۹۴ کیلوگرم و ۱۵ کیسه برای ۴۲ مترمربع",
					frames: [
						{
							label: "محاسبه‌گر",
							src: "/projects/limak-estimator-fa.webp",
							fullSrc: "/projects/limak-estimator-fa-full.webp",
							width: 1280,
							height: 800,
							fullWidth: 2368,
							fullHeight: 1480,
							mobileSrc: "/projects/limak-estimator-fa-mobile.webp",
							alt: "محاسبه‌گر مصرف چسب کاشی لیماک با محاسبه ۲۹۴ کیلوگرم و ۱۵ کیسه برای ۴۲ مترمربع",
							caption: "۴۲ مترمربع · ۲۹۴ کیلو · ۱۵ کیسه",
						},
						{
							label: "محصولات",
							src: "/projects/limak-fa.webp",
							width: 1440,
							height: 900,
							alt: "وب‌سایت فارسی محصولات چسب کاشی لیماک",
							caption: "Astro دوزبانه · ۵ دامنه",
						},
					],
					liveUrl: "https://limakfix.com/fa/",
					liveLabel: "limakfix.com",
				},
				{
					...SHARED_WORK_META.memoryGallery,
					index: "۰۴",
					title: "آرشیو هوشمند Memory\u00A0Gallery",
					role: "مهندس انحصاری · قراردادی",
					status: "پروژه محرمانه",
					period: "تحویل مهر ۱۴۰۵",
					summary:
						"کارفرما به یک آرشیو خانوادگی عکس و ویدیو با جستجوی سریع نیاز داشت، بدون ارسال بیومتریک چهره به سرویس‌های ابری.",
					impact:
						"مسئولیت کامل از PRD تا استقرار خودمیزبان: تعریف مرز حریم خصوصی، بنچمارک آفلاین دقت بازیابی و انتشار خودکار روی سرور اختصاصی.",
					privateNote: "مخزن اختصاصی کارفرما",
					walkthroughLabel: "درخواست مرور معماری",
					walkthroughSubject: "مرور معماری Memory Gallery",
				},
			],
		},
		systemsSection: {
			marginalia: { num: "۰۲", parallel: "معماری و زیرساخت" },
			title: "سیستم‌ها و مهندسی بک‌اند",
			subtitle:
				"پلتفرم‌های اتوماسیون، مهندسی معکوس سخت‌افزار، موتورهای بلادرنگ و زیرساخت‌های خودمیزبان با تمرکز بر معماری زیربنایی.",
			expandLabel: "جزئیات",
			collapseLabel: "بستن",
			constraintLabel: "چالش",
			decisionLabel: "معماری",
			outcomeLabel: "نتیجه",
			moreStackLabel: "ابزارهای دیگر",
			walkthroughLabel: "درخواست جزئیات معماری",
			walkthroughSubjectSuffix: "جزئیات معماری",
			publicCodeNote:
				"نمونه کد عمومی: سورس کامل همین سایت دوزبانه Astro و TypeScript",
			publicCodeDomain: "github.com/mahdiElmi/mahdi-elmi",
			items: [
				{
					...SHARED_SYSTEM_META.poroshatErp,
					title: "سیستم ERP سازمانی و اتصال سخت‌افزار در پروشات فیلتر",
					organization: "پروشات فیلتر",
					scopeBadge: "سیستم داخلی",
					period: "شهریور ۱۴۰۳ تا شهریور ۱۴۰۴",
					ownership: "توسعه‌دهنده فول‌استک",
					headline:
						"بازنویسی کوئری‌های ERP، داشبورد خودکار KPI و اتصال مستقیم دستگاه حضور و غیاب ZKTeco در محیط عملیاتی.",
					caseNote: {
						constraint:
							"کوئری‌های سنگین MongoDB مسیرهای پرترافیک ERP را کند می‌کردند، گزارش‌گیری Jira و GitHub دستی بود و دستگاه حضور و غیاب ZKTeco پروتکل TCP اختصاصی و بدون مستندات داشت.",
						decision:
							"بازنویسی MongoDB Aggregation با موازی‌سازی کوئری‌ها، ساخت داشبورد عملکرد تیم روی tRPC و Bun و مهندسی معکوس پروتکل ZKTeco با Wireshark\u200F، \u2066C#\u2069 و پایتون برای سرویس Node.js عملیاتی.",
						outcome:
							"حدود ۴۰٪ کاهش میانگین زمان پاسخ مسیرهای فروش، خرید و تولید (تا ۹۰٪ در کندترین کوئری‌ها)، حدود ۹۰٪ کاهش گزارش‌گیری دستی KPI و حدود\u00A0۳۵٪ استقرار سریع‌تر پس از مهاجرت به Rsbuild و Blacksmith.",
						evidenceTag: "مقایسه داخلی قبل و بعد · ERP اختصاصی",
						metrics: [
							{
								value: "حدود ۴۰٪",
								primary: true,
								note: "اندازه‌گیری‌شده · تا ۹۰٪ در کوئری سنگین",
								label: "کاهش میانگین تأخیر API نسبت به کوئری‌های ترتیبی قبلی",
							},
							{
								value: "حدود ۹۰٪",
								note: "برآورد تیمی · داشبورد tRPC و Bun",
								label: "کاهش زمان گزارش‌گیری دستی هفتگی Jira و GitHub",
							},
							{
								value: "حدود ۳۵٪",
								note: "اندازه‌گیری‌شده · Rsbuild و Blacksmith",
								label: "انتشار سریع‌تر نسبت به بیلد قبلی CRA و رانر پیش‌فرض",
							},
						],
					},
					highlights: [
						"طراحی و بازنویسی داشبورد عملکرد تیم با تجمیع داده‌های Jira و GitHub روی tRPC\u200F، React\u200F، Bun و MongoDB با کاهش حدود ۹۰ درصدی گزارش‌گیری دستی.",
						"مهندسی معکوس پروتکل اختصاصی TCP دستگاه حضور و غیاب ZKTeco با Wireshark\u200F، \u2066C#\u2069 و پایتون و پیاده‌سازی سرویس عملیاتی پایدار Node.js برای دریافت خودکار ترددها.",
						"موازی‌سازی کوئری‌ها و بازنویسی MongoDB Aggregation با کاهش میانگین ۴۰ درصدی و تا ۹۰ درصدی زمان پاسخ در کندترین مسیرها.",
						"مهاجرت فرانت‌اند قدیمی از CRA به Rsbuild، انتقال CI به Blacksmith با حدود ۳۵ درصد استقرار سریع‌تر و بازنویسی اعلان‌ها با ۸۰ درصد خطای کمتر.",
					],
				},
				{
					...SHARED_SYSTEM_META.armanSnaker,
					title: "آرمان CNC / پلتفرم Snaker و پایپ‌لاین ویدیو",
					organization: "قراردادی از طریق دیبینو",
					scopeBadge: "سیستم کارفرما",
					period: "۱۴۰۴ تا ۱۴۰۵",
					ownership: "معمار و توسعه‌دهنده انحصاری",
					headline:
						"جایگزینی ثبت دستی آگهی ماشین‌آلات با گردآوری خودکار چندمنبعی و انتشار بدون تکرار در چهار کانال.",
					caseNote: {
						constraint:
							"حراج‌های ماشین‌آلات مدام منقضی یا تکرار می‌شدند و تایم‌اوت کلادفلر هنگام انتشار در WooCommerce باعث ایجاد محصولات تکراری و کار دستی سنگین می‌شد.",
						decision:
							"ساخت خزنده‌های زمان‌بندی‌شده Playwright با چرخه حیات تست‌شده، استخراج اسکیما‌محور OpenAI و Zod با حذف واترمارک قابل بازگشت، و سرویس ویدیوی yt-dlp و FFmpeg با گزارش زنده WebSocket و تلگرام.",
						outcome:
							"مهاجرت کامل از SQLite به PostgreSQL و Drizzle با راستی‌آزمایی تعداد ردیف‌ها، انتقال فایل‌ها از MinIO به S3 و رصد زنده پردازش ویدیو روی WebSocket و تلگرام در سرور Hetzner.",
						evidenceTag: "مهاجرت راستی‌آزمایی‌شده",
					},
					highlights: [
						"ساخت خزنده‌های زمان‌بندی‌شده Playwright با مدیریت صفحه‌بندی، حذف تکراری‌ها، کنترل هم‌زمانی و منطق تست‌شده برای حراج‌های منقضی یا بازگشته.",
						"استخراج ساختاریافته مشخصات فنی با OpenAI و Zod، حذف واترمارک با قابلیت بازگشت و مدیریت تایم‌اوت کلادفلر در WooCommerce بدون ایجاد محصول تکراری.",
						"یکپارچه‌سازی با WordPress و WooCommerce، نوشن، تلگرام و واتساپ همراه با سرویس مجزای پردازش ویدیو با yt-dlp و FFmpeg و گزارش زنده پیشرفت در WebSocket و تلگرام.",
						"مهاجرت کامل دیتابیس از SQLite به PostgreSQL و Drizzle با راستی‌آزمایی ردیف‌ها، انتقال فایل‌ها از MinIO به S3 و راهبری سرویس‌های Docker و Dokploy روی سرور اختصاصی.",
					],
				},
				{
					...SHARED_SYSTEM_META.dotaHiddenTide,
					title: "موتور بازی چندنفره بلادرنگ Dota Hidden Tide",
					organization: "مستقل",
					scopeBadge: "پروژه شخصی · مخزن خصوصی",
					period: "از تیر ۱۴۰۵",
					ownership: "توسعه‌دهنده انحصاری",
					headline:
						"موتور بلادرنگ ۱۸ نفره بازی نقش مخفی با معماری سمت سرور که نشت اطلاعات خصوصی را ساختاری ناممکن می‌کند.",
					caseNote: {
						constraint:
							"در بازی‌های نقش مخفی، کوچک‌ترین نشت وضعیت خصوصی به کلاینت یا ناهماهنگی هنگام اتصال مجدد در چند تب، کل بازی را مخدوش می‌کند.",
						decision:
							"جداسازی موتور قوانین نسخه‌بندی‌شده و ریدیوسرها در پکیج مستقل با ورودی صریح ساعت و تصادفی‌ساز، همراه با اسکیماهای مجاز سمت سرور به ازای هر بازیکن درون اتاق‌های PartyServer.",
						outcome:
							"تمام فازهای بازی با تزریق صریح ساعت و RNG از روی لاگ دستورها به‌صورت قطعی بازپخش می‌شوند؛ با داوری ایمن اتصال مجدد چند تب روی PartyServer\u200F، ذخیره‌سازی Convex و احراز هویت Better Auth.",
						evidenceTag: "تست‌های بازپخش قطعی",
					},
					highlights: [
						"جداسازی کامل موتور قوانین، تعریف نسخه‌بندی‌شده بازی و ریدیوسرها در پکیج مستقل از فریم‌ورک با ورودی‌های صریح ساعت و تصادفی‌ساز.",
						"پیاده‌سازی اسکیماهای مجاز سمت سرور برای هر بازیکن تا نقش‌های مخفی، اکشن‌های خصوصی و وضعیت تیم‌ها هرگز به کلاینت نشت نکنند.",
						"ساخت اتاق‌های بلادرنگ با PartyServer و Durable Objects با پشتیبانی از ۱۸ بازیکن و گرداننده، همراه با مدیریت اتصال مجدد در چند تب روی Convex و Better Auth در ساختار یکپارچه.",
					],
				},
				{
					...SHARED_SYSTEM_META.curationLab,
					title: "افزونه کروم MV3 و وب‌خوان هوشمند Curation Lab",
					organization: "قراردادی از طریق دیبینو",
					scopeBadge: "ابزار کارفرما",
					period: "تحویل ۱۴۰۵",
					ownership: "توسعه‌دهنده انحصاری",
					headline:
						"تجمیع مقالات ذخیره‌شده مرورگر و خبرنامه‌های ایمیلی در یک صف مطالعه بدون تکرار با امتیازدهی خودکار.",
					caseNote: {
						constraint:
							"لینک‌های پژوهشی در تب‌های مرورگر و خبرنامه‌های ایمیلی پراکنده می‌شدند، بدون استخراج تمیز متن، حذف تکراری یا اولویت‌بندی خودکار.",
						decision:
							"ترکیب افزونه کروم WXT MV3 با پایپ‌لاین دریافت IMAP روی Mozilla Readability و Turndown\u200F، متصل به بک‌اند واکنش‌گرای Convex\u200F، وب‌خوان TanStack Router و امتیازدهی غیرهمزمان OpenRouter.",
						outcome:
							"لینک‌های مرورگر و خبرنامه‌های ایمیلی را در یک آرشیو واحد Markdown با حذف خودکار موارد تکراری، امتیازدهی اولویت در پس‌زمینه و همگام‌سازی لحظه‌ای متمرکز می‌کند و مرتب‌سازی دستی را حذف می‌کند.",
						evidenceTag: "افزونه و وب‌خوان عملیاتی",
					},
					highlights: [
						"ساخت کامل افزونه کروم MV3 با WXT برای ذخیره تک‌کلیکی صفحات همراه با نرمال‌سازی و حذف لینک‌های تکراری.",
						"طراحی پایپ‌لاین دریافت ایمیل‌های IMAP و تبدیل خبرنامه‌ها به متن استاندارد Markdown با Mozilla Readability و Turndown.",
						"تحویل صف مطالعه لحظه‌ای با Convex و TanStack Router همراه با امتیازدهی اولویت در پس‌زمینه روی OpenRouter.",
					],
				},
			],
		},
		servicesSection: {
			marginalia: { num: "۰۳", parallel: "حوزه همکاری" },
			title: "چه زمانی می‌توانم کمک کنم؟",
			subtitle:
				"بهترین انتخاب وقتی است که یک مهندس تمام‌مسیر می‌خواهید که معماری، پیاده‌سازی و استقرار روی سرور را یکجا پیش ببرد.",
			handoffHeading: "تحویل نهایی",
			proofHeading: "نمونه اجراشده",
			items: [
				{
					index: "۰۱",
					title: "وب‌اپلیکیشن‌های فول‌استک و SaaS",
					description:
						"تبدیل PRD\u200F، طرح فیگما یا نمونه اولیه به وب‌اپلیکیشن عملیاتی با مدل داده پایدار و پرداخت.",
					handoff: "کدبیس تایپ‌شده، مایگریشن، تست Playwright و راهنمای استقرار",
					proofProject: "پایلوت‌ترکس",
					proofHref: "#pilot-trax",
					deliverables: [
						"معماری داده و احراز هویت",
						"پنل مدیریت و اشتراک",
						"تست سرتاسری Playwright",
					],
				},
				{
					index: "۰۲",
					title: "اپلیکیشن موبایل iOS و Android",
					description:
						"ساخت اپلیکیشن تولیدی واحد با Expo روی API موجود، بدون نیاز به دو تیم بومی مجزا.",
					handoff:
						"بیلد iOS و Android با Expo\u200F، ورود بومی و پایپ‌لاین انتشار",
					proofProject: "اکوسیستم برندسنتر",
					proofHref: "#brand-center",
					deliverables: [
						"انتشار iOS و Android با Expo",
						"ورود اپل و گوگل",
						"کیف پول و اعلان‌های هوشمند",
					],
				},
				{
					index: "۰۳",
					title: "اتوماسیون، هوش مصنوعی و پردازش رسانه",
					description:
						"جایگزینی ورود دستی داده، اسکریپت‌های شکننده یا محدودیت حریم خصوصی ابر با سرویس‌های محلی و استخراج تایپ‌شده.",
					handoff: "سرویس‌های Docker\u200F، اسکیمای Zod و بنچمارک آفلاین",
					proofProject: "آرمان CNC\u200F / Snaker",
					proofHref: "#arman-snaker",
					secondaryProofProject: "Memory Gallery",
					secondaryProofHref: "#memory-gallery",
					deliverables: [
						"خزش و استخراج ساختاری",
						"سرویس محلی OpenCV و FFmpeg",
						"ربات‌های تلگرام و واتساپ",
					],
				},
				{
					index: "۰۴",
					title: "دوزبانه RTL/LTR و زیرساخت خودمیزبان",
					description:
						"راه‌اندازی محصولات فارسی و انگلیسی با برابری تایپوگرافی، سئوی فنی و استقرار پایدار VPS.",
					handoff: "سایت دوزبانه، سئو/DNS کلادفلر و استقرار Dokploy",
					proofProject: "لیماک",
					proofHref: "#limak-fix",
					deliverables: [
						"پشتیبانی بومی RTL/LTR و سئو",
						"مدیریت دامنه و DNS کلادفلر",
						"استقرار Docker و Dokploy",
					],
				},
			],
		},
		experienceSection: {
			marginalia: { num: "۰۴", parallel: "مسیر حرفه‌ای" },
			title: "سوابق کاری",
			subtitle:
				"تجربه مهندسی فول‌استک و موبایل در استودیوی محصول، سیستم‌های ERP سازمانی و پروژه‌های مستقل.",
			items: [
				{
					role: "مهندس فول‌استک و موبایل (قراردادی)",
					company: "تیم دیبینو",
					location: "دورکاری",
					period: "مهر ۱۴۰۴ تا اکنون",
					current: true,
					summary:
						"مهندس اصلی پیاده‌سازی در تیم پروژه‌محور؛ تحویل اپ‌های موبایل، پنل‌های داخلی Elysia/Drizzle با ربات تلگرام grammY\u200F، پایپ‌لاین‌های هوش مصنوعی و استقرار کانتینری Docker و Dokploy.",
					highlights: [
						"تحویل کامل پروژه‌های موبایل، وب، افزونه مرورگر و رسانه هوشمند روی سرور مشتریان.",
						"پنل‌های Dot Accounting و Dot Media: پیاده‌سازی سرویس‌های Elysia و Eden با TanStack Router و Drizzle روی PostgreSQL به همراه Better Auth، تقویم رویدادهای فارسی و ربات تلگرام مبتنی بر grammY در نسخه عملیاتی.",
						"اتوماسیون محتوا و تدارکات: توسعه دروازه کیفیت در پایپ‌لاین انتشار RSS به وردپرس و آماده‌سازی استقرار Docker و Deepfy در همکاری بعدی برای دستیار هوشمند تأمین خارجی پروشات فیلتر.",
					],
				},
				{
					role: "توسعه‌دهنده فول‌استک",
					company: "پروشات فیلتر",
					location: "اصفهان",
					period: "شهریور ۱۴۰۳ تا شهریور ۱۴۰۴",
					summary:
						"توسعه‌دهنده تمام‌وقت روی مونو‌ریپوی NestJS/React و سیستم قدیمی Hapi.js در واحدهای فروش، خرید و تولید.",
					highlights: [
						"بهینه‌سازی عملکرد بک‌اند، اتوماسیون KPI، نوسازی بیلد و اتصال سخت‌افزار حضور و غیاب.",
					],
				},
				{
					role: "توسعه‌دهنده فول‌استک (مستقل)",
					company: "کشتیرانی رستاک",
					location: "دورکاری",
					period: "بهار ۱۴۰۳",
					summary:
						"طراحی و استقرار مستقل وب‌سایت شرکتی چهارزبانه (فارسی، انگلیسی، عربی و روسی) با سیستم مدیریت محتوای MDX و پنل ادمین NextAuth.",
					highlights: [
						"پیاده‌سازی کامل RTL/LTR، ذخیره‌سازی S3 و استقرار روی ابر لیارا.",
					],
				},
			],
			educationLabel: "تحصیلات",
			educationValue:
				"کارشناسی مترجمی زبان انگلیسی، دانشگاه آزاد اسلامی واحد اصفهان (۱۳۹۸ تا ۱۴۰۳)",
			languagesLabel: "زبان‌ها",
			languagesValue: "فارسی (بومی) · انگلیسی، سطح\u00A0\u2066C1\u2069",
		},
		contactSection: {
			marginalia: { num: "۰۵", parallel: "ارتباط و رزومه" },
			title: "شروع همکاری",
			body: "آماده همکاری در قالب پروژه با محدوده مشخص یا قرارداد مداوم برای ساخت وب‌اپلیکیشن، اپلیکیشن موبایل، پایپ‌لاین هوش مصنوعی و سایت دوزبانه. خلاصه پروژه و زمان‌بندی را برایم ایمیل کنید.",
			logistics:
				"\u2066UTC+3:30\u2069 · هم‌پوشانی زمانی با اروپا و آمریکا · پاسخ معمولاً ظرف ۲۴\u00A0ساعت",
			emailAction: "ارسال ایمیل",
			copyAction: "کپی ایمیل",
			copiedAction: "کپی شد",
			manualCopyFallback:
				"ایمیل انتخاب شد؛ برای کپی کردن کلید Ctrl+C یا Cmd+C را بزنید.",
			resumeHeading: "رزومه‌ها",
			resumeEnLabel: "رزومه انگلیسی (PDF)",
			resumeFaLabel: "رزومه فارسی (PDF)",
			socialHeading: "شبکه‌ها",
		},
		footer: {
			copyright: "مهدی علمی",
			location: "اصفهان · همکاری دورکاری در ایران و خارج از کشور",
		},
	},
};
