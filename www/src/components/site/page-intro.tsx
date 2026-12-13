'use client';

import { useEffect, useState } from 'react';
import { INTRO_SEEN_KEY } from './page-intro-seen';

const N = 5;
// The Bauhaus primaries: amber where the wave starts, cobalt in the middle, rust (the mark) where the comet lands.
const FACES: Record<string, string> = {
	'4-0': 'amber',
	'2-2': 'cobalt',
	'0-4': 'rust',
};
// The CSS opens the overlay at 2000ms (360ms fade), so it hides itself even if this never runs; this only unmounts it.
const TOTAL_MS = 2360;

/** The page-load moment: the mark arrives as a comet, becomes a 5 × 5 field, the field waves once, then the page shows. */
export function PageIntro() {
	const [done, setDone] = useState(false);

	useEffect(() => {
		if (document.documentElement.dataset.intro !== 'play') return setDone(true);
		const t = setTimeout(() => {
			try {
				sessionStorage.setItem(INTRO_SEEN_KEY, '1');
			} catch {}
			document.documentElement.dataset.intro = 'seen';
			setDone(true);
		}, TOTAL_MS);
		return () => clearTimeout(t);
	}, []);

	if (done) return null;
	return (
		<div className="page-intro" aria-hidden>
			<div className="page-intro-field">
				{Array.from({ length: N * N }, (_, i) => {
					const row = Math.floor(i / N);
					const col = i % N;
					const face = FACES[`${row}-${col}`];
					return (
						<span
							key={i}
							className="page-intro-cell"
							data-face={face}
							data-mark={face === 'rust' ? '' : undefined}
							style={
								{
									'--step': col + (N - 1 - row),
									'--dist': Math.abs(row - 2) + Math.abs(col - 2),
								} as React.CSSProperties
							}
						>
							<span className="page-intro-ink" />
							<span className="page-intro-face" />
						</span>
					);
				})}
			</div>
		</div>
	);
}
