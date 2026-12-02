/** Atomic project frame switcher with intent preloading and synced mobile <source> + caption tooltip. */
export function initFrameSwitchers(
	prefersReducedMotion: () => boolean,
	pageIsRtl: boolean,
) {
	const mobileMq = window.matchMedia("(max-width: 639px)");

	for (const switcher of document.querySelectorAll<HTMLElement>(
		"[data-frame-switcher]",
	)) {
		const img = switcher.querySelector<HTMLImageElement>("[data-frame-img]");
		const mobileSource = switcher.querySelector<HTMLSourceElement>(
			"[data-frame-mobile-source]",
		);
		const captionWrap = switcher.querySelector<HTMLElement>(
			"[data-frame-caption-wrap]",
		);
		const captionText = switcher.querySelector<HTMLElement>(
			"[data-frame-caption-text]",
		);
		const tabs = Array.from(
			switcher.querySelectorAll<HTMLButtonElement>("[data-frame-tab]"),
		);
		if (!img || !tabs.length) continue;

		let preloaded = false;
		const warmAlternateFrames = () => {
			if (preloaded) return;
			preloaded = true;
			const activeSrc =
				mobileSource && mobileMq.matches
					? mobileSource.getAttribute("srcset")
					: img.getAttribute("src");
			for (const tab of tabs) {
				const preloadSrc =
					mobileSource && mobileMq.matches
						? tab.getAttribute("data-mobile-src") ||
							tab.getAttribute("data-src")
						: tab.getAttribute("data-src");
				if (preloadSrc && preloadSrc !== activeSrc) {
					const pre = new Image();
					pre.src = preloadSrc;
				}
			}
		};
		switcher.addEventListener("pointerenter", warmAlternateFrames, {
			once: true,
		});
		switcher.addEventListener("focusin", warmAlternateFrames, { once: true });

		const applyCaptionDOM = (tab: HTMLButtonElement, silent: boolean) => {
			const nextCaption = tab.getAttribute("data-caption");
			const nextCaptionLtr = tab.getAttribute("data-caption-ltr") === "true";
			if (captionWrap && silent) {
				captionWrap.setAttribute("aria-live", "off");
			}
			if (captionText && nextCaption) {
				captionText.textContent = nextCaption;
				captionText.setAttribute(
					"dir",
					nextCaptionLtr ? "ltr" : pageIsRtl ? "rtl" : "ltr",
				);
			}
			if (captionWrap) {
				const usePersianCaptionStyle = pageIsRtl && !nextCaptionLtr;
				captionWrap.removeAttribute("data-error");
				captionWrap.classList.toggle("font-mono", !usePersianCaptionStyle);
				if (nextCaption) captionWrap.title = nextCaption;
				if (silent) {
					window.requestAnimationFrame(() =>
						captionWrap.setAttribute("aria-live", "polite"),
					);
				}
			}
		};

		const applyTabDOM = (tab: HTMLButtonElement, silent: boolean) => {
			const nextSrc = tab.getAttribute("data-src");
			const nextFullSrc = tab.getAttribute("data-full-src") || nextSrc;
			const nextMobileSrc = tab.getAttribute("data-mobile-src") || nextSrc;
			const nextAlt = tab.getAttribute("data-alt");
			if (!nextSrc) return;

			if (mobileSource && nextMobileSrc) {
				mobileSource.setAttribute("srcset", nextMobileSrc);
			}
			img.setAttribute("src", nextSrc);
			const nextW = tab.getAttribute("data-width");
			const nextH = tab.getAttribute("data-height");
			if (nextW) img.setAttribute("width", nextW);
			if (nextH) img.setAttribute("height", nextH);
			if (nextAlt) img.setAttribute("alt", nextAlt);
			const triggerEl = switcher.querySelector<HTMLElement>(
				"[data-lightbox-trigger]",
			);
			if (triggerEl instanceof HTMLAnchorElement && nextFullSrc) {
				triggerEl.setAttribute("href", nextFullSrc);
			} else if (triggerEl && nextFullSrc) {
				triggerEl.setAttribute("data-lb-href", nextFullSrc);
			}
			applyCaptionDOM(tab, silent);
			for (const t of tabs) t.setAttribute("aria-pressed", "false");
			tab.setAttribute("aria-pressed", "true");
		};

		let requestToken = 0;
		switcher.addEventListener("frame-sync", (event) => {
			const idx = (event as CustomEvent<{ index: number }>).detail?.index;
			const tab = typeof idx === "number" ? tabs[idx] : undefined;
			if (!tab || tab.getAttribute("aria-pressed") === "true") return;
			requestToken++;
			switcher.removeAttribute("aria-busy");
			img.setAttribute("data-fading", "false");
			applyTabDOM(tab, true);
		});

		for (const tab of tabs) {
			tab.addEventListener("click", () => {
				if (tab.getAttribute("aria-pressed") === "true") return;
				const nextSrc = tab.getAttribute("data-src");
				const nextMobileSrc = tab.getAttribute("data-mobile-src") || nextSrc;
				if (!nextSrc) return;

				const token = ++requestToken;
				switcher.setAttribute("aria-busy", "true");
				if (!prefersReducedMotion()) img.setAttribute("data-fading", "true");

				const loadTarget =
					mobileSource && mobileMq.matches && nextMobileSrc
						? nextMobileSrc
						: nextSrc;
				const loader = new Image();
				loader.src = loadTarget;

				const commitFrame = () => {
					if (token !== requestToken) return;
					switcher.removeAttribute("aria-busy");
					applyTabDOM(tab, false);
					if (prefersReducedMotion()) {
						img.setAttribute("data-fading", "false");
					} else {
						window.requestAnimationFrame(() => {
							if (token === requestToken)
								img.setAttribute("data-fading", "false");
						});
					}
				};

				const abortFrame = () => {
					if (token !== requestToken) return;
					switcher.removeAttribute("aria-busy");
					img.setAttribute("data-fading", "false");
					const loadError = switcher.getAttribute("data-load-error");
					if (captionText && loadError) {
						const activeTab = tabs.find(
							(t) => t.getAttribute("aria-pressed") === "true",
						);
						const restoreCaption =
							activeTab?.getAttribute("data-caption") || "";
						captionText.setAttribute("dir", pageIsRtl ? "rtl" : "ltr");
						captionText.textContent = loadError;
						if (captionWrap) {
							captionWrap.setAttribute("data-error", "true");
							captionWrap.classList.toggle("font-mono", !pageIsRtl);
							captionWrap.title = loadError;
						}
						if (restoreCaption) {
							window.setTimeout(() => {
								if (token === requestToken && activeTab) {
									applyCaptionDOM(activeTab, true);
								}
							}, 3500);
						}
					}
				};

				const decodeAndCommit = () => {
					if (typeof loader.decode === "function") {
						loader.decode().then(commitFrame, () => {
							if (loader.naturalWidth > 0) commitFrame();
							else abortFrame();
						});
					} else {
						commitFrame();
					}
				};

				if (loader.complete) {
					if (loader.naturalWidth > 0) {
						decodeAndCommit();
					} else {
						abortFrame();
					}
				} else {
					loader.onload = decodeAndCommit;
					loader.onerror = abortFrame;
				}
			});
		}
	}
}
