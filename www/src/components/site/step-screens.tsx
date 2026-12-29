'use client';

import type { ReactNode } from 'react';
import { useEffect, useState, useSyncExternalStore } from 'react';

// Three product screens for the get-started cards, drawn as flat Bauhaus planes. Each card crops its
// screen at the right and bottom edges, so only the top-left corner shows. Every frame is derived
// from one tick counter, so a loop never drifts and reduced motion is just a fixed tick.

const TICK_MS = 100;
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

/** A tick every 100ms while the tab is visible; under reduced motion, the fixed `still` tick. */
export function useTick(still: number) {
	const reduce = useReducedMotion();
	const [tick, setTick] = useState(0);
	useEffect(() => {
		if (reduce) return;
		const t = setInterval(() => {
			if (!document.hidden) setTick((n) => n + 1);
		}, TICK_MS);
		return () => clearInterval(t);
	}, [reduce]);
	return { tick: reduce ? still : tick, reduce };
}

export function Screen({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<div className="screen" aria-hidden="true">
			<div className="screen-bar">
				<i className="r" />
				<i className="a" />
				<i className="b" />
				<span>{label}</span>
			</div>
			<div className="screen-body">{children}</div>
		</div>
	);
}

/* 01 · typing a handle into the lug.dev field, then claiming it */
const NAME = 'ada';
// tick ranges inside one 6s loop
const T_TYPE = 6; // first character
const T_CHECKED = T_TYPE + NAME.length + 4;
const T_PRESS = T_CHECKED + 14;
const T_CLAIMED = T_PRESS + 3;
const T_LOOP = 64;

export function ClaimScreen() {
	const { tick } = useTick(T_CHECKED + 2);
	const t = tick % T_LOOP;
	const typed = NAME.slice(
		0,
		Math.max(0, Math.min(NAME.length, t - T_TYPE + 1)),
	);
	const done = typed.length === NAME.length;
	const checking = done && t < T_CHECKED;
	const claimed = t >= T_CLAIMED;
	const pressing = t >= T_PRESS && t < T_CLAIMED;

	let status = ' ';
	if (checking) status = 'Checking…';
	else if (claimed) status = `Done. Give ${NAME}.lug.dev to your agents.`;
	else if (done) status = `${NAME}.lug.dev is yours to claim`;

	return (
		<Screen label="corsair.dev">
			<div className="s1">
				<div className="s-sign">Connect your agent to any app</div>
				<div className="s1-row">
					<div className="s1-field">
						<span className="s1-typed">
							{typed || <span className="s1-ph">yourname</span>}
						</span>
						{!claimed && <span className="caret" />}
						<span className="s1-suffix">.lug.dev</span>
					</div>
					{done && !checking && (
						<span
							className={`s1-btn${pressing ? ' press' : ''}${claimed ? ' done' : ''}`}
						>
							{claimed ? 'Claimed' : 'Claim'}
						</span>
					)}
				</div>
				<div className={`s1-status${done && !checking ? ' good' : ''}`}>
					{status}
				</div>
			</div>
		</Screen>
	);
}

/* 02 · a cursor clicking through the repo's file tree */
type Row = { name: string; depth: number; dir?: boolean; lines?: string[] };
// Every row the cursor visits sits in the top of the tree: the card only shows the top of the screen.
// Simplified from packages/gitfs/README.md, which keeps an automation as automations/<name>/AUTOMATION.md.
const TREE: Row[] = [
	{
		name: 'AGENTS.md',
		depth: 0,
		lines: ['the rules your agents read', 'Ask before sending email.'],
	},
	{ name: 'memory/', depth: 0, dir: true },
	{
		name: 'prefers-short-emails.md',
		depth: 1,
		lines: ['type: memory', 'Keep replies under', 'five lines.'],
	},
	{ name: 'work/', depth: 0, dir: true },
	{ name: 'people/', depth: 1, dir: true },
	{
		name: 'ana-lima.md',
		depth: 2,
		lines: [
			'type: person · via Apollo',
			'Met at a sales conference.',
			'Changed jobs 3 months ago.',
		],
	},
	{ name: 'automations/', depth: 1, dir: true },
	{
		name: 'follow-up.md',
		depth: 2,
		lines: [
			'trigger: meeting ended',
			'Send a follow-up email if',
			"they haven't replied in two days and the",
		],
	},
];
const PATH: Record<number, string> = {
	2: 'memory/',
	5: 'work/people/',
	7: 'work/automations/',
};
const VISITS = [7, 2, 5]; // the automation, a memory, a person
const BEAT = 20; // ticks per visit
const CLICK_AT = 8; // the cursor has arrived by now; this is the click
const ROW_H = 22;

