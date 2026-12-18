'use client';
import { useEffect, useState } from 'react';
import { useArrival } from './arrive';
import { Flaps } from './flaps';

const tasks = ['Check refunds', 'Flaky test', 'Release notes'];
const agents = [
	['Claude Code', 'Ada’s agent'],
	['Codex', 'Sam’s agent'],
	['ChatGPT', 'Ines’s agent'],
];
// Who holds each task after each step, and what the board just did.
const steps: { held: (string | null)[]; by: number; note: string }[] = [
	{
		held: [null, null, null],
		by: -1,
		note: 'Three tasks, nobody on them yet.',
	},
	{
		held: ['Claude Code', null, null],
		by: 0,
		note: 'Claude Code claims 01.',
	},
	{
		held: ['Claude Code', null, 'ChatGPT'],
		by: 2,
		note: 'ChatGPT claims 03.',
	},
	{
		held: ['Claude Code', 'Codex', 'ChatGPT'],
		by: 1,
		note: 'Codex tried 01 too. Claude Code already holds it, so Codex took 02.',
	},
];
const end = steps.length - 1;

function Figure() {
	return (
		<svg viewBox="-15 -73 30 73" aria-hidden="true">
			<circle cy="-67" r="5.2" />
			<path d="M-5 -59H5Q8.4 -59 8.2 -54L7.4 -29L6.6 0H1.3L.5 -28H-.5L-1.3 0H-6.6L-7.4 -29L-8.2 -54Q-8.4 -59 -5 -59Z" />
			<path className="ho-hand" d="M9.8 -56.6L12.2 -31.5" />
			<path d="M-9.8 -56.6L-12.2 -31.5" />
		</svg>
	);
}

export function TeamBoard() {
	const [ref, arrival] = useArrival<HTMLDivElement>(0.45);
	const [step, setStep] = useState(end);
	const [run, setRun] = useState(0);
	useEffect(() => {
		if (!arrival) return;
		setStep(0);
		if (arrival === 'ready') return;
		const timers = [1, 2, 3].map((n) =>
			setTimeout(() => setStep(n), 500 + (n - 1) * 1700),
		);
		return () => timers.forEach(clearTimeout);
	}, [arrival, run]);
	const { held, by, note } = steps[step];
	return (
		<div ref={ref} className="ho-team">
			<div className="ho-casing">
				<div className="ho-board-head" aria-hidden="true">
					<span>Task</span>
					<span>Held by</span>
					<span>State</span>
				</div>
				<ol>
					{tasks.map((task, i) => (
						<li key={task}>
							<Flaps text={'0' + (i + 1)} length={2} />
							<Flaps text={task} length={13} />
							<Flaps text={held[i] ?? ''} length={11} />
							<Flaps text={held[i] ? 'Claimed' : 'Ready'} length={7} />
						</li>
					))}
				</ol>
			</div>
			<ul className="ho-platform">
				{agents.map(([name, owner], i) => (
					<li key={name} data-acting={i === by}>
						<Figure />
						<div>
							<strong>{name}</strong>
							<span>{owner}</span>
						</div>
					</li>
				))}
			</ul>
			<div className="ho-note">
				<p role="status">{note}</p>
				{arrival && (
					<button
						type="button"
						disabled={step !== end}
						onClick={() => setRun(run + 1)}
					>
						Play again
					</button>
				)}
			</div>
		</div>
	);
}
