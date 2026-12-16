import type { CSSProperties } from 'react';

// The poster images: Ausstellung patterns (DESIGN.md, Bauhaus layer) redrawn at poster size,
// each one carrying its plate's product truth. Flat red, amber, blue and ink only; the only
// extrusion is ink, down and to the left. Motion lives in poster.css and pauses off screen.

type Vars = Record<`--${string}`, string>;
const v = (o: Vars) => o as CSSProperties;

/** The brand's hard 45° extrusion under a block at (x, y, w, h), d deep, down-left. */
export function extrusion(
	x: number,
	y: number,
	w: number,
	h: number,
	d: number,
) {
	return [
		[x, y],
		[x, y + h],
		[x + w, y + h],
		[x + w - d, y + h + d],
		[x - d, y + h + d],
		[x - d, y + d],
	]
		.map((p) => p.join(','))
		.join(' ');
}

/* Strip geometry for the Arc: centerline from (0, 520) rising to (640, 200). */
const SLOPE = -0.5;
const ANGLE = (Math.atan(SLOPE) * 180) / Math.PI;
const onStrip = (x: number) => 520 + SLOPE * x;
const PACKET = { from: 204, to: 476, size: 44 };

/**
 * Plate 00, Arc: the agent (lower left) and your apps (upper right) on one blue strip.
 * An amber block, one call, rides the strip; the red ring turns a notch for each one.
 */
export function ArcPoster() {
	const s = PACKET.size;
	const px = PACKET.from - s / 2;
	const py = onStrip(PACKET.from) - s / 2;
	const dx = PACKET.to - PACKET.from;
	const dy = onStrip(PACKET.to) - onStrip(PACKET.from);
	return (
		<svg
			viewBox="0 0 640 600"
			preserveAspectRatio="xMaxYMid meet"
			role="img"
			aria-labelledby="pst-arc-t"
		>
			<title id="pst-arc-t">
				A blue strip runs from your agent up to your apps; an amber block, one
				call, rides along it past a red ring and an ink band.
			</title>
			<circle
				className="pst-s-red pst-ring"
				cx={232}
				cy={268}
				r={160}
				strokeWidth={64}
				fill="none"
				pathLength={100}
				strokeDasharray="86 14"
			/>
			<path
				className="pst-f-ink"
				d="M372,88 H420 A180,180 0 0 1 420,448 H372 V372 H420 A104,104 0 0 0 420,164 H372 Z"
			/>
			<polygon
				className="pst-f-blue"
				points={`-20,${onStrip(-20) - 29} 660,${onStrip(660) - 29} 660,${onStrip(660) + 29} -20,${onStrip(-20) + 29}`}
			/>
			<text
				className="pst-svgsign pst-f-on"
				x={44}
				y={onStrip(44)}
				transform={`rotate(${ANGLE} 44 ${onStrip(44)})`}
				dominantBaseline="central"
			>
				AGENT
			</text>
			<text
				className="pst-svgsign pst-f-on"
				x={624}
				y={onStrip(624)}
				transform={`rotate(${ANGLE} 624 ${onStrip(624)})`}
				dominantBaseline="central"
				textAnchor="end"
			>
				APPS
			</text>
			<g
				className="pst-packet"
				style={v({ '--dx': `${dx}px`, '--dy': `${dy}px` })}
			>
				<polygon className="pst-f-ink" points={extrusion(px, py, s, s, 12)} />
				<rect className="pst-f-amber" x={px} y={py} width={s} height={s} />
			</g>
		</svg>
	);
}

const CAPS = [
	{
		y: 48,
		len: 480,
		fill: 'pst-f-red',
		text: 'pst-f-on',
		label: 'GMAIL',
		dx: 200,
	},
	{
		y: 160,
		len: 400,
		fill: 'pst-f-blue',
		text: 'pst-f-on',
		label: 'LINEAR',
		dx: 150,
	},
	{
		y: 272,
		len: 508,
		fill: 'pst-f-amber',
		text: 'pst-f-onamber',
		label: 'STRIPE',
		dx: 236,
	},
] as const;
const RAIL = { x: 40, w: 72 };
const CAP_H = 88;

