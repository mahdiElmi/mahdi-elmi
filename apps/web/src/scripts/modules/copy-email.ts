/** Copy email action with verified clipboard/execCommand success check (never falsely announces "Copied"). */
export function initCopyEmail() {
	const copyBtn =
		document.querySelector<HTMLButtonElement>("[data-copy-email]");
	if (!copyBtn) return;

	let resetTimerId = 0;
	let fallbackTimerId = 0;
	let liveRafId = 0;
	const liveEl = document.querySelector<HTMLElement>("[data-copy-live]");
	const fallbackHint = document.querySelector<HTMLElement>(
		"[data-copy-fallback-hint]",
	);
	const announce = (message: string) => {
		if (!liveEl) return;
		window.cancelAnimationFrame(liveRafId);
		liveEl.textContent = "";
		liveRafId = window.requestAnimationFrame(() => {
			liveEl.textContent = message;
		});
	};
	copyBtn.addEventListener("click", async () => {
		const email = copyBtn.getAttribute("data-email") || "";
		const copiedText = copyBtn.getAttribute("data-label-copied") || "Copied";
		const manualText =
			copyBtn.getAttribute("data-label-manual") ||
			"Email selected — press Ctrl+C or Cmd+C to copy.";
		let copied = false;

		if (
			navigator.clipboard &&
			typeof navigator.clipboard.writeText === "function"
		) {
			try {
				await navigator.clipboard.writeText(email);
				copied = true;
			} catch {
				copied = false;
			}
		}

		if (!copied) {
			const ta = document.createElement("textarea");
			ta.value = email;
			ta.setAttribute("readonly", "");
			ta.style.position = "fixed";
			ta.style.top = "0";
			ta.style.insetInlineStart = "0";
			ta.style.opacity = "0";
			document.body.appendChild(ta);
			ta.select();
			try {
				const execFn = Reflect.get(document, "execCommand");
				copied =
					typeof execFn === "function" &&
					Boolean(execFn.call(document, "copy"));
			} catch {
				copied = false;
			}
			document.body.removeChild(ta);
			if (copied) {
				copyBtn.focus({ preventScroll: true });
			}
		}

		if (!copied) {
			const emailDisplay = document.querySelector("[data-email-display]");
			if (emailDisplay && window.getSelection) {
				const range = document.createRange();
				range.selectNodeContents(emailDisplay);
				const sel = window.getSelection();
				sel?.removeAllRanges();
				sel?.addRange(range);
			}
			announce(manualText);
			if (fallbackHint) {
				window.clearTimeout(fallbackTimerId);
				fallbackHint.textContent = manualText;
				fallbackHint.hidden = false;
				fallbackTimerId = window.setTimeout(() => {
					fallbackHint.hidden = true;
				}, 4500);
			}
			return;
		}

		if (fallbackHint) {
			window.clearTimeout(fallbackTimerId);
			fallbackHint.hidden = true;
		}
		announce(copiedText);
		window.clearTimeout(resetTimerId);
		copyBtn.setAttribute("data-copied", "true");
		resetTimerId = window.setTimeout(() => {
			copyBtn.setAttribute("data-copied", "false");
			if (liveEl) liveEl.textContent = "";
		}, 2200);
	});
}
