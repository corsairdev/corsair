'use client';

import type { CSSProperties, KeyboardEvent } from 'react';
import { useRef, useState } from 'react';
import type { Clearance as ClearanceT, Flight, Mode } from './data';
import { CLEARANCE_LABEL, MODES, STRIPS } from './data';
import { useFlap } from './flap';

// Tower clearance: pick a mode and the flight strips on the desk re-clear.
// Reads, writes and destructive calls each get the clearance that mode gives.

const KIND_LABEL = { read: 'READ', write: 'WRITE', destructive: 'DESTRUCTIVE' };

function Strip({ f, clearance }: { f: Flight; clearance: ClearanceT }) {
	const label = useFlap(CLEARANCE_LABEL[clearance], true);
	return (
		<li className="tml-strip" data-clearance={clearance}>
			<span className="tml-strip-kind" data-kind={f.kind}>
				{KIND_LABEL[f.kind]}
			</span>
			<span className="tml-strip-route">
				<span className="tml-strip-agent">{f.agent}</span>
				<span className="tml-strip-call">
					{f.app.toLowerCase().replace(/ /g, '')}.<b>{f.call}</b>
				</span>
			</span>
			<span className="tml-strip-clear">
				<i className="tml-dot" />
				<span aria-hidden="true">{label}</span>
				<span className="sr-only">{CLEARANCE_LABEL[clearance]}</span>
			</span>
		</li>
	);
}

export function ClearanceDesk() {
	const [mode, setMode] = useState<Mode>('cautious');
	const buttons = useRef<(HTMLButtonElement | null)[]>([]);
	const at = MODES.findIndex((m) => m.id === mode);
	const current = MODES[at];

	const onKey = (e: KeyboardEvent) => {
		const step =
			e.key === 'ArrowRight' || e.key === 'ArrowDown'
				? 1
				: e.key === 'ArrowLeft' || e.key === 'ArrowUp'
					? -1
					: 0;
		if (!step) return;
		// keep the arrows here, not on the page's variant switcher
		e.preventDefault();
		e.stopPropagation();
		const next = (at + step + MODES.length) % MODES.length;
		setMode(MODES[next].id);
		buttons.current[next]?.focus();
	};

	return (
		<div className="tml-desk">
			<div
				className="tml-track"
				role="radiogroup"
				aria-label="Approval mode"
				style={{ '--at': at } as CSSProperties}
			>
				{MODES.map((m, i) => (
					<button
						key={m.id}
						ref={(el) => {
							buttons.current[i] = el;
						}}
						type="button"
						role="radio"
						aria-checked={m.id === mode}
						tabIndex={m.id === mode ? 0 : -1}
						className="tml-track-opt"
						onClick={() => setMode(m.id)}
						onKeyDown={onKey}
					>
						<span className="tml-track-name">{m.name}</span>
						{m.id === 'cautious' ? (
							<span className="tml-track-tag">Default</span>
						) : null}
					</button>
				))}
				<span className="tml-track-marker" aria-hidden="true" />
			</div>
			<p className="tml-track-rule" aria-live="polite">
				<b>{current.name}.</b> {current.rule}
			</p>
			<ol
				className="tml-strips"
				aria-label={`Flight strips in ${current.name}`}
			>
				{STRIPS.map((f) => (
					<Strip
						key={`${f.time}-${f.call}`}
						f={f}
						clearance={current.clears[f.kind]}
					/>
				))}
			</ol>
		</div>
	);
}
