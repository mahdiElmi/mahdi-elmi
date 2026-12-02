import type { ScrollLockController } from "./scroll-lock";

/** Strict modal mobile drawer: close inside dialog, inert background (including .skip-link), and destination focus handoff. */
export function initMobileDrawer(
	scrollLock: ScrollLockController,
	prefersReducedMotion: () => boolean,
	openTargetedSysById: (id: string, instant?: boolean) => void,
	revealAll: () => void,
	syncHash: (targetId: string) => void,
) {
	const desktopMq = window.matchMedia("(min-width: 768px)");
	const menuToggle =
		document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
	const mobileDrawer = document.querySelector<HTMLElement>(
		"[data-mobile-drawer]",
	);
	const drawerClose = document.querySelector<HTMLButtonElement>(
		"[data-drawer-close]",
	);
	const drawerHome =
		document.querySelector<HTMLAnchorElement>("[data-drawer-home]");
	const backdrop = document.querySelector<HTMLElement>(
		"[data-drawer-backdrop]",
	);
	const backgroundLandmarks = [
		document.querySelector(".skip-link"),
		document.querySelector("header"),
		document.querySelector("main"),
		document.querySelector("footer"),
	].filter((el): el is HTMLElement => el instanceof HTMLElement);

	if (!menuToggle || !mobileDrawer || !backdrop) return false;

	const getFocusable = () =>
		Array.from(
			mobileDrawer.querySelectorAll<HTMLElement>(
				"a[href], button:not([disabled])",
			),
		);

	const setDrawerState = (open: boolean, restoreFocus = false) => {
		const wasOpen = mobileDrawer.getAttribute("data-open") === "true";
		mobileDrawer.setAttribute("data-open", open ? "true" : "false");
		backdrop.setAttribute("data-open", open ? "true" : "false");
		menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
		if (open) {
			mobileDrawer.removeAttribute("inert");
			for (const el of backgroundLandmarks) el.setAttribute("inert", "");
			if (!wasOpen) scrollLock.lock();
		} else {
			mobileDrawer.setAttribute("inert", "");
			for (const el of backgroundLandmarks) el.removeAttribute("inert");
			if (wasOpen) scrollLock.unlock(true);
		}
		if (open) {
			const initialFocus =
				drawerClose ??
				mobileDrawer.querySelector<HTMLElement>(".drawer-link, a, button");
			initialFocus?.focus({ preventScroll: true });
		} else if (restoreFocus) {
			menuToggle.focus({ preventScroll: true });
		}
	};

	menuToggle.addEventListener("click", () => {
		const isOpen = mobileDrawer.getAttribute("data-open") === "true";
		setDrawerState(!isOpen, isOpen);
	});

	drawerClose?.addEventListener("click", () => setDrawerState(false, true));
	drawerHome?.addEventListener("click", () => setDrawerState(false, false));
	backdrop.addEventListener("click", () => setDrawerState(false, true));

	// Race-free iOS Safari hash navigation: unlock fixed body first, flush reveals, move focus, then scroll
	for (const link of mobileDrawer.querySelectorAll<HTMLAnchorElement>(
		'a[href^="#"]',
	)) {
		link.addEventListener("click", (event) => {
			const href = link.getAttribute("href") || "";
			const targetId = href.replace(/^#/, "");
			const targetEl = targetId ? document.getElementById(targetId) : null;
			if (!targetEl) {
				setDrawerState(false, false);
				return;
			}
			event.preventDefault();
			setDrawerState(false, false);
			revealAll();
			openTargetedSysById(targetId, true);
			if (window.location.hash !== href) {
				history.pushState(null, "", href);
			}
			syncHash(targetId);
			const focusTarget =
				targetEl.querySelector<HTMLElement>("h2, h1, h3") ?? targetEl;
			if (!focusTarget.hasAttribute("tabindex")) {
				focusTarget.setAttribute("tabindex", "-1");
			}
			if (event.detail > 0) {
				focusTarget.classList.add("outline-none");
				focusTarget.addEventListener(
					"blur",
					() => focusTarget.classList.remove("outline-none"),
					{ once: true },
				);
			}
			focusTarget.focus({ preventScroll: true });
			window.requestAnimationFrame(() => {
				targetEl.scrollIntoView({
					behavior: prefersReducedMotion() ? "auto" : "smooth",
					block: "start",
				});
				syncHash(targetId);
			});
		});
	}

	desktopMq.addEventListener("change", (ev) => {
		if (ev.matches && mobileDrawer.getAttribute("data-open") === "true") {
			setDrawerState(false, false);
		}
	});

	document.addEventListener("keydown", (event) => {
		if (mobileDrawer.getAttribute("data-open") !== "true") return;
		if (event.key === "Escape") {
			setDrawerState(false, true);
			return;
		}
		if (event.key === "Tab") {
			const focusables = getFocusable();
			if (!focusables.length) return;
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}
	});

	return true;
}
