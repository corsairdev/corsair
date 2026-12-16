// Sheet A-601: the schedules. Approval modes as a door schedule (who gets
// through on their own), and the apps as a bay schedule with real counts.

import Link from 'next/link';

import { BAYS, fmt } from './geometry';

type Verdict = 'runs' | 'asks' | 'refused';

const MODES: {
	mark: string;
	name: string;
	note: string;
	rule: [Verdict, Verdict, Verdict];
	isDefault?: boolean;
}[] = [
	{
		mark: 'R',
		name: 'Read',
		note: 'Looks, never changes anything.',
		rule: ['runs', 'refused', 'refused'],
	},
	{
		mark: 'S',
		name: 'Strict',
		note: 'Every change asks first.',
		rule: ['runs', 'asks', 'asks'],
	},
	{
		mark: 'C',
		name: 'Cautious',
		note: 'Only what can’t be undone asks.',
		rule: ['runs', 'runs', 'asks'],
		isDefault: true,
	},
	{
		mark: 'O',
		name: 'Open',
		note: 'Everything runs on its own.',
		rule: ['runs', 'runs', 'runs'],
	},
];

const COLS = [
	{ label: 'Reads', example: 'stripe.invoices.list' },
	{ label: 'Writes', example: 'linear.issues.update' },
	{ label: 'Can’t be undone', example: 'stripe.refunds.create' },
];

const WORD: Record<Verdict, string> = {
	runs: 'Runs',
	asks: 'Asks you',
	refused: 'Refused',
};

/** Drafting symbols: a filled dot runs, a revision delta asks, a struck circle is refused. */
function VerdictMark({ v }: { v: Verdict }) {
	return (
		<svg viewBox="-8 -8 16 16" className="lv-sym" aria-hidden>
			{v === 'runs' ? <circle r="4.5" className="lv-fill" /> : null}
			{v === 'asks' ? (
				<path d="M0,-6 L6,5 L-6,5 Z" className="w1 lv-nofill" />
			) : null}
			{v === 'refused' ? (
				<>
					<circle r="5" className="w1 lv-nofill" />
					<line x1="-3.6" y1="3.6" x2="3.6" y2="-3.6" className="w1" />
				</>
			) : null}
		</svg>
	);
}

export function ModesSchedule() {
	return (
		<div className="lv-schedule-wrap">
			<table className="lv-schedule lv-modes">
				<caption className="lv-sr">
					Approval modes: what runs on its own and what asks you first
				</caption>
				<thead>
					<tr>
						<th scope="col" className="lv-col-mark">
							Mark
						</th>
						<th scope="col">Mode</th>
						{COLS.map((c) => (
							<th scope="col" key={c.label}>
								{c.label}
								<code>{c.example}</code>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{MODES.map((m) => (
						<tr key={m.mark} data-default={m.isDefault || undefined}>
							<td className="lv-col-mark">
								<span className="lv-mark-tag">{m.mark}</span>
							</td>
							<th scope="row">
								<span className="lv-mode-name">
									{m.name}
									{m.isDefault ? (
										<span className="lv-default">Default</span>
									) : null}
								</span>
								<span className="lv-mode-note">{m.note}</span>
							</th>
							{m.rule.map((v, i) => (
								<td key={COLS[i].label} data-v={v} data-label={COLS[i].label}>
									<span className="lv-verdict">
										<VerdictMark v={v} />
										{WORD[v]}
									</span>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
			<p className="lv-legend">
				<span>
					<VerdictMark v="runs" /> Runs on its own
				</span>
				<span>
					<VerdictMark v="asks" /> Waits for your OK
				</span>
				<span>
					<VerdictMark v="refused" /> Refused
				</span>
				<span className="lv-legend-note">
					Set per link. Change it any time.
				</span>
			</p>
		</div>
	);
}

export function AppsSchedule() {
	return (
		<div className="lv-schedule-wrap">
			<table className="lv-schedule lv-apps">
				<caption className="lv-sr">
					Bay schedule: the apps drawn on the plan, with how many operations
					each one has
				</caption>
				<thead>
					<tr>
						<th scope="col" className="lv-col-bay">
							Bay
						</th>
						<th scope="col">App</th>
						<th scope="col" className="lv-col-num">
							Operations
						</th>
						<th scope="col">For example</th>
					</tr>
				</thead>
				<tbody>
					{BAYS.map((b) => (
						<tr key={b.id}>
							<td className="lv-col-bay">
								<span className="lv-baygrid">
									{b.from}–{b.to}
								</span>
							</td>
							<th scope="row">{b.name}</th>
							<td className="lv-col-num" data-label="Operations">
								<span className="lv-num">{fmt(b.ops)}</span>
							</td>
							<td className="lv-col-ops">
								<span className="lv-ops">
									{b.examples.map((op) => (
										<code key={op}>
											<span>{b.id}.</span>
											{op}
										</code>
									))}
								</span>
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr>
						<td className="lv-col-bay">
							<span className="lv-baygrid">Typ.</span>
						</td>
						<th scope="row">1,000+ more apps</th>
						<td className="lv-col-num">
							<span className="lv-num-note">every operation</span>
						</td>
						<td>
							<Link href="/integrations" className="lv-link">
								Find your apps
							</Link>
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
