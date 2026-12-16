// The drafting kit: grid bubbles, dimension strings, level marks, section
// markers, room tags and keynotes, all at line weights 2 / 1 / 0.5. Classes
// are styled in cyanotype.css so the same drawing prints blue or white.

import type { ReactNode } from 'react';

import { GRID, mm, VIEW_W, VIEW_X } from './geometry';

/** Patterns used by every drawing. Ids are prefixed per drawing. */
export function Hatches({ id }: { id: string }) {
	return (
		<defs>
			<pattern
				id={`${id}-earth`}
				width="9"
				height="9"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<line x1="0" y1="0" x2="0" y2="9" className="cy-hatch" />
			</pattern>
			<pattern
				id={`${id}-concrete`}
				width="5"
				height="5"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<line x1="0" y1="0" x2="0" y2="5" className="cy-hatch cy-hatch-dense" />
			</pattern>
			<pattern
				id={`${id}-cross`}
				width="6"
				height="6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<line x1="0" y1="0" x2="0" y2="6" className="cy-hatch" />
				<line x1="0" y1="0" x2="6" y2="0" className="cy-hatch" />
			</pattern>
		</defs>
	);
}

/** Chain lines for the structural grid. */
export function GridLines({ y1, y2 }: { y1: number; y2: number }) {
	return (
		<g className="cy-grid">
			{GRID.map((g) => (
				<line key={g.id} x1={g.x} x2={g.x} y1={y1} y2={y2} />
			))}
		</g>
	);
}

export function GridBubbles({ y, r = 10 }: { y: number; r?: number }) {
	return (
		<g className="cy-bubbles">
			{GRID.map((g) => (
				<g key={g.id}>
					<circle cx={g.x} cy={y} r={r} className="w1" />
					<text x={g.x} y={y} dy="0.36em" textAnchor="middle">
						{g.id}
					</text>
				</g>
			))}
		</g>
	);
}

/** A dimension string with architectural ticks and millimetre figures. */
export function DimString({
	y,
	stops,
	ext = 0,
	labels,
}: {
	y: number;
	stops: number[];
	/** extension lines reach this far toward the drawing (signed). */
	ext?: number;
	labels?: (string | null)[];
}) {
	const first = stops[0];
	const last = stops[stops.length - 1];
	return (
		<g className="cy-dim">
			<line x1={first - 8} x2={last + 8} y1={y} y2={y} className="w05" />
			{stops.map((x) => (
				<g key={x}>
					{ext ? (
						<line
							x1={x}
							x2={x}
							y1={y + 6 * Math.sign(-ext)}
							y2={y + ext}
							className="w05"
						/>
					) : null}
					<line x1={x - 4} y1={y + 4} x2={x + 4} y2={y - 4} className="w1" />
				</g>
			))}
			{stops.slice(1).map((x, i) => {
				const a = stops[i];
				const label = labels ? labels[i] : mm(x - a);
				if (!label) return null;
				return (
					<text key={x} x={(a + x) / 2} y={y - 5} textAnchor="middle">
						{label}
					</text>
				);
			})}
		</g>
	);
}

/** A level mark: half-filled datum triangle, a rule and the level. */
export function Level({
	x,
	y,
	label,
	to,
	note,
}: {
	x: number;
	y: number;
	label: string;
	/** draw a light extension line to this x */
	to?: number;
	note?: string;
}) {
	return (
		<g className="cy-level">
			{to !== undefined ? (
				<line x1={x + 46} x2={to} y1={y} y2={y} className="w05 cy-ext" />
			) : null}
			<line x1={x - 6} x2={x + 46} y1={y} y2={y} className="w05" />
			<path d={`M${x},${y} l-5,-8 h10 z`} className="w05 cy-nofill" />
			<path d={`M${x},${y} l-5,-8 h5 z`} className="cy-fill" />
			<text x={x + 8} y={y - 4}>
				{label}
			</text>
			{note ? (
				<text x={x + 8} y={y + 11} className="cy-t-small">
					{note}
				</text>
			) : null}
		</g>
	);
}

export function NorthArrow({ x, y }: { x: number; y: number }) {
	return (
		<g className="cy-north" transform={`translate(${x} ${y})`}>
			<circle r="18" className="w1" />
			<path d="M0,-24 L7,10 L0,4 Z" className="cy-fill" />
			<path d="M0,-24 L-7,10 L0,4 Z" className="w05 cy-nofill" />
			<text y="-30" textAnchor="middle">
				N
			</text>
		</g>
	);
}

