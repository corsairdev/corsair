'use client';

import type { KeyboardEvent } from 'react';
import { useRef } from 'react';

import type { Kind, Verdict } from './mode';
import { DEFAULT_MODE, MODES, useMode } from './mode';

const COLUMNS: { kind: Kind; label: string }[] = [
	{ kind: 'read', label: 'Reads' },
	{ kind: 'write', label: 'Writes' },
	{ kind: 'undo', label: 'Can’t be undone' },
];

/** The request on the first sheet, call by call, with the kind of each. */
const CALLS: { app: string; op: string; kind: Kind }[] = [
	{ app: 'stripe', op: 'invoices.list', kind: 'read' },
	{ app: 'gmail', op: 'messages.send', kind: 'write' },
	{ app: 'slack', op: 'messages.post', kind: 'write' },
	{ app: 'stripe', op: 'refunds.create', kind: 'undo' },
];

const WORD: Record<Verdict, string> = {
	runs: 'Runs',
	asks: 'Waits for your OK',
	refused: 'Refused',
};

/** Drafting symbols: a filled dot runs, a pen circle waits, a struck circle is refused. */
export function VerdictMark({ v }: { v: Verdict }) {
	return (
		<svg
			className={`ssm-sym ssm-sym-${v}`}
			width="16"
			height="16"
			viewBox="0 0 16 16"
			aria-hidden
		>
			{v === 'runs' ? <circle cx="8" cy="8" r="4" /> : null}
			{v === 'asks' ? (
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
 * Sheet A-201: the schedule of modes. Each row is a mode; pick one and the
 * request from the first sheet shows what it would do, and the keying
 * schedule further down follows the same mode.
 */
export function ModesSchedule() {
	const { mode, setMode } = useMode();
	const refs = useRef<(HTMLButtonElement | null)[]>([]);
	const at = MODES.findIndex((m) => m.id === mode);
	const current = MODES[at];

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
		setMode(MODES[next].id);
		refs.current[next]?.focus();
	};

	return (
		<div className="ssm">
			<div className="ssm-table" role="radiogroup" aria-label="Approval mode">
				<div className="ssm-row ssm-head" aria-hidden>
					<span>Mode</span>
					{COLUMNS.map((c) => (
						<span key={c.kind}>{c.label}</span>
					))}
				</div>
				{MODES.map((m, i) => {
					const on = m.id === mode;
					return (
						<button
							key={m.id}
							ref={(el) => {
								refs.current[i] = el;
							}}
							type="button"
							role="radio"
							aria-checked={on}
							tabIndex={on ? 0 : -1}
							className="ssm-row"
							data-on={on || undefined}
							onClick={() => setMode(m.id)}
							onKeyDown={(e) => onKey(e, i)}
						>
							<span className="ssm-name">
								<strong>{m.name}</strong>
								{m.id === DEFAULT_MODE ? (
									<span className="ssm-default">default</span>
								) : null}
								<span className="ssm-note">{m.note}</span>
							</span>
							{COLUMNS.map((c) => (
								<span key={c.kind} className="ssm-cell" data-v={m.rule[c.kind]}>
									<VerdictMark v={m.rule[c.kind]} />
									<span className="ssm-word">
										<span className="ssm-col">{c.label}: </span>
										{WORD[m.rule[c.kind]]}
									</span>
								</span>
							))}
						</button>
					);
				})}
			</div>

			<div className="ssm-run" aria-live="polite">
				<p className="ssm-run-title">
					The request on A-001, in <strong>{current.name}</strong>
				</p>
				<ol>
					{CALLS.map((c) => {
						const v = current.rule[c.kind];
						return (
							<li key={c.app + c.op} data-v={v}>
								<code>
									<span>{c.app}.</span>
									{c.op}
								</code>
								<span className="ssm-run-v">
									<VerdictMark v={v} />
									{WORD[v]}
								</span>
							</li>
						);
					})}
				</ol>
			</div>
		</div>
	);
}
