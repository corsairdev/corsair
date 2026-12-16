import type { ReactNode } from 'react';
import type { LevelId } from './geometry';
import {
	datum,
	dim,
	GRID,
	IN,
	LEVELS,
	levelMm,
	SLAB,
	W,
	WALL_L,
	WALL_R,
} from './geometry';

/**
 * Patterns the slices share, defined once in the page. Cut concrete is a 45°
 * hatch; earth is a looser cross-hatch of short strokes. Tiles are 7.5 and 15
 * units so they meet themselves at every joint between slices.
 */
export function DraftingDefs() {
	return (
		<svg className="wk-defs" width="0" height="0" aria-hidden focusable="false">
			<defs>
				<pattern
					id="wk-hatch"
					width="7.5"
					height="7.5"
					patternUnits="userSpaceOnUse"
				>
					<path
						className="wk-hatch-line"
						d="M-1.875 1.875 L1.875 -1.875 M0 7.5 L7.5 0 M5.625 9.375 L9.375 5.625"
					/>
				</pattern>
				<pattern
					id="wk-earth"
					width="15"
					height="15"
					patternUnits="userSpaceOnUse"
				>
					<path className="wk-earth-line" d="M2 5 l4 -4 M9 12 l4 -4 M3 13 h3" />
				</pattern>
			</defs>
		</svg>
	);
}

/** A slice of the section: the drawing, the request's lanes over it, and anything drawn over the lanes. */
export function Slice({
	level,
	label,
	art,
	thread,
	over,
}: {
	level: LevelId;
	label: string;
	art: ReactNode;
	thread?: ReactNode;
	over?: ReactNode;
}) {
	const l = LEVELS.find((x) => x.id === level);
	const h = l?.h ?? 500;
	const box = `0 0 ${W} ${h}`;
	return (
		<div className="wk-draw" style={{ aspectRatio: `${W} / ${h}` }}>
			<svg className="wk-art" viewBox={box} role="img" aria-label={label}>
				{art}
			</svg>
			{thread ? (
				<svg className="wk-thread" viewBox={box} aria-hidden>
					{thread}
				</svg>
			) : null}
			{over ? (
				<svg className="wk-over" viewBox={box} aria-hidden>
					{over}
				</svg>
			) : null}
		</div>
	);
}

/** Both outer walls, cut, from `top` to the slice's bottom; gaps are openings. */
export function Walls({
	h,
	top = 0,
	leftTop,
	rightTop,
	leftOpen,
}: {
	h: number;
	top?: number;
	leftTop?: number;
	rightTop?: number;
	/** An opening in the left wall: [from y, to y]. */
	leftOpen?: [number, number];
}) {
	const lt = leftTop ?? top;
	const rt = rightTop ?? top;
	const left: [number, number][] = leftOpen
		? [
				[lt, leftOpen[0]],
				[leftOpen[1], h],
			]
		: [[lt, h]];
	return (
		<g>
			{left.map(([a, b]) => (
				<g key={a}>
					<rect
						x={WALL_L.x0}
						y={a}
						width={WALL_L.x1 - WALL_L.x0}
						height={b - a}
						className="wk-cutfill"
					/>
					<path
						className="wk-cut"
						d={`M${WALL_L.x0} ${a}V${b}M${WALL_L.x1} ${a}V${b}`}
					/>
				</g>
			))}
			<rect
				x={WALL_R.x0}
				y={rt}
				width={WALL_R.x1 - WALL_R.x0}
				height={h - rt}
				className="wk-cutfill"
			/>
			<path
				className="wk-cut"
				d={`M${WALL_R.x0} ${rt}V${h}M${WALL_R.x1} ${rt}V${h}`}
			/>
		</g>
	);
}

/**
 * A floor slab, cut, wall to wall at `y`, with openings where lanes pass
 * through. Each opening is [x, width].
 */
