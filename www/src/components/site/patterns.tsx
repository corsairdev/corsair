import type { CSSProperties, ReactNode } from 'react';

// Ausstellung patterns, ported from the block family in packages/brand/design-catalog.html.
// Same 160 × 96 viewBox and the same a-* animation hooks; the keyframes live in globals.css.
// Class names: acc = red, acc2 = amber, acc3 = blue, ink = currentColor, sacc = red stroke.

type Vars = Record<`--${string}`, string>;
const v = (o: Vars) => o as CSSProperties;

function Art({ children }: { children: ReactNode }) {
	return (
		<svg viewBox="0 0 160 96" aria-hidden="true">
			{children}
		</svg>
	);
}

/** One capsule as end circle + body + end circle, so it stretches without squashing its round ends. */
function Capsule(p: {
	x: number;
	y: number;
	w: number;
	h: number;
	cls: string;
	anchor: 'l' | 'r';
	dx: number;
	d: number;
}) {
	const r = p.h / 2;
	const body = p.w - 2 * r;
	const left = p.anchor === 'l';
	const end = (dx: number) => v({ '--dx': `${dx}px`, '--d': `${p.d}s` });
	return (
		<>
			<circle
				cx={p.x + r}
				cy={p.y + r}
				r={r}
				className={left ? p.cls : `${p.cls} a-capEnd`}
				style={left ? undefined : end(p.dx)}
			/>
			<rect
				x={p.x + r - 0.5}
				y={p.y}
				width={body + 1}
				height={p.h}
				className={`${p.cls} a-capMid ${p.anchor}`}
				style={v({
					'--sx': ((body - p.dx) / body).toFixed(3),
					'--d': `${p.d}s`,
				})}
			/>
			<circle
				cx={p.x + p.w - r}
				cy={p.y + r}
				r={r}
				className={left ? `${p.cls} a-capEnd` : p.cls}
				style={left ? end(-p.dx) : undefined}
			/>
		</>
	);
}

/** Capsule: integrations and connected apps. Each capsule stretches and shortens from its anchored end. */
export function CapsuleArt() {
	return (
		<Art>
			<Capsule x={22} y={8} w={86} h={24} cls="acc" anchor="l" dx={36} d={0} />
			<Capsule
				x={50}
				y={36}
				w={98}
				h={24}
				cls="acc3"
				anchor="r"
				dx={40}
				d={0.5}
			/>
			<Capsule
				x={22}
				y={64}
				w={64}
				h={24}
				cls="acc2"
				anchor="l"
				dx={26}
				d={1}
			/>
			<rect x={96} y={64} width={42} height={24} className="ink" />
		</Art>
	);
}

/** Arc: data moving from app to agent. The ring turns; a packet rides the band. */
export function ArcArt() {
	return (
		<Art>
			<circle
				cx={54}
				cy={34}
				r={17}
				fill="none"
				strokeWidth={8}
				className="sacc a-spin"
				pathLength={100}
			/>
			<path
				d="M98,10 h12 a39 39 0 0 1 0 78 h-12 v-15 h12 a24 24 0 0 0 0 -48 h-12 z"
				className="ink"
			/>
			<polygon points="18,72 142,46 144,56 20,82" className="acc" />
			<g className="a-chip">
				<rect
					x={64}
					y={58}
					width={24}
					height={8}
					className="acc2"
					transform="rotate(-12 76 62)"
				/>
			</g>
		</Art>
	);
}

/** Stripes: a red sun slides back and forth across the bars, like a scan. */
export function StripesArt() {
	return (
		<Art>
			{Array.from({ length: 14 }, (_, i) => (
				<rect
					key={i}
					x={38 + 6 * i}
					y={8}
					width={3}
					height={80}
					className="ink"
				/>
			))}
			<g className="a-pass">
				<circle cx={80} cy={58} r={21} className="acc" />
			</g>
		</Art>
	);
}

