'use client';

import { useEffect } from 'react';

/**
 * The page's one motion: the request line draws itself down the section as
 * you walk it. Each slice gets --p, how far the reading line has come through
 * it, and its lanes are revealed down to there. With reduced motion nothing
 * runs and the line stays complete.
 */
export function ThreadDriver() {
	useEffect(() => {
		const walk = document.querySelector<HTMLElement>('.wk-walk');
		if (!walk) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const parts = [
			...walk.querySelectorAll<HTMLElement>('.wk-draw, .wk-gutter'),
		];
		walk.dataset.draw = 'on';
		let raf = 0;
		const update = () => {
			raf = 0;
			const line = window.innerHeight * 0.62;
			for (const el of parts) {
				const r = el.getBoundingClientRect();
				const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
				el.style.setProperty('--p', p.toFixed(4));
			}
		};
		const schedule = () => {
			if (!raf) raf = window.requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			window.cancelAnimationFrame(raf);
			delete walk.dataset.draw;
		};
	}, []);
	return null;
}
