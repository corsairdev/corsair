'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Sheet } from './sheet';
import './plan-sheet.css';

/* ── drawing helpers ─────────────────────────────────────── */

type Rect = [x: number, y: number, w: number, h: number];

/** A horizontal wall from x1 to x2, centred on y. */
const H = (x1: number, x2: number, y: number, t: number): Rect => [
	x1,
	y - t / 2,
	x2 - x1,
	t,
];
/** A vertical wall from y1 to y2, centred on x. */
const V = (x: number, y1: number, y2: number, t: number): Rect => [
	x - t / 2,
	y1,
	t,
	y2 - y1,
];

function Walls({ rects, className }: { rects: Rect[]; className: string }) {
	return (
		<g className={className}>
			{rects.map(([x, y, w, h]) => (
				<rect key={`${x}-${y}-${w}-${h}`} x={x} y={y} width={w} height={h} />
			))}
		</g>
	);
}

/** Door leaf (heavy) and its swing (hairline). */
function Door({ leaf, swing }: { leaf: string; swing: string }) {
	return (
		<g>
			<path className="bpp-swing" d={swing} />
			<path className="bpp-leaf" d={leaf} />
		</g>
	);
}

function Bubble({ x, y, label }: { x: number; y: number; label: string }) {
	return (
		<g className="bpp-bubble">
			<circle cx={x} cy={y} r={11} />
			<text x={x} y={y + 3.8} textAnchor="middle">
				{label}
			</text>
		</g>
	);
}

/** A room tag: the note number in a circle, the room name, a short line. */
function RoomTag({
	x,
	y,
	n,
	name,
	desc,
	halo,
}: {
	x: number;
	y: number;
	n: string;
	name: string;
	desc?: string;
	halo?: boolean;
}) {
	const h = halo ? ' bpp-halo' : '';
	return (
		<g>
			<circle className="bpp-tag-ring" cx={x + 9} cy={y - 4} r={9} />
			<text className="bpp-tag-n" x={x + 9} y={y - 0.6} textAnchor="middle">
				{n}
			</text>
			<text className={`bpp-tag${h}`} x={x + 24} y={y}>
				{name}
			</text>
			{desc ? (
				<text className={`bpp-desc${h}`} x={x} y={y + 18}>
					{desc}
				</text>
			) : null}
		</g>
	);
}

/** A detail callout: a circle split by a line, detail number over sheet number. */
function DetailBubble({ x, y }: { x: number; y: number }) {
	return (
		<g className="bpp-bubble">
			<circle cx={x} cy={y} r={15} />
			<line x1={x - 15} y1={y} x2={x + 15} y2={y} />
			<text x={x} y={y - 3.5} textAnchor="middle">
				4
			</text>
			<text className="bpp-bubble-sm" x={x} y={y + 10} textAnchor="middle">
				A-401
			</text>
		</g>
	);
}

/** The architect's red pen: scallops bulging outward around a rectangle. */
function cloudPath(x: number, y: number, w: number, h: number, size = 9) {
	const parts = [`M ${x} ${y}`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const len = Math.hypot(x1 - x0, y1 - y0);
		const n = Math.max(2, Math.round(len / size));
		const r = len / n / 2 + 0.4;
		for (let i = 1; i <= n; i++) {
			const px = x0 + ((x1 - x0) * i) / n;
			const py = y0 + ((y1 - y0) * i) / n;
			parts.push(`A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${px} ${py}`);
		}
	};
	run(x, y, x + w, y);
	run(x + w, y, x + w, y + h);
	run(x + w, y + h, x, y + h);
	run(x, y + h, x, y);
	return parts.join(' ');
}

/** Shared <defs>: the hatch for the locked room, the reveal masks. */
function Defs({ id, paths }: { id: string; paths: string[] }) {
	return (
		<defs>
			<pattern
				id={`${id}-hatch`}
				width="6"
				height="6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<line className="bpp-hatch-line" x1="0" y1="0" x2="0" y2="6" />
			</pattern>
			{paths.map((d, i) => (
				<mask key={i} id={`${id}-reveal-${i}`} maskUnits="userSpaceOnUse">
					<path className={`bpp-reveal bpp-reveal-${i}`} d={d} pathLength={1} />
				</mask>
			))}
		</defs>
	);
}