export function RepoScreen() {
	const { tick } = useTick(BEAT + CLICK_AT + 2);
	const beat = Math.floor(tick / BEAT);
	const phase = tick % BEAT;
	const target = VISITS[beat % VISITS.length]!;
	const prev = VISITS[(beat + VISITS.length - 1) % VISITS.length]!;
	const open = phase >= CLICK_AT ? target : prev;
	const clicking = phase >= CLICK_AT && phase < CLICK_AT + 2;
	const file = TREE[open]!;

	return (
		<Screen label="github.com/you/corsair">
			<div className="s2">
				<ul className="s2-tree">
					{TREE.map((r, i) => (
						<li
							key={r.name}
							className={`${r.dir ? 'dir' : 'file'}${i === open ? ' on' : ''}`}
							style={{ paddingLeft: 12 + r.depth * 16 }}
						>
							<span className="glyph" />
							{r.name}
						</li>
					))}
					<span
						className={`cursor${clicking ? ' click' : ''}`}
						style={{
							transform: `translate(${120 + TREE[target]!.depth * 16}px, ${target * ROW_H + 6}px)`,
						}}
					>
						<svg viewBox="0 0 16 20">
							<polygon points="1,1 1,17 5.5,13 9,19.5 11.5,18.3 8.2,12 14,12" />
						</svg>
					</span>
				</ul>
				<div className="s2-pane" key={open}>
					<div className="s2-path">
						{PATH[open] ?? ''}
						{file.name}
					</div>
					{file.lines?.map((l) => (
						<div className="s2-line" key={l}>
							{l}
						</div>
					))}
					<div className="s2-bars">
						<i style={{ width: '72%' }} />
						<i style={{ width: '54%' }} />
						<i style={{ width: '64%' }} />
					</div>
				</div>
			</div>
		</Screen>
	);
}

/* 03 · connect screens sliding past in a carousel */
const APPS = [
	{ name: 'Gmail', shape: 'sq r' },
	{ name: 'Slack', shape: 'ci a' },
	{ name: 'Linear', shape: 'tri b' },
	{ name: 'GitHub', shape: 'ci k' },
	{ name: 'Notion', shape: 'sq k' },
	{ name: 'Calendar', shape: 'sq b' },
];
const SLIDE = 25; // ticks per app
const CONNECT_AT = 11;
const CARD_STEP = 236; // card width + gap, in px

export function ConnectScreen() {
	const { tick } = useTick(CONNECT_AT + 1);
	const beat = Math.floor(tick / SLIDE);
	const phase = tick % SLIDE;
	const k = beat % APPS.length;
	// Slide one past the end onto the repeated first card, then snap back to 0 with no transition.
	const pos = k === APPS.length - 1 && phase >= SLIDE - 4 ? APPS.length : k;
	const snap = k === 0 && phase < 2;
	const cards = APPS.concat(APPS.slice(0, 3));

	return (
		<Screen label="corsair.dev/connect">
			<div className="s3">
				<div
					className={`s3-track${snap ? ' snap' : ''}`}
					style={{ transform: `translateX(${-pos * CARD_STEP}px)` }}
				>
					{cards.map((app, i) => {
						const at = i % APPS.length;
						const connected =
							(i < APPS.length && at < k) ||
							(at === k && phase >= CONNECT_AT && i === k) ||
							i === APPS.length;
						return (
							<div className={`s3-card${i === pos ? ' on' : ''}`} key={i}>
								<span className={`app ${app.shape}`} />
								<div className="s-sign">{app.name}</div>
								<div className="s3-scope">Read · search · act</div>
								<span className={`s3-btn${connected ? ' ok' : ''}`}>
									{connected ? 'Connected' : 'Connect'}
								</span>
							</div>
						);
					})}
				</div>
			</div>
		</Screen>
	);
}
