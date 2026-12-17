'use client';

import { useEffect, useId, useRef, useState } from 'react';

type Kind = 'all' | 'read' | 'write' | 'destructive';

/**
 * Search and risk filter for the operation index. The index itself is server
 * HTML (every operation is in the page for search engines); this only hides
 * rows and opens the groups that hold a match.
 */
export function OpFilter({
	target,
	counts,
}: {
	/** id of the element holding the index. */
	target: string;
	counts: Record<Kind, number>;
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
		let n = 0;
		for (const r of rows) {
			const t = texts.current.get(r) ?? '';
			const ok =
				(kind === 'all' || r.dataset.risk === kind) &&
				words.every((w) => t.includes(w));
			r.hidden = !ok;
			if (ok) n += 1;
		}
		for (const g of root.querySelectorAll<HTMLDetailsElement>(
			'details[data-group]',
		)) {
			const hits = g.querySelectorAll('[data-op]:not([hidden])').length;
			g.hidden = active && hits === 0;
			g.open = active ? hits > 0 : g.dataset.open === 'true';
			const c = g.querySelector<HTMLElement>('[data-hits]');
			if (c) c.textContent = active ? `${hits} of ` : '';
		}
		root.scrollTop = 0;
		setShown(n);
	}, [query, kind, target]);

	const KINDS: { k: Kind; label: string }[] = [
		{ k: 'all', label: 'All' },
		{ k: 'read', label: 'Reads' },
		{ k: 'write', label: 'Writes' },
		{ k: 'destructive', label: 'Destructive' },
	];

	return (
		<div className="ig-filter">
			<div className="ig-find">
				<label htmlFor={inputId}>Find an operation</label>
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
						<span>{counts[k].toLocaleString('en-US')}</span>
					</button>
				))}
			</fieldset>
			<p className="ig-shown" aria-live="polite">
				{shown === 0
					? 'No operations match. Try another term or switch to All.'
					: counts.all === 1
						? '1 operation'
						: shown === counts.all
							? `${counts.all.toLocaleString('en-US')} operations`
							: `${shown.toLocaleString('en-US')} of ${counts.all.toLocaleString('en-US')} operations`}
			</p>
		</div>
	);
}