/* ── the plan, as drawn for a wide sheet ─────────────────── */

const T = 10; // exterior wall
const t = 6; // partition
const b = 2.5; // bay partition

const APPS_TOP = [
	{ id: 'gmail', ops: 24 },
	{ id: 'slack', ops: 142 },
	{ id: 'github', ops: 1250 },
	{ id: 'notion', ops: 74 },
];
const APPS_BOTTOM = [
	{ id: 'stripe', ops: 557 },
	{ id: 'linear', ops: 431 },
	{ id: 'hubspot', ops: 35 },
	{ id: 'zendesk', ops: 11 },
];
const AGENTS = ['Claude', 'ChatGPT', 'Cursor', 'Codex'];

const ops = (n: number) => `${n.toLocaleString('en-US')} ops`;

const W_PATH_SLACK = 'M 112 310 L 132 298 H 692 V 206';
const W_PATH_STRIPE = 'M 112 310 L 132 322 H 524';

function WidePlan({ id }: { id: string }) {
	const bay = 95;
	const x0 = 550;
	const bayX = (i: number) => x0 + i * bay;
	const endX = x0 + 4 * bay; // 930
	const breakX = endX + 100; // 1030

	const exterior: Rect[] = [
		V(130, 215, 288, T),
		V(130, 332, 515, T),
		H(125, 255, 220, T),
		V(250, 105, 225, T),
		H(245, 555, 110, T),
		V(550, 105, 288, T),
		V(550, 332, 515, T),
		H(545, endX, 160, T),
		H(545, endX, 460, T),
		H(125, 555, 510, T),
	];
	const partitions: Rect[] = [
		H(130, 250, 400, t),
		V(250, 220, 268, t),
		V(250, 352, 400, t),
		V(250, 400, 440, t),
		V(250, 476, 510, t),
		V(430, 110, 145, t),
		V(430, 185, 288, t),
		V(430, 332, 510, t),
		H(430, 550, 220, t),
		V(endX, 160, 270, t),
		V(endX, 350, 460, t),
	];
	const bays: Rect[] = [1, 2, 3].flatMap((i) => [
		V(bayX(i), 160, 262, b),
		V(bayX(i), 358, 460, b),
	]);

	return (
		<svg
			className="bpp-svg bpp-wide"
			viewBox="-40 0 1180 640"
			role="img"
			aria-labelledby={`${id}-t`}
		>
			<title id={`${id}-t`}>
				Plan of the gateway. A request from Claude, ChatGPT, Cursor or Codex
				comes in through the entry, crosses the hall at mcp.corsair.dev/mcp,
				passes the check and reaches the Slack bay of the concourse, where
				slack.messages.post ran. A second request, stripe refunds.create, stops
				at the check and waits for your OK. The key room off the hall is locked;
				the agent never enters it.
			</title>
			<Defs id={id} paths={[W_PATH_SLACK, W_PATH_STRIPE]} />

			{/* grid: chain lines and bubbles */}
			<g className="bpp-grid">
				{[130, 250, 430, 550, breakX].map((x) => (
					<line key={x} x1={x} y1={42} x2={x} y2={548} />
				))}
				{[110, 310, 510].map((y) => (
					<line key={y} x1={124} y1={y} x2={breakX + 28} y2={y} />
				))}
			</g>
			{[130, 250, 430, 550, breakX].map((x, i) => (
				<Bubble key={x} x={x} y={28} label={String(i + 1)} />
			))}
			{[110, 310, 510].map((y, i) => (
				<Bubble key={y} x={breakX + 42} y={y} label={'ABC'[i]} />
			))}

			{/* the locked key room: hatched floor */}
			<rect
				x={430}
				y={110}
				width={120}
				height={110}
				fill={`url(#${id}-hatch)`}
			/>

			{/* walls */}
			<Walls rects={exterior} className="bpp-wall" />
			<Walls rects={partitions} className="bpp-wall" />
			<Walls rects={bays} className="bpp-bay" />

			{/* the last bay continues past the sheet: dashed, then a break line */}
			<g className="bpp-beyond">
				<path
					d={`M ${endX} 155 H ${breakX} M ${endX} 165 H ${breakX} M ${endX} 455 H ${breakX} M ${endX} 465 H ${breakX}`}
				/>
			</g>
			<path
				className="bpp-break"
				d={`M ${breakX} 140 V 300 L ${breakX + 7} 304 L ${breakX - 7} 316 L ${breakX} 320 V 480`}
			/>

			{/* doors */}
			<Door leaf="M 130 288 H 174" swing="M 130 332 A 44 44 0 0 0 174 288" />
			<Door leaf="M 250 476 H 214" swing="M 250 440 A 36 36 0 0 0 214 476" />
			<Door leaf="M 430 332 H 474" swing="M 430 288 A 44 44 0 0 1 474 332" />
			{/* key room door: shut */}
			<rect
				className="bpp-shut"
				x={427}
				y={145}
				width={6}
				height={40}
				fill={`url(#${id}-hatch)`}
			/>

			{/* bays: one app each */}
			{APPS_TOP.map((a, i) => (
				<g key={a.id}>
					<text
						className="bpp-bay-name"
						x={bayX(i) + bay / 2}
						y={186}
						textAnchor="middle"
					>
						{a.id}
					</text>
					<text
						className="bpp-bay-ops"
						x={bayX(i) + bay / 2}
						y={201}
						textAnchor="middle"
					>
						{ops(a.ops)}
					</text>
				</g>
			))}
			{APPS_BOTTOM.map((a, i) => (
				<g key={a.id}>
					<text
						className="bpp-bay-name"
						x={bayX(i) + bay / 2}
						y={428}
						textAnchor="middle"
					>
						{a.id}
					</text>
					<text
						className="bpp-bay-ops"
						x={bayX(i) + bay / 2}
						y={443}
						textAnchor="middle"
					>
						{ops(a.ops)}
					</text>
				</g>
			))}
			<text
				className="bpp-bay-name"
				x={(endX + breakX) / 2}
				y={306}
				textAnchor="middle"
			>
				+1,000 more
			</text>
			<text
				className="bpp-bay-ops"
				x={(endX + breakX) / 2}
				y={322}
				textAnchor="middle"
			>
				apps
			</text>

			{/* the agents, at the door */}
			<g className="bpp-fan">
				{AGENTS.map((_, i) => {
					const y = [266, 292, 334, 360][i];
					return <line key={y} x1={86} y1={y - 4} x2={112} y2={310} />;
				})}
				<circle cx={112} cy={310} r={2.5} />
			</g>
			{AGENTS.map((a, i) => (
				<text
					key={a}
					className="bpp-agent"
					x={80}
					y={[266, 292, 334, 360][i]}
					textAnchor="end"
				>
					{a}
				</text>
			))}

			{/* room tags (numbers are the general notes) */}
			<RoomTag x={142} y={248} n="1" name="ENTRY" desc="your agent" />
			<RoomTag x={264} y={150} n="2" name="HALL" desc="Corsair" />
			<RoomTag x={442} y={438} n="3" name="CHECK" desc="mode · Cautious" />
			<g>
				<rect className="bpp-paper" x={441} y={154} width={98} height={22} />
				<RoomTag x={444} y={170} n="4" name="KEY ROOM" />
			</g>
			<RoomTag
				x={784}
				y={316}
				n="5"
				name="CONCOURSE"
				desc="every operation"
				halo
			/>
			<DetailBubble x={160} y={440} />
			<text className="bpp-tag" x={142} y={480}>
				MEMORY
			</text>
			<text className="bpp-desc" x={142} y={496}>
				a repo you own
			</text>

			{/* the one URL, set along the hall */}
			<text className="bpp-url bpp-halo" x={340} y={287} textAnchor="middle">
				mcp.corsair.dev/mcp
			</text>

			{/* key room note */}
			<line className="bpp-leader" x1={470} y1={136} x2={470} y2={96} />
			<circle className="bpp-dot" cx={470} cy={136} r={2} />
			<text className="bpp-note" x={440} y={72}>
				Corsair holds every key.
			</text>
			<text className="bpp-note" x={440} y={89}>
				The agent never enters.
			</text>

			{/* request 1: through the check into the slack bay */}
			<g mask={`url(#${id}-reveal-0)`}>
				<path className="bpp-route" d={W_PATH_SLACK} />
			</g>
			<path className="bpp-arrow bpp-after" d="M 692 206 l -5 11 h 10 z" />
			<text className="bpp-op bpp-after" x={692} y={146} textAnchor="middle">
				slack.messages.post
				<tspan className="bpp-op-ran"> · ran</tspan>
			</text>

			{/* request 2: stops at the check */}
			<g mask={`url(#${id}-reveal-1)`}>
				<path className="bpp-route" d={W_PATH_STRIPE} />
			</g>
			<g className="bpp-after-2">
				<path className="bpp-hold" d="M 528 312 V 332" />
				<path className="bpp-pending" d="M 536 322 H 597 V 392" />
				<path className="bpp-red" d={cloudPath(506, 308, 36, 28)} />
				<path className="bpp-red bpp-red-leader" d="M 530 340 L 566 528" />
				<text className="bpp-red-note" x={572} y={538}>
					<tspan className="bpp-red-op">refunds.create</tspan> · waits for your
					OK
				</text>
			</g>

			{/* dimension string */}
			<g className="bpp-dim">
				{[130, 550, breakX].map((x) => (
					<line key={x} x1={x} y1={522} x2={x} y2={600} />
				))}
				<line x1={122} y1={592} x2={breakX + 8} y2={592} />
				{[130, 550, breakX].map((x) => (
					<line
						key={`t${x}`}
						className="bpp-tick"
						x1={x - 5}
						y1={597}
						x2={x + 5}
						y2={587}
					/>
				))}
			</g>
			<text className="bpp-dim-text" x={340} y={584} textAnchor="middle">
				1 URL
			</text>
			<text
				className="bpp-dim-text"
				x={(550 + breakX) / 2}
				y={584}
				textAnchor="middle"
			>
				1,000+ apps
			</text>
		</svg>
	);
}

