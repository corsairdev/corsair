'use client';

import type { KeyboardEvent } from 'react';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import { RevisionCloud } from './revision-cloud';
import { Sheet } from './sheet';
import './modes-sheet.css';

type Kind = 'read' | 'write' | 'undo';
type Verdict = 'runs' | 'asks' | 'refused';

const MODES = [
	{
		id: 'read',
		mark: 'R',
		name: 'Read',
		note: 'Reads only. Nothing changes.',
		rule: { read: 'runs', write: 'refused', undo: 'refused' },
	},
	{
		id: 'strict',
		mark: 'S',
		name: 'Strict',
		note: 'Every change asks first.',
		rule: { read: 'runs', write: 'asks', undo: 'asks' },
	},
	{
		id: 'cautious',
		mark: 'C',
		name: 'Cautious',
		note: 'Only what can’t be undone asks.',
		rule: { read: 'runs', write: 'runs', undo: 'asks' },
	},
	{
		id: 'open',
		mark: 'O',
		name: 'Open',
		note: 'Everything runs on its own.',
		rule: { read: 'runs', write: 'runs', undo: 'runs' },
	},
] as const satisfies readonly {
	id: string;
	mark: string;
	name: string;
	note: string;
	rule: Record<Kind, Verdict>;
}[];

const DEFAULT = 2;

const COLUMNS: { kind: Kind; label: string }[] = [
	{ kind: 'read', label: 'Reads' },
	{ kind: 'write', label: 'Writes' },
	{ kind: 'undo', label: 'Can’t be undone' },
];

const CALLS: { app: string; op: string; kind: Kind }[] = [
	{ app: 'stripe', op: 'invoices.list', kind: 'read' },
	{ app: 'gmail', op: 'messages.send', kind: 'write' },
	{ app: 'slack', op: 'messages.post', kind: 'write' },
	{ app: 'linear', op: 'issues.update', kind: 'write' },
	{ app: 'stripe', op: 'refunds.create', kind: 'undo' },
	{ app: 'github', op: 'pullRequests.merge', kind: 'undo' },
];

const KIND_LABEL: Record<Kind, string> = {
	read: 'Read',
	write: 'Write',
	undo: 'Can’t undo',
};

const VERDICT_WORD: Record<Verdict, string> = {
	runs: 'Runs',
	asks: 'Asks you',
	refused: 'Refused',
};

/** The drafting symbol for a verdict: filled = runs, red pen = asks, struck = refused. */
function VerdictSymbol({ v }: { v: Verdict }) {
	return (
		<svg
			className={`bpm-sym bpm-sym-${v}`}
			width="16"
			height="16"
			viewBox="0 0 16 16"
			aria-hidden
		>
			{v === 'runs' ? <circle cx="8" cy="8" r="4.5" /> : null}
			{v === 'asks' ? (
				// a pen circle that overshoots where it closes
				<path d="M11.9 4.6 C10.2 2.6 5.9 2.4 4 4.8 C2.1 7.2 3 11.6 6.4 12.7 C9.7 13.8 13.2 11.8 13.2 8.4 C13.2 6.6 12.4 5.4 11 4.4" />
			) : null}
			{v === 'refused' ? (
				<>
					<circle cx="8" cy="8" r="4.5" />
					<line x1="3" y1="13" x2="13" y2="3" />
				</>
			) : null}
		</svg>
	);
}

/**
 * Sheet A-201: the schedule of approval modes. Pick a row and the six calls
 * beside it show what each mode does with them.
 */