/** Line: the line grows, the steps build out, the square drops in. */
export function LineArt() {
	const steps: [number, number, number, number][] = [
		[98, 60, 9, 10],
		[92, 70, 12, 10],
		[86, 80, 16, 10],
	];
	return (
		<Art>
			<g className="a-drop">
				<rect x={62} y={16} width={16} height={16} className="acc" />
			</g>
			<rect x={104} y={6} width={3} height={60} className="acc3 a-grow" />
			{steps.map(([x, y, w, h], i) => (
				<rect
					key={i}
					x={x}
					y={y}
					width={w}
					height={h}
					className="acc3 a-step"
					style={v({ '--d': `${0.25 + 0.15 * i}s` })}
				/>
			))}
			<line
				x1={30}
				y1={90}
				x2={130}
				y2={90}
				stroke="currentColor"
				strokeWidth={1}
			/>
		</Art>
	);
}

/** Stack: pieces slide to new places, hold, and slide back. */
export function StackArt() {
	const mv = (tx: number, ty: number, d: number) =>
		v({ '--tx': `${tx}px`, '--ty': `${ty}px`, '--d': `${d}s` });
	return (
		<Art>
			<g className="a-stk" style={mv(0, 10, 0)}>
				<rect x={62} y={10} width={22} height={58} className="acc2" />
			</g>
			<g className="a-stk" style={mv(-14, 0, 0.1)}>
				<circle cx={100} cy={19} r={10} className="acc3" />
			</g>
			<g className="a-stk" style={mv(0, 22, 0.2)}>
				<circle cx={46} cy={34} r={11} className="acc" />
			</g>
			<g className="a-stk" style={mv(8, 0, 0.3)}>
				<rect x={84} y={30} width={38} height={16} className="acc" />
			</g>
			<g className="a-stk" style={mv(0, -6, 0.15)}>
				<rect x={84} y={46} width={20} height={36} className="ink" />
			</g>
			<g className="a-stk" style={mv(6, 0, 0.25)}>
				<rect x={42} y={68} width={20} height={18} className="acc3" />
			</g>
			<g className="a-stk" style={mv(34, 0, 0.35)}>
				<circle cx={73} cy={78} r={9} className="acc" />
			</g>
			<g className="a-stk" style={mv(-36, 0, 0.35)}>
				<rect x={104} y={66} width={18} height={20} className="acc" />
			</g>
		</Art>
	);
}

const FIELD_COLORS = ['var(--info)', 'var(--warning)', 'var(--primary)'];

/** The 5 × 5 block field: primary tiles lifting onto their extrusion in a diagonal wave. */
export function BlockField() {
	return (
		<div className="field" aria-hidden="true">
			{Array.from({ length: 25 }, (_, i) => {
				const r = Math.floor(i / 5);
				const c = i % 5;
				return (
					<span
						key={i}
						style={v({
							'--c': FIELD_COLORS[(r + c) % 3]!,
							'--dly': `${(r + c) * 70}ms`,
						})}
					/>
				);
			})}
		</div>
	);
}

/* The Bauhaus layer from the brand catalog's poster: 6 x 3 flat blocks, each standing on a 45° ink
   extrusion as deep as the block, colored blue, amber, red along the diagonals. Animated as the
   Extrusion pattern: the colors roll forward one step every 2s, rippling across the diagonals. */
const POSTER_FILLS = ['acc3', 'acc2', 'acc'];
export function PosterBlocks() {
	const s = 40;
	const blocks = [];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 6; c++) {
			const x = 40 + 80 * c;
			const y = 80 * r;
			const k = (c + r) % 3;
			const ext = [
				[x, y],
				[x, y + s],
				[x + s, y + s],
				[x + s - s, y + s + s],
				[x - s, y + s + s],
				[x - s, y + s],
			]
				.map((p) => p.join(','))
				.join(' ');
			blocks.push(
				<g key={`${r}-${c}`}>
					<polygon points={ext} fill="currentColor" />
					<rect
						x={x}
						y={y}
						width={s}
						height={s}
						className={POSTER_FILLS[k]}
						style={v({ '--dly': `${-k * 2 + (r + c) * 0.08}s` })}
					/>
				</g>,
			);
		}
	return (
		<svg className="poster-blocks" viewBox="0 0 480 240" aria-hidden="true">
			{blocks}
		</svg>
	);
}