/* ── the plan, recomposed for a phone: rooms stacked ─────── */

const N_PATH_SLACK = 'M 180 70 L 192 84 V 540 H 268';
const N_PATH_STRIPE = 'M 180 70 L 168 84 V 418';

function NarrowPlan({ id }: { id: string }) {
	const bay = 60;
	const y0 = 450;
	const bayY = (i: number) => y0 + i * bay;
	const endY = y0 + 4 * bay; // 690
	const breakY = endY + 66; // 756

	const exterior: Rect[] = [
		H(35, 158, 70, T),
		H(202, 235, 70, T),
		V(40, 65, 335, T),
		V(230, 65, 175, T),
		H(225, 325, 170, T),
		V(320, 165, 455, T),
		H(35, 140, 450, T),
		H(220, 325, 450, T),
		V(70, 445, endY, T),
		V(290, 445, endY, T),
	];
	const partitions: Rect[] = [
		V(130, 70, 170, t),
		H(40, 76, 170, t),
		H(112, 140, 170, t),
		H(220, 230, 170, t),
		H(40, 158, 330, t),
		H(202, 245, 330, t),
		H(285, 320, 330, t),
		V(210, 330, 450, t),
		H(70, 140, endY, t),
		H(220, 290, endY, t),
		// the check doorway into the concourse
		H(140, 158, 450, T),
		H(202, 220, 450, T),
	];
	const bays: Rect[] = [1, 2, 3].flatMap((i) => [
		H(70, 132, bayY(i), b),
		H(228, 290, bayY(i), b),
	]);

	return (
		<svg
			className="bpp-svg bpp-narrow"
			viewBox="0 0 360 880"
			role="img"
			aria-labelledby={`${id}-t`}
		>
			<title id={`${id}-t`}>
				Plan of the gateway, drawn top to bottom. A request from Claude,
				ChatGPT, Cursor or Codex enters, crosses the hall at
				mcp.corsair.dev/mcp, passes the check and reaches the Slack bay, where
				slack.messages.post ran. A second request, stripe refunds.create, stops
				at the check and waits for your OK. The key room is locked; the agent
				never enters it.
			</title>
			<Defs id={id} paths={[N_PATH_SLACK, N_PATH_STRIPE]} />

			<g className="bpp-grid">
				{[70, 170, 330, 450, breakY].map((y) => (
					<line key={y} x1={30} y1={y} x2={334} y2={y} />
				))}
				{[40, 180, 320].map((x) => (
					<line key={x} x1={x} y1={62} x2={x} y2={breakY + 26} />
				))}
			</g>
			{[70, 170, 330, 450, breakY].map((y, i) => (
				<Bubble key={y} x={346} y={y} label={String(i + 1)} />
			))}
			{[320, 180, 40].map((x, i) => (
				<Bubble key={x} x={x} y={breakY + 40} label={'ABC'[i]} />
			))}

			<rect
				x={210}
				y={330}
				width={110}
				height={120}
				fill={`url(#${id}-hatch)`}
			/>

			<Walls rects={exterior} className="bpp-wall" />
			<Walls rects={partitions} className="bpp-wall" />
			<Walls rects={bays} className="bpp-bay" />

			<g className="bpp-beyond">
				<path
					d={`M 65 ${endY} V ${breakY} M 75 ${endY} V ${breakY} M 285 ${endY} V ${breakY} M 295 ${endY} V ${breakY}`}
				/>
			</g>
			<path
				className="bpp-break"
				d={`M 54 ${breakY} H 172 L 176 ${breakY - 7} L 184 ${breakY + 7} L 188 ${breakY} H 306`}
			/>

			<Door leaf="M 158 70 V 114" swing="M 202 70 A 44 44 0 0 1 158 114" />
			<Door leaf="M 76 170 V 134" swing="M 112 170 A 36 36 0 0 0 76 134" />
			<Door leaf="M 158 330 V 374" swing="M 202 330 A 44 44 0 0 1 158 374" />
			<rect
				className="bpp-shut"
				x={245}
				y={327}
				width={40}
				height={6}
				fill={`url(#${id}-hatch)`}
			/>

			{APPS_BOTTOM.map((a, i) => (
				<g key={a.id}>
					<text
						className="bpp-bay-name"
						x={78}
						y={bayY(i) + 27}
						textAnchor="start"
					>
						{a.id}
					</text>
					<text className="bpp-bay-ops" x={78} y={bayY(i) + 42}>
						{ops(a.ops)}
					</text>
				</g>
			))}
			{APPS_TOP.map((a, i) => (
				<g key={a.id}>
					<text
						className="bpp-bay-name"
						x={282}
						y={bayY(i) + 27}
						textAnchor="end"
					>
						{a.id}
					</text>
					<text
						className="bpp-bay-ops"
						x={282}
						y={bayY(i) + 42}
						textAnchor="end"
					>
						{ops(a.ops)}
					</text>
				</g>
			))}
			<text className="bpp-bay-name" x={180} y={endY + 32} textAnchor="middle">
				+1,000 more apps
			</text>

			<g className="bpp-fan">
				{[64, 138, 222, 296].map((x) => (
					<line key={x} x1={x} y1={32} x2={180} y2={70} />
				))}
			</g>
			{AGENTS.map((a, i) => (
				<text
					key={a}
					className="bpp-agent"
					x={[64, 138, 222, 296][i]}
					y={24}
					textAnchor="middle"
				>
					{a}
				</text>
			))}

			<RoomTag x={206} y={98} n="1" name="ENTRY" />
			<text className="bpp-desc" x={206} y={116}>
				your agent
			</text>
			<RoomTag x={54} y={198} n="2" name="HALL" desc="Corsair" />
			<RoomTag x={52} y={356} n="3" name="CHECK" desc="mode · Cautious" />
			<rect className="bpp-paper" x={219} y={364} width={92} height={46} />
			<RoomTag x={222} y={380} n="4" name="KEY" />
			<text className="bpp-desc" x={222} y={400}>
				agent never enters
			</text>
			<g className="bpp-halo-group">
				<circle className="bpp-tag-ring" cx={180} cy={606} r={9} />
				<text className="bpp-tag-n" x={180} y={609.4} textAnchor="middle">
					5
				</text>
			</g>
			<text className="bpp-tag bpp-halo" x={180} y={634} textAnchor="middle">
				CONCOURSE
			</text>
			<DetailBubble x={66} y={110} />
			<text className="bpp-tag" x={50} y={150}>
				MEMORY
			</text>

			<text className="bpp-url bpp-halo" x={180} y={286} textAnchor="middle">
				mcp.corsair.dev/mcp
			</text>

			<g mask={`url(#${id}-reveal-0)`}>
				<path className="bpp-route" d={N_PATH_SLACK} />
			</g>
			<path className="bpp-arrow bpp-after" d="M 270 540 l -11 -5 v 10 z" />

			<g mask={`url(#${id}-reveal-1)`}>
				<path className="bpp-route" d={N_PATH_STRIPE} />
			</g>
			<g className="bpp-after-2">
				<path className="bpp-hold" d="M 158 422 H 178" />
				<path className="bpp-pending" d="M 168 430 V 480 H 104" />
				<path className="bpp-red" d={cloudPath(154, 402, 28, 28)} />
				<path className="bpp-red bpp-red-leader" d="M 152 420 L 140 420" />
				<text className="bpp-red-note bpp-red-op" x={52} y={412}>
					refunds.create
				</text>
				<text className="bpp-red-note" x={52} y={428}>
					waits for your OK
				</text>
			</g>

			{/* the run, keyed below the plan */}
			<g className="bpp-after">
				<path className="bpp-route" d="M 40 848 H 72" />
				<path className="bpp-arrow" d="M 76 848 l -10 -4.5 v 9 z" />
				<text className="bpp-op" x={86} y={852}>
					slack.messages.post
					<tspan className="bpp-op-ran"> · ran</tspan>
				</text>
			</g>
		</svg>
	);
}