export function ModesSheet() {
	const [sel, setSel] = useState<number>(DEFAULT);
	const wrapRef = useRef<HTMLDivElement>(null);
	const rowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
	const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const [track, setTrack] = useState<{ top: number; h: number } | null>(null);

	const measure = useCallback(() => {
		const row = rowRefs.current[sel];
		const wrap = wrapRef.current;
		if (!row || !wrap) return;
		const r = row.getBoundingClientRect();
		const w = wrap.getBoundingClientRect();
		setTrack({ top: Math.round(r.top - w.top), h: Math.round(r.height) });
	}, [sel]);

	useLayoutEffect(() => {
		measure();
		const wrap = wrapRef.current;
		if (!wrap) return;
		const ro = new ResizeObserver(measure);
		ro.observe(wrap);
		return () => ro.disconnect();
	}, [measure]);

	const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
		let next = -1;
		if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
			next = (i + 1) % MODES.length;
		if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
			next = (i - 1 + MODES.length) % MODES.length;
		if (e.key === 'Home') next = 0;
		if (e.key === 'End') next = MODES.length - 1;
		if (next < 0) return;
		e.preventDefault();
		setSel(next);
		btnRefs.current[next]?.focus();
	};

	const mode = MODES[sel];
	const tally = CALLS.reduce(
		(acc, c) => {
			acc[mode.rule[c.kind]] += 1;
			return acc;
		},
		{ runs: 0, asks: 0, refused: 0 } as Record<Verdict, number>,
	);
	const summary = [
		tally.runs ? `${tally.runs} run on their own` : null,
		tally.asks ? `${tally.asks} wait for your OK` : null,
		tally.refused ? `${tally.refused} refused` : null,
	]
		.filter(Boolean)
		.join(', ');

	return (
		<Sheet
			plate={{
				src: '/lab-assets/propylaea-elevation.jpg',
				alt: 'Engraved elevation of the Propylaea, the gateway to the Acropolis: a Doric portico between two wings.',
				caption:
					'The Propylaea, gateway to the Acropolis · Stuart & Revett, 1787',
			}}
			number="A-201"
			title="Schedule of modes"
			scale="4 modes"
			labelledBy="bpm-title"
			heading={
				<>
					<h2 id="bpm-title">You decide what runs</h2>
					<p>
						Each agent gets a mode. It says which calls run on their own, which
						wait for your OK and which are refused.
					</p>
				</>
			}
			notes={[
				'Four modes: Read, Strict, Cautious and Open. Cautious is the default.',
				'Under Cautious, reads and writes run. A refund, a merge or a delete waits for you.',
				'Read lets an agent look without touching: every write is refused.',
				'Corsair holds every key; the agent never sees one.',
			]}
		>
			<div className="bpm">
				<div className="bpm-head">
					<p className="bp-tag">Schedule of modes</p>
					<ul className="bpm-legend" aria-label="Legend">
						<li>
							<VerdictSymbol v="runs" />
							Runs
						</li>
						<li>
							<VerdictSymbol v="asks" />
							Asks you
						</li>
						<li>
							<VerdictSymbol v="refused" />
							Refused
						</li>
					</ul>
				</div>

				<div className="bpm-schedule" ref={wrapRef}>
					{track ? (
						<span
							className="bpm-track"
							style={{
								transform: `translateY(${track.top}px)`,
								height: track.h,
							}}
							aria-hidden
						>
							<span className="bpm-track-tag bp-callout-dot">2</span>
						</span>
					) : null}
					<table className="bpm-table">
						<caption className="bpm-sr">
							Approval modes: what runs, what asks you and what is refused. Pick
							a mode to see six example calls under it.
						</caption>
						<thead>
							<tr>
								<th scope="col" className="bpm-c-mark">
									Mark
								</th>
								<th scope="col">Mode</th>
								{COLUMNS.map((c) => (
									<th key={c.kind} scope="col" className="bpm-c-v">
										{c.label}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{MODES.map((m, i) => (
								<tr
									key={m.id}
									ref={(el) => {
										rowRefs.current[i] = el;
									}}
									data-on={i === sel || undefined}
									onClick={() => setSel(i)}
								>
									<td className="bpm-c-mark">
										<span className="bpm-mark">{m.mark}</span>
									</td>
									<th scope="row" className="bpm-c-mode">
										<button
											type="button"
											ref={(el) => {
												btnRefs.current[i] = el;
											}}
											aria-pressed={i === sel}
											tabIndex={i === sel ? 0 : -1}
											onKeyDown={(e) => onKey(e, i)}
											onClick={(e) => {
												e.stopPropagation();
												setSel(i);
											}}
										>
											<span className="bpm-name">
												{m.name}
												{i === DEFAULT ? (
													<span className="bpm-default">default</span>
												) : null}
											</span>
											<span className="bpm-note">{m.note}</span>
										</button>
									</th>
									{COLUMNS.map((c) => {
										const v = m.rule[c.kind];
										return (
											<td key={c.kind} className={`bpm-c-v bpm-v-${v}`}>
												<span className="bpm-v">
													<VerdictSymbol v={v} />
													<span>{VERDICT_WORD[v]}</span>
												</span>
											</td>
										);
									})}
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="bpm-calls">
					<p className="bpm-calls-title">
						<span className="bp-callout-dot">2</span>
						<span className="bp-tag">
							Detail · six calls under <b>{mode.name}</b>
						</span>
					</p>
					<ul>
						{CALLS.map((c) => {
							const v = mode.rule[c.kind];
							return (
								<li key={c.app + c.op} data-v={v}>
									<code>
										<span>{c.app}</span>.{c.op}
									</code>
									<span className="bpm-kind">{KIND_LABEL[c.kind]}</span>
									<span className="bpm-out">
										{v === 'asks' ? (
											<RevisionCloud>Waits for your OK</RevisionCloud>
										) : v === 'runs' ? (
											<>
												<VerdictSymbol v="runs" />
												Runs
											</>
										) : (
											<>
												<VerdictSymbol v="refused" />
												Refused
											</>
										)}
									</span>
								</li>
							);
						})}
					</ul>
					<p className="bpm-calls-foot" aria-live="polite">
						{mode.name}: {summary}.
					</p>
				</div>
			</div>
		</Sheet>
	);
}
