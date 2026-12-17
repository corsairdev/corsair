import type { ReactNode } from 'react';

/*
 * Sheet A-101: the plan of the one building. Only Corsair is drawn: the door,
 * the check, the keys and the archive, which are Corsair's own jobs. A request
 * comes in through the door as one line, becomes four calls, and three of them
 * leave by the far wall. The apps are not in the building: past the match line
 * each call points to the sheet its app is drawn on, and the app is named only
 * in the margin beside that reference, outside the drawing.
 *
 * Two compositions of the same plan: wide (left to right) and tall (top to
 * bottom, for phones). No label inside either drawing names an app.
 */

export type Ref = { sheet: string; app: string; op: string };

type Rect = [number, number, number, number];

/** An axis-aligned wall from (x1, y1) to (x2, y2), t thick, with openings cut out. */
function wall(
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	t: number,
	openings: [number, number][] = [],
): Rect[] {
	const horizontal = y1 === y2;
	const a = horizontal ? Math.min(x1, x2) : Math.min(y1, y2);
	const b = horizontal ? Math.max(x1, x2) : Math.max(y1, y2);
	const cuts = [...openings].sort((p, q) => p[0] - q[0]);
	const runs: [number, number][] = [];
	let at = a;
	for (const [o0, o1] of cuts) {
		if (o0 > at) runs.push([at, o0]);
		at = Math.max(at, o1);
	}
	if (at < b) runs.push([at, b]);
	return runs.map(([r0, r1]) =>
		horizontal ? [r0, y1 - t / 2, r1 - r0, t] : [x1 - t / 2, r0, t, r1 - r0],
	);
}

function Walls({
	rects,
	kind,
	fill,
}: {
	rects: Rect[];
	kind: 'ext' | 'part';
	/** The hatch the cut walls are filled with. */
	fill?: string;
}) {
	return (
		<g className={`ssb-${kind}`} fill={fill}>
			{rects.map(([x, y, w, h]) => (
				<rect key={`${x}-${y}-${w}-${h}`} x={x} y={y} width={w} height={h} />
			))}
		</g>
	);
}

/** A room tag: number in a circle, the room's name in capitals, a short line under it. */
function Tag({
	x,
	y,
	n,
	name,
	sub,
	mono,
}: {
	x: number;
	y: number;
	n: number;
	name: string;
	sub: string;
	mono?: boolean;
}) {
	return (
		<g className="ssb-tag">
			<circle cx={x + 9} cy={y - 4} r={9} />
			<text className="ssb-tag-n" x={x + 9} y={y - 0.5} textAnchor="middle">
				{n}
			</text>
			<text className="ssb-tag-name" x={x + 25} y={y}>
				{name}
			</text>
			<text className={mono ? 'ssb-tag-mono' : 'ssb-tag-sub'} x={x} y={y + 18}>
				{sub}
			</text>
		</g>
	);
}

/** A sheet reference: a circle split across, the call above and the sheet it continues on below. */
function Bubble({
	x,
	y,
	r,
	n,
	sheet,
}: {
	x: number;
	y: number;
	r: number;
	n: number;
	sheet: string;
}) {
	return (
		<g className="ssb-bubble">
			<circle cx={x} cy={y} r={r} />
			<line x1={x - r} x2={x + r} y1={y} y2={y} />
			<text className="ssb-bubble-n" x={x} y={y - r * 0.28} textAnchor="middle">
				{n}
			</text>
			<text
				className="ssb-bubble-sheet"
				x={x}
				y={y + r * 0.5}
				textAnchor="middle"
			>
				{sheet}
			</text>
		</g>
	);
}

/** The architect's red pen around a small box. */
function cloud(x: number, y: number, w: number, h: number, size: number) {
	const parts = [`M ${x} ${y}`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const len = Math.hypot(x1 - x0, y1 - y0);
		const n = Math.max(2, Math.round(len / size));
		const r = len / n / 2 + 0.4;
		for (let i = 1; i <= n; i++) {
			const px = x0 + ((x1 - x0) * i) / n;
			const py = y0 + ((y1 - y0) * i) / n;
			parts.push(`A ${r} ${r} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}`);
		}
	};
	run(x, y, x + w, y);
	run(x + w, y, x + w, y + h);
	run(x + w, y + h, x, y + h);
	run(x, y + h, x, y);
	return parts.join(' ');
}