/**
 * Sheet A-101, the plan: one request walked through the gateway. The dashed
 * routes draw once when the sheet comes into view, then rest.
 */
export function PlanSheet() {
	const ref = useRef<HTMLDivElement>(null);
	const [drawn, setDrawn] = useState(false);
	const id = useId().replace(/:/g, '');

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setDrawn(true);
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				setDrawn(true);
			},
			{ threshold: 0.35 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<Sheet
			number="A-101"
			title="Plan"
			scale="1 request"
			heading={
				<>
					<h2>How a request moves</h2>
					<p>
						Every call your agent makes comes in through one door and passes one
						check before it reaches an app.
					</p>
				</>
			}
			notes={[
				'Entry. Claude, ChatGPT, Cursor or Codex: any agent that speaks MCP.',
				<span key="hall">
					Hall. One URL, <code className="bpp-code">mcp.corsair.dev/mcp</code>,
					is the only way in.
				</span>,
				'Check. Every call is checked against your mode. In Cautious, reads and writes run; anything it can’t undo waits for your OK.',
				'Key room. Corsair holds every key. The agent never sees one.',
				'Concourse. Every operation of 1,000+ apps, past the check.',
			]}
		>
			<div ref={ref} className="bpp" data-drawn={drawn || undefined}>
				<WidePlan id={`${id}w`} />
				<NarrowPlan id={`${id}n`} />
			</div>
		</Sheet>
	);
}
