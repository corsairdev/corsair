'use client';

import type { CSSProperties, ReactNode } from 'react';

import { CALL_KINDS, MODES } from './data';
import { useCycle } from './live';

const CAUTIOUS = MODES.findIndex((m) => m.id === 'cautious');

const CAPTIONS: Record<(typeof MODES)[number]['id'], ReactNode> = {
	read: (
		<>
			Reads only. <code>gmail messages.list</code> runs; writes and destructive
			calls are refused.
		</>
	),
	strict: (
		<>
			Reads run. Every write, like <code>slack messages.post</code>, waits for
			your OK. Destructive calls are refused.
		</>
	),
	cautious: (
		<>
			Reads and writes run. <code>stripe refunds.create</code> and{' '}
			<code>github pullRequests.merge</code> wait for your OK.
		</>
	),
	open: <>Everything runs. Nothing asks first.</>,
};

/**
 * Plate 03, Stripes: twelve calls as ink bars, reads to destructive, and the
 * red circle as the gate. Calls left of the gate run on their own; to its
 * right they wait for you (amber) or are refused (outline). Picking a mode
 * slides the gate; until then it steps through them, starting at Cautious.
 */
export function AskField({ children }: { children: ReactNode }) {
	const { ref, index, pick } = useCycle<HTMLDivElement>(
		MODES.length,
		3600,
		CAUTIOUS,
	);
	const mode = MODES[index]!;
	return (
		<>
			<div ref={ref} className="pst-art pst-art--stripes">
				<svg viewBox="0 0 700 340" role="img" aria-labelledby="pst-str-t">
					<title id="pst-str-t">
						Twelve calls from reads to destructive, with a red gate between the
						ones that run on their own and the ones that wait for you.
					</title>
					{CALL_KINDS.map((kind, i) => (
						<rect
							key={i}
							className={`pst-call is-${mode.states[kind]}`}
							x={1.5 + 50 * i}
							y={21.5}
							width={22}
							height={280}
						/>
					))}
					<circle
						className="pst-f-red pst-gate"
						cx={0}
						cy={220}
						r={56}
						style={{ transform: `translateX(${mode.gate}px)` }}
					/>
				</svg>
				<div className="pst-kinds" aria-hidden="true">
					<span>Reads</span>
					<span>Writes</span>
					<span>Destructive</span>
				</div>
				<div
					className="pst-modes"
					role="radiogroup"
					aria-label="Approval mode"
					style={{ '--i': index } as CSSProperties}
				>
					{MODES.map((m, i) => (
						<button
							key={m.id}
							type="button"
							role="radio"
							aria-checked={i === index}
							onClick={() => pick(i)}
						>
							{m.name}
							{m.id === 'cautious' ? <small>default</small> : null}
						</button>
					))}
				</div>
				<p className="pst-mode-line" aria-live="polite">
					{CAPTIONS[mode.id]}
				</p>
				<ul className="pst-legend">
					<li>
						<i className="is-run" />
						Runs on its own
					</li>
					<li>
						<i className="is-wait" />
						Waits for your OK
					</li>
					<li>
						<i className="is-refused" />
						Refused
					</li>
				</ul>
			</div>
			<div className="pst-type">{children}</div>
		</>
	);
}
