'use client';

import type * as React from 'react';
import { useEffect, useRef, useState } from 'react';

import { integrationIconUrl } from '@/lib/integrations-catalog';

const ROWS = 12;
const COLS = 16;
const ACCENTS = ['var(--primary)', 'var(--warning)', 'var(--info)'];

/** The top apps the blocks turn into: few, well known, not a wall of logos. */
const APPS = [
	'gmail',
	'slack',
	'github',
	'notion',
	'stripe',
	'linear',
	'googlecalendar',
	'figma',
	'hubspot',
	'salesforce',
];

// One block per app, in the middle of the plane where the fade leaves it
// visible. A fixed spread, so the server and the browser draw the same page.
const SLOTS: number[] = [
	[3, 9],
	[4, 13],
	[5, 6],
	[6, 10],
	[3, 4],
	[7, 13],
	[8, 7],
	[2, 12],
	[5, 15],
	[7, 3],
].map(([r, c]) => r * COLS + c);

// Shown when motion is reduced, and for the first moments.
const AT_REST = [0, 3];

function accentFor(r: number, c: number) {
	const hit = ((r * 92821) ^ (c * 68917) ^ (r * c * 31)) % 100 < 11;
	return hit ? ACCENTS[(r * 5 + c * 3) % 3] : undefined;
}

/**
 * The brand's block field as the landing backdrop, laid back in perspective.
 * Every block stands for an app: one at a time they flip over to show an app
 * and lift off the plane, as if the agent had just called it, then settle.
 */
export function HeroGrid() {
	const [on, setOn] = useState<Set<number>>(() => new Set(AT_REST));
	const gridRef = useRef<HTMLDivElement>(null);

	// Blocks rise under the pointer, like the plane is reaching for it.
	// Attributes are set on the elements directly, so React doesn't redraw 192
	// tiles on every mouse move. Off for touch and for reduced motion.
	useEffect(() => {
		const grid = gridRef.current;
		if (!grid) return;
		const fine = window.matchMedia('(pointer: fine)').matches;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!fine || still) return;
		const hero = grid.closest('.dark-hero');
		const tiles = Array.from(grid.querySelectorAll<HTMLElement>('.hg-tile'));
		let frame = 0;
		let x = -1e4;
		let y = -1e4;
		const update = () => {
			frame = 0;
			for (const tile of tiles) {
				const r = tile.getBoundingClientRect();
				const dx = r.left + r.width / 2 - x;
				const dy = r.top + r.height / 2 - y;
				if (dx * dx + dy * dy < 85 * 85) tile.dataset.near = '';
				else delete tile.dataset.near;
			}
		};
		const move = (event: PointerEvent) => {
			x = event.clientX;
			y = event.clientY;
			if (!frame) frame = window.requestAnimationFrame(update);
		};
		const leave = () => {
			x = -1e4;
			y = -1e4;
			if (!frame) frame = window.requestAnimationFrame(update);
		};
		hero?.addEventListener('pointermove', move as EventListener);
		hero?.addEventListener('pointerleave', leave);
		return () => {
			hero?.removeEventListener('pointermove', move as EventListener);
			hero?.removeEventListener('pointerleave', leave);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let step = 0;
		const timers: number[] = [];
		const tick = () => {
			const slot = (step * 3) % SLOTS.length;
			step += 1;
			setOn((prev) => new Set(prev).add(slot));
			timers.push(
				window.setTimeout(() => {
					setOn((prev) => {
						const next = new Set(prev);
						next.delete(slot);
						return next;
					});
				}, 3200),
			);
		};
		// Let the resting icons settle back first, then start the rhythm.
		const start = window.setTimeout(() => setOn(new Set()), 2400);
		// About two apps up at a time: one lifts every 1.5 s and holds 3.2 s.
		const interval = window.setInterval(tick, 1500);
		return () => {
			window.clearTimeout(start);
			window.clearInterval(interval);
			for (const t of timers) window.clearTimeout(t);
		};
	}, []);

	const tiles = [];
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			const index = r * COLS + c;
			const slot = SLOTS.indexOf(index);
			const app = slot >= 0 ? APPS[slot] : undefined;
			const accent = accentFor(r, c);
			tiles.push(
				<span
					key={index}
					className="hg-tile"
					data-accent={accent ? '' : undefined}
					data-on={slot >= 0 && on.has(slot) ? '' : undefined}
					style={
						{
							'--tile': accent,
							'--dly': `${(r + c) * 110}ms`,
						} as React.CSSProperties
					}
				>
					<span className="hg-face" />
					{app ? (
						<span className="hg-app">
							<img src={integrationIconUrl(app)} alt="" loading="lazy" />
						</span>
					) : null}
				</span>,
			);
		}
	}

	return (
		<div className="dark-hero-plane">
			<div ref={gridRef} className="dark-hero-grid">
				{tiles}
			</div>
		</div>
	);
}