function Defs({ id }: { id: string }) {
	return (
		<defs>
			<pattern
				id={id}
				width="6"
				height="6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<line x1="0" y1="0" x2="0" y2="6" className="ssb-hatch" />
			</pattern>
		</defs>
	);
}

/** The app names, set in the margin beside their references, outside the drawing. */
function Margin({
	refs,
	at,
	w,
	h,
	align,
}: {
	refs: Ref[];
	at: [number, number][];
	w: number;
	h: number;
	align: 'start' | 'center';
}) {
	return (
		<ol className="ssb-margin" data-align={align}>
			{refs.map((r, i) => (
				<li
					key={r.sheet + r.op}
					style={{
						left: `${(at[i][0] / w) * 100}%`,
						top: `${(at[i][1] / h) * 100}%`,
					}}
				>
					<span className="ssb-margin-app">
						<code>{r.sheet}</code> {r.app}
					</span>
					<code className="ssb-margin-op">{r.op}</code>
				</li>
			))}
		</ol>
	);
}

function Frame({
	className,
	w,
	h,
	label,
	children,
	margin,
}: {
	className: string;
	w: number;
	h: number;
	label: string;
	children: ReactNode;
	margin: ReactNode;
}) {
	return (
		<div className={`ssb-frame ${className}`}>
			<svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
				{children}
			</svg>
			{margin}
		</div>
	);
}

const LABEL =
	'Plan of the one building. A request comes in through the door, becomes four calls at the check, three pass the keys and the archive and leave by the far wall toward the sheets their apps are drawn on; the fourth waits at the check for your OK.';

