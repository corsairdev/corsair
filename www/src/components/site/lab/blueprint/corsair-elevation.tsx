'use client';

import { useEffect, useRef, useState } from 'react';

import './corsair-elevation.css';

/*
 * The Corsair gateway, drawn as a measured elevation at 1:200.
 *
 * The building grows from the Block mark: a square glazed face (the hall,
 * one door) and, behind it, its extrusion stepping down to the left at 45°
 * into a long cantilevered wing of identical bays (the app concourse).
 * One thin shell roofs the hall, rising off the extrusion and lifting toward
 * the forecourt, where a low canopy on pilotis cantilevers out.
 *
 * On A-001 the request card overlaps the top right of the drawing, so the
 * tall parts stay left of it and everything under it is low.
 * One drawing unit is one CSS pixel at 1440 wide; 7 units are one metre.
 */

const W = 1232;
const H = 224;
const M = 7; // units per metre
const G = 150; // ground, +0.00
const ROOF = G - 6 * M; // +6.00, top of the concourse roof
const SOFFIT = ROOF + 8;
const HT = G - 15 * M; // +15.00, top of the hall

const BAY = 2 * M; // one bay, 2 m
const GRID = 8 * M; // structural grid, 8 m
const HALL_L = 515;
const HALL_R = HALL_L + 15 * M; // the hall is a 15 m square
const SLOPE = HALL_L - (ROOF - HT); // where the 45° step starts

const wingCols = Array.from({ length: 7 }, (_, i) => HALL_L - (7 - i) * GRID);
const TIP = wingCols[0] - 9 * M; // the concourse cantilevers 9 m

const DOOR_W = 4 * M;
const DOOR_H = 4 * M;
const DOOR_L = (HALL_L + HALL_R) / 2 - DOOR_W / 2;
const DOOR_HEAD = G - DOOR_H;

const CANOPY = G - 4 * M; // +4.00
const CANOPY_SOFFIT = CANOPY + 4;
const canopyCols = Array.from({ length: 6 }, (_, i) => HALL_R + (i + 1) * GRID);
const CANOPY_TIP = canopyCols[canopyCols.length - 1] + 12 * M;

const lettered = [...wingCols, HALL_L, HALL_R, ...canopyCols];
const LETTERS = 'ABCDEFGHJKLMNPQ'; // no I, no O

const bayLines: number[] = [];
for (let x = HALL_L - BAY; x > wingCols[0]; x -= BAY) bayLines.push(x);

/** Bays tagged with an app, three bays apart, reading out from the hall. */
const tags = [
	'Linear',
	'Notion',
	'GitHub',
	'Stripe',
	'Slack',
	'Gmail',
	'+1,000',
].map((name, i) => ({ name, x: HALL_L - 5 * BAY - i * 3 * BAY - BAY / 2 }));

type Pt = [number, number];
type Cubic = [Pt, Pt, Pt, Pt];

/** y on a cubic Bézier at a given x (x monotonic along the curve). */
function yAt([p0, p1, p2, p3]: Cubic, x: number) {
	const at = (t: number, i: 0 | 1) => {
		const u = 1 - t;
		return (
			u * u * u * p0[i] +
			3 * u * u * t * p1[i] +
			3 * u * t * t * p2[i] +
			t * t * t * p3[i]
		);
	};
	const rising = p3[0] > p0[0];
	let lo = 0;
	let hi = 1;
	for (let k = 0; k < 32; k++) {
		const t = (lo + hi) / 2;
		if (at(t, 0) < x === rising) lo = t;
		else hi = t;
	}
	return at(lo, 1);
}
const seg = ([, p1, p2, p3]: Cubic) =>
	`C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${p3[0]} ${p3[1]}`;

