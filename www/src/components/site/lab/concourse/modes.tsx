'use client';

import { useLayoutEffect, useRef, useState } from 'react';

import { AppMark } from './app-mark';
import type { Risk } from './data';
import { FlapText } from './flap';

// The four modes on one track, and the same six calls under them. Pick a mode and
// the marker slides (Track) while each call's status flips (Flap).

type Mode = 'read' | 'strict' | 'cautious' | 'open';
type Verdict = 'Runs' | 'Asks you' | 'Refused';

const MODES: { id: Mode; name: string; note: string }[] = [
	{ id: 'read', name: 'Read', note: 'Reads only' },
	{ id: 'strict', name: 'Strict', note: 'Asks before every change' },
	{ id: 'cautious', name: 'Cautious', note: 'Asks before deletes' },
	{ id: 'open', name: 'Open', note: 'Never asks' },
];

const RULES: Record<Mode, Record<Risk, Verdict>> = {
	read: { read: 'Runs', write: 'Refused', destructive: 'Refused' },
	strict: { read: 'Runs', write: 'Asks you', destructive: 'Asks you' },
	cautious: { read: 'Runs', write: 'Runs', destructive: 'Asks you' },
	open: { read: 'Runs', write: 'Runs', destructive: 'Runs' },
};

const CALLS: { app: string; op: string; risk: Risk; what: string }[] = [
	{ app: 'stripe', op: 'invoices.list', risk: 'read', what: 'Reads' },
	{ app: 'gmail', op: 'messages.list', risk: 'read', what: 'Reads' },
	{ app: 'slack', op: 'messages.post', risk: 'write', what: 'Writes' },
	{ app: 'hubspot', op: 'deals.create', risk: 'write', what: 'Writes' },
	{
		app: 'github',
		op: 'pullRequests.merge',
		risk: 'destructive',
		what: 'Can’t be undone',
	},
	{
		app: 'stripe',
		op: 'refunds.create',
		risk: 'destructive',
		what: 'Can’t be undone',
	},
];

const TONE: Record<Verdict, string> = {
	Runs: 'ok',
	'Asks you': 'ask',
	Refused: 'off',
};

export function Modes() {
	const [mode, setMode] = useState<Mode>('cautious');
	const track = useRef<HTMLDivElement>(null);
	const [marker, setMarker] = useState({ x: 0, y: 0, w: 0 });

	useLayoutEffect(() => {
		const place = () => {
			const el = track.current?.querySelector<HTMLElement>(
				`[data-mode="${mode}"]`,
			);
			if (el)
				setMarker({
					x: el.offsetLeft,
					// sits on the stop's bottom joint, as an underline
					y: el.offsetTop + el.offsetHeight - 3,
					w: el.offsetWidth,
				});
		};
		place();
		window.addEventListener('resize', place);
		return () => window.removeEventListener('resize', place);
	}, [mode]);

	const verdicts = CALLS.map((c) => RULES[mode][c.risk]);
	const count = (v: Verdict) => verdicts.filter((x) => x === v).length;
	const summary = `${count('Runs')} RUN · ${count('Asks you')} ASK · ${count('Refused')} REFUSED`;

	return (
		<div className="cc-modes">
			<div className="cc-signrow">
				<span className="cc-tab">Modes</span>
				<span>
					Set for each link.
					<span className="cc-hide-sm">
						{' '}
						Pick one to see the same six calls change.
					</span>
				</span>
			</div>
			<div
				className="cc-track"
				ref={track}
				role="radiogroup"
				aria-label="Approval mode"
			>
				<span
					className="cc-track-marker"
					aria-hidden
					style={{
						transform: `translate(${marker.x}px, ${marker.y}px)`,
						width: marker.w,
					}}
				/>
				{MODES.map((m) => (
					<button
						key={m.id}
						type="button"
						role="radio"
						aria-checked={mode === m.id}
						data-mode={m.id}
						className="cc-track-stop"
						onClick={() => setMode(m.id)}
					>
						<span className="cc-track-name">
							{m.name}
							{m.id === 'cautious' && (
								<span className="cc-track-default">Default</span>
							)}
						</span>
						<span className="cc-track-note">{m.note}</span>
					</button>
				))}
			</div>

			<div className="cc-verdicts">
				<div className="cc-verdicts-head">
					<span>Call</span>
					<span>Kind</span>
					<span className="cc-verdicts-sum">
						<FlapText value={summary} />
					</span>
				</div>
				<ul>
					{CALLS.map((c, i) => {
						const v = verdicts[i] as Verdict;
						return (
							<li key={c.op} className="cc-verdict" data-tone={TONE[v]}>
								<span className="cc-verdict-call">
									<AppMark id={c.app} />
									<code>
										<span>{c.app}</span> {c.op}
									</code>
								</span>
								<span className="cc-verdict-kind">{c.what}</span>
								<span className="cc-verdict-status">
									<i aria-hidden />
									<FlapText value={v} />
								</span>
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
}
