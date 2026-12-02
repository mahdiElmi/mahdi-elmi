import { initSystemsAccordion } from "./modules/accordion";
import { initCopyEmail } from "./modules/copy-email";
import { initMobileDrawer } from "./modules/drawer";
import { initFrameSwitchers } from "./modules/frame-switcher";
import { initLightbox } from "./modules/lightbox";
import { initScrollReveal } from "./modules/reveal";
import { createScrollLock } from "./modules/scroll-lock";
import { initScrollSpy } from "./modules/scroll-spy";

const initPortfolio = () => {
	const root = document.documentElement;
	const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
	const prefersReducedMotion = () => motionMq.matches;
	const pageIsRtl = root.dir === "rtl";
	const scrollLock = createScrollLock();

	let revealAll = () => {};
	try {
		revealAll = initScrollReveal(motionMq);
	} catch {
		root.classList.remove("has-reveal");
	}

	let syncHash = (_targetId: string) => {};
	try {
		syncHash = initScrollSpy(scrollLock);
	} catch {
		// Native anchor navigation remains active
	}

	try {
		initFrameSwitchers(prefersReducedMotion, pageIsRtl);
		initLightbox(scrollLock, prefersReducedMotion, pageIsRtl);
		root.classList.add("gallery-ready");
	} catch {
		// Preserve direct full-resolution image links and no-JS gallery list
	}

	let openTargetedSysById = (_id: string, _instant?: boolean) => {};
	try {
		openTargetedSysById = initSystemsAccordion(prefersReducedMotion);
		root.classList.remove("js-collapse-init");
		document.getElementById("boot-hash-open")?.remove();
		root.classList.add("sys-ready");
	} catch {
		root.classList.remove("js-collapse-init");
		document.getElementById("boot-hash-open")?.remove();
		for (const item of document.querySelectorAll<HTMLElement>(".sys-item")) {
			item.setAttribute("data-open", "true");
			item.querySelector(".sys-panel")?.removeAttribute("hidden");
		}
	}

	try {
		initCopyEmail();
		root.classList.add("copy-ready");
	} catch {
		// Selectable visible email address remains available
	}

	try {
		if (
			initMobileDrawer(
				scrollLock,
				prefersReducedMotion,
				openTargetedSysById,
				revealAll,
				syncHash,
			)
		) {
			root.classList.add("nav-ready");
		}
	} catch {
		// In-flow #mobile-fallback-nav anchor remains active
	}

	root.classList.remove("js-boot");
	root.classList.add("ui-ready");
};

initPortfolio();
