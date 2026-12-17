'use client';

import Link from 'next/link';
import { useCallback, useDeferredValue, useMemo, useState } from 'react';

import type { SheetRow } from './data';
import { fmt, SET, sheetHref, shortDate } from './data';

type View = { kind: 'used' } | { kind: 'new' } | { kind: 'd'; at: number };

const PAGE = 24;

/** Drafting marks for the issue columns: a filled dot is a sheet issued that day, a delta a revision. */
function Mark({ m }: { m: string }) {
	if (m === 'n')
		return (
			<svg className="ssi-mk" viewBox="0 0 12 12" aria-label="Issued">
				<circle cx="6" cy="6" r="3.6" />
			</svg>
		);
	if (m === 'r')
		return (
			<svg className="ssi-mk ssi-mk-r" viewBox="0 0 12 12" aria-label="Revised">
				<path d="M6 1.6 L10.6 10 H1.4 Z" />
			</svg>
		);
	return null;
}

function norm(s: string) {
	return s.toLowerCase().replace(/[\s._-]+/g, '');
}

/**
 * Sheet A-301, the set's drawing list. Every app is a sheet: a number in its
 * discipline, a title, its operation count, and a mark in each recent issue
 * it was issued or revised in. The 16 most used sheets are listed first; the
 * whole set (1,546 sheets) loads when you search or open a discipline.
 */