/** Section cut marker: split bubble (drawing / sheet), arrow toward the view. */
export function SectionMarker({
	x,
	y,
	num,
	sheet,
	look = 'up',
}: {
	x: number;
	y: number;
	num: string;
	sheet: string;
	look?: 'up' | 'down';
}) {
	const dir = look === 'up' ? -1 : 1;
	return (
		<g className="cy-secmark" transform={`translate(${x} ${y})`}>
			<path d={`M-14,0 L0,${dir * 24} L14,0 Z`} className="cy-fill" />
			<circle r="14" className="w1 cy-bgfill" />
			<line x1="-14" x2="14" y1="0" y2="0" className="w05" />
			<text y="-3.5" textAnchor="middle" className="cy-t-num">
				{num}
			</text>
			<text y="10" textAnchor="middle" className="cy-t-sheet">
				{sheet}
			</text>
		</g>
	);
}

/** A room tag: the room's name over a rule, a short note under it. */
export function RoomTag({
	x,
	y,
	name,
	note,
	mono,
	w,
}: {
	x: number;
	y: number;
	name: string;
	note?: string;
	mono?: boolean;
	w: number;
}) {
	return (
		<g className="cy-tag">
			<text x={x} y={y} textAnchor="middle" className="cy-t-room">
				{name}
			</text>
			{note ? (
				<>
					<line
						x1={x - w / 2}
						x2={x + w / 2}
						y1={y + 5}
						y2={y + 5}
						className="w05"
					/>
					<text
						x={x}
						y={y + 17}
						textAnchor="middle"
						className={mono ? 'cy-t-data' : 'cy-t-small'}
					>
						{note}
					</text>
				</>
			) : null}
		</g>
	);
}

/** A keynote hexagon, numbered to the notes beside the drawing. */
export function Keynote({ x, y, n }: { x: number; y: number; n: number }) {
	const r = 9;
	const pts = Array.from({ length: 6 }, (_, i) => {
		const a = (Math.PI / 3) * i;
		return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
	}).join(' ');
	return (
		<g className="cy-keynote">
			<polygon points={pts} className="w1 cy-bgfill" />
			<text x={x} y={y} dy="0.36em" textAnchor="middle">
				{n}
			</text>
		</g>
	);
}

/** A leader: a thin line ending in a dot on the thing it names. */
export function Leader({ d }: { d: [number, number][] }) {
	const [ex, ey] = d[d.length - 1];
	return (
		<g className="cy-leader">
			<polyline
				points={d.map((p) => p.join(',')).join(' ')}
				className="w05 cy-nofill"
			/>
			<circle cx={ex} cy={ey} r="1.8" className="cy-fill" />
		</g>
	);
}

/** The drawing's own frame, sized to the shared horizontal extent. */
export function Drawing({
	y,
	h,
	label,
	className,
	children,
	minWidth,
}: {
	y: number;
	h: number;
	label: string;
	className?: string;
	children: ReactNode;
	minWidth?: number;
}) {
	return (
		<svg
			className={`cy-svg ${className ?? ''}`}
			viewBox={`${VIEW_X} ${y} ${VIEW_W} ${h}`}
			role="img"
			aria-label={label}
			style={minWidth ? { minWidth } : undefined}
		>
			{children}
		</svg>
	);
}

/**
 * The title under a drawing, as a set draws it: the drawing number over the
 * sheet in a split bubble, the title on a heavy rule, the scale under it.
 */
export function DrawingTitle({
	num,
	sheet,
	title,
	scale,
	note,
}: {
	num: string;
	sheet: string;
	title: string;
	scale: string;
	note?: ReactNode;
}) {
	return (
		<div className="cy-dtitle">
			<svg viewBox="-17 -17 34 34" className="cy-dtitle-bubble" aria-hidden>
				<circle r="15.5" className="w1 cy-nofill" />
				<line x1="-15.5" x2="15.5" y1="0" y2="0" className="w05" />
				<text y="-3.6" textAnchor="middle" className="cy-t-num">
					{num}
				</text>
				<text y="10.4" textAnchor="middle" className="cy-t-sheet">
					{sheet}
				</text>
			</svg>
			<div className="cy-dtitle-text">
				<p className="cy-dtitle-name">{title}</p>
				<p className="cy-dtitle-scale">
					{scale}
					{note ? <span className="cy-dtitle-note">{note}</span> : null}
				</p>
			</div>
		</div>
	);
}