export function Slab({
	y,
	t = SLAB,
	openings = [],
	x0 = WALL_L.x0,
	x1 = WALL_R.x1,
}: {
	y: number;
	t?: number;
	openings?: [number, number][];
	x0?: number;
	x1?: number;
}) {
	const cuts = [...openings].sort((a, b) => a[0] - b[0]);
	const pieces: [number, number][] = [];
	let at = x0;
	for (const [cx, w] of cuts) {
		pieces.push([at, cx - w / 2]);
		at = cx + w / 2;
	}
	pieces.push([at, x1]);
	return (
		<g>
			{pieces.map(([a, b]) => (
				<g key={a}>
					<rect x={a} y={y} width={b - a} height={t} className="wk-cutfill" />
					<path
						className="wk-cut"
						d={`M${a} ${y}H${b}M${a} ${y + t}H${b}${a > x0 ? `M${a} ${y}V${y + t}` : ''}${b < x1 ? `M${b} ${y}V${y + t}` : ''}`}
					/>
				</g>
			))}
		</g>
	);
}

/** Earth against the left wall, below grade. */
export function Earth({ y0, y1 }: { y0: number; y1: number }) {
	return (
		<g>
			<rect
				x={WALL_L.x0 - 34}
				y={y0}
				width={34}
				height={y1 - y0}
				className="wk-earth"
			/>
			<rect
				x={WALL_R.x1}
				y={y0}
				width={18}
				height={y1 - y0}
				className="wk-earth"
			/>
		</g>
	);
}

/** The structural grid, faint, the full height of the slice. */
export function GridLines({ h, from = 0 }: { h: number; from?: number }) {
	return (
		<path
			className="wk-grid"
			d={GRID.map((g) => `M${g.x} ${from}V${h}`).join('')}
		/>
	);
}

/** A level datum on the right: ▽ on a short line, the level above it. */
export function Datum({ level, y }: { level: LevelId; y: number }) {
	return <DatumMark y={y} text={datum(levelMm(level))} />;
}
export function DatumMark({ y, text }: { y: number; text: string }) {
	const x = WALL_R.x1 + 14;
	return (
		<g className="wk-datum">
			<path className="wk-fine" d={`M${WALL_R.x1} ${y}H${W - 4}`} />
			<path className="wk-seen" d={`M${x - 6} ${y - 10}H${x + 6}L${x} ${y}Z`} />
			<path d={`M${x} ${y}L${x - 3} ${y - 5}H${x}Z`} className="wk-solid" />
			<text x={x + 12} y={y - 5} className="wk-t wk-data">
				{text}
			</text>
		</g>
	);
}

/**
 * One run of the vertical dimension string on the far right: from the floor
 * above (at y = -SLAB) to this slice's floor, with the length set along it.
 */
export function LevelDim({ y1, mm }: { y1: number; mm: number }) {
	const x = W - 12;
	const y0 = -SLAB;
	const mid = (y0 + y1) / 2;
	return (
		<g className="wk-dim">
			<path className="wk-fine" d={`M${x} ${Math.max(0, y0)}V${y1}`} />
			<path
				className="wk-fine"
				d={`M${x - 4} ${y1 + 4}l8 -8M${x - 7} ${y1}h14`}
			/>
			<text
				x={x - 5}
				y={mid}
				className="wk-t wk-data wk-minor"
				textAnchor="middle"
				transform={`rotate(-90 ${x - 5} ${mid})`}
			>
				{dim(mm)}
			</text>
		</g>
	);
}

/** A keyed note: a numbered circle on the drawing that the text refers to. */
export function Key({ x, y, n }: { x: number; y: number; n: number | string }) {
	return (
		<g className="wk-key">
			<circle cx={x} cy={y} r={9} />
			<text x={x} y={y + 3.6} textAnchor="middle">
				{n}
			</text>
		</g>
	);
}

/** A leader: a dot on the thing, a line out, a note. */
export function Leader({
	points,
	children,
	tx,
	ty,
	anchor = 'start',
	className,
}: {
	points: [number, number][];
	children: ReactNode;
	tx: number;
	ty: number;
	anchor?: 'start' | 'end' | 'middle';
	className?: string;
}) {
	const [first] = points;
	return (
		<g className={`wk-leader ${className ?? ''}`}>
			<circle cx={first[0]} cy={first[1]} r={2.2} className="wk-solid" />
			<polyline className="wk-fine" points={points.join(' ')} />
			<text x={tx} y={ty} textAnchor={anchor} className="wk-t">
				{children}
			</text>
		</g>
	);
}

/** Inside faces, for clipping things that stop at the walls. */
export const INSIDE = IN;
