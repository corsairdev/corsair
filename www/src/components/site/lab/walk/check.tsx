'use client';

import { useEffect, useRef, useState } from 'react';

import {
	Datum,
	Earth,
	GridLines,
	LevelDim,
	Slab,
	Slice,
	Walls,
} from './drafting';
import type { LaneKind } from './geometry';
import { LANES, LEVELS, MAIN_X } from './geometry';
import { Lane } from './slices';
import { Stop } from './stop';

type Verdict = 'runs' | 'asks' | 'refused';
type ModeId = 'read' | 'strict' | 'cautious' | 'open';

const MODES: {
	id: ModeId;
	name: string;
	note: string;
	rule: Record<LaneKind, Verdict>;
}[] = [
	{
		id: 'read',
		name: 'Read',
		note: 'Your agent can look, never change. Every write is refused.',
		rule: { read: 'runs', write: 'refused', undo: 'refused' },
	},
	{
		id: 'strict',
		name: 'Strict',
		note: 'Reads run. Every change waits for your OK.',
		rule: { read: 'runs', write: 'asks', undo: 'asks' },
	},
	{
		id: 'cautious',
		name: 'Cautious',
		note: 'The default. Reads and writes run; anything that can’t be undone waits for your OK.',
		rule: { read: 'runs', write: 'runs', undo: 'asks' },
	},
	{
		id: 'open',
		name: 'Open',
		note: 'Everything runs without asking, including what can’t be undone.',
		rule: { read: 'runs', write: 'runs', undo: 'runs' },
	},
];

const KINDS: { kind: LaneKind; label: string }[] = [
	{ kind: 'read', label: 'Reads' },
	{ kind: 'write', label: 'Writes' },
	{ kind: 'undo', label: 'Can’t be undone' },
];

const WORD: Record<Verdict, string> = {
	runs: 'Runs',
	asks: 'Waits for your OK',
	refused: 'Refused',
};
export const SHORT: Record<Verdict, string> = {
	runs: 'Runs',
	asks: 'Asks you',
	refused: 'Refused',
};

const LINE = 290;

/**
 * The check: a barrier on every lane at one line across the building. The
 * mode you pick lifts or lowers them; what waits gets the red pen.
 */
export function CheckStop() {
	const [mode, setMode] = useState<ModeId>('cautious');
	const ref = useRef<HTMLElement>(null);
	const m = MODES.find((x) => x.id === mode) ?? MODES[2];

	// the lanes below the check, on every level after it, follow the mode
	useEffect(() => {
		const walk = ref.current?.closest<HTMLElement>('.wk-walk');
		if (walk) walk.dataset.mode = mode;
	}, [mode]);

	return (
		<Stop
			ref={ref}
			level="check"
			copy={
				<>
					<h2>You decide what waits.</h2>
					<p>
						Every call stops at one line. The mode you set lifts the barrier or
						lowers it, for reads, for writes and for anything that can’t be
						undone. Set it per agent; change it any time.
					</p>
					<div className="wk-modes" role="group" aria-label="Approval mode">
						{MODES.map((x) => (
							<button
								key={x.id}
								type="button"
								aria-pressed={x.id === mode}
								onClick={() => setMode(x.id)}
							>
								{x.name}
								{x.id === 'cautious' ? (
									<span className="wk-default">default</span>
								) : null}
							</button>
						))}
					</div>
					<dl className="wk-verdicts" aria-live="polite">
						{KINDS.map((k) => {
							const v = m.rule[k.kind];
							return (
								<div key={k.kind} data-v={v}>
									<dt>{k.label}</dt>
									<dd>{WORD[v]}</dd>
								</div>
							);
						})}
					</dl>
					<p className="wk-note">{m.note}</p>
				</>
			}
			drawing={<CheckSlice mode={m} />}
		/>
	);
}

