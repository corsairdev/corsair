'use client';

import { useEffect, useRef, useState } from 'react';

// The board's Flap (DESIGN.md, Motion): each character steps through a few
// letters before it lands, 60ms a step, one character after another.
const STEP = 60;
const SPIN = 5;
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const REDUCE = '(prefers-reduced-motion: reduce)';

export function reducedMotion() {
	return typeof window !== 'undefined' && matchMedia(REDUCE).matches;
}

function frame(from: string, to: string, tick: number) {
	const len = Math.max(from.length, to.length);
	let out = '';
	for (let i = 0; i < len; i++) {
		const start = i;
		const land = i + SPIN;
		const target = to[i] ?? ' ';
		// punctuation stays put, as on a real board: only letters and digits flap
		if (tick >= land || !/[A-Za-z0-9]/.test(target)) out += target;
		else if (tick >= start) out += GLYPHS[(tick * 7 + i * 11) % GLYPHS.length];
		else out += from[i] ?? ' ';
	}
	return out.trimEnd();
}

/**
 * Returns `to` once `run` is true, flapping into it from whatever showed before.
 * Before `run`, shows `idle`. With reduced motion, jumps straight to the end.
 */
export function useFlap(to: string, run: boolean, idle = to) {
	const [text, setText] = useState(run ? to : idle);
	const shown = useRef(text);
	shown.current = text;

	// a caller can render the real text on the server, then blank it once it
	// knows it will flap (motion allowed, not yet in view)
	useEffect(() => {
		if (!run) setText(idle);
	}, [idle, run]);

	useEffect(() => {
		if (!run) return;
		const from = shown.current;
		if (from === to) return;
		if (reducedMotion()) {
			setText(to);
			return;
		}
		let tick = 0;
		const last = Math.max(from.length, to.length) + SPIN;
		const id = window.setInterval(() => {
			tick += 1;
			setText(tick >= last ? to : frame(from, to, tick));
			if (tick >= last) window.clearInterval(id);
		}, STEP);
		return () => window.clearInterval(id);
	}, [to, run]);

	return text;
}

/** True once the element has scrolled into view (and stays true). */
export function useSeen<T extends Element>(margin = '0px 0px -20% 0px') {
	const ref = useRef<T>(null);
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setSeen(true);
					io.disconnect();
				}
			},
			{ rootMargin: margin },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [margin]);
	return [ref, seen] as const;
}
