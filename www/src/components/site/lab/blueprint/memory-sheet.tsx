'use client';

import type { KeyboardEvent } from 'react';
import { useId, useState } from 'react';

import { Sheet } from './sheet';
import './memory-sheet.css';

/* ── the repo ────────────────────────────────────────────── */

type Entry = { name: string; depth: number; path?: string };

const TREE: Entry[] = [
	{ name: 'memory/', depth: 0 },
	{ name: 'MEMORY.md', depth: 1, path: 'MEMORY.md' },
	{ name: 'notes/', depth: 1 },
	{ name: 'acme.md', depth: 2, path: 'notes/acme.md' },
	{ name: 'team.md', depth: 2, path: 'notes/team.md' },
	{ name: 'log/', depth: 1 },
	{ name: '2026-12-16.md', depth: 2, path: 'log/2026-12-16.md' },
	{ name: '2026-12-17.md', depth: 2, path: 'log/2026-12-17.md' },
	{ name: 'files/', depth: 1 },
	{ name: 'q4-invoices.csv', depth: 2, path: 'files/q4-invoices.csv' },
];

const FILES: Record<string, { lines: string[]; log: [string, string][] }> = {
	'MEMORY.md': {
		lines: [
			'# Memory',
			'Read this first in every session.',
			'notes/  people and companies',
			'log/    what I did, one file a day',
			'files/  things I was given or made',
		],
		log: [
			['6b1e0d2', 'memory: add files/'],
			['3c0e5a8', 'init: memory layout'],
		],
	},
	'notes/acme.md': {
		lines: [
			'# Acme Ltd',
			'- Pays by invoice, net 30',
			'- Invoices go to their finance team',
			'- Prefers email to calls',
			'- 12-17: refund of $1,200 waits for OK',
		],
		log: [
			['a1c9e02', 'remember: Acme pays by invoice, net 30'],
			['5e8f1a4', 'remember: Acme prefers email'],
		],
	},
	'notes/team.md': {
		lines: [
			'# Team',
			'- Invoices are discussed in #finance',
			'- Refunds need an OK first',
			'- Weekly notes go in Notion on Fridays',
		],
		log: [
			['8a6f0c3', 'remember: weekly notes go in Notion'],
			['2d5b7e9', 'remember: #finance for invoices'],
		],
	},
	'log/2026-12-16.md': {
		lines: [
			'# 2026-12-16',
			'- linear.issues.update: 4 moved to Done',
			'- notion.pages.createPage: weekly notes',
			'- googlecalendar.events.create: 1 call',
		],
		log: [
			['0b7c3f5', 'log: weekly notes in Notion'],
			['e91a2d8', 'log: start 2026-12-16'],
		],
	},
	'log/2026-12-17.md': {
		lines: [
			'# 2026-12-17',
			'- stripe.invoices.list: 3 unpaid',
			'- gmail.messages.send: 3 reminders',
			'- slack.messages.post: #finance',
			'- stripe.refunds.create: waits for OK',
		],
		log: [
			['7f3b2d1', 'log: chased 3 unpaid invoices'],
			['c24d9e0', 'log: start 2026-12-17'],
		],
	},
	'files/q4-invoices.csv': {
		lines: [
			'invoice,customer,amount,due',
			'in_1042,Acme Ltd,1200.00,2026-12-01',
			'in_1047,Acme Ltd,480.00,2026-12-05',
			'in_1051,Acme Ltd,2150.00,2026-12-09',
		],
		log: [
			['9d41b77', 'file: q4-invoices.csv from stripe'],
			['4f0a7c1', 'file: december export'],
		],
	},
};

const DEFAULT_FILE = 'notes/acme.md';

/* ── drawing helpers ─────────────────────────────────────── */

/** The two outer tangents between a small circle and a large one. */
function tangents(
	[x1, y1, r1]: [number, number, number],
	[x2, y2, r2]: [number, number, number],
) {
	const d = Math.hypot(x2 - x1, y2 - y1);
	const th = Math.atan2(y2 - y1, x2 - x1);
	const a = Math.acos((r1 - r2) / d);
	return [th + a, th - a].map(
		(g) =>
			`M ${(x1 + r1 * Math.cos(g)).toFixed(1)} ${(y1 + r1 * Math.sin(g)).toFixed(1)} L ${(x2 + r2 * Math.cos(g)).toFixed(1)} ${(y2 + r2 * Math.sin(g)).toFixed(1)}`,
	);
}

