import type { CSSProperties } from 'react';

/**
 * The engineering behind it: webhooks, the index, and tools wrapped from how
 * agents call them. Three columns, each a wordless animation built from the
 * Ausstellung pattern vocabulary (packages/brand design-catalog.html): thin
 * ink guides that draw in, ripples, halftone dots, capsules that stretch from
 * an anchored end, and a sun that passes. Same 160 × 96 viewBox as the
 * catalog's block family; keyframes are in site.css under "engineering".
 *
 * Facts behind the copy: people link only on a shared email or the same
 * login/provider id (hub packages/search/src/people.mjs); plugin webhook
 * handlers upsert the cached records search reads.
 */

const ROWS = [
	{
		id: 'webhooks',
		label: 'Webhooks',
		title: 'Always up to date',
		body: 'Every connected app sends Corsair a webhook the moment something changes. Your agent reads what is true now, not what was true at the last sync.',
		Art: WebhookArt,
	},
	{
		id: 'index',
		label: 'Index',
		title: 'One index, every app',
		body: 'Corsair indexes everything you connect and links the people in it. Bob in Slack, Gmail and Linear is one person, so “what did Bob send?” searches them all.',
		Art: IndexArt,
	},
	{
		id: 'wrapped',
		label: 'Wrapped tools',
		title: 'Shaped by how agents call',
		body: 'Millions of tool calls go through Corsair every day. When agents keep chaining the same calls, we wrap the chain into one tool and give it to every agent.',
		Art: WrapArt,
	},
] as const;

export function HomeEngineering() {
	return (
		<ol className="eng">
			{ROWS.map(({ id, label, title, body, Art }, i) => (
				<li key={id}>
					<div className="eng-art" aria-hidden="true">
						<svg viewBox="0 0 160 96" className="eng-svg">
							<Art />
						</svg>
					</div>
					<span className="eng-label">
						<b>{String(i + 1).padStart(2, '0')}</b> {label}
					</span>
					<h3>{title}</h3>
					<p>{body}</p>
				</li>
			))}
		</ol>
	);
}

const v = (o: Record<string, string>) => o as CSSProperties;

/** Guide lines in the Construct manner: hairlines that draw in, one after another. */
function Guide({
	x1,
	y1,
	x2,
	y2,
	d,
	cls = 'guide',
}: {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	d?: number;
	cls?: string;
}) {
	return (
		<line
			x1={x1}
			y1={y1}
			x2={x2}
			y2={y2}
			pathLength={1}
			className={cls}
			style={d === undefined ? undefined : v({ animationDelay: `${d}s` })}
		/>
	);
}

/**
 * Webhooks: the app ripples each time it changes, a packet rides the band to
 * the index, and the index's halftone swells in a ripple where it lands.
 */
function WebhookArt() {
	const dots = [];
	for (let r = 0; r < 6; r++)
		for (let c = 0; c < 6; c++) {
			const cx = 106 + 8 * c;
			const cy = 28 + 8 * r;
			dots.push(
				<circle
					key={`${r}${c}`}
					cx={cx}
					cy={cy}
					r={1.4}
					className="ink wh-dot"
					style={v({
						animationDelay: `${(0.84 + Math.hypot(cx - 100, cy - 48) * 0.014).toFixed(2)}s`,
					})}
				/>,
			);
		}
	return (
		<>
			<Guide x1={6} y1={48} x2={154} y2={48} cls="guide still" />
			<Guide x1={96} y1={6} x2={96} y2={90} cls="guide still" />
			{[0, 0.8, 1.6].map((d) => (
				<circle
					key={d}
					cx={30}
					cy={48}
					r={9}
					className="ring wh-ripple"
					style={v({ animationDelay: `${d}s` })}
				/>
			))}
			<circle cx={30} cy={48} r={9} className="acc" />
			<rect x={42} y={46} width={54} height={4} className="ink" />
			<rect x={42} y={41} width={12} height={5} className="acc2 wh-packet" />
			{dots}
		</>
	);
}

/**
 * Index: four apps in four shapes, each holding the same person (a paper dot).
 * Guides draw in from each to the center circle, which takes one red dot,
 * ripples once, and the guides draw back out.
 */
function IndexArt() {
	const from: [number, number][] = [
		[24, 22],
		[136, 20],
		[27, 74],
		[136, 76],
	];
	return (
		<>
			<Guide x1={6} y1={48} x2={154} y2={48} cls="guide still" />
			<Guide x1={80} y1={4} x2={80} y2={92} cls="guide still" />
			{from.map(([x, y], i) => (
				<Guide
					key={`${x}${y}`}
					x1={x}
					y1={y}
					x2={80}
					y2={48}
					d={i * 0.25}
					cls="guide ix-link"
				/>
			))}
			<polygon points="12,9 12,35 38,22" className="acc3" />
			<rect x={126} y={10} width={20} height={20} className="acc" />
			<rect x={12} y={68} width={30} height={12} rx={6} className="acc2" />
			<path d="M124 82 A12 12 0 0 1 148 82 Z" className="ink" />
			{[
				[21, 22],
				[136, 20],
				[27, 74],
				[136, 78],
			].map(([x, y]) => (
				<circle key={`p${x}${y}`} cx={x} cy={y} r={2.6} className="pap" />
			))}
			<circle cx={80} cy={48} r={16} className="ring ix-ripple" />
			<circle cx={80} cy={48} r={16} className="ink" />
			<circle cx={80} cy={48} r={6} className="acc ix-one" />
		</>
	);
}

/**
 * Wrapped tools: a sun steps across the bars over four capsules, one call at a time. Then a
 * single red capsule stretches from its anchored end over all four, and the
 * sun passes the whole length in one move.
 */
function WrapArt() {
	const parts = [
		{ x: 16, cls: 'acc' },
		{ x: 50, cls: 'acc2' },
		{ x: 84, cls: 'acc3' },
		{ x: 118, cls: 'ink' },
	];
	return (
		<>
			<Guide x1={6} y1={74} x2={154} y2={74} cls="guide still" />
			{Array.from({ length: 14 }, (_, i) => (
				<rect
					key={i}
					x={26 + 8 * i}
					y={6}
					width={2}
					height={36}
					className="ink stripe"
				/>
			))}
			{parts.map((p) => (
				<rect
					key={p.x}
					x={p.x}
					y={52}
					width={26}
					height={14}
					rx={7}
					className={`${p.cls} wr-part`}
				/>
			))}
			<rect
				x={16}
				y={52}
				width={128}
				height={14}
				rx={7}
				className="acc wr-long"
			/>
			<circle cx={29} cy={24} r={10} className="acc wr-sun" />
		</>
	);
}