function CheckSlice({ mode }: { mode: (typeof MODES)[number] }) {
	const l = LEVELS[2];
	const verdict = (k: LaneKind) => mode.rule[k];
	const refundWaits = verdict('undo') === 'asks';
	return (
		<Slice
			level="check"
			label={`Section through the check line: four barriers, one per call. Mode ${mode.name}: ${LANES.map((ln) => `${ln.app}.${ln.op} ${SHORT[verdict(ln.kind)].toLowerCase()}`).join(', ')}.`}
			art={
				<>
					<GridLines h={l.h} />
					<Earth y0={0} y1={l.h} />
					<Walls h={l.h} />
					{LANES.map((ln) => (
						<g key={ln.n} className="wk-track">
							<path d={`M${ln.x} 0V${LINE - 14}`} className="wk-ties" />
							<path d={`M${ln.x} 0V${LINE - 14}`} className="wk-rail-o" />
							<path d={`M${ln.x} 0V${LINE - 14}`} className="wk-rail-i" />
							<path
								d={`M${ln.x} 0V${LINE - 14}`}
								className="wk-ties wk-ties-in"
							/>
							<path className="wk-cut" d={`M${ln.x - 9} ${LINE - 14}h18`} />
						</g>
					))}
					{/* the check line */}
					<path className="wk-checkline" d={`M132 ${LINE}H678`} />
					<text
						x={670}
						y={LINE - 8}
						textAnchor="end"
						className="wk-t wk-label wk-minor"
					>
						Check line
					</text>
					{/* the booth where the mode is kept */}
					<g className="wk-booth">
						<path className="wk-seen" d="M520 0V150M612 0V150" />
						<rect
							x={480}
							y={150}
							width={172}
							height={36}
							className="wk-seen wk-paperfill"
						/>
						<rect x={492} y={378} width={148} height={12} className="wk-seen" />
						<rect
							x={500}
							y={390}
							width={132}
							height={l.floor - 390}
							className="wk-seen"
						/>
						<rect x={516} y={410} width={100} height={56} className="wk-fine" />
						<path
							className="wk-fine"
							d="M566 410V466M500 478H632M548 500H584V576"
						/>
					</g>
					<Slab y={l.floor} openings={LANES.map((ln) => [ln.x, 18])} />
					<Datum level="check" y={l.floor} />
					<LevelDim y1={l.floor} mm={l.h * 10} />
				</>
			}
			thread={
				<>
					{LANES.map((ln) => (
						<g key={ln.n}>
							<Lane main={ln.n === 1} kind={ln.kind} d={`M${ln.x} 0V${LINE}`} />
							<Lane
								main={ln.x === MAIN_X}
								kind={ln.kind}
								after
								d={`M${ln.x} ${LINE}V${l.h}`}
							/>
						</g>
					))}
				</>
			}
			over={
				<>
					<text
						x={566}
						y={173}
						textAnchor="middle"
						className="wk-t wk-signtext"
					>
						Mode · {mode.name}
					</text>
					{LANES.map((ln) => {
						const v = verdict(ln.kind);
						return (
							<g key={ln.n}>
								<Barrier x={ln.x} up={v === 'runs'} />
								{v === 'refused' ? (
									<>
										<path
											className="wk-cut"
											d={`M${ln.x - 8} ${LINE + 18}h16`}
										/>
										<text
											x={ln.x}
											y={LINE + 38}
											textAnchor="middle"
											className="wk-t wk-verdict wk-muted wk-minor"
										>
											Refused
										</text>
									</>
								) : null}
								{v === 'asks' ? (
									<path
										className="wk-pen"
										d={cloud(ln.x - 36, LINE - 26, 60, 44, 9)}
									/>
								) : null}
							</g>
						);
					})}
					{refundWaits ? (
						<g className="wk-pen-note">
							<text x={204} y={LINE + 44} textAnchor="middle">
								waits for
							</text>
							<text x={204} y={LINE + 60} textAnchor="middle">
								your OK
							</text>
						</g>
					) : null}
				</>
			}
		/>
	);
}

/**
 * A railway barrier beside a lane, drawn in elevation: a post with its lamp,
 * and an arm on a pivot with its counterweight. Down, the arm lies across the
 * lane; up, it stands clear.
 */
function Barrier({ x, up }: { x: number; up: boolean }) {
	const px = x - 22;
	return (
		<g className="wk-barrier">
			<path className="wk-fine" d={`M${px} ${LINE - 12}V${LINE - 9}`} />
			<circle cx={px} cy={LINE - 15} r={3} className="wk-seen wk-paperfill" />
			<g
				className="wk-arm"
				style={{
					transform: `rotate(${up ? -88 : 0}deg)`,
					transformOrigin: `${px}px ${LINE}px`,
					transformBox: 'view-box',
				}}
			>
				<rect
					x={px - 15}
					y={LINE - 4}
					width={9}
					height={8}
					className="wk-seen wk-paperfill"
				/>
				<rect
					x={px}
					y={LINE - 3}
					width={38}
					height={6}
					className="wk-seen wk-paperfill"
				/>
				<path
					className="wk-solid"
					d={[9, 19, 29].map((d) => `M${px + d} ${LINE - 3}h5v6h-5Z`).join('')}
				/>
			</g>
			<rect
				x={px - 6}
				y={LINE - 9}
				width={12}
				height={18}
				className="wk-seen wk-paperfill"
			/>
			<circle cx={px} cy={LINE} r={2.4} className="wk-solid" />
			<path className="wk-seen" d={`M${px - 9} ${LINE + 9}h18`} />
		</g>
	);
}

/** The red pen: a revision cloud around a rectangle, arcs of about `size`. */
function cloud(x: number, y: number, w: number, h: number, size: number) {
	const parts = [`M ${x} ${y}`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const len = Math.hypot(x1 - x0, y1 - y0);
		const n = Math.max(2, Math.round(len / size));
		const r = len / n / 2 + 0.6;
		for (let i = 1; i <= n; i++) {
			const px = x0 + ((x1 - x0) * i) / n;
			const py = y0 + ((y1 - y0) * i) / n;
			parts.push(
				`A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}`,
			);
		}
	};
	run(x, y, x + w, y);
	run(x + w, y, x + w, y + h);
	run(x + w, y + h, x, y + h);
	run(x, y + h, x, y);
	return parts.join(' ');
}