/** A small key plan of sheet A-101, outlines only, with the memory room toned. */
function KeyPlan({ x, y, s }: { x: number; y: number; s: number }) {
	const rooms: [number, number, number, number][] = [
		[130, 220, 120, 180],
		[130, 400, 120, 110],
		[250, 110, 180, 400],
		[430, 110, 120, 110],
		[430, 220, 120, 290],
		[550, 160, 380, 300],
	];
	return (
		<g transform={`translate(${x - 130 * s} ${y - 110 * s}) scale(${s})`}>
			<rect className="bpd-key-room" x={130} y={400} width={120} height={110} />
			{rooms.map(([rx, ry, w, h]) => (
				<rect
					key={`${rx}-${ry}`}
					className="bpd-key"
					x={rx}
					y={ry}
					width={w}
					height={h}
				/>
			))}
			<path
				className="bpd-key bpd-key-beyond"
				d="M 930 160 H 1010 M 930 460 H 1010"
			/>
		</g>
	);
}

function DetailBubble({ x, y, r = 16 }: { x: number; y: number; r?: number }) {
	return (
		<g className="bpd-bubble">
			<circle cx={x} cy={y} r={r} />
			<line x1={x - r} y1={y} x2={x + r} y2={y} />
			<text x={x} y={y - 4} textAnchor="middle">
				4
			</text>
			<text className="bpd-bubble-sm" x={x} y={y + 11} textAnchor="middle">
				A-401
			</text>
		</g>
	);
}

/** The ruled file tree. Files are buttons; clicking one shows it. */
function Tree({
	x,
	y,
	w,
	rowH,
	indent,
	selected,
	onSelect,
	clipId,
}: {
	x: number;
	y: number;
	w: number;
	rowH: number;
	indent: number;
	selected: string;
	onSelect: (p: string) => void;
	clipId: string;
}) {
	const mid = (i: number) => y + i * rowH + rowH / 2;
	const guides: string[] = [];
	TREE.forEach((e, i) => {
		if (e.depth === 0) return;
		// find this entry's parent row
		let p = i - 1;
		while (p >= 0 && TREE[p].depth >= e.depth) p--;
		const gx = x + (e.depth - 1) * indent + 5;
		guides.push(`M ${gx} ${mid(p) + 7} V ${mid(i)} H ${gx + indent - 9}`);
	});

	const key = (p: string) => (ev: KeyboardEvent<SVGGElement>) => {
		if (ev.key === 'Enter' || ev.key === ' ') {
			ev.preventDefault();
			onSelect(p);
		}
	};

	return (
		<g clipPath={`url(#${clipId})`}>
			{TREE.map((e, i) => (
				<line
					key={`r${e.name}`}
					className="bpd-rule"
					x1={x - 8}
					x2={x + w}
					y1={y + (i + 1) * rowH}
					y2={y + (i + 1) * rowH}
				/>
			))}
			<line
				className="bpd-rule bpd-rule-head"
				x1={x - 8}
				x2={x + w}
				y1={y}
				y2={y}
			/>
			<path className="bpd-guide" d={guides.join(' ')} />
			{TREE.map((e, i) => {
				const tx = x + e.depth * indent;
				const ty = mid(i) + 4;
				if (!e.path) {
					return (
						<text key={e.name} className="bpd-dir" x={tx} y={ty}>
							{e.name}
						</text>
					);
				}
				const on = e.path === selected;
				const p = e.path;
				return (
					<g
						key={e.name}
						className="bpd-row"
						role="button"
						tabIndex={0}
						aria-pressed={on}
						aria-label={`Show ${p}`}
						data-on={on || undefined}
						onClick={() => onSelect(p)}
						onKeyDown={key(p)}
					>
						<rect
							className="bpd-row-hit"
							x={x - 8}
							y={y + i * rowH + 1}
							width={w + 8}
							height={rowH - 2}
						/>
						{on ? (
							<rect
								className="bpd-row-mark"
								x={tx - 10}
								y={mid(i) - 2.5}
								width={5}
								height={5}
							/>
						) : null}
						<text className="bpd-file" x={tx} y={ty}>
							{e.name}
						</text>
					</g>
				);
			})}
			<text
				className="bpd-branch"
				x={x + w - 4}
				y={mid(0) + 4}
				textAnchor="end"
			>
				main
			</text>
		</g>
	);
}