/* the shell: off the extrusion on the left, lifting to a thin tip on the right */
const shellTop: Cubic = [
	[HALL_L - 6, HT - 2.5],
	[HALL_L + 42, HT - 5],
	[HALL_R - 12, HT - 14],
	[HALL_R + 38, HT - 33],
];
const shellSoffit: Cubic = [
	[HALL_R + 35, HT - 29.5],
	[HALL_R - 16, HT - 6],
	[HALL_L + 42, HT + 3.5],
	[HALL_L - 6, HT + 1.5],
];
/* the shell's edge beam, a fine line just under its top */
const shellEdge: Cubic = [
	[HALL_L - 6, HT - 0.4],
	[HALL_L + 42, HT - 2.6],
	[HALL_R - 12, HT - 11.4],
	[HALL_R + 36.5, HT - 31.2],
];
const shellPath = `M ${shellTop[0].join(' ')} ${seg(shellTop)} L ${shellSoffit[0].join(' ')} ${seg(shellSoffit)} Z`;
const shellTopPath = `M ${shellSoffit[3].join(' ')} L ${shellTop[0].join(' ')} ${seg(shellTop)}`;
const shellEdgePath = `M ${shellEdge[0].join(' ')} ${seg(shellEdge)}`;
const soffitAt = (x: number) => yAt(shellSoffit, x);
const SOFFIT_R = soffitAt(HALL_R);
const clerestory = (() => {
	const pts: string[] = [];
	for (let x = HALL_L; x < HALL_R; x += 2.5)
		pts.push(`${x} ${Math.min(HT, soffitAt(x)).toFixed(2)}`);
	pts.push(`${HALL_R} ${SOFFIT_R.toFixed(2)}`);
	return `M ${HALL_L} ${HT} L ${pts.join(' L ')} L ${HALL_R} ${HT} Z`;
})();

const LOBBY_R = canopyCols[2];

/** Millimetres, grouped with a thin space: 8 000. */
const mm = (units: number) =>
	Math.round((units / M) * 1000)
		.toString()
		.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const DIM_Y = G + 19;
const BUBBLE_Y = G + 41;
const dimPoints = [TIP, ...lettered, CANOPY_TIP];

const DATUM_X = 22;
const TITLE_X = TIP;

