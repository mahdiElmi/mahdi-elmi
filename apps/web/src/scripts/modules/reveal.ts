/** Progressive-enhancement one-shot scroll reveal (never applied to above-the-fold LCP). */
export function initScrollReveal(motionMq: MediaQueryList): () => void {
	const revealNodes = Array.from(
		document.querySelectorAll<HTMLElement>(".reveal"),
	);
	const revealEl = (el: Element) => el.setAttribute("data-visible", "true");
	const revealAll = () => {
		for (const el of revealNodes) revealEl(el);
	};

	if (
		!motionMq.matches &&
		"IntersectionObserver" in window &&
		revealNodes.length > 0
	) {
		document.documentElement.classList.add("has-reveal");
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						revealEl(entry.target);
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.01, rootMargin: "100px 0px 80px 0px" },
		);
		for (const el of revealNodes) {
			const rect = el.getBoundingClientRect();
			if (rect.top < window.innerHeight + 80) {
				revealEl(el);
			} else {
				observer.observe(el);
			}
			el.addEventListener(
				"focusin",
				() => {
					revealEl(el);
					observer.unobserve(el);
				},
				{ once: true },
			);
		}
		window.addEventListener("hashchange", revealAll);
		motionMq.addEventListener("change", (ev) => {
			if (ev.matches) {
				observer.disconnect();
				revealAll();
			}
		});
	}

	return revealAll;
}
