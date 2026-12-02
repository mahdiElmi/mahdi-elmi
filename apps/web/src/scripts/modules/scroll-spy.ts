import type { ScrollLockController } from "./scroll-lock";

/** Deterministic section scroll-spy + tie-safe deep-anchor language switcher. */
export function initScrollSpy(scrollLock: ScrollLockController) {
	const sections = Array.from(
		document.querySelectorAll<HTMLElement>("main section[id]"),
	);
	const deepAnchors = Array.from(
		document.querySelectorAll<HTMLElement>(
			"main section[id], main article[id]",
		),
	);
	const navLinks = Array.from(
		document.querySelectorAll<HTMLElement>("[data-nav-link]"),
	);
	const langSwitches = Array.from(
		document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]"),
	);

	if (!sections.length || !navLinks.length) return (_targetId: string) => {};

	let currentSectionId = "";
	let currentLangAnchorId = "";
	let lastPreferredArticleId = window.location.hash.replace(/^#/, "");
	let rafId = 0;

	const setCurrentNav = (nextSectionId: string) => {
		if (nextSectionId === currentSectionId) return;
		currentSectionId = nextSectionId;
		for (const link of navLinks) {
			if (
				nextSectionId &&
				link.getAttribute("data-nav-link") === nextSectionId
			) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		}
	};

	const setCurrentLangAnchor = (nextAnchorId: string) => {
		if (nextAnchorId === currentLangAnchorId) return;
		currentLangAnchorId = nextAnchorId;
		for (const sw of langSwitches) {
			const baseHref = sw.getAttribute("data-base-href") || "/";
			sw.setAttribute(
				"href",
				nextAnchorId ? `${baseHref}#${nextAnchorId}` : baseHref,
			);
		}
	};

	const updateScrollSpy = () => {
		rafId = 0;
		if (scrollLock.isLocked()) return;
		const firstSec = sections[0];
		const docEl = document.documentElement;
		const atBottom =
			window.innerHeight + window.scrollY >= docEl.scrollHeight - 48;

		if (atBottom) {
			const lastId = sections[sections.length - 1]?.id ?? "";
			setCurrentNav(lastId);
			setCurrentLangAnchor(lastId);
			return;
		}

		if (firstSec && firstSec.getBoundingClientRect().top > 160) {
			setCurrentNav("");
			setCurrentLangAnchor("");
			return;
		}

		let activeSec = "";
		for (const sec of sections) {
			if (sec.getBoundingClientRect().top <= 160) {
				activeSec = sec.id;
			}
		}
		setCurrentNav(activeSec);

		let bestTop = Number.NEGATIVE_INFINITY;
		let rowWinners: HTMLElement[] = [];
		for (const anchor of deepAnchors) {
			const top = anchor.getBoundingClientRect().top;
			if (top <= 160) {
				if (top > bestTop + 24) {
					bestTop = top;
					rowWinners = [anchor];
				} else if (Math.abs(top - bestTop) <= 24) {
					rowWinners.push(anchor);
				}
			}
		}

		let activeDeep = activeSec;
		if (rowWinners.length === 1) {
			activeDeep = rowWinners[0].id;
		} else if (rowWinners.length > 1) {
			const hashId = window.location.hash.replace(/^#/, "");
			const preferred =
				rowWinners.find((el) => el.id === lastPreferredArticleId) ??
				rowWinners.find((el) => el.id === hashId);
			activeDeep = preferred ? preferred.id : activeSec;
		}
		setCurrentLangAnchor(activeDeep);
	};

	const scheduleUpdate = () => {
		if (!rafId) rafId = window.requestAnimationFrame(updateScrollSpy);
	};

	const trackArticlePreference = (target: EventTarget | null) => {
		if (!(target instanceof Element)) return;
		const article = target.closest<HTMLElement>("main article[id]");
		if (article?.id) {
			lastPreferredArticleId = article.id;
			scheduleUpdate();
		}
	};

	document.addEventListener(
		"pointerdown",
		(event) => trackArticlePreference(event.target),
		{
			passive: true,
		},
	);
	document.addEventListener("focusin", (event) =>
		trackArticlePreference(event.target),
	);
	const syncHash = (targetId: string) => {
		if (targetId) lastPreferredArticleId = targetId;
		scheduleUpdate();
	};

	window.addEventListener("hashchange", () => {
		syncHash(window.location.hash.replace(/^#/, ""));
	});
	window.addEventListener("scroll", scheduleUpdate, { passive: true });
	window.addEventListener("resize", scheduleUpdate, { passive: true });
	updateScrollSpy();
	return syncHash;
}
