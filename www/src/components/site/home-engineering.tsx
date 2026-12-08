import type { CSSProperties } from 'react';

/**
 * The engineering behind it: webhooks, the index, and tools wrapped from how
 * agents call them. Three columns, each a wordless animation in the poster
 * palette (rust, amber, blue, ink) over its copy. Keyframes are in site.css
 * under "engineering". People link only on a shared email or the same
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
						<Art />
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

const vars = (o: Record<string, string>) => o as CSSProperties;

/** Three apps send changes down their wires; each lands as a lit cell in the index. */
function WebhookArt() {
	const rows = [
		{ y: 40, cls: 'acc', cell: [2, 0], at: '0s' },
		{ y: 80, cls: 'acc3', cell: [0, 1], at: '0.8s' },
		{ y: 120, cls: 'acc2', cell: [1, 2], at: '1.6s' },
	];
	return (
		<svg viewBox="0 0 240 160" className="eng-svg">
			<circle cx="30" cy="40" r="13" className="acc" />
			<rect x="17" y="67" width="26" height="26" className="acc3" />
			<path d="M30 106 L44 132 L16 132 Z" className="acc2" />
			{rows.map((r) => (
				<line key={r.y} x1="52" y1={r.y} x2="146" y2={r.y} className="wire" />
			))}
			{[0, 1, 2].map((row) =>
				[0, 1, 2].map((col) => (
					<rect
						key={`${row}${col}`}
						x={152 + col * 26}
						y={44 + row * 26}
						width="22"
						height="22"
						className="cell"
					/>
				)),
			)}
			{rows.map((r) => (
				<g key={`p${r.y}`}>
					<circle
						cx="52"
						cy={r.y}
						r="5"
						className={`${r.cls} wh-pulse`}
						style={{ animationDelay: r.at }}
					/>
					<rect
						x={152 + r.cell[0] * 26}
						y={44 + r.cell[1] * 26}
						width="22"
						height="22"
						className={`${r.cls} wh-lit`}
						style={{ animationDelay: r.at }}
					/>
				</g>
			))}
		</svg>
	);
}

/** Bob in four apps: four marks travel to the middle and become one person. */
function IndexArt() {
	const bobs = [
		{ x: 40, y: 34, dx: 80, dy: 46 },
		{ x: 200, y: 34, dx: -80, dy: 46 },
		{ x: 40, y: 132, dx: 80, dy: -52 },
		{ x: 200, y: 132, dx: -80, dy: -52 },
	];
	return (
		<svg viewBox="0 0 240 160" className="eng-svg">
			{bobs.map((b) => (
				<line
					key={`l${b.x}${b.y}`}
					x1={b.x}
					y1={b.y}
					x2="120"
					y2="80"
					className="wire dash"
				/>
			))}
			<circle cx="40" cy="34" r="20" className="tile acc" />
			<rect x="180" y="14" width="40" height="40" className="tile acc3" />
			<path d="M40 104 L64 148 L16 148 Z" className="tile acc2" />
			<path d="M180 148 L180 108 A40 40 0 0 1 220 148 Z" className="tile acc" />
			{bobs.map((b) => (
				<circle
					key={`b${b.x}${b.y}`}
					cx={b.x}
					cy={b.y}
					r="6"
					className="ink ix-bob"
					style={vars({ '--dx': `${b.dx}px`, '--dy': `${b.dy}px` })}
				/>
			))}
			<g className="ix-one">
				<circle cx="120" cy="70" r="9" className="ink" />
				<path d="M103 98 A17 17 0 0 1 137 98 Z" className="ink" />
			</g>
		</svg>
	);
}

/** Four calls hopped one by one, then fused into one block and crossed in one move. */
function WrapArt() {
	const blocks = [
		{ x: 32, cls: 'acc', dx: 32 },
		{ x: 76, cls: 'acc2', dx: 16 },
		{ x: 120, cls: 'acc3', dx: 0 },
		{ x: 164, cls: 'ink', dx: -16 },
	];
	return (
		<svg viewBox="0 0 240 160" className="eng-svg">
			<line x1="20" y1="112" x2="220" y2="112" className="wire" />
			{blocks.map((b) => (
				<rect
					key={b.x}
					x={b.x}
					y="80"
					width="28"
					height="28"
					className={`${b.cls} wr-block`}
					style={vars({ '--dx': `${b.dx}px` })}
				/>
			))}
			<circle cx="46" cy="64" r="7" className="ink wr-ball" />
		</svg>
	);
}
