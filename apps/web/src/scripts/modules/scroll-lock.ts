export type ScrollLockMode = "fixed" | "overflow";

export interface ScrollLockController {
	lock: (mode?: ScrollLockMode) => void;
	unlock: (restoreScroll?: boolean) => void;
	isLocked: () => boolean;
}

/** Shared scroll lock: uses overflow:hidden + dynamic scrollbar padding for top-layer <dialog> (zero shift, no idle gutter strip) and position:fixed for mobile drawer. */
export function createScrollLock(): ScrollLockController {
	let depth = 0;
	let lockedScrollY = 0;
	let activeMode: ScrollLockMode | null = null;
	let scrollBehaviorRafId = 0;

	return {
		lock(mode: ScrollLockMode = "fixed") {
			if (scrollBehaviorRafId) {
				window.cancelAnimationFrame(scrollBehaviorRafId);
				scrollBehaviorRafId = 0;
				document.documentElement.style.scrollBehavior = "";
			}
			if (depth === 0) {
				activeMode = mode;
				lockedScrollY = window.scrollY;
				const root = document.documentElement;
				const sbWidth = window.innerWidth - root.clientWidth;
				const scrollbarOnLeft = root.clientLeft > 0;
				if (mode === "overflow") {
					root.style.overflow = "hidden";
					if (sbWidth > 0) {
						if (scrollbarOnLeft) {
							root.style.paddingLeft = `${sbWidth}px`;
						} else {
							root.style.paddingRight = `${sbWidth}px`;
						}
					}
				} else {
					document.body.style.position = "fixed";
					document.body.style.top = `-${lockedScrollY}px`;
					document.body.style.left = "0";
					document.body.style.right = "0";
					if (sbWidth > 0) {
						if (scrollbarOnLeft) {
							document.body.style.paddingLeft = `${sbWidth}px`;
						} else {
							document.body.style.paddingRight = `${sbWidth}px`;
						}
					}
				}
			}
			depth++;
		},
		unlock(restoreScroll = true) {
			if (depth === 0) return;
			depth--;
			if (depth === 0) {
				if (activeMode === "overflow") {
					const root = document.documentElement;
					root.style.overflow = "";
					root.style.paddingLeft = "";
					root.style.paddingRight = "";
				} else {
					document.body.style.position = "";
					document.body.style.top = "";
					document.body.style.left = "";
					document.body.style.right = "";
					document.body.style.paddingLeft = "";
					document.body.style.paddingRight = "";
					if (restoreScroll) {
						const root = document.documentElement;
						if (scrollBehaviorRafId) {
							window.cancelAnimationFrame(scrollBehaviorRafId);
						}
						root.style.scrollBehavior = "auto";
						window.scrollTo(0, lockedScrollY);
						scrollBehaviorRafId = window.requestAnimationFrame(() => {
							scrollBehaviorRafId = 0;
							root.style.scrollBehavior = "";
						});
					}
				}
				activeMode = null;
			}
		},
		isLocked() {
			return depth > 0;
		},
	};
}
