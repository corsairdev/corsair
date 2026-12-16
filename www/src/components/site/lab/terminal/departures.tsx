'use client';

import { useEffect, useState } from 'react';
import type { Flight } from './data';
import { DEPARTURES } from './data';
import { reducedMotion, useFlap, useSeen } from './flap';
import { DeparturePicto } from './pictograms';

// The departure board: an example morning of agent calls, cleared the way the
// default mode (Cautious) clears them. It flaps in row by row when it scrolls
// into view; the server renders it complete.

const ROW_GAP = 160;

function status(f: Flight) {
	return f.kind === 'destructive' ? 'HOLDING · YOUR OK' : 'DEPARTED';
}

function Cell({
	text,
	run,
	armed,
	className,
}: {
	text: string;
	run: boolean;
	armed: boolean;
	className: string;
}) {
	const shown = useFlap(text, run, armed ? '' : text);
	return (
		<span className={className} aria-hidden="true">
			{shown || ' '}
		</span>
	);
}

function Row({ f, run, armed }: { f: Flight; run: boolean; armed: boolean }) {
	const holding = f.kind === 'destructive';
	const s = status(f);
	return (
		<li className="tml-row" data-holding={holding || undefined}>
			{/* the flapping cells are aria-hidden; this is what a screen reader hears */}
			<span className="sr-only">
				{`${f.time}, ${f.agent} to ${f.app}, ${f.call}: ${holding ? 'holding for your approval' : 'departed'}`}
			</span>
			<Cell className="tml-c-time" text={f.time} run={run} armed={armed} />
			<Cell className="tml-c-flight" text={f.agent} run={run} armed={armed} />
			<Cell className="tml-c-dest" text={f.app} run={run} armed={armed} />
			<Cell className="tml-c-call" text={f.call} run={run} armed={armed} />
			<span className="tml-c-status" aria-hidden="true">
				<i className="tml-dot" />
				<Cell className="tml-c-status-text" text={s} run={run} armed={armed} />
			</span>
		</li>
	);
}

export function DepartureBoard() {
	const [ref, seen] = useSeen<HTMLDivElement>();
	const [armed, setArmed] = useState(false);
	const [rows, setRows] = useState(0);

	useEffect(() => {
		if (!reducedMotion()) setArmed(true);
		else setRows(DEPARTURES.length);
	}, []);

	useEffect(() => {
		if (!seen || !armed) return;
		const id = window.setInterval(() => {
			setRows((n) => {
				if (n >= DEPARTURES.length) window.clearInterval(id);
				return Math.min(n + 1, DEPARTURES.length);
			});
		}, ROW_GAP);
		return () => window.clearInterval(id);
	}, [seen, armed]);

	return (
		<div className="tml-board" ref={ref}>
			<div className="tml-board-head">
				<span className="tml-board-title">
					<DeparturePicto />
					mcp.corsair.dev
				</span>
				<span className="tml-board-meta">
					MODE <b>CAUTIOUS</b> · ALL AGENTS
				</span>
			</div>
			<div className="tml-cols" aria-hidden="true">
				<span className="tml-c-time">Time</span>
				<span className="tml-c-flight">Flight</span>
				<span className="tml-c-dest">Destination</span>
				<span className="tml-c-call">Call</span>
				<span className="tml-c-status">Status</span>
			</div>
			<ol className="tml-rows">
				{DEPARTURES.map((f, i) => (
					<Row
						key={`${f.time}-${f.call}`}
						f={f}
						run={!armed || i < rows}
						armed={armed}
					/>
				))}
			</ol>
		</div>
	);
}
