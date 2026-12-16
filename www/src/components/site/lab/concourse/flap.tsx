'use client';

import { useEffect, useRef, useState } from 'react';

// DESIGN.md "Flap": a changing value steps each character through the alphabet to
// its new value, 60ms per character, left to right. Reduced motion shows the end state.
const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:·';
const STEP_MS = 60;

function reducedMotion(): boolean {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

export function useFlap(value: string): string {
	const [shown, setShown] = useState(value);
	const from = useRef(value);

	useEffect(() => {
		if (from.current === value) return;
		const start = from.current;
		from.current = value;
		if (reducedMotion()) {
			setShown(value);
			return;
		}
		const len = Math.max(start.length, value.length);
		const target = value.padEnd(len, ' ');
		const from0 = start.padEnd(len, ' ');
		let tick = 0;
		const id = window.setInterval(() => {
			tick += 1;
			let out = '';
			for (let i = 0; i < len; i++) {
				// a tile already showing the right character stays put
				if (i < tick || from0[i] === target[i]) {
					out += target[i];
				} else {
					out += CHARS[(tick * 7 + i * 3) % CHARS.length];
				}
			}
			setShown(tick >= len ? value : out);
			if (tick >= len) window.clearInterval(id);
		}, STEP_MS);
		return () => window.clearInterval(id);
	}, [value]);

	return shown;
}

/** A flapping value. With `tiles`, each character sits on its own split-flap tile. */
export function FlapText({
	value,
	className,
	tiles,
}: {
	value: string;
	className?: string;
	tiles?: number;
}) {
	const padded = tiles ? value.padEnd(tiles, ' ') : value;
	const shown = useFlap(padded);
	return (
		<span className={className}>
			<span className="cc-sr">{value}</span>
			{tiles ? (
				<span aria-hidden className="cc-tiles">
					{Array.from(shown).map((ch, i) => (
						<span key={i} className="cc-ch">
							{ch}
						</span>
					))}
				</span>
			) : (
				<span aria-hidden>{shown}</span>
			)}
		</span>
	);
}
