'use client';

import type React from 'react';
import { useEffect, useRef, useState } from 'react';

/** Shared board moves (DESIGN.md "Flap"): the hero board and the home page's small UI panels use them. */

const GLYPHS =
	' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.:0123456789';

/**
 * Flap: each character steps through the alphabet to its new value. Characters
 * start 60ms apart and take a few steps each, so a word settles left to right.
 */
export function useFlap(
	target: string,
	width: number,
	still: boolean,
	stagger = 60,
): string {
	const padded = target.padEnd(width, ' ');
	const [shown, setShown] = useState(padded);
	const from = useRef(padded);

	useEffect(() => {
		if (still) {
			from.current = padded;
			setShown(padded);
			return;
		}
		const start = from.current;
		const begun = performance.now();
		let frame = 0;
		const tick = (now: number) => {
			const t = now - begun;
			let done = true;
			let out = '';
			for (let i = 0; i < width; i++) {
				const want = padded[i] ?? ' ';
				const was = start[i] ?? ' ';
				// characters start `stagger` ms apart, then take 4 steps of 40ms each
				const steps = Math.floor((t - i * stagger) / 40);
				if (want === was || steps >= 4) {
					out += want;
					continue;
				}
				done = false;
				if (steps < 0) {
					out += was;
					continue;
				}
				const at = Math.max(GLYPHS.indexOf(want), 0);
				out += GLYPHS[(at - (4 - steps) + GLYPHS.length) % GLYPHS.length];
			}
			setShown(out);
			if (done) from.current = padded;
			else frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => {
			cancelAnimationFrame(frame);
			from.current = padded;
		};
	}, [padded, width, still, stagger]);

	return shown;
}

/** A board text field that flaps in when `on` and flaps out when it goes off. */
export function FlapText({
	text,
	on,
	still,
	className,
	stagger = 35,
	delay = 0,
}: {
	text: string;
	on: boolean;
	still: boolean;
	className?: string;
	stagger?: number;
	/** ms to wait after `on` turns true before flapping in */
	delay?: number;
}) {
	const [late, setLate] = useState(on && !delay);
	useEffect(() => {
		if (!on || still || !delay) {
			setLate(on);
			return;
		}
		const t = setTimeout(() => setLate(true), delay);
		return () => clearTimeout(t);
	}, [on, still, delay]);
	// Names are long, so characters start 35ms apart and settle quickly.
	const shown = useFlap(
		late || (on && still) ? text : '',
		text.length,
		still,
		stagger,
	);
	return <span className={className}>{shown}</span>;
}

/**
 * Whether the element has been on screen, and whether motion is allowed.
 * Panels play once when first seen; with reduced motion, no JS or before
 * hydration they show their end state.
 */
export function usePlayOnView<T extends Element>(threshold = 0.4) {
	const ref = useRef<T>(null);
	const [state, setState] = useState<'still' | 'ready' | 'play'>('still');
	useEffect(() => {
		const el = ref.current;
		if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		setState('ready');
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setState('play');
					io.disconnect();
				}
			},
			{ threshold },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [threshold]);
	return [ref, state] as const;
}

/** A list that marks itself data-play="play" the first time it is on screen, for CSS-only moves. */
export function PlayOnView({
	className,
	children,
}: {
	className?: string;
	children: React.ReactNode;
}) {
	const [ref, state] = usePlayOnView<HTMLUListElement>(0.3);
	return (
		<ul ref={ref} className={className} data-play={state}>
			{children}
		</ul>
	);
}