/** The opened file: a ruled box with the path and its first lines. */
function FilePanel({
	x,
	y,
	w,
	path,
	lineH,
}: {
	x: number;
	y: number;
	w: number;
	path: string;
	lineH: number;
}) {
	const f = FILES[path];
	const h = 40 + 5 * lineH + 44;
	return (
		<g className="bpd-panel" aria-live="polite">
			<rect className="bpd-panel-box" x={x} y={y} width={w} height={h} />
			<line
				className="bpd-panel-rule"
				x1={x}
				x2={x + w}
				y1={y + 34}
				y2={y + 34}
			/>
			<text className="bpd-tag" x={x + 14} y={y + 21}>
				FILE
			</text>
			<text className="bpd-panel-path" x={x + 58} y={y + 21.5}>
				{path}
			</text>
			{f.lines.map((l, i) => (
				<text
					key={l}
					className={i === 0 ? 'bpd-md bpd-md-h' : 'bpd-md'}
					x={x + 14}
					y={y + 34 + 26 + i * lineH}
				>
					{l}
				</text>
			))}
			<line
				className="bpd-panel-rule bpd-panel-rule-soft"
				x1={x}
				x2={x + w}
				y1={y + h - 30}
				y2={y + h - 30}
			/>
			<text className="bpd-hint" x={x + 14} y={y + h - 11}>
				Pick a file in the tree to read it.
			</text>
		</g>
	);
}

function Commits({
	x,
	y,
	path,
	lineH,
	clipId,
}: {
	x: number;
	y: number;
	path: string;
	lineH: number;
	clipId?: string;
}) {
	return (
		<g clipPath={clipId ? `url(#${clipId})` : undefined}>
			<text className="bpd-cmd" x={x} y={y}>
				$ git log --oneline {path}
			</text>
			{FILES[path].log.map(([sha, msg], i) => (
				<text key={sha} className="bpd-commit" x={x} y={y + (i + 1) * lineH}>
					<tspan className="bpd-sha">{sha}</tspan>
					{'  '}
					{msg}
				</text>
			))}
		</g>
	);
}

/** A leader: a dot on the drawing, a straight line, a short shoulder, the note. */
function Leader({
	from,
	to,
	lines,
}: {
	from: [number, number];
	to: [number, number];
	lines: string[];
}) {
	const [fx, fy] = from;
	const [tx, ty] = to;
	return (
		<g>
			<circle className="bpd-dot" cx={fx} cy={fy} r={2.2} />
			<path
				className="bpd-leader"
				d={`M ${fx} ${fy} L ${tx} ${ty} H ${tx + 14}`}
			/>
			{lines.map((l, i) => (
				<text
					key={l}
					className={i === 0 ? 'bpd-note' : 'bpd-note bpd-note-2'}
					x={tx + 22}
					y={ty + 4 + i * 18}
				>
					{l}
				</text>
			))}
		</g>
	);
}

/** Enlarged walls of the memory room, cut by the detail circle. */
function CutWalls({
	clipId,
	hatch,
	left,
	bottom,
	t,
}: {
	clipId: string;
	hatch: string;
	left: number;
	bottom: number;
	t: number;
}) {
	return (
		<g clipPath={`url(#${clipId})`}>
			<path
				className="bpd-wall"
				fill={`url(#${hatch})`}
				d={`M ${left - t} 0 H ${left} V ${bottom - t} H 2000 V ${bottom} H ${left - t} Z`}
			/>
		</g>
	);
}

const MONO_W = 7.2; // IBM Plex Mono advance at 12px

/* ── the detail, as drawn for a wide sheet ───────────────── */

