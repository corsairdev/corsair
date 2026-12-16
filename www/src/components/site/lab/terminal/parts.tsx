import type { ReactNode } from 'react';

// Shared drawing parts for the terminal scenes. Flat faces stand on the brand's
// one depth effect: an ink extrusion, hard, 45° down and to the left.

/** Draws `children` as an ink extrusion `depth` units deep, then the face on top. */
export function Ext({
	depth,
	face,
	children,
}: {
	depth: number;
	face: string;
	children: ReactNode;
}) {
	const steps = Array.from({ length: depth }, (_, i) => depth - i);
	return (
		<>
			{steps.map((n) => (
				<g key={n} className="tml-ink" transform={`translate(${-n} ${n})`}>
					{children}
				</g>
			))}
			<g className={face}>{children}</g>
		</>
	);
}

/** Aircraft are drawn 186 long; in the hero this scale fills a 228-wide gate. */
export const PLANE_SCALE = 1.15;
export const PLANE_HALF = 93 * PLANE_SCALE;

/**
 * One aircraft (an agent), side on, nose to the left. Origin is the nose at
 * ground level: the wheels stand on y = 0 and the fin reaches y = -80.
 */
export function Plane({
	livery,
	fin = 'tml-cobalt',
}: {
	livery: string;
	fin?: string;
}) {
	return (
		<g>
			{/* gear first, so the fuselage's extrusion sits over the legs */}
			<g className="tml-ink">
				<rect x="21" y="-24" width="3" height="16" />
				<circle cx="22.5" cy="-5" r="5" />
				<rect x="96" y="-24" width="3" height="16" />
				<circle cx="92" cy="-5" r="5" />
				<circle cx="103" cy="-5" r="5" />
			</g>
			<Ext depth={5} face={fin}>
				<path d="M136 -46 L160 -80 H177 L169 -46 Z" />
			</Ext>
			<Ext depth={5} face="tml-paper">
				<path d="M13 -48 H164 L186 -52 L178 -33 Q174 -22 161 -22 H13 A13 13 0 0 1 13 -48 Z" />
			</Ext>
			<g className="tml-ink">
				{/* cockpit, window line, wing and engine */}
				<path d="M5 -41.5 H19 L16 -36.5 H3 Z" />
				<rect x="26" y="-37" width="114" height="3" />
				<path d="M62 -29 H106 L120 -20 H76 Z" />
				<rect x="75" y="-21" width="36" height="12" rx="6" />
			</g>
			<text className="tml-livery" x="160" y="-40.5" textAnchor="end">
				{livery}
			</text>
		</g>
	);
}

/** A hanging gate sign: amber gate number, board name plate. Centered on x. */
export function GateSign({
	x,
	y,
	gate,
	name,
}: {
	x: number;
	y: number;
	gate: string;
	name: ReactNode;
}) {
	const w = 150;
	const left = x - w / 2;
	return (
		<g>
			<rect
				className="tml-ink"
				x={left + 22}
				y={y - 16}
				width="2"
				height="16"
			/>
			<rect
				className="tml-ink"
				x={left + w - 24}
				y={y - 16}
				width="2"
				height="16"
			/>
			<rect className="tml-amber" x={left} y={y} width="38" height="30" />
			<text className="tml-sign-gate" x={left + 19} y={y + 19.5}>
				{gate}
			</text>
			<rect
				className="tml-board"
				x={left + 38}
				y={y}
				width={w - 38}
				height="30"
			/>
			<text className="tml-sign-name" x={left + 50} y={y + 19.5}>
				{name}
			</text>
		</g>
	);
}

/** Runway: an ink strip with its centerline dashes, `y` is its top edge. */
export function Runway({
	y,
	from,
	to,
}: {
	y: number;
	from: number;
	to: number;
}) {
	const dashes = [];
	for (let x = from + 20; x < to; x += 88) dashes.push(x);
	return (
		<g>
			<rect className="tml-ink" x={from} y={y} width={to - from} height="34" />
			{dashes.map((x) => (
				<rect
					key={x}
					className="tml-paper"
					x={x}
					y={y + 15}
					width="44"
					height="4"
				/>
			))}
		</g>
	);
}