export function CorsairElevation({
	redPen = false,
}: {
	/** Mark the door in red pen (a revision cloud) instead of an ink note. */
	redPen?: boolean;
}) {
	const ref = useRef<HTMLElement>(null);
	const [seen, setSeen] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					setSeen(true);
					io.disconnect();
				}
			},
			{ threshold: 0.2 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const doorCx = DOOR_L + DOOR_W / 2;
	const facePanes = Array.from(
		{ length: 7 },
		(_, i) => HALL_L + 5 + ((i + 1) * (HALL_R - HALL_L - 10)) / 8,
	);
	const cloudBox = {
		x: DOOR_L - 8,
		y: DOOR_HEAD - 11,
		w: DOOR_W + 16,
		h: DOOR_H + 16,
	};

	return (
		<figure ref={ref} className={`bp-elevation bp-ce${seen ? ' is-seen' : ''}`}>
			<div
				className="bp-ce-scroll"
				role="region"
				aria-label="Elevation drawing"
				tabIndex={0}
			>
				<svg
					viewBox={`0 0 ${W} ${H}`}
					role="img"
					aria-labelledby="bp-ce-title bp-ce-desc"
				>
					<title id="bp-ce-title">Elevation of the Corsair gateway</title>
					<desc id="bp-ce-desc">
						A measured drawing of an imaginary modernist building: a square
						glazed entrance hall with one door, roofed by a thin shell that
						lifts toward the forecourt, and behind it a long cantilevered wing
						that steps down at 45° and runs out in identical bays, a few tagged
						Gmail, Slack, Stripe, GitHub, Notion and Linear, more than a
						thousand in all.
					</desc>
					<defs>
						<pattern
							id="bp-ce-earth"
							width="3.5"
							height="3.5"
							patternUnits="userSpaceOnUse"
							patternTransform="rotate(45)"
						>
							<line x1="0" y1="0" x2="0" y2="3.5" className="ce-hatch" />
						</pattern>
						<clipPath id="bp-ce-face">
							<rect
								x={HALL_L + 5}
								y={HT + 5}
								width={HALL_R - HALL_L - 10}
								height={G - HT - 5}
							/>
						</clipPath>
						<clipPath id="bp-ce-clere">
							<path d={clerestory} />
						</clipPath>
					</defs>

					{/* ── title and scale ── */}
					<g className="ce-text">
						<text x={TITLE_X} y={22} className="ce-title">
							Elevation — the Corsair gateway
						</text>
						<text x={TITLE_X} y={41} className="ce-small">
							Scale 1:200
						</text>
						{[0, 5, 10, 20].map((m) => (
							<text
								key={m}
								x={TITLE_X + 62 + m * M}
								y={47}
								className="ce-num"
								textAnchor="middle"
							>
								{m === 20 ? '20 m' : m}
							</text>
						))}
					</g>
					<line
						x1={TITLE_X}
						y1={27.5}
						x2={TITLE_X + 214}
						y2={27.5}
						className="ce-o d"
						pathLength={1}
					/>
					{[0, 5, 10, 15].map((m, i) => (
						<rect
							key={m}
							x={TITLE_X + 62 + m * M}
							y={36}
							width={5 * M}
							height={3}
							className={`ce-f d ${i % 2 === 0 ? 'ce-fill-ink' : 'ce-fill-paper'}`}
							pathLength={1}
						/>
					))}

					{/* ── forecourt: canopy on pilotis over a glazed lobby ── */}
					<rect
						x={HALL_R}
						y={CANOPY_SOFFIT}
						width={LOBBY_R - HALL_R}
						height={G - CANOPY_SOFFIT}
						className="ce-fill-lobby ce-fade"
					/>
					{Array.from(
						{ length: Math.floor((LOBBY_R - HALL_R) / BAY) - 1 },
						(_, i) => HALL_R + (i + 1) * BAY,
					).map((x) => (
						<line
							key={x}
							x1={x}
							y1={CANOPY_SOFFIT}
							x2={x}
							y2={G}
							className="ce-m d"
							pathLength={1}
						/>
					))}
					<line
						x1={LOBBY_R}
						y1={CANOPY_SOFFIT}
						x2={LOBBY_R}
						y2={G}
						className="ce-f d"
						pathLength={1}
					/>
					{canopyCols.map((x) => (
						<rect
							key={x}
							x={x - 1.2}
							y={CANOPY_SOFFIT}
							width={2.4}
							height={G - CANOPY_SOFFIT}
							className="ce-o d ce-fill-paper"
							pathLength={1}
						/>
					))}
					<rect
						x={HALL_R}
						y={CANOPY_SOFFIT}
						width={CANOPY_TIP - HALL_R}
						height={1.8}
						className="ce-fill-shadow ce-fade"
					/>
					<rect
						x={HALL_R}
						y={CANOPY}
						width={CANOPY_TIP - HALL_R}
						height={CANOPY_SOFFIT - CANOPY}
						className="ce-o d ce-fill-mass"
						pathLength={1}
					/>
					{/* ── concourse: one long wing of identical glazed bays ── */}
					<rect
						x={wingCols[0]}
						y={SOFFIT}
						width={HALL_L - wingCols[0]}
						height={G - SOFFIT}
						className="ce-fill-glass ce-fade"
					/>
					<rect
						x={wingCols[0]}
						y={SOFFIT}
						width={HALL_L - wingCols[0]}
						height={2.5}
						className="ce-fill-shadow ce-fade"
					/>
					{bayLines.map((x) => (
						<line
							key={x}
							x1={x}
							y1={SOFFIT + 2.5}
							x2={x}
							y2={G}
							className="ce-m d"
							pathLength={1}
						/>
					))}
					<line
						x1={wingCols[0]}
						y1={SOFFIT + 11}
						x2={HALL_L}
						y2={SOFFIT + 11}
						className="ce-m d"
						pathLength={1}
					/>
					{wingCols.map((x) => (
						<rect
							key={x}
							x={x - 1.6}
							y={SOFFIT}
							width={3.2}
							height={G - SOFFIT}
							className="ce-f d ce-fill-concrete"
							pathLength={1}
						/>
					))}
					{/* the roof slab and its 45° step up to the hall: the extrusion */}
					<path
						d={`M ${TIP} ${ROOF} L ${SLOPE} ${ROOF} L ${HALL_L} ${HT} L ${HALL_L} ${SOFFIT} L ${TIP} ${SOFFIT} Z`}
						className="ce-o d ce-fill-mass"
						pathLength={1}
					/>
					{Array.from({ length: 9 }, (_, i) => HT + 6.5 + i * 6.5).map((y) => (
						<line
							key={y}
							x1={SLOPE + (ROOF - y) + 0.8}
							y1={y}
							x2={HALL_L}
							y2={y}
							className="ce-f d"
							pathLength={1}
						/>
					))}

					{/* ── the hall: one square face, one door ── */}
					<rect
						x={HALL_L}
						y={HT}
						width={HALL_R - HALL_L}
						height={G - HT}
						className="ce-o d ce-fill-concrete"
						pathLength={1}
					/>
					<rect
						x={HALL_L + 5}
						y={HT + 5}
						width={HALL_R - HALL_L - 10}
						height={G - HT - 5}
						className="ce-f d ce-fill-glass"
						pathLength={1}
					/>
					<g clipPath="url(#bp-ce-face)">
						{facePanes.map((x) => (
							<line
								key={x}
								x1={x}
								y1={HT + 5}
								x2={x}
								y2={DOOR_HEAD - 3.5}
								className="ce-m d"
								pathLength={1}
							/>
						))}
						{facePanes
							.filter((x) => x < DOOR_L - 6 || x > DOOR_L + DOOR_W + 6)
							.map((x) => (
								<line
									key={x}
									x1={x}
									y1={DOOR_HEAD - 3.5}
									x2={x}
									y2={G}
									className="ce-m d"
									pathLength={1}
								/>
							))}
						{[HT + 29, HT + 56].map((y) => (
							<line
								key={y}
								x1={HALL_L + 5}
								y1={y}
								x2={HALL_R - 5}
								y2={y}
								className="ce-m d"
								pathLength={1}
							/>
						))}
					</g>
					<rect
						x={HALL_L + 5}
						y={DOOR_HEAD - 3.5}
						width={HALL_R - HALL_L - 10}
						height={3.5}
						className="ce-o d ce-fill-concrete"
						pathLength={1}
					/>
					<rect
						x={DOOR_L}
						y={DOOR_HEAD}
						width={DOOR_W}
						height={DOOR_H}
						className="ce-o d ce-fill-door"
						pathLength={1}
					/>
					<line
						x1={doorCx}
						y1={DOOR_HEAD}
						x2={doorCx}
						y2={G}
						className="ce-f d"
						pathLength={1}
					/>
					{[-3, 3].map((dx) => (
						<line
							key={dx}
							x1={doorCx + dx}
							y1={G - DOOR_H / 2 - 3}
							x2={doorCx + dx}
							y2={G - DOOR_H / 2 + 3}
							className="ce-f d"
							pathLength={1}
						/>
					))}

					{/* clerestory glass under the shell */}
					<path d={clerestory} className="ce-fill-glass ce-fade" />
					<g clipPath="url(#bp-ce-clere)">
						{Array.from({ length: 9 }, (_, i) => HALL_L + (i + 1) * 10.5).map(
							(x) => (
								<line
									key={x}
									x1={x}
									y1={HT - 30}
									x2={x}
									y2={HT}
									className="ce-m d"
									pathLength={1}
								/>
							),
						)}
					</g>
					<path d={shellPath} className="ce-o d ce-fill-shell" pathLength={1} />
					<path d={shellEdgePath} className="ce-f d" pathLength={1} />

					{/* ── profile: the silhouette, heaviest line ── */}
					<path
						d={`M ${wingCols[0] - 1.6} ${G} L ${wingCols[0] - 1.6} ${SOFFIT} L ${TIP} ${SOFFIT} L ${TIP} ${ROOF} L ${SLOPE} ${ROOF} L ${HALL_L} ${HT}`}
						className="ce-p d"
						pathLength={1}
					/>
					<path d={shellTopPath} className="ce-p d" pathLength={1} />
					<path
						d={`M ${HALL_R} ${SOFFIT_R.toFixed(2)} L ${HALL_R} ${CANOPY} L ${CANOPY_TIP} ${CANOPY} L ${CANOPY_TIP} ${CANOPY_SOFFIT}`}
						className="ce-p d"
						pathLength={1}
					/>

					{/* ── ground ── */}
					<rect
						x={8}
						y={G}
						width={W - 16}
						height={7}
						fill="url(#bp-ce-earth)"
						className="ce-fade ce-earth"
					/>
					<line
						x1={4}
						y1={G}
						x2={W - 4}
						y2={G}
						className="ce-p d"
						pathLength={1}
					/>

					{/* ── level datum ── */}
					{[
						{ y: ROOF, label: '+6.00' },
						{ y: G, label: '+0.00' },
					].map((d) => (
						<g key={d.label}>
							{d.y !== G ? (
								<line
									x1={6}
									y1={d.y}
									x2={TIP - 5}
									y2={d.y}
									className="ce-f d"
									pathLength={1}
								/>
							) : null}
							<path
								d={`M ${DATUM_X - 5} ${d.y - 6} L ${DATUM_X + 5} ${d.y - 6} L ${DATUM_X} ${d.y} Z`}
								className="ce-f d ce-fill-paper"
								pathLength={1}
							/>
							<path
								d={`M ${DATUM_X} ${d.y - 6} L ${DATUM_X + 5} ${d.y - 6} L ${DATUM_X} ${d.y} Z`}
								className="ce-fill-ink ce-fade"
							/>
							<text x={DATUM_X + 8} y={d.y - 2.5} className="ce-num ce-text">
								{d.label}
							</text>
						</g>
					))}

					{/* ── app tags: leaders down into their bays ── */}
					{tags.map((t) => (
						<g key={t.name}>
							<line
								x1={t.x}
								y1={ROOF - 12}
								x2={t.x}
								y2={G - 12}
								className="ce-f d"
								pathLength={1}
							/>
							<circle
								cx={t.x}
								cy={G - 12}
								r={1.6}
								className="ce-f d ce-fill-paper"
								pathLength={1}
							/>
							<text
								x={t.x}
								y={ROOF - 16}
								textAnchor="middle"
								className="ce-tag ce-text"
							>
								{t.name}
							</text>
						</g>
					))}

					{/* ── dimension string ── */}
					<line
						x1={TIP - 8}
						y1={DIM_Y}
						x2={CANOPY_TIP + 8}
						y2={DIM_Y}
						className="ce-f d"
						pathLength={1}
					/>
					{dimPoints.map((x) => (
						<g key={x}>
							<line
								x1={x}
								y1={G + 11}
								x2={x}
								y2={DIM_Y + 4}
								className="ce-f d"
								pathLength={1}
							/>
							<line
								x1={x - 3}
								y1={DIM_Y + 3}
								x2={x + 3}
								y2={DIM_Y - 3}
								className="ce-o d"
								pathLength={1}
							/>
						</g>
					))}
					<g className="ce-text">
						{dimPoints.slice(1).map((x, i) => (
							<text
								key={x}
								x={(dimPoints[i] + x) / 2}
								y={DIM_Y - 3}
								textAnchor="middle"
								className="ce-num"
							>
								{mm(x - dimPoints[i])}
							</text>
						))}
					</g>

					{/* ── grid bubbles ── */}
					{lettered.map((x, i) => (
						<g key={x}>
							<line
								x1={x}
								y1={DIM_Y + 6}
								x2={x}
								y2={BUBBLE_Y - 6.5}
								className="ce-f ce-grid ce-fade"
							/>
							<circle
								cx={x}
								cy={BUBBLE_Y}
								r={6.5}
								className="ce-f d ce-fill-paper"
								pathLength={1}
							/>
							<text
								x={x}
								y={BUBBLE_Y + 2.5}
								textAnchor="middle"
								className="ce-bubble ce-text"
							>
								{LETTERS[i]}
							</text>
						</g>
					))}

					{/* ── the red pen: one door ── */}
					<g className={redPen ? 'ce-red' : 'ce-note-ink'}>
						{redPen ? (
							<path
								d={cloud(cloudBox.x, cloudBox.y, cloudBox.w, cloudBox.h, 6)}
								className="d"
								pathLength={1}
							/>
						) : (
							<circle
								cx={DOOR_L + 5}
								cy={DOOR_HEAD + 6}
								r={1.8}
								className="ce-fill-ink ce-fade"
							/>
						)}
						<polyline
							points={
								redPen
									? `${cloudBox.x + 2},${cloudBox.y + 2} ${SLOPE + 10},${HT + 22} ${SLOPE - 4},${HT + 22}`
									: `${DOOR_L + 5},${DOOR_HEAD + 6} ${SLOPE + 10},${HT + 22} ${SLOPE - 4},${HT + 22}`
							}
							className="d"
							pathLength={1}
						/>
						<text
							x={SLOPE - 7}
							y={HT + 25}
							textAnchor="end"
							className="ce-note ce-text"
						>
							One door:{' '}
							<tspan className="ce-note-url">mcp.corsair.dev/mcp</tspan>
						</text>
					</g>
				</svg>
			</div>
			<figcaption>
				<span>Elevation · the Corsair gateway · drawn for corsair.dev</span>
			</figcaption>
		</figure>
	);
}

/** A revision cloud: arcs bulging outward around a rectangle. */
function cloud(x: number, y: number, w: number, h: number, size: number) {
	const parts: string[] = [`M ${x} ${y}`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const len = Math.hypot(x1 - x0, y1 - y0);
		const n = Math.max(2, Math.round(len / size));
		const r = len / n / 2 + 0.4;
		for (let i = 1; i <= n; i++) {
			const px = x0 + ((x1 - x0) * i) / n;
			const py = y0 + ((y1 - y0) * i) / n;
			parts.push(
				`A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${px.toFixed(2)} ${py.toFixed(2)}`,
			);
		}
	};
	run(x, y, x + w, y);
	run(x + w, y, x + w, y + h);
	run(x + w, y + h, x, y + h);
	run(x, y + h, x, y);
	return parts.join(' ');
}