function WideDetail({
	id,
	selected,
	onSelect,
}: {
	id: string;
	selected: string;
	onSelect: (p: string) => void;
}) {
	const C: [number, number, number] = [470, 330, 250];
	const small: [number, number, number] = [52, 139, 22];
	const [ta, tb] = tangents(small, C);
	const tree = { x: 310, y: 142, w: 330, rowH: 27, indent: 20 };
	const rowMid = (i: number) => tree.y + i * tree.rowH + tree.rowH / 2;
	const endOf = (i: number) =>
		tree.x + TREE[i].depth * tree.indent + TREE[i].name.length * MONO_W + 10;

	return (
		<svg
			className="bpd-svg bpd-wide"
			viewBox="0 0 1180 640"
			role="group"
			aria-labelledby={`${id}-t`}
		>
			<title id={`${id}-t`}>
				Detail 4 on sheet A-401: the memory room from the plan, enlarged. Inside
				is the agent’s memory, a git repo you own, drawn as a file tree.
			</title>
			<defs>
				<clipPath id={`${id}-c`}>
					<circle cx={C[0]} cy={C[1]} r={C[2] - 1} />
				</clipPath>
				<pattern
					id={`${id}-h`}
					width="7"
					height="7"
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(45)"
				>
					<line className="bpd-hatch" x1="0" y1="0" x2="0" y2="7" />
				</pattern>
			</defs>

			{/* key plan */}
			<text className="bpd-tag" x={40} y={52}>
				KEY PLAN · A-101
			</text>
			<KeyPlan x={40} y={70} s={0.2} />
			<circle className="bpd-small" cx={small[0]} cy={small[1]} r={small[2]} />
			<line className="bpd-leader" x1={52} y1={161} x2={52} y2={182} />
			<DetailBubble x={52} y={198} />

			{/* the cut: tangents from the key plan to the detail */}
			<path className="bpd-tangent" d={`${ta} ${tb}`} />

			{/* the detail circle */}
			<circle className="bpd-paper" cx={C[0]} cy={C[1]} r={C[2]} />
			<CutWalls
				clipId={`${id}-c`}
				hatch={`${id}-h`}
				left={276}
				bottom={546}
				t={26}
			/>
			<Tree
				{...tree}
				selected={selected}
				onSelect={onSelect}
				clipId={`${id}-c`}
			/>
			<Commits
				x={tree.x - 6}
				y={448}
				path={selected}
				lineH={21}
				clipId={`${id}-c`}
			/>
			<circle className="bpd-detail" cx={C[0]} cy={C[1]} r={C[2]} />

			{/* annotations */}
			<Leader
				from={[endOf(0) + 2, rowMid(0)]}
				to={[760, 112]}
				lines={['You own the repo:', 'clone it, read it, move it.']}
			/>
			<Leader
				from={[endOf(3), rowMid(3)]}
				to={[760, 200]}
				lines={['Your agent writes here.']}
			/>
			<Leader
				from={[
					tree.x - 6 + (9 + FILES[selected].log[0][1].length) * MONO_W + 8,
					448 + 21 - 4,
				]}
				to={[760, 520]}
				lines={['Every change is a commit.']}
			/>

			<FilePanel x={760} y={250} w={380} path={selected} lineH={22} />

			{/* detail title */}
			<DetailBubble x={56} y={598} r={19} />
			<text className="bpd-title" x={88} y={594}>
				MEMORY REPO
			</text>
			<line className="bpd-title-rule" x1={88} x2={300} y1={602} y2={602} />
			<text className="bpd-scale" x={88} y={620}>
				Detail · scale 1 repo
			</text>
		</svg>
	);
}

/* ── the detail, recomposed for a phone ──────────────────── */

const KEYNOTES = [
	'You own the repo: clone it, read it, move it.',
	'Your agent writes here.',
	'Every change is a commit.',
];