/** Wide: the door on the left, the way out on the right. */
function Wide({ refs }: { refs: Ref[] }) {
	const W = 1176;
	const H = 540;
	const T = 14;
	const t = 6;
	const lanes = [252, 264, 276, 288];
	const bubbles: [number, number][] = [
		[960, 160],
		[960, 270],
		[960, 380],
	];
	const ext = [
		...wall(113, 70, 767, 70, T),
		...wall(113, 470, 767, 470, T),
		...wall(120, 77, 120, 463, T, [[242, 298]]),
		...wall(760, 77, 760, 463, T, [[242, 298]]),
	];
	const part = [
		...wall(300, 77, 300, 463, t, [[242, 298]]),
		...wall(500, 77, 500, 463, t, [[242, 298]]),
		...wall(503, 200, 753, 200, t, [[670, 710]]),
		...wall(503, 340, 753, 340, t, [[670, 710]]),
	];
	return (
		<Frame
			className="ssb-wide"
			w={W}
			h={H}
			label={LABEL}
			margin={
				<Margin
					refs={refs}
					at={bubbles.map(([x, y]) => [x + 40, y])}
					w={W}
					h={H}
					align="start"
				/>
			}
		>
			<Defs id="ssb-hatch-w" />

			{/* structural grid */}
			<g className="ssb-grid">
				{[
					[120, 'A'],
					[300, 'B'],
					[500, 'C'],
					[760, 'D'],
				].map(([x, l]) => (
					<g key={l}>
						<line x1={x} x2={x} y1={46} y2={494} />
						<circle cx={x} cy={30} r={12} />
						<text x={x} y={34} textAnchor="middle">
							{l}
						</text>
					</g>
				))}
			</g>

			<Walls rects={ext} kind="ext" fill="url(#ssb-hatch-w)" />
			<Walls rects={part} kind="part" />

			{/* the door: leaf open into the room, and its swing */}
			<g className="ssb-door">
				<line x1={127} y1={242} x2={177} y2={242} />
				<path d="M 177 242 A 50 50 0 0 1 127 292" />
			</g>

			{/* furniture: the key cabinet and the archive stacks */}
			<g className="ssb-furn">
				<rect x={600} y={84} width={136} height={20} />
				{Array.from({ length: 8 }, (_, i) => (
					<circle key={i} cx={610 + i * 16.5} cy={94} r={3} />
				))}
				{[384, 408, 432].map((y) => (
					<g key={y}>
						<rect x={620} y={y} width={120} height={14} />
						{[650, 680, 710].map((x) => (
							<line key={x} x1={x} x2={x} y1={y} y2={y + 14} />
						))}
					</g>
				))}
			</g>

			{/* the check line */}
			<g className="ssb-check">
				<line x1={440} x2={440} y1={84} y2={456} />
				<text x={434} y={450} textAnchor="end">
					Check line
				</text>
			</g>

			{/* the request: one line in, four calls after the split */}
			<g className="ssb-path">
				<path d="M 40 270 H 380" />
				{lanes.map((y) => (
					<path key={y} d={`M 380 270 L 400 ${y}`} />
				))}
				{lanes.slice(0, 3).map((y, i) => (
					<path
						key={y}
						d={`M 400 ${y} H 872 L ${bubbles[i][0] - 24} ${bubbles[i][1]}`}
					/>
				))}
				<path d={`M 400 ${lanes[3]} H 436`} />
			</g>
			<circle className="ssb-node" cx={380} cy={270} r={3.5} />
			{lanes.slice(0, 3).map((y) => (
				<circle key={y} className="ssb-pass" cx={440} cy={y} r={2.6} />
			))}
			<text className="ssb-note" x={40} y={258}>
				Your agent
			</text>

			{/* keys used on the way past, filed on the way out */}
			<g className="ssb-lead">
				<path d={`M 690 104 V ${lanes[0]}`} />
				<path d={`M 700 ${lanes[2]} V 384`} />
			</g>
			<circle className="ssb-key" cx={690} cy={lanes[0]} r={3} />
			<circle className="ssb-key" cx={700} cy={lanes[2]} r={3} />

			{/* the call that waits */}
			<g className="ssb-wait">
				<path d={cloud(422, lanes[3] - 9, 36, 18, 9)} />
				<text
					className="ssb-wait-op"
					x={432}
					y={lanes[3] + 32}
					textAnchor="end"
				>
					4 · refunds.create
				</text>
				<text
					className="ssb-wait-note"
					x={432}
					y={lanes[3] + 49}
					textAnchor="end"
				>
					waits for your OK
				</text>
			</g>

			<Tag x={140} y={120} n={1} name="DOOR" sub="mcp.corsair.dev/mcp" mono />
			<Tag x={320} y={120} n={2} name="CHECK" sub="Your mode decides" />
			<Tag x={520} y={140} n={3} name="KEYS" sub="Held by Corsair" />
			<Tag x={520} y={384} n={4} name="ARCHIVE" sub="A repo you own" />

			{/* the match line: the drawing continues on the app sheets */}
			<g className="ssb-match">
				<line x1={850} x2={850} y1={46} y2={494} />
				<text x={842} y={494} transform="rotate(-90 842 494)">
					Match line
				</text>
				<text x={842} y={232} transform="rotate(-90 842 232)">
					See the app sheets
				</text>
			</g>
			{bubbles.map(([x, y], i) => (
				<Bubble key={y} x={x} y={y} r={24} n={i + 1} sheet={refs[i].sheet} />
			))}

			{/* one dimension: the whole building is one URL */}
			<g className="ssb-dim">
				<line x1={120} x2={760} y1={512} y2={512} />
				<line x1={120} x2={120} y1={500} y2={520} />
				<line x1={760} x2={760} y1={500} y2={520} />
				<line x1={114} x2={126} y1={518} y2={506} />
				<line x1={754} x2={766} y1={518} y2={506} />
				<text x={440} y={506} textAnchor="middle">
					One building · one URL
				</text>
			</g>
		</Frame>
	);
}

