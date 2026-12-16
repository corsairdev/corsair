'use client';

import Link from 'next/link';
import { useId, useState } from 'react';

import { AppMark } from './app-mark';
import { APPS, OPS } from './data';

const TRY = ['refund', 'merge', 'send', 'events'];
const ALL_OPS = APPS.reduce((n, a) => n + a.count, 0);

/** A Linear-style index of apps and their operations, with one search across all of them. */
export function AppIndex() {
	const [q, setQ] = useState('');
	const inputId = useId();
	const query = q.trim().toLowerCase();

	const rows = APPS.map((app) => {
		const ops = OPS.filter((o) => o.app === app.id);
		const hits = query
			? ops.filter(
					(o) =>
						o.name.toLowerCase().includes(query) ||
						`${app.id} ${o.name}`.includes(query),
				)
			: ops;
		const appHit = query ? app.name.toLowerCase().includes(query) : true;
		return { app, ops: appHit ? ops : hits, match: appHit || hits.length > 0 };
	}).filter((r) => r.match);

	const total = rows.reduce((n, r) => n + r.ops.length, 0);

	return (
		<div className="cc-index">
			<div className="cc-search">
				<span className="cc-tab">Index</span>
				<label htmlFor={inputId} className="cc-sr">
					Search apps and operations
				</label>
				<svg viewBox="0 0 16 16" aria-hidden>
					<circle cx="7" cy="7" r="4.5" />
					<path d="m10.5 10.5 3 3" />
				</svg>
				<input
					id={inputId}
					value={q}
					onChange={(e) => setQ(e.target.value)}
					placeholder="Search apps and operations"
					autoComplete="off"
					spellCheck={false}
				/>
				<span className="cc-search-try">
					{TRY.map((t) => (
						<button
							key={t}
							type="button"
							onClick={() => setQ(q === t ? '' : t)}
							data-on={q === t}
						>
							{t}
						</button>
					))}
				</span>
			</div>

			<div className="cc-index-head" aria-hidden>
				<span>App</span>
				<span>Operations shown</span>
				<span>In the API</span>
			</div>
			<ul className="cc-index-rows" aria-live="polite">
				{rows.map(({ app, ops }) => (
					<li key={app.id} className="cc-index-row">
						<span className="cc-index-app">
							<AppMark id={app.id} size={20} />
							<span>
								{app.name}
								<small>{app.kind}</small>
							</span>
						</span>
						<span className="cc-index-ops">
							{ops.map((o) => (
								<code key={o.name} data-risk={o.risk}>
									{o.name}
								</code>
							))}
						</span>
						<span className="cc-index-count">
							{app.count.toLocaleString('en-US')}
						</span>
					</li>
				))}
				{rows.length === 0 && (
					<li className="cc-index-empty">
						Nothing here for “{q.trim()}”. The full index has 1,000+ apps.
					</li>
				)}
			</ul>
			<div className="cc-index-foot">
				<span>
					<i aria-hidden className="cc-key-ask" /> asks you first in Cautious
					mode
				</span>
				<span className="cc-index-total">
					{query
						? `${total} matching`
						: `${OPS.length} of ${ALL_OPS.toLocaleString('en-US')} operations shown`}
				</span>
				<Link href="/integrations">Browse all 1,000+ apps</Link>
			</div>
		</div>
	);
}