/**
 * Plate 01, Capsule: every app hangs off one rail, the one MCP URL. Each capsule
 * is a connected app, anchored at the rail, stretching out and back; the open
 * outline is the rest of the catalog, waiting to be connected.
 */
export function CapsulePoster() {
	const x0 = RAIL.x + RAIL.w;
	const r = CAP_H / 2;
	return (
		<svg viewBox="0 0 640 560" role="img" aria-labelledby="pst-cap-t">
			<title id="pst-cap-t">
				Gmail, Linear and Stripe as capsules hanging off one ink rail, the MCP
				URL; an outlined capsule stands for the other 1,000+ apps.
			</title>
			{CAPS.map((c, i) => {
				const body = c.len - r;
				return (
					<g
						key={c.label}
						className="pst-capsule"
						style={v({
							'--s': ((body - c.dx) / body).toFixed(3),
							'--dx': `${-c.dx}px`,
							'--d': `${i * 0.7}s`,
						})}
					>
						<rect
							className={`${c.fill} pst-cap-body`}
							x={x0}
							y={c.y}
							width={body + 1}
							height={CAP_H}
						/>
						<circle
							className={`${c.fill} pst-cap-end`}
							cx={x0 + body}
							cy={c.y + r}
							r={r}
						/>
						<text
							className={`pst-svgsign pst-svgsign--lg ${c.text}`}
							x={x0 + 32}
							y={c.y + r}
							dominantBaseline="central"
						>
							{c.label}
						</text>
					</g>
				);
			})}
			<path
				className="pst-s-ink"
				fill="none"
				strokeWidth={3}
				d={`M${x0},385.5 H${x0 + 340 - r} A${r - 1.5},${r - 1.5} 0 0 1 ${x0 + 340 - r},470.5 H${x0}`}
			/>
			<text
				className="pst-svgsign pst-svgsign--lg pst-f-ink"
				x={x0 + 32}
				y={428}
				dominantBaseline="central"
			>
				1,000+ MORE
			</text>
			<rect
				className="pst-f-ink"
				x={RAIL.x}
				y={24}
				width={RAIL.w}
				height={512}
			/>
			<text
				className="pst-svgsign pst-f-on"
				x={RAIL.x + RAIL.w / 2}
				y={280}
				transform={`rotate(-90 ${RAIL.x + RAIL.w / 2} 280)`}
				textAnchor="middle"
				dominantBaseline="central"
			>
				ONE MCP URL
			</text>
		</svg>
	);
}

const LINE_X = 376;
const STEPS = [312, 248, 184, 120];
const STEP_H = 52;
const STEP_GAP = 12;
const GROUND = 520;

/**
 * Plate 04, Line: the repo's history. The blue line grows, each step is a
 * commit building out from it, and the red block, the newest note, drops in on top.
 */
export function LinePoster() {
	const topY = GROUND - STEPS.length * (STEP_H + STEP_GAP) + STEP_GAP;
	const sq = 96;
	const sx = LINE_X - STEPS[STEPS.length - 1]! + 12;
	const sy = topY - STEP_GAP - sq;
	return (
		<svg viewBox="0 0 560 560" role="img" aria-labelledby="pst-line-t">
			<title id="pst-line-t">
				Four blue steps, one per commit, stacked against a blue line; a red
				block, the newest note, lands on top.
			</title>
			<rect
				className="pst-f-blue pst-grow"
				x={LINE_X}
				y={40}
				width={8}
				height={GROUND - 40}
			/>
			{STEPS.map((w, i) => (
				<rect
					key={w}
					className="pst-f-blue pst-step"
					style={v({ '--d': `${0.35 * i}s` })}
					x={LINE_X - w}
					y={GROUND - (i + 1) * STEP_H - i * STEP_GAP}
					width={w}
					height={STEP_H}
				/>
			))}
			<g className="pst-drop">
				<polygon className="pst-f-ink" points={extrusion(sx, sy, sq, sq, 12)} />
				<rect className="pst-f-red" x={sx} y={sy} width={sq} height={sq} />
			</g>
			<rect className="pst-f-ink" x={24} y={GROUND} width={512} height={2} />
		</svg>
	);
}
