'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';

import { SCHEDULE_APPS } from './apps-data';
import { Sheet } from './sheet';
import './apps-sheet.css';

const fmt = new Intl.NumberFormat('en-US');

/** An op name with the searched part set in ink and underlined. */
function Hit({ op, q }: { op: string; q: string }) {
	const i = q ? op.toLowerCase().indexOf(q) : -1;
	if (i < 0) return <>{op}</>;
	return (
		<>
			{op.slice(0, i)}
			<mark>{op.slice(i, i + q.length)}</mark>
			{op.slice(i + q.length)}
		</>
	);
}

function Arrow() {
	return (
		<svg
			className="bpa-arrow"
			width="14"
			height="10"
			viewBox="0 0 14 10"
			aria-hidden
		>
			<path d="M0 5 H12 M8.5 1.5 L12.5 5 L8.5 8.5" />
		</svg>
	);
}

/**
 * Sheet A-301: a schedule of apps, each with its real operation count and a
 * few of its operations, and a field that searches the schedule by app or
 * operation name.
 */
export function AppsSheet() {
	const [query, setQuery] = useState('');
	const inputId = useId();
	const q = query.trim().toLowerCase().replace(/\s+/g, '');

	const rows = useMemo(() => {
		return SCHEDULE_APPS.map((a, i) => ({ a, mark: i + 1 }))
			.map(({ a, mark }) => {
				if (!q) return { a, mark, ops: a.examples, byOp: false };
				if (
					a.name.toLowerCase().replace(/\s+/g, '').includes(q) ||
					a.id.includes(q)
				)
					return { a, mark, ops: a.examples, byOp: false };
				const hits = a.ops.filter((o) => o.toLowerCase().includes(q));
				if (!hits.length) return null;
				// examples first when they match, then the shortest names
				const ranked = [
					...a.examples.filter((o) => hits.includes(o)),
					...hits
						.filter((o) => !a.examples.includes(o))
						.sort((x, y) => x.length - y.length),
				];
				return { a, mark, ops: ranked.slice(0, 3), byOp: true };
			})
			.filter((r): r is NonNullable<typeof r> => r !== null);
	}, [q]);

	return (
		<Sheet
			number="A-301"
			title="Schedule of apps"
			scale="1,000+ apps"
			labelledBy="bpa-title"
			heading={
				<>
					<h2 id="bpa-title">Every app, every operation</h2>
					<p>
						Not a trimmed set. Your agent gets each app’s full API, from listing
						invoices to merging a pull request.
					</p>
				</>
			}
			notes={[
				'1,000+ apps, each with every operation its API has.',
				'Reads, writes and files: the agent can search, send, create, update and upload.',
				'Connect an app once, then use it from Claude, ChatGPT, Cursor or Codex.',
				'Corsair holds every key; the agent never sees one.',
			]}
		>
			<div className="bpa">
				<div className="bpa-head">
					<p className="bp-tag">Schedule of apps</p>
					<div className="bpa-find">
						<label htmlFor={inputId} className="bpa-find-label">
							Find an app or operation
						</label>
						<div className="bpa-field">
							<svg
								width="14"
								height="14"
								viewBox="0 0 14 14"
								aria-hidden
								className="bpa-find-icon"
							>
								<circle cx="6" cy="6" r="4.5" />
								<path d="M9.3 9.3 L13 13" />
							</svg>
							<input
								id={inputId}
								type="search"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder="Try refund, merge or send"
								autoComplete="off"
								spellCheck={false}
							/>
						</div>
					</div>
				</div>

				<table className="bpa-table">
					<caption className="bpa-sr">
						Apps with their operation counts and example operations
					</caption>
					<thead>
						<tr>
							<th scope="col" className="bpa-c-mark">
								Mark
							</th>
							<th scope="col">App</th>
							<th scope="col" className="bpa-c-n">
								<span className="bpa-long">Operations</span>
								<span className="bpa-short">Ops</span>
							</th>
							<th scope="col" className="bpa-c-ops">
								{q && rows.some((r) => r.byOp)
									? 'Matching operations'
									: 'Example operations'}
							</th>
						</tr>
					</thead>
					<tbody aria-live="polite">
						{rows.map(({ a, mark, ops }) => (
							<tr key={a.id}>
								<td className="bpa-c-mark">
									<span className="bpa-mark">{mark}</span>
								</td>
								<th scope="row" className="bpa-c-app">
									{a.name}
									<code>{a.id}</code>
									<ul className="bpa-app-ops">
										{ops.slice(0, 2).map((o) => (
											<li key={o}>
												<code>
													<Hit op={o} q={q} />
												</code>
											</li>
										))}
									</ul>
								</th>
								<td className="bpa-c-n">{fmt.format(a.count)}</td>
								<td className="bpa-c-ops">
									<ul>
										{ops.map((o) => (
											<li key={o}>
												<code>
													<Hit op={o} q={q} />
												</code>
											</li>
										))}
									</ul>
								</td>
							</tr>
						))}
						{rows.length === 0 ? (
							<tr className="bpa-none">
								<td colSpan={4}>
									Nothing in this schedule matches “{query.trim()}”.{' '}
									<Link href="/integrations">Search all 1,000+ apps</Link>
								</td>
							</tr>
						) : null}
					</tbody>
					<tfoot>
						<tr>
							<td colSpan={4}>
								<Link href="/integrations" className="bpa-more">
									<span>+ 1,000 more apps</span>
									<span className="bpa-more-go">
										See every app
										<Arrow />
									</span>
								</Link>
							</td>
						</tr>
					</tfoot>
				</table>
			</div>
		</Sheet>
	);
}
