import type { ScrollLockController } from "./scroll-lock";

interface LightboxFrame {
	label: string;
	src: string;
	width?: number;
	height?: number;
	alt: string;
	caption: string;
	captionLtr: boolean;
	active: boolean;
}

/** Archival full-resolution screenshot lightbox with session-guarded decode, prev/next, touch swipe, and 1:1 zoom. */
export function initLightbox(
	scrollLock: ScrollLockController,
	prefersReducedMotion: () => boolean,
	pageIsRtl: boolean,
) {
	const lightbox = document.getElementById("media-lightbox");
	if (!(lightbox instanceof HTMLDialogElement)) return;

	const lbTitle = lightbox.querySelector<HTMLElement>("[data-lb-title]");
	const lbFrame = lightbox.querySelector<HTMLElement>("[data-lb-frame]");
	const lbImg = lightbox.querySelector<HTMLImageElement>("[data-lb-img]");
	const lbFallback = lightbox.querySelector<HTMLElement>("[data-lb-fallback]");
	const lbFallbackText = lightbox.querySelector<HTMLElement>(
		"[data-lb-fallback-text]",
	);
	const lbFallbackLink = lightbox.querySelector<HTMLAnchorElement>(
		"[data-lb-fallback-link]",
	);
	const lbStage = lightbox.querySelector<HTMLElement>("[data-lb-stage]");
	const lbCaptionWrap = lightbox.querySelector<HTMLElement>(
		"[data-lb-caption-wrap]",
	);
	const lbCaptionText = lightbox.querySelector<HTMLElement>(
		"[data-lb-caption-text]",
	);
	const lbCaptionMobileWrap = lightbox.querySelector<HTMLElement>(
		"[data-lb-caption-mobile-wrap]",
	);
	const lbCaptionMobileText = lightbox.querySelector<HTMLElement>(
		"[data-lb-caption-mobile-text]",
	);
	const lbLiveStatus = lightbox.querySelector<HTMLElement>(
		"[data-lb-live-status]",
	);
	const lbLive = lightbox.querySelector<HTMLAnchorElement>("[data-lb-live]");
	const lbLivePrefix = lightbox.querySelector<HTMLElement>(
		"[data-lb-live-prefix]",
	);
	const lbLiveSep = lightbox.querySelector<HTMLElement>("[data-lb-live-sep]");
	const lbLiveDomain = lightbox.querySelector<HTMLElement>(
		"[data-lb-live-domain]",
	);
	const lbLiveContext = lightbox.querySelector<HTMLElement>(
		"[data-lb-live-context]",
	);
	const lbFooter = lightbox.querySelector<HTMLElement>("[data-lb-footer]");
	const lbTabsHost = lightbox.querySelector<HTMLElement>("[data-lb-tabs]");
	const lbPrev = lightbox.querySelector<HTMLButtonElement>("[data-lb-prev]");
	const lbNext = lightbox.querySelector<HTMLButtonElement>("[data-lb-next]");
	const lbZoom = lightbox.querySelector<HTMLButtonElement>("[data-lb-zoom]");
	const lbZoomInIcon = lightbox.querySelector<HTMLElement>(
		"[data-lb-zoom-in-icon]",
	);
	const lbZoomOutIcon = lightbox.querySelector<HTMLElement>(
		"[data-lb-zoom-out-icon]",
	);
	const lbClose = lightbox.querySelector<HTMLButtonElement>("[data-lb-close]");

	let lastLightboxTrigger: HTMLElement | null = null;
	let lbActiveSwitcher: HTMLElement | null = null;
	let lbFrames: LightboxFrame[] = [];
	let lbButtons: HTMLButtonElement[] = [];
	let lbSourceTabs: HTMLButtonElement[] = [];
	let lbActiveIdx = 0;
	let lbReqToken = 0;
	let lbErrorTimer = 0;
	let lbZoomed = false;
	let lbCanZoom = true;

	const syncZoomAvailability = () => {
		if (!lbImg || !lightbox.open || lbZoomed) return;
		const rect = lbImg.getBoundingClientRect();
		const canZoom =
			rect.width > 0 &&
			(lbImg.naturalWidth > rect.width * 1.12 ||
				lbImg.naturalHeight > rect.height * 1.12);
		lbCanZoom = canZoom;
		if (lbZoom) lbZoom.hidden = !canZoom;
		lbImg.classList.toggle("cursor-zoom-in", canZoom);
	};

	const setLightboxZoom = (zoomed: boolean) => {
		if (zoomed && !lbCanZoom) return;
		lbZoomed = zoomed;
		if (lbFrame) {
			lbFrame.classList.toggle("max-w-full", !zoomed);
			lbFrame.classList.toggle("min-w-0", !zoomed);
			lbFrame.classList.toggle("shrink-0", zoomed);
		}
		if (lbImg) {
			lbImg.classList.toggle("lb-img-zoomed", zoomed);
			lbImg.classList.toggle(
				"max-h-[min(74dvh,calc(100dvh-10.5rem))]",
				!zoomed,
			);
			lbImg.classList.toggle("max-w-full", !zoomed);
			lbImg.classList.toggle("object-contain", !zoomed);
			lbImg.classList.toggle("cursor-zoom-in", !zoomed && lbCanZoom);
		}
		if (lbStage) {
			if (zoomed) {
				lbStage.setAttribute("tabindex", "0");
			} else {
				lbStage.removeAttribute("tabindex");
				lbStage.scrollLeft = 0;
				lbStage.scrollTop = 0;
			}
		}
		if (lbZoom) {
			lbZoom.setAttribute("aria-pressed", zoomed ? "true" : "false");
			const titleLabel = zoomed
				? lbZoom.getAttribute("data-label-out") || "Fit to screen"
				: lbZoom.getAttribute("data-label-in") || "Zoom 100%";
			lbZoom.setAttribute("title", titleLabel);
		}
		if (lbZoomInIcon) lbZoomInIcon.classList.toggle("hidden", zoomed);
		if (lbZoomOutIcon) lbZoomOutIcon.classList.toggle("hidden", !zoomed);
	};

	const setFallbackState = (show: boolean, message = "", directUrl = "") => {
		if (lbFrame) lbFrame.hidden = show;
		if (lbFallback) lbFallback.hidden = !show;
		if (lbFallbackText) lbFallbackText.textContent = message;
		if (lbFallbackLink) {
			if (show && directUrl) {
				lbFallbackLink.href = directUrl;
				lbFallbackLink.hidden = false;
			} else {
				lbFallbackLink.removeAttribute("href");
				lbFallbackLink.hidden = true;
			}
		}
		if (show) {
			lbCanZoom = false;
			if (lbZoom) lbZoom.hidden = true;
		}
	};

	const setCaptionDisplay = (
		text: string,
		dir: "ltr" | "rtl",
		useMono: boolean,
		isError = false,
		liveAnnouncement?: string,
	) => {
		for (const el of [lbCaptionText, lbCaptionMobileText]) {
			if (!el) continue;
			el.textContent = text;
			el.setAttribute("dir", dir);
		}
		for (const wrap of [lbCaptionWrap, lbCaptionMobileWrap]) {
			if (!wrap) continue;
			if (isError) wrap.setAttribute("data-error", "true");
			else wrap.removeAttribute("data-error");
			wrap.classList.toggle("font-mono", useMono);
			wrap.title = text;
		}
		if (lbLiveStatus) {
			lbLiveStatus.textContent = liveAnnouncement ?? text;
		}
	};

	const renderLightboxCaption = (frame: LightboxFrame, idx: number) => {
		const dir = frame.captionLtr ? "ltr" : pageIsRtl ? "rtl" : "ltr";
		const useMono = !(pageIsRtl && !frame.captionLtr);
		const prefix =
			lbFrames.length > 1 && frame.label
				? `${frame.label} (${idx + 1}/${lbFrames.length}): `
				: "";
		setCaptionDisplay(
			frame.caption,
			dir,
			useMono,
			false,
			`${prefix}${frame.caption}`,
		);
	};

	const applyLightboxFrame = (idx: number, syncCard = false) => {
		if (!lbImg) return;
		if (idx === lbActiveIdx && !lbFrame?.hidden && lbImg.naturalWidth > 0)
			return;
		const frame = lbFrames[idx];
		if (!frame?.src) return;
		if (lbZoomed) setLightboxZoom(false);

		const token = ++lbReqToken;
		const commit = () => {
			if (token !== lbReqToken || !lightbox.open) return;
			lbStage?.removeAttribute("aria-busy");
			setFallbackState(false);
			lbActiveIdx = idx;
			if (frame.width && frame.height) {
				lbImg.setAttribute("width", String(frame.width));
				lbImg.setAttribute("height", String(frame.height));
			} else {
				lbImg.removeAttribute("width");
				lbImg.removeAttribute("height");
			}
			lbImg.src = frame.src;
			lbImg.alt = frame.alt;
			renderLightboxCaption(frame, idx);
			for (let i = 0; i < lbButtons.length; i++) {
				lbButtons[i].setAttribute("aria-pressed", i === idx ? "true" : "false");
			}
			if (syncCard && lbActiveSwitcher) {
				lbActiveSwitcher.dispatchEvent(
					new CustomEvent("frame-sync", { detail: { index: idx } }),
				);
			}
			if (prefersReducedMotion()) {
				lbImg.setAttribute("data-fading", "false");
				window.requestAnimationFrame(syncZoomAvailability);
			} else {
				window.requestAnimationFrame(() => {
					if (token === lbReqToken && lightbox.open) {
						lbImg.setAttribute("data-fading", "false");
						syncZoomAvailability();
					}
				});
			}
		};

		const abort = () => {
			if (token !== lbReqToken) return;
			lbStage?.removeAttribute("aria-busy");
			lbImg.setAttribute("data-fading", "false");
			const hasLoadedFrame = lbImg.naturalWidth > 0 && !lbFrame?.hidden;
			if (!hasLoadedFrame) {
				const initialError =
					lightbox.getAttribute("data-initial-load-error") ||
					lightbox.getAttribute("data-load-error") ||
					"";
				if (initialError && lightbox.open) {
					setFallbackState(true, initialError, frame.src);
					setCaptionDisplay(
						initialError,
						pageIsRtl ? "rtl" : "ltr",
						!pageIsRtl,
						true,
					);
				}
				return;
			}
			const loadError = lightbox.getAttribute("data-load-error");
			if (loadError && lightbox.open) {
				setCaptionDisplay(
					loadError,
					pageIsRtl ? "rtl" : "ltr",
					!pageIsRtl,
					true,
				);
				const activeFrame = lbFrames[lbActiveIdx];
				if (activeFrame) {
					window.clearTimeout(lbErrorTimer);
					lbErrorTimer = window.setTimeout(() => {
						if (token === lbReqToken && lightbox.open) {
							renderLightboxCaption(activeFrame, lbActiveIdx);
						}
					}, 3500);
				}
			}
		};

		lbStage?.setAttribute("aria-busy", "true");
		if (!prefersReducedMotion() && lightbox.open)
			lbImg.setAttribute("data-fading", "true");
		const loader = new Image();
		loader.src = frame.src;
		const decodeAndCommit = () => {
			if (token !== lbReqToken) return;
			if (typeof loader.decode === "function") {
				loader.decode().then(commit, () => {
					if (loader.naturalWidth > 0) commit();
					else abort();
				});
			} else {
				commit();
			}
		};
		if (loader.complete) {
			if (loader.naturalWidth > 0) {
				decodeAndCommit();
			} else {
				abort();
			}
		} else {
			loader.onload = decodeAndCommit;
			loader.onerror = abort;
		}
	};

	const stepLightbox = (delta: number) => {
		if (lbFrames.length < 2) return;
		const nextIdx = (lbActiveIdx + delta + lbFrames.length) % lbFrames.length;
		applyLightboxFrame(nextIdx, true);
	};

	const openLightboxFromSwitcher = (
		switcher: HTMLElement,
		triggerEl: EventTarget | null,
	) => {
		// Invalidate any in-flight decode from an earlier lightbox session immediately
		lbReqToken++;
		lbStage?.removeAttribute("aria-busy");
		lbActiveSwitcher = switcher;

		const title = switcher.getAttribute("data-project-title") || "";
		const liveUrl = switcher.getAttribute("data-project-live-url") || "";
		const liveLabel = switcher.getAttribute("data-project-live-label") || "";
		const livePrefix = switcher.getAttribute("data-project-live-prefix") || "";
		const liveDomain = switcher.getAttribute("data-project-live-domain") || "";
		lbSourceTabs = Array.from(
			switcher.querySelectorAll<HTMLButtonElement>("[data-frame-tab]"),
		);

		if (lbSourceTabs.length > 0) {
			lbFrames = lbSourceTabs.map((t) => {
				const w = Number.parseInt(
					t.getAttribute("data-full-width") ||
						t.getAttribute("data-width") ||
						"",
					10,
				);
				const h = Number.parseInt(
					t.getAttribute("data-full-height") ||
						t.getAttribute("data-height") ||
						"",
					10,
				);
				return {
					label: (t.textContent || "").trim(),
					src:
						t.getAttribute("data-full-src") || t.getAttribute("data-src") || "",
					width: Number.isFinite(w) && w > 0 ? w : undefined,
					height: Number.isFinite(h) && h > 0 ? h : undefined,
					alt: t.getAttribute("data-alt") || title,
					caption: t.getAttribute("data-caption") || "",
					captionLtr: t.getAttribute("data-caption-ltr") === "true",
					active: t.getAttribute("aria-pressed") === "true",
				};
			});
		} else {
			const fallbackImg =
				switcher.querySelector<HTMLImageElement>("[data-frame-img]");
			const fallbackSrc = fallbackImg?.getAttribute("src") || "";
			lbFrames = fallbackSrc
				? [
						{
							label: title,
							src: fallbackSrc,
							alt: fallbackImg?.getAttribute("alt") || title,
							caption: "",
							captionLtr: false,
							active: true,
						},
					]
				: [];
		}

		const startIdx = Math.max(
			0,
			lbFrames.findIndex((f) => f.active),
		);
		const activeFrame = lbFrames[startIdx];
		if (!activeFrame?.src) return;

		if (lbTitle) lbTitle.textContent = title;
		if (lbLive) {
			if (liveUrl) {
				lbLive.href = liveUrl;
				lbLive.hidden = false;
				const visitFallback =
					lbLive.getAttribute("data-visit-label") || "Visit live";
				const targetName = liveDomain || liveLabel || visitFallback;
				lbLive.setAttribute("title", `${title} — ${targetName}`);
				if (lbLiveContext) {
					lbLiveContext.textContent = title ? ` — ${title}` : "";
				}
				if (lbLivePrefix) {
					lbLivePrefix.textContent = livePrefix;
					lbLivePrefix.hidden = !livePrefix;
				}
				if (lbLiveSep) lbLiveSep.hidden = !livePrefix;
				if (lbLiveDomain) {
					lbLiveDomain.textContent = liveDomain || liveLabel || liveUrl;
				}
			} else {
				lbLive.hidden = true;
			}
		}

		const hasMulti = lbFrames.length > 1;
		if (lbPrev) lbPrev.hidden = !hasMulti;
		if (lbNext) lbNext.hidden = !hasMulti;

		lbButtons = [];
		if (lbTabsHost) {
			lbTabsHost.innerHTML = "";
			lbTabsHost.setAttribute("aria-label", title);
			if (lbFooter) lbFooter.hidden = !hasMulti;
			if (hasMulti) {
				lbSourceTabs.forEach((sourceTab, i) => {
					const b = sourceTab.cloneNode(true) as HTMLButtonElement;
					b.removeAttribute("data-frame-tab");
					b.setAttribute("aria-pressed", i === startIdx ? "true" : "false");
					b.addEventListener("click", () => applyLightboxFrame(i, true));
					lbButtons.push(b);
					lbTabsHost.appendChild(b);
				});
			}
		}

		// Return focus to the invoking accessible Expand button (falling back to any button trigger)
		const primaryTrigger =
			switcher.querySelector<HTMLElement>("[data-lightbox-open]") ??
			switcher.querySelector<HTMLElement>("button[data-lightbox-trigger]");
		lastLightboxTrigger =
			triggerEl instanceof HTMLElement &&
			triggerEl.matches("button, a[href]") &&
			triggerEl.getAttribute("tabindex") !== "-1"
				? triggerEl
				: primaryTrigger;

		setFallbackState(false);
		setLightboxZoom(false);
		lbCanZoom = false;
		if (lbZoom) lbZoom.hidden = true;
		lbStage?.setAttribute("aria-busy", "true");
		scrollLock.lock("overflow");
		lightbox.showModal();
		lbClose?.focus({ preventScroll: true });

		if (lbImg) {
			lbActiveIdx = startIdx;
			lbImg.alt = activeFrame.alt;
			if (lbLiveStatus) lbLiveStatus.setAttribute("aria-live", "off");
			renderLightboxCaption(activeFrame, startIdx);
			if (lbLiveStatus) {
				window.requestAnimationFrame(() =>
					lbLiveStatus.setAttribute("aria-live", "polite"),
				);
			}
			if (!prefersReducedMotion()) lbImg.setAttribute("data-fading", "true");
			if (activeFrame.width && activeFrame.height) {
				lbImg.setAttribute("width", String(activeFrame.width));
				lbImg.setAttribute("height", String(activeFrame.height));
			} else {
				lbImg.removeAttribute("width");
				lbImg.removeAttribute("height");
			}
			lbImg.src = activeFrame.src;
			const openToken = lbReqToken;
			const finishInitialDecode = () => {
				if (openToken === lbReqToken && lightbox.open) {
					lbStage?.removeAttribute("aria-busy");
					setFallbackState(false);
					lbImg.setAttribute("data-fading", "false");
					window.requestAnimationFrame(syncZoomAvailability);
				}
			};
			const handleInitialError = () => {
				if (openToken !== lbReqToken || !lightbox.open) return;
				lbStage?.removeAttribute("aria-busy");
				lbImg.setAttribute("data-fading", "false");
				const initialError =
					lightbox.getAttribute("data-initial-load-error") ||
					lightbox.getAttribute("data-load-error") ||
					"";
				if (initialError) {
					setFallbackState(true, initialError, activeFrame.src);
					setCaptionDisplay(
						initialError,
						pageIsRtl ? "rtl" : "ltr",
						!pageIsRtl,
						true,
					);
				}
			};
			if (lbImg.complete) {
				if (lbImg.naturalWidth > 0) finishInitialDecode();
				else handleInitialError();
			} else if (typeof lbImg.decode === "function") {
				lbImg.decode().then(finishInitialDecode, () => {
					if (lbImg.naturalWidth > 0) finishInitialDecode();
					else handleInitialError();
				});
			} else {
				lbImg.onload = finishInitialDecode;
				lbImg.onerror = handleInitialError;
			}
		}
	};

	for (const switcher of document.querySelectorAll<HTMLElement>(
		"[data-frame-switcher]",
	)) {
		const rawTrigger = switcher.querySelector<HTMLElement>(
			"[data-lightbox-trigger]",
		);
		const openIconBtn = switcher.querySelector<HTMLButtonElement>(
			"[data-lightbox-open]",
		);

		if (openIconBtn) {
			// Make the visible Expand button the sole semantic keyboard control; image click stays a pointer shortcut
			let pointerTrigger: HTMLElement | null = rawTrigger;
			if (rawTrigger instanceof HTMLAnchorElement) {
				const frameDiv = document.createElement("div");
				frameDiv.className = rawTrigger.className;
				frameDiv.setAttribute("data-lightbox-trigger", "");
				const href = rawTrigger.getAttribute("href");
				if (href) frameDiv.setAttribute("data-lb-href", href);
				while (rawTrigger.firstChild) {
					frameDiv.appendChild(rawTrigger.firstChild);
				}
				rawTrigger.replaceWith(frameDiv);
				pointerTrigger = frameDiv;
			}
			openIconBtn.addEventListener("click", () => {
				openLightboxFromSwitcher(switcher, openIconBtn);
			});
			pointerTrigger?.addEventListener("click", () => {
				openLightboxFromSwitcher(switcher, openIconBtn);
			});
		} else if (rawTrigger instanceof HTMLAnchorElement) {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = rawTrigger.className;
			btn.setAttribute("data-lightbox-trigger", "");
			btn.setAttribute("aria-haspopup", "dialog");
			const ariaLabel = rawTrigger.getAttribute("aria-label");
			if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
			const href = rawTrigger.getAttribute("href");
			if (href) btn.setAttribute("data-lb-href", href);
			while (rawTrigger.firstChild) {
				btn.appendChild(rawTrigger.firstChild);
			}
			rawTrigger.replaceWith(btn);
			btn.addEventListener("click", () => {
				openLightboxFromSwitcher(switcher, btn);
			});
		} else if (rawTrigger instanceof HTMLButtonElement) {
			rawTrigger.setAttribute("aria-haspopup", "dialog");
			rawTrigger.addEventListener("click", () => {
				openLightboxFromSwitcher(switcher, rawTrigger);
			});
		}
	}

	lbPrev?.addEventListener("click", () => stepLightbox(-1));
	lbNext?.addEventListener("click", () => stepLightbox(1));
	lbZoom?.addEventListener("click", () => setLightboxZoom(!lbZoomed));

	// Desktop click-and-drag panning when zoomed 100%; short click toggles zoom cleanly
	let dragActive = false;
	let dragMoved = false;
	let dragStartX = 0;
	let dragStartY = 0;
	let dragScrollLeft = 0;
	let dragScrollTop = 0;

	lbImg?.addEventListener("dragstart", (event) => event.preventDefault());
	lbStage?.addEventListener("pointerdown", (event) => {
		if (!lbZoomed || event.pointerType !== "mouse" || event.button !== 0)
			return;
		dragActive = true;
		dragMoved = false;
		dragStartX = event.clientX;
		dragStartY = event.clientY;
		dragScrollLeft = lbStage.scrollLeft;
		dragScrollTop = lbStage.scrollTop;
	});
	lbStage?.addEventListener("pointermove", (event) => {
		if (!dragActive || !lbZoomed) return;
		const dx = event.clientX - dragStartX;
		const dy = event.clientY - dragStartY;
		if (!dragMoved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
			dragMoved = true;
			lbImg?.setAttribute("data-dragging", "true");
			lbStage.setPointerCapture(event.pointerId);
		}
		if (dragMoved) {
			lbStage.scrollLeft = dragScrollLeft - dx;
			lbStage.scrollTop = dragScrollTop - dy;
		}
	});
	const endDrag = (event: PointerEvent) => {
		if (!dragActive) return;
		dragActive = false;
		lbImg?.removeAttribute("data-dragging");
		if (lbStage?.hasPointerCapture(event.pointerId)) {
			lbStage.releasePointerCapture(event.pointerId);
		}
		if (dragMoved) {
			window.requestAnimationFrame(() => {
				dragMoved = false;
			});
		}
	};
	lbStage?.addEventListener("pointerup", endDrag);
	lbStage?.addEventListener("pointercancel", endDrag);

	lbImg?.addEventListener("click", () => {
		if (dragMoved) {
			dragMoved = false;
			return;
		}
		if (!lbZoomed && !lbCanZoom) return;
		setLightboxZoom(!lbZoomed);
	});
	window.addEventListener("resize", syncZoomAvailability, { passive: true });

	// Touch swipe left/right between frames when fit-to-screen (disabled while zoomed so panning works naturally)
	let swipeStartX = 0;
	let swipeStartY = 0;
	lbStage?.addEventListener(
		"touchstart",
		(event) => {
			if (lbZoomed || event.touches.length !== 1) return;
			swipeStartX = event.touches[0].clientX;
			swipeStartY = event.touches[0].clientY;
		},
		{ passive: true },
	);
	lbStage?.addEventListener(
		"touchend",
		(event) => {
			if (lbZoomed || lbFrames.length < 2 || event.changedTouches.length !== 1)
				return;
			const dx = event.changedTouches[0].clientX - swipeStartX;
			const dy = event.changedTouches[0].clientY - swipeStartY;
			if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
				const step = dx < 0 !== pageIsRtl ? 1 : -1;
				stepLightbox(step);
			}
		},
		{ passive: true },
	);

	lightbox.addEventListener("keydown", (event) => {
		if (!lightbox.open || lbZoomed || lbFrames.length < 2) return;
		if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
			event.preventDefault();
			const step = (event.key === "ArrowRight") !== pageIsRtl ? 1 : -1;
			stepLightbox(step);
		}
	});

	let backdropPointerDown = false;
	lbClose?.addEventListener("click", () => lightbox.close());
	lightbox.addEventListener("pointerdown", (event) => {
		backdropPointerDown = event.target === lightbox;
	});
	lightbox.addEventListener("click", (event) => {
		if (backdropPointerDown && event.target === lightbox) lightbox.close();
		backdropPointerDown = false;
	});
	lightbox.addEventListener("close", () => {
		lbReqToken++;
		backdropPointerDown = false;
		window.clearTimeout(lbErrorTimer);
		lbStage?.removeAttribute("aria-busy");
		setFallbackState(false);
		setLightboxZoom(false);
		if (lbImg) {
			lbImg.onload = null;
			lbImg.onerror = null;
			lbImg.removeAttribute("src");
			lbImg.removeAttribute("width");
			lbImg.removeAttribute("height");
			lbImg.alt = "";
		}
		scrollLock.unlock(true);
		lastLightboxTrigger?.focus({ preventScroll: true });
	});
}
