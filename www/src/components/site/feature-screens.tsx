'use client';

import { Screen, useTick } from '@/components/site/step-screens';

// The three feature cards' screens, in the same flat Bauhaus style as the get-started steps. A card
// shows only the screen's top-left corner, so everything that matters sits in the first ~300 × 190px.
// Apps are drawn as primary shapes, never their logos: sq = square, ci = circle, tri = triangle.

/* Search: one query, answers from every app */
const QUERY = 'acme renewal terms';
const RESULTS = [
	{ app: 'Gmail', shape: 'sq r', text: 'Re: Acme renewal, terms attached' },
	{ app: 'Slack', shape: 'ci a', text: '#sales Dana: they want net-60' },
	{ app: 'Linear', shape: 'tri b', text: 'LIN-212 Acme contract review' },
	{ app: 'Drive', shape: 'sq k', text: 'Acme MSA 2026.pdf, p.4' },
];
const Q_START = 4;
const R_START = Q_START + QUERY.length + 4;
const R_EVERY = 4;
const SEARCH_LOOP = 80;

export function SearchScreen() {
	const { tick } = useTick(R_START + R_EVERY * RESULTS.length);
	const t = tick % SEARCH_LOOP;
	const typed = QUERY.slice(
		0,
		Math.max(0, Math.min(QUERY.length, t - Q_START + 1)),
	);
	const shown =
		t < R_START
			? 0
			: Math.min(RESULTS.length, Math.floor((t - R_START) / R_EVERY) + 1);

	return (
		<Screen label="search">
			<div className="f-pad">
				<div className="f-search">
					<span className="f-lens" />
					<span>{typed}</span>
					{shown === 0 && <span className="caret" />}
				</div>
				<div className="f-meta">
					{shown > 0 ? `${shown} of 4 apps · fresh as of now` : ' '}
				</div>
				<ul className="f-results">
					{RESULTS.slice(0, shown).map((r) => (
						<li key={r.app}>
							<span className={`app sm ${r.shape}`} />
							<b>{r.app}</b>
							<span>{r.text}</span>
						</li>
					))}
				</ul>
			</div>
		</Screen>
	);
}

/* Downloads: a file lands, gets parsed once, and every agent can open it */
const FIELDS: [string, string][] = [
	['vendor', 'Northwind'],
	['total', '$12,400.00'],
	['due', 'Jan 15'],
];
const AGENTS = ['Claude Code', 'Cursor', 'ChatGPT'];
const SEGMENTS = 10;
const P_START = 6; // parse bar starts filling
const F_START = P_START + SEGMENTS + 2;
const A_START = F_START + FIELDS.length * 3 + 3;
const DL_LOOP = 80;
const SEG_COLORS = ['b', 'a', 'r'];

export function DownloadsScreen() {
	const { tick } = useTick(A_START + AGENTS.length * 4);
	const t = tick % DL_LOOP;
	const filled = Math.max(0, Math.min(SEGMENTS, t - P_START));
	const fields =
		t < F_START
			? 0
			: Math.min(FIELDS.length, Math.floor((t - F_START) / 3) + 1);
	const agents =
		t < A_START
			? 0
			: Math.min(AGENTS.length, Math.floor((t - A_START) / 4) + 1);
	const parsed = filled === SEGMENTS;

	return (
		<Screen label="work/downloads">
			<div className="f-pad">
				{t >= 2 && (
					<div className="f-file">
						<span className="f-doc" />
						q4-invoice.pdf
					</div>
				)}
				<div className="f-parse">
					<span className="f-label">{parsed ? 'Parsed' : 'Parsing'}</span>
					<span className="f-segs">
						{Array.from({ length: SEGMENTS }, (_, i) => (
							<i
								key={i}
								className={i < filled ? SEG_COLORS[i % 3] : undefined}
							/>
						))}
					</span>
				</div>
				<dl className="f-fields">
					{FIELDS.slice(0, fields).map(([k, v]) => (
						<div key={k}>
							<dt>{k}</dt>
							<dd>{v}</dd>
						</div>
					))}
				</dl>
				<div className="f-agents">
					{AGENTS.map((a, i) => (
						<span key={a} className={i < agents ? 'on' : undefined}>
							{a}
						</span>
					))}
				</div>
			</div>
		</Screen>
	);
}

/* Sharing: pick what, who, how much and for how long */
const WHO = 'sam@acme.com';
const LEVELS = ['Read', 'Search', 'Act'];
const W_START = 4;
const L_AT = W_START + WHO.length + 3; // the access marker moves
const E_AT = L_AT + 8; // the expiry changes
const B_AT = E_AT + 6; // share button appears
const PRESS_AT = B_AT + 6;
const SHARE_LOOP = 84;

export function ShareScreen() {
	const { tick } = useTick(PRESS_AT + 2);
	const t = tick % SHARE_LOOP;
	const typed = WHO.slice(
		0,
		Math.max(0, Math.min(WHO.length, t - W_START + 1)),
	);
	const level = t >= L_AT ? 1 : 0;
	const shared = t >= PRESS_AT;

	return (
		<Screen label="share">
			<div className="f-pad f-share">
				<div className="f-row">
					<span className="f-label">What</span>
					<span className="f-chip">
						<span className="app xs sq r" />
						Gmail · label:acme
					</span>
				</div>
				<div className="f-row">
					<span className="f-label">With</span>
					<span className="f-input">
						{typed || <span className="f-ph">name@company.com</span>}
						{!shared && typed.length < WHO.length && <span className="caret" />}
					</span>
				</div>
				<div className="f-row">
					<span className="f-label">Access</span>
					<span className="f-seg">
						<i
							className="f-mark"
							style={{ transform: `translateX(${level * 100}%)` }}
						/>
						{LEVELS.map((l, i) => (
							<span key={l} className={i === level ? 'on' : undefined}>
								{l}
							</span>
						))}
					</span>
				</div>
				<div className="f-row">
					<span className="f-label">Expires</span>
					<span className="f-exp" key={t >= E_AT ? '7' : 'n'}>
						{t >= E_AT ? 'in 7 days' : 'never'}
					</span>
				</div>
				<div className="f-row">
					<span className="f-label" />
					{t >= B_AT &&
						(shared ? (
							<span className="f-done">Shared until Dec 8</span>
						) : (
							<span className={`f-btn${t >= PRESS_AT - 2 ? ' press' : ''}`}>
								Share
							</span>
						))}
				</div>
			</div>
		</Screen>
	);
}
