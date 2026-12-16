'use client';

import { useEffect, useRef, useState } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';

/**
 * Plates off screen hold their animation still (`data-idle`), so at most the
 * one poster in view is moving. Renders nothing.
 */
export function PlateLive() {
	useEffect(() => {
		const plates = document.querySelectorAll<HTMLElement>('.pst [data-plate]');
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries)
					e.target.toggleAttribute('data-idle', !e.isIntersecting);
			},
			{ threshold: 0.2 },
		);
		for (const p of plates) io.observe(p);
		return () => io.disconnect();
	}, []);
	return null;
}

/**
 * Steps an index through `count` items every `ms` while the element is in view.
 * Stops for good once the visitor picks one (`hold`), and never runs under
 * reduced motion, so the start index is the static state.
 */
export function useCycle<T extends HTMLElement>(
	count: number,
	ms: number,
	start = 0,
) {
	const ref = useRef<T>(null);
	const [index, setIndex] = useState(start);
	const [held, setHeld] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el || held || window.matchMedia(REDUCED).matches) return;
		let timer: number | undefined;
		const io = new IntersectionObserver(
			([entry]) => {
				window.clearInterval(timer);
				if (entry?.isIntersecting)
					timer = window.setInterval(
						() => setIndex((i) => (i + 1) % count),
						ms,
					);
			},
			{ threshold: 0.4 },
		);
		io.observe(el);
		return () => {
			io.disconnect();
			window.clearInterval(timer);
		};
	}, [count, ms, held]);

	const pick = (i: number) => {
		setHeld(true);
		setIndex(i);
	};
	return { ref, index, pick };
}
