'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// The whole product in one loop: any agent calls the one URL, and what it did lands in the one repo.
// Paths follow the repo layout in packages/gitfs/README.md.
const BEATS = [
	{ agent: 'CLAUDE CODE', file: 'memory/prefers-short-emails.md' },
	{ agent: 'CURSOR', file: 'work/log/2026-12-01.md' },
	{ agent: 'CHATGPT', file: 'work/downloads/q4-invoice.pdf.md' },
	{ agent: 'YOU', file: '.corsair/sharing.yaml' },
];
const BEAT_MS = 2400;
const AGENT_WIDTH = 11;

const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-/!';
type Cell = HTMLSpanElement & {
	_i?: number;
	_t?: ReturnType<typeof setTimeout>;
};

/** Split-flap text: each character steps through the alphabet to its new value, 60ms a step. */
function Flap({ text, width }: { text: string; width: number }) {
	const ref = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const cells = Array.from(ref.current?.children ?? []) as Cell[];
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const txt = text.padEnd(width, ' ');
		cells.forEach((c, i) => {
			const target = Math.max(0, CHARS.indexOf(txt[i] ?? ' '));
			clearTimeout(c._t);
			c._i ??= 0;
			if (reduce) {
				c._i = target;
				c.textContent = CHARS[target] ?? ' ';
				return;
			}
			const step = () => {
				if (c._i === target) return;
				c._i = ((c._i ?? 0) + 1) % CHARS.length;
				c.textContent = CHARS[c._i] ?? ' ';
				c._t = setTimeout(step, 60);
			};
			c._t = setTimeout(step, i * 25);
		});
		return () => cells.forEach((c) => clearTimeout(c._t));
	}, [text, width]);

	return (
		<span className="cells" ref={ref} aria-label={text}>
			{Array.from({ length: width }, (_, k) => (
				<span className="flap" key={k} aria-hidden="true">
					{' '}
				</span>
			))}
		</span>
	);
}

const REDUCE = '(prefers-reduced-motion: reduce)';
function useReducedMotion() {
	return useSyncExternalStore(
		(onChange) => {
			const m = matchMedia(REDUCE);
			m.addEventListener('change', onChange);
			return () => m.removeEventListener('change', onChange);
		},
		() => matchMedia(REDUCE).matches,
		() => false,
	);
}

export function SetupDiagram() {
	// beat counts up forever; the repo shows the files written so far in this lap
	const [beat, setBeat] = useState(0);
	const reduce = useReducedMotion();

	useEffect(() => {
		if (reduce) return;
		const t = setInterval(() => {
			if (!document.hidden) setBeat((b) => b + 1);
		}, BEAT_MS);
		return () => clearInterval(t);
	}, [reduce]);

	// Reduced motion: hold the last beat, with every file written.
	const at = reduce ? BEATS.length - 1 : beat % BEATS.length;
	const current = BEATS[at]!;
	const written = BEATS.slice(0, at + 1);

	return (
		<div className="setup">
			<div className="plate-wrap">
				<div className="plate">
					<div className="plate-head">MCP URL</div>
					<div className="plate-url">yourname.lug.dev</div>
					<div className="plate-from">
						<span className="plate-label">FROM</span>
						<Flap text={current.agent} width={AGENT_WIDTH} />
					</div>
				</div>
				<p className="plate-cap">Add it to every agent you use.</p>
			</div>

			<div className="setup-link" aria-hidden="true">
				<span className="packet" key={beat} />
			</div>

			<div className="plate-wrap">
				<div className="plate">
					<div className="plate-head">GIT REPO</div>
					<ul className="plate-files">
						{written.map((w, i) => (
							<li key={w.file} className={i === at ? 'new' : undefined}>
								<span className="file">{w.file}</span>
								<span className="by">{w.agent.toLowerCase()}</span>
							</li>
						))}
					</ul>
				</div>
				<p className="plate-cap">
					Everything they do lands here, as files you own.
				</p>
			</div>
		</div>
	);
}
