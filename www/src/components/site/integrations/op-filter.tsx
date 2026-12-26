'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { count, number } from '../kit/numbers';

type Kind = 'all' | 'read' | 'write' | 'destructive' | 'event';

/**
 * Search and risk filter for the operation index. The index itself is server
 * HTML, so search engines read it too; this only hides rows and opens the
 * groups that hold a match.
 */
export function OpFilter({
	target,
	counts,
	total,
	eventNote,
}: {
	/** id of the element holding the index. */
	target: string;
	/** The rows in the index, by kind. */
	counts: Record<Kind, number>;
	/** Every operation the app has: the largest apps list only the first ones. */
	total: number;
	eventNote: string;
}) {
	const inputId = useId();
	const [query, setQuery] = useState('');
	const [kind, setKind] = useState<Kind>('all');
	const [shown, setShown] = useState(counts.all);
	const texts = useRef<Map<Element, string> | null>(null);

	useEffect(() => {
		const root = document.getElementById(target);
		if (!root) return;
		const rows = [...root.querySelectorAll<HTMLElement>('[data-op]')];
		if (!texts.current) {
			texts.current = new Map(
				rows.map((r) => [r, (r.textContent ?? '').toLowerCase()]),
			);
		}
		const words = query.toLowerCase().split(/\s+/).filter(Boolean);
		const active = words.length > 0 || kind !== 'all';
		let hits = 0;
		for (const r of rows) {
			const t = texts.current.get(r) ?? '';
			const ok =
				(kind === 'all' || r.dataset.risk === kind) &&
				words.every((w) => t.includes(w));
			r.hidden = !ok;
			if (ok) hits += 1;
		}
		for (const g of root.querySelectorAll<HTMLDetailsElement>(
			'details[data-group]',
		)) {
			const inGroup = g.querySelectorAll('[data-op]:not([hidden])').length;
			g.hidden = active && inGroup === 0;
			g.open = active ? inGroup > 0 : g.dataset.open === 'true';
			const size = g.querySelector<HTMLElement>('[data-rows]');
			if (!size) continue;
			size.dataset.all ??= size.textContent ?? '';
			size.textContent = active
				? `${inGroup} of ${size.dataset.rows}`
				: size.dataset.all;
		}
		root.scrollTop = 0;
		setShown(hits);
	}, [query, kind, target]);

	const KINDS: { k: Kind; label: string }[] = [
		{ k: 'all', label: 'All' },
		{ k: 'read', label: 'Reads' },
		{ k: 'write', label: 'Writes' },
		{ k: 'destructive', label: 'Destructive' },
		...(counts.event ? [{ k: 'event', label: 'Events' } as const] : []),
	];
	const listed = counts.all - counts.event;
	const operations =
		(listed < total ? number(listed) + ' of ' : '') + count(total, 'operation');
	const events = count(counts.event, 'event');
	const everything = counts.event ? operations + ' and ' + events : operations;

	return (
		<div className="ig-filter">
			<div className="ig-find">
				<label htmlFor={inputId}>
					{counts.event ? 'Find an operation or event' : 'Find an operation'}
				</label>
				<div className="ig-field">
					<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
						<circle cx="6" cy="6" r="4.5" />
						<path d="M9.3 9.3 L13 13" />
					</svg>
					<input
						id={inputId}
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Try delete, upload or invite"
						autoComplete="off"
						spellCheck={false}
					/>
				</div>
			</div>
			<fieldset className="ig-kinds">
				<legend>Show</legend>
				{KINDS.map(({ k, label }) => (
					<button
						key={k}
						type="button"
						aria-pressed={kind === k}
						data-kind={k}
						onClick={() => setKind(k)}
					>
						{label}
						<span>{number(counts[k])}</span>
					</button>
				))}
			</fieldset>
			<p className="ig-shown" aria-live="polite">
				{shown === 0
					? listed < total
						? 'Nothing on this page matches. Try another term, or open the SDK reference for every operation.'
						: 'Nothing matches. Try another term or switch to All.'
					: shown === counts.all
						? everything
						: kind === 'event'
							? (shown === counts.event
									? events
									: number(shown) + ' of ' + events) +
								'. ' +
								eventNote
							: number(shown) +
								' of ' +
								number(counts.all) +
								(counts.event ? ' operations and events' : ' operations') +
								(listed < total ? ' on this page' : '')}
			</p>
		</div>
	);
}