function NarrowDetail({
	id,
	selected,
	onSelect,
}: {
	id: string;
	selected: string;
	onSelect: (p: string) => void;
}) {
	const C: [number, number, number] = [180, 340, 158];
	const small: [number, number, number] = [28.4, 88.3, 14];
	const [ta, tb] = tangents(small, C);
	const tree = { x: 82, y: 214, w: 208, rowH: 23, indent: 17 };
	const rowMid = (i: number) => tree.y + i * tree.rowH + tree.rowH / 2;
	const mono = 6.6; // at 11px

	const Marker = ({ x, y, n }: { x: number; y: number; n: string }) => (
		<g className="bpd-marker">
			<circle cx={x} cy={y} r={7.5} />
			<text x={x} y={y + 3.3} textAnchor="middle">
				{n}
			</text>
		</g>
	);

	return (
		<svg
			className="bpd-svg bpd-narrow"
			viewBox="0 0 360 990"
			role="group"
			aria-labelledby={`${id}-t`}
		>
			<title id={`${id}-t`}>
				Detail 4 on sheet A-401: the memory room from the plan, enlarged. Inside
				is the agent’s memory, a git repo you own, drawn as a file tree.
			</title>
			<defs>
				<clipPath id={`${id}-c`}>
					<circle cx={C[0]} cy={C[1]} r={C[2] - 1} />
				</clipPath>
				<pattern
					id={`${id}-h`}
					width="6"
					height="6"
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(45)"
				>
					<line className="bpd-hatch" x1="0" y1="0" x2="0" y2="6" />
				</pattern>
			</defs>

			<text className="bpd-tag" x={20} y={26}>
				KEY PLAN · A-101
			</text>
			<KeyPlan x={20} y={40} s={0.14} />
			<circle className="bpd-small" cx={small[0]} cy={small[1]} r={small[2]} />
			<line className="bpd-leader" x1={42} y1={92} x2={150} y2={112} />
			<DetailBubble x={166} y={114} r={15} />
			<path className="bpd-tangent" d={`${ta} ${tb}`} />

			<circle className="bpd-paper" cx={C[0]} cy={C[1]} r={C[2]} />
			<CutWalls
				clipId={`${id}-c`}
				hatch={`${id}-h`}
				left={56}
				bottom={472}
				t={16}
			/>
			<Tree
				{...tree}
				selected={selected}
				onSelect={onSelect}
				clipId={`${id}-c`}
			/>
			<circle className="bpd-detail" cx={C[0]} cy={C[1]} r={C[2]} />
			<Marker
				x={tree.x + TREE[0].name.length * mono + 16}
				y={rowMid(0)}
				n="a"
			/>
			<Marker
				x={tree.x + 2 * tree.indent + TREE[3].name.length * mono + 16}
				y={rowMid(3)}
				n="b"
			/>

			<g className="bpd-narrow-log">
				<Commits x={20} y={530} path={selected} lineH={19} />
			</g>
			<Marker x={340} y={549} n="c" />

			{KEYNOTES.map((k, i) => (
				<g key={k}>
					<Marker x={27} y={612 + i * 24} n={'abc'[i]} />
					<text className="bpd-keynote" x={44} y={616 + i * 24}>
						{k}
					</text>
				</g>
			))}

			<FilePanel x={20} y={706} w={320} path={selected} lineH={20} />

			<DetailBubble x={36} y={952} r={17} />
			<text className="bpd-title" x={64} y={948}>
				MEMORY REPO
			</text>
			<line className="bpd-title-rule" x1={64} x2={250} y1={956} y2={956} />
			<text className="bpd-scale" x={64} y={974}>
				Detail · scale 1 repo
			</text>
		</svg>
	);
}

/**
 * Sheet A-401, a detail: the memory room from the plan, enlarged until the
 * repo inside it is legible. Pick a file in the tree to read it.
 */
export function MemorySheet() {
	const [selected, setSelected] = useState(DEFAULT_FILE);
	const id = useId().replace(/:/g, '');
	return (
		<Sheet
			number="A-401"
			title="Detail"
			scale="1 repo"
			heading={
				<>
					<h2>Memory you own</h2>
					<p>
						Your agent keeps its notes, logs and files in a git repo that
						belongs to you.
					</p>
				</>
			}
			notes={[
				'Your agent writes what it learns to notes/, what it did to log/, and what it was given to files/.',
				'Every change is a commit, so you can see what changed and when.',
				'The repo is yours: clone it, read it, or move it somewhere else.',
			]}
		>
			<div className="bpd">
				<WideDetail id={`${id}w`} selected={selected} onSelect={setSelected} />
				<NarrowDetail
					id={`${id}n`}
					selected={selected}
					onSelect={setSelected}
				/>
			</div>
		</Sheet>
	);
}
