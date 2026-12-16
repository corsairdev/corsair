'use client';

import { useEffect, useRef, useState } from 'react';

import { FlapText } from './flap';

// The page's one brand moment: a departure board of calls going through Corsair.
// Every few seconds a call departs at the top and the whole board flips, as a real
// board does. Off screen or with reduced motion it holds still.

type Row = {
	time: string;
	agent: string;
	app: string;
	op: string;
	status: 'RAN' | 'ASKS YOU' | 'RUNNING';
};

const FEED: Omit<Row, 'time'>[] = [
	{ agent: 'CLAUDE', app: 'STRIPE', op: 'invoices.list', status: 'RAN' },
	{
		agent: 'CURSOR',
		app: 'GITHUB',
		op: 'pullRequests.merge',
		status: 'ASKS YOU',
	},
	{ agent: 'CHATGPT', app: 'GMAIL', op: 'messages.send', status: 'RAN' },
	{ agent: 'CODEX', app: 'LINEAR', op: 'issues.update', status: 'RAN' },
	{ agent: 'CLAUDE', app: 'SLACK', op: 'messages.post', status: 'RAN' },
	{
		agent: 'CHATGPT',
		app: 'GOOGLECALENDAR',
		op: 'events.create',
		status: 'RAN',
	},
	{ agent: 'CURSOR', app: 'NOTION', op: 'pages.createPage', status: 'RAN' },
	{ agent: 'CLAUDE', app: 'HUBSPOT', op: 'deals.create', status: 'RAN' },
	{ agent: 'CLAUDE', app: 'STRIPE', op: 'refunds.create', status: 'ASKS YOU' },
	{
		agent: 'CHATGPT',
		app: 'GOOGLECALENDAR',
		op: 'calendar.getAvailability',
		status: 'RAN',
	},
	{ agent: 'CODEX', app: 'GMAIL', op: 'messages.list', status: 'RAN' },
	{ agent: 'CLAUDE', app: 'STRIPE', op: 'charges.list', status: 'RAN' },
];

const ROWS = 6;
const EVERY_MS = 4800;
const START_MIN = 14 * 60 + 2;

function clock(min: number): string {
	const h = Math.floor(min / 60) % 24;
	const m = min % 60;
	return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// Row k of the feed (k counts up forever); the newest is on top.
function rowAt(k: number): Row {
	const f = FEED[k % FEED.length] as Omit<Row, 'time'>;
	return { ...f, time: clock(START_MIN + k) };
}

function boardAt(head: number): Row[] {
	return Array.from({ length: ROWS }, (_, i) => rowAt(head - i));
}

export function DepartureBoard() {
	const ref = useRef<HTMLDivElement>(null);
	const [head, setHead] = useState(ROWS + 2);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let id = 0;
		const io = new IntersectionObserver(([entry]) => {
			window.clearInterval(id);
			if (entry?.isIntersecting) {
				id = window.setInterval(() => setHead((h) => h + 1), EVERY_MS);
			}
		});
		io.observe(el);
		return () => {
			io.disconnect();
			window.clearInterval(id);
		};
	}, []);

	const rows = boardAt(head);

	return (
		<section className="cc-board" ref={ref} aria-label="Calls through Corsair">
			<div className="cc-wrap">
				<div className="cc-board-head">
					<span className="cc-board-sign">Departures</span>
					<span className="cc-board-sub">mcp.corsair.dev/mcp</span>
					<span className="cc-board-clock">
						<FlapText value={rows[0]?.time ?? ''} />
					</span>
				</div>
				<table className="cc-board-table">
					<thead>
						<tr>
							<th scope="col">Time</th>
							<th scope="col">Agent</th>
							<th scope="col">App</th>
							<th scope="col">Operation</th>
							<th scope="col">Status</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((r, i) => (
							// Rows are keyed by position: a board's slots stay put and their characters flip.
							<tr key={i}>
								<td>
									<FlapText value={r.time} tiles={5} />
								</td>
								<td>
									<FlapText value={r.agent} tiles={7} />
								</td>
								<td className="cc-board-app">
									<FlapText value={r.app} tiles={14} />
								</td>
								<td className="cc-board-op">
									<FlapText value={r.op} tiles={24} />
								</td>
								<td className="cc-board-status" data-ask={r.status !== 'RAN'}>
									<FlapText value={r.status} tiles={8} />
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}