export function SheetIndex() {
	const [view, setView] = useState<View>({ kind: 'used' });
	const [query, setQuery] = useState('');
	const q = useDeferredValue(query.trim());
	const [all, setAll] = useState<SheetRow[] | null>(null);
	const [loading, setLoading] = useState(false);
	const [limit, setLimit] = useState(PAGE);

	const load = useCallback(() => {
		if (all || loading) return;
		setLoading(true);
		import('./sheets-all.json')
			.then((m) => setAll(m.default as unknown as SheetRow[]))
			.finally(() => setLoading(false));
	}, [all, loading]);

	const pick = (v: View) => {
		setView(v);
		setQuery('');
		setLimit(PAGE);
		if (v.kind !== 'used') load();
	};

	const rows: SheetRow[] = useMemo(() => {
		if (q) {
			if (!all) return [];
			const n = norm(q);
			const hits = all.filter(
				(r) =>
					norm(r[2]).includes(n) ||
					r[1].includes(n) ||
					norm(r[0]).startsWith(n),
			);
			const starts = (r: SheetRow) =>
				norm(r[2]).startsWith(n) || norm(r[0]).startsWith(n) ? 0 : 1;
			return hits.sort((a, b) => starts(a) - starts(b) || b[3] - a[3]);
		}
		if (view.kind === 'used') return SET.shown;
		if (!all) return [];
		if (view.kind === 'new')
			return all
				.filter((r) => r[6].includes('n'))
				.sort((a, b) => (b[5] ?? '').localeCompare(a[5] ?? ''));
		return all.filter((r) => r[4] === view.at);
	}, [q, all, view]);

	const shown = rows.slice(0, limit);
	const waiting = (q || view.kind !== 'used') && !all;
	const disc = view.kind === 'd' ? SET.disciplines[view.at] : null;

	const caption = q
		? `Sheets matching “${q}”`
		: view.kind === 'used'
			? 'Most used sheets'
			: view.kind === 'new'
				? `Sheets issued ${shortDate(SET.issues[0])} to ${shortDate(SET.issues.at(-1) ?? '')}`
				: `${disc?.code} · ${disc?.label}`;

	return (
		<div className="ssi">
			<nav className="ssi-key" aria-label="Disciplines">
				<p className="ss-tag">Disciplines</p>
				<ul>
					<li>
						<button
							type="button"
							aria-pressed={view.kind === 'used' && !q}
							onClick={() => pick({ kind: 'used' })}
						>
							<span className="ssi-key-code" />
							<span className="ssi-key-label">Most used</span>
							<span className="ssi-key-n">{SET.shown.length}</span>
						</button>
					</li>
					<li>
						<button
							type="button"
							aria-pressed={view.kind === 'new' && !q}
							onClick={() => pick({ kind: 'new' })}
						>
							<span className="ssi-key-code">
								<Mark m="n" />
							</span>
							<span className="ssi-key-label">
								Issued {shortDate(SET.issues[0])} to{' '}
								{shortDate(SET.issues.at(-1) ?? '')}
							</span>
							<span className="ssi-key-n">{fmt(SET.issued)}</span>
						</button>
					</li>
					{SET.disciplines.map((d, i) => (
						<li key={d.id}>
							<button
								type="button"
								aria-pressed={view.kind === 'd' && view.at === i && !q}
								onClick={() => pick({ kind: 'd', at: i })}
							>
								<span className="ssi-key-code">{d.code}</span>
								<span className="ssi-key-label">{d.label}</span>
								<span className="ssi-key-n">{fmt(d.sheets)}</span>
							</button>
						</li>
					))}
				</ul>
			</nav>

			<div className="ssi-list">
				<div className="ssi-tools">
					<label className="ssi-search">
						<span className="ss-tag">Find a sheet</span>
						<input
							type="search"
							value={query}
							placeholder="An app, or a number like CH-102"
							onFocus={load}
							onChange={(e) => {
								setQuery(e.target.value);
								setLimit(PAGE);
								load();
							}}
						/>
					</label>
					<label className="ssi-select">
						<span className="ss-tag">Discipline</span>
						<select
							value={view.kind === 'd' ? String(view.at) : view.kind}
							onChange={(e) => {
								const v = e.target.value;
								pick(
									v === 'used' || v === 'new'
										? { kind: v }
										: { kind: 'd', at: Number(v) },
								);
							}}
						>
							<option value="used">Most used</option>
							<option value="new">
								Issued {shortDate(SET.issues[0])} to{' '}
								{shortDate(SET.issues.at(-1) ?? '')} ({fmt(SET.issued)})
							</option>
							{SET.disciplines.map((d, i) => (
								<option key={d.id} value={i}>
									{d.code} · {d.label} ({fmt(d.sheets)})
								</option>
							))}
						</select>
					</label>
					<p className="ssi-count" aria-live="polite">
						<span>{fmt(SET.apps)} sheets in the set</span>
						<span>
							{waiting ? 'Opening the set' : `${fmt(rows.length)} listed`}
						</span>
					</p>
				</div>

				<table className="ssi-table">
					<caption>{caption}</caption>
					<thead>
						<tr>
							<th scope="col">Sheet</th>
							<th scope="col">Title</th>
							<th scope="col" className="ssi-num">
								Operations
							</th>
							{SET.issues.map((d) => (
								<th key={d} scope="col" className="ssi-iss">
									{shortDate(d)}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{shown.map((r) => (
							<tr key={r[0]}>
								<td className="ssi-no">
									<code>{r[0]}</code>
								</td>
								<td className="ssi-title">
									<Link href={sheetHref(r[1])}>{r[2]}</Link>
									<span className="ssi-disc">
										{SET.disciplines[r[4]]?.label}
									</span>
								</td>
								<td className="ssi-num">
									<code>{fmt(r[3])}</code>
								</td>
								{[...r[6]].map((m, i) => (
									<td key={SET.issues[i]} className="ssi-iss">
										<Mark m={m} />
									</td>
								))}
							</tr>
						))}
						{!waiting && rows.length === 0 ? (
							<tr className="ssi-empty">
								<td colSpan={3 + SET.issues.length}>
									No sheet matches “{q}”. Try an app’s name, or a sheet number
									like CH-102.
								</td>
							</tr>
						) : null}
						{waiting ? (
							<tr className="ssi-empty">
								<td colSpan={3 + SET.issues.length}>Opening the set…</td>
							</tr>
						) : null}
					</tbody>
				</table>

				<div className="ssi-foot">
					<p className="ssi-legend">
						<span>
							<Mark m="n" /> Issued
						</span>
						<span>
							<Mark m="r" /> Revised
						</span>
						<span>Operation counts from the catalog, {SET.asOf}</span>
					</p>
					{rows.length > limit ? (
						<button
							type="button"
							className="ssi-more"
							onClick={() => setLimit((n) => n + PAGE * 2)}
						>
							Show {fmt(Math.min(PAGE * 2, rows.length - limit))} more of{' '}
							{fmt(rows.length - limit)}
						</button>
					) : null}
				</div>
			</div>
		</div>
	);
}
