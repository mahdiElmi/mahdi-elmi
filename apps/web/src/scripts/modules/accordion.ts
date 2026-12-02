/** W3C APG progressive-enhancement Systems accordion with hidden="until-found", Cmd+F beforematch, and resize-safe state. */
export function initSystemsAccordion(prefersReducedMotion: () => boolean) {
	const sysTimers = new WeakMap<HTMLElement, number>();

	const setSysItemOpen = (
		item: HTMLElement,
		open: boolean,
		instant = false,
	) => {
		const btn = item.querySelector<HTMLButtonElement>("[data-sys-trigger]");
		const panelId = btn?.getAttribute("aria-controls");
		const panel = panelId ? document.getElementById(panelId) : null;
		const prevTimer = sysTimers.get(item);
		if (prevTimer) window.clearTimeout(prevTimer);

		btn?.setAttribute("aria-expanded", open ? "true" : "false");
		const cueOpen = btn?.querySelector<HTMLElement>("[data-sys-cue-open]");
		const cueClose = btn?.querySelector<HTMLElement>("[data-sys-cue-close]");
		if (cueOpen) {
			if (open) cueOpen.setAttribute("aria-hidden", "true");
			else cueOpen.removeAttribute("aria-hidden");
		}
		if (cueClose) {
			if (open) cueClose.removeAttribute("aria-hidden");
			else cueClose.setAttribute("aria-hidden", "true");
		}
		if (open) {
			panel?.removeAttribute("hidden");
			if (instant || prefersReducedMotion()) {
				item.setAttribute("data-open", "true");
			} else {
				if (panel instanceof HTMLElement) void panel.offsetHeight;
				item.setAttribute("data-open", "true");
			}
		} else {
			item.setAttribute("data-open", "false");
			if (panel) {
				if (instant || prefersReducedMotion()) {
					panel.setAttribute("hidden", "until-found");
				} else {
					const t = window.setTimeout(() => {
						if (item.getAttribute("data-open") === "false") {
							panel.setAttribute("hidden", "until-found");
						}
					}, 230);
					sysTimers.set(item, t);
				}
			}
		}
	};

	const sysItems = Array.from(
		document.querySelectorAll<HTMLElement>(".sys-item"),
	);
	const initialHashId = window.location.hash.replace(/^#/, "");
	let initialTarget: HTMLElement | null = null;
	for (const item of sysItems) {
		const pillPlaceholder = item.querySelector<HTMLElement>(
			"[data-sys-toggle-pill]",
		);
		let btn = item.querySelector<HTMLButtonElement>("[data-sys-trigger]");
		if (pillPlaceholder && !btn) {
			const panelId = pillPlaceholder.getAttribute("data-panel-id") || "";
			btn = document.createElement("button");
			btn.type = "button";
			btn.className = `${pillPlaceholder.className} cursor-pointer`;
			btn.setAttribute("data-sys-trigger", "");
			btn.setAttribute("data-sys-toggle-pill", "");
			if (panelId) btn.setAttribute("aria-controls", panelId);
			btn.setAttribute("aria-expanded", "true");
			while (pillPlaceholder.firstChild) {
				btn.appendChild(pillPlaceholder.firstChild);
			}
			pillPlaceholder.replaceWith(btn);
		}
		const isHashTarget = item.id === initialHashId;
		if (isHashTarget) {
			initialTarget = item;
			item.setAttribute("data-user-toggled", "true");
		}
		const shouldOpen =
			item.getAttribute("data-default-open") === "true" || isHashTarget;
		setSysItemOpen(item, shouldOpen, true);
		const panelId = btn?.getAttribute("aria-controls");
		const panel = panelId ? document.getElementById(panelId) : null;
		panel?.addEventListener("beforematch", () => {
			item.setAttribute("data-user-toggled", "true");
			setSysItemOpen(item, true, true);
		});
		const toggleItem = () => {
			item.setAttribute("data-user-toggled", "true");
			setSysItemOpen(item, item.getAttribute("data-open") !== "true");
		};
		btn?.addEventListener("click", toggleItem);
		const cardHeader = item.querySelector<HTMLElement>("[data-sys-header]");
		cardHeader?.addEventListener("click", (event) => {
			if (!(event.target instanceof Element)) return;
			if (event.target.closest("button, a")) return;
			if (window.getSelection()?.toString()) return;
			toggleItem();
			if (event.detail === 0) btn?.focus({ preventScroll: true });
		});
	}

	// Keep deep-linked Systems anchors aligned to scroll-padding-top after initial load & webfont swap
	if (initialTarget) {
		const targetEl = initialTarget;
		let userInteracted = false;
		const markInteracted = () => {
			userInteracted = true;
		};
		window.addEventListener("wheel", markInteracted, {
			once: true,
			passive: true,
		});
		window.addEventListener("touchstart", markInteracted, {
			once: true,
			passive: true,
		});
		window.addEventListener("keydown", markInteracted, { once: true });
		const settleTarget = () => {
			const align = () => {
				if (userInteracted) return;
				const padTop =
					Number.parseFloat(
						getComputedStyle(document.documentElement).scrollPaddingTop,
					) || 88;
				const rectTop = targetEl.getBoundingClientRect().top;
				if (Math.abs(rectTop - padTop) > 24) {
					const dest = Math.max(
						0,
						Math.round(rectTop + window.scrollY - padTop),
					);
					window.scrollTo({ top: dest, behavior: "instant" });
				}
			};
			if (document.fonts?.ready) {
				document.fonts.ready.then(() => window.requestAnimationFrame(align));
			} else {
				window.requestAnimationFrame(align);
			}
		};
		if (document.readyState === "complete") {
			settleTarget();
		} else {
			window.addEventListener("load", settleTarget, { once: true });
		}
	}

	const openTargetedSysById = (targetId: string, instant = false) => {
		if (!targetId) return;
		const target = document.getElementById(targetId);
		if (
			target instanceof HTMLElement &&
			target.classList.contains("sys-item")
		) {
			target.setAttribute("data-user-toggled", "true");
			setSysItemOpen(target, true, instant);
		}
	};

	const openTargetedSysFromHash = () =>
		openTargetedSysById(window.location.hash.replace(/^#/, ""));
	window.addEventListener("hashchange", openTargetedSysFromHash);
	document.addEventListener("click", (event) => {
		const anchor =
			event.target instanceof Element
				? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
				: null;
		if (!anchor) return;
		const id = (anchor.getAttribute("href") || "").replace(/^#/, "");
		openTargetedSysById(id);
	});

	return openTargetedSysById;
}