/** Tall: the door at the top, the way out at the bottom. */
function Tall({ refs }: { refs: Ref[] }) {
	const W = 360;
	const H = 820;
	const T = 12;
	const t = 5;
	const lanes = [168, 176, 184, 192];
	const bubbles: [number, number][] = [
		[70, 712],
		[180, 712],
		[290, 712],
	];
	const ext = [
		...wall(24, 84, 336, 84, T, [[160, 200]]),
		...wall(24, 600, 336, 600, T, [[160, 200]]),
		...wall(30, 90, 30, 594, T),
		...wall(330, 90, 330, 594, T),
	];
	const part = [
		...wall(36, 200, 324, 200, t, [[160, 200]]),
		...wall(36, 300, 324, 300, t, [[160, 200]]),
		...wall(150, 302, 150, 594, t, [[380, 420]]),
		...wall(210, 302, 210, 594, t, [[470, 510]]),
	];
	return (
		<Frame
			className="ssb-tall"
			w={W}
			h={H}
			label={LABEL}
			margin={
				<Margin
					refs={refs}
					at={bubbles.map(([x, y]) => [x, y + 34])}
					w={W}
					h={H}
					align="center"
				/>
			}
		>
			<Defs id="ssb-hatch-t" />
			<Walls rects={ext} kind="ext" fill="url(#ssb-hatch-t)" />
			<Walls rects={part} kind="part" />

			<g className="ssb-door">
				<line x1={160} y1={90} x2={160} y2={130} />
				<path d="M 160 130 A 40 40 0 0 0 200 90" />
			</g>

			<g className="ssb-furn">
				<rect x={42} y={330} width={16} height={130} />
				{Array.from({ length: 7 }, (_, i) => (
					<circle key={i} cx={50} cy={340 + i * 18} r={2.6} />
				))}
				{[520, 542, 564].map((y) => (
					<g key={y}>
						<rect x={226} y={y} width={92} height={12} />
						{[249, 272, 295].map((x) => (
							<line key={x} x1={x} x2={x} y1={y} y2={y + 12} />
						))}
					</g>
				))}
			</g>

			<g className="ssb-check">
				<line x1={42} x2={318} y1={252} y2={252} />
				<text x={318} y={246} textAnchor="end">
					Check line
				</text>
			</g>

			<g className="ssb-path">
				<path d="M 180 46 V 214" />
				{lanes.map((x) => (
					<path key={x} d={`M 180 214 L ${x} 230`} />
				))}
				{lanes.slice(0, 3).map((x, i) => (
					<path
						key={x}
						d={`M ${x} 230 V 656 L ${bubbles[i][0]} ${bubbles[i][1] - 22}`}
					/>
				))}
				<path d={`M ${lanes[3]} 230 V 248`} />
			</g>
			<circle className="ssb-node" cx={180} cy={214} r={3} />
			{lanes.slice(0, 3).map((x) => (
				<circle key={x} className="ssb-pass" cx={x} cy={252} r={2.2} />
			))}
			<text className="ssb-note" x={188} y={40}>
				Your agent
			</text>

			<g className="ssb-lead">
				<path d={`M 58 400 H ${lanes[0]}`} />
				<path d={`M ${lanes[2]} 490 H 240 V 520`} />
			</g>
			<circle className="ssb-key" cx={lanes[0]} cy={400} r={2.6} />
			<circle className="ssb-key" cx={lanes[2]} cy={490} r={2.6} />

			<g className="ssb-wait">
				<path d={cloud(lanes[3] - 8, 236, 16, 22, 7)} />
				<text className="ssb-wait-op" x={204} y={270}>
					4 · refunds.create
				</text>
				<text className="ssb-wait-note" x={204} y={286}>
					waits for your OK
				</text>
			</g>

			<Tag x={44} y={126} n={1} name="DOOR" sub="mcp.corsair.dev/mcp" mono />
			<Tag x={44} y={228} n={2} name="CHECK" sub="Your mode" />
			<Tag x={66} y={330} n={3} name="KEYS" sub="Corsair’s" />
			<Tag x={220} y={330} n={4} name="ARCHIVE" sub="Your repo" />

			<g className="ssb-match">
				<line x1={8} x2={352} y1={648} y2={648} />
				<text x={8} y={642}>
					Match line
				</text>
				<text x={352} y={642} textAnchor="end">
					See the app sheets
				</text>
			</g>
			{bubbles.map(([x, y], i) => (
				<Bubble key={x} x={x} y={y} r={22} n={i + 1} sheet={refs[i].sheet} />
			))}
		</Frame>
	);
}

/** Both compositions; CSS shows the one that fits. */
export function BuildingPlan({ refs }: { refs: Ref[] }) {
	return (
		<figure className="ssb">
			<Wide refs={refs} />
			<Tall refs={refs} />
			<figcaption>
				<span>Plan · the one building · Corsair</span>
				<span>Apps are not drawn here: each is its own sheet</span>
			</figcaption>
		</figure>
	);
}
