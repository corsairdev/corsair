'use client';

import { useEffect, useRef, useState } from 'react';

export type ClientGuide = {
	id: string;
	name: string;
	steps: readonly string[];
	code?: string;
	note?: string;
};

/** One client at a time: its steps, and the exact text to copy. WAI-ARIA tabs: arrows, Home and End move selection and focus. */
export function ClientTabs({ clients }: { clients: readonly ClientGuide[] }) {
	const [at, setAt] = useState(0);
	const [status, setStatus] = useState<{ id: string; text: string } | null>(
		null,
	);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const timer = useRef<number>(undefined);
	const c = clients[at];
	const activeId = useRef(c.id);
	activeId.current = c.id;

	useEffect(() => () => window.clearTimeout(timer.current), []);

	function go(i: number) {
		setAt(i);
		tabs.current[i]?.focus();
	}

	function onKeyDown(e: React.KeyboardEvent) {
		const last = clients.length - 1;
		const next =
			e.key === 'ArrowRight'
				? at === last
					? 0
					: at + 1
				: e.key === 'ArrowLeft'
					? at === 0
						? last
						: at - 1
					: e.key === 'Home'
						? 0
						: e.key === 'End'
							? last
							: null;
		if (next === null) return;
		e.preventDefault();
		go(next);
	}

	async function copy() {
		if (!c.code) return;
		const id = c.id;
		let text = 'Copied';
		try {
			await navigator.clipboard.writeText(c.code);
		} catch {
			text = 'Copy failed';
		}
		// A copy that finishes after the reader switched tabs says nothing.
		if (activeId.current !== id) return;
		window.clearTimeout(timer.current);
		setStatus({ id, text });
		timer.current = window.setTimeout(() => setStatus(null), 2000);
	}

	const shown = status?.id === c.id ? status.text : '';

	return (
		<div className="mg-tabs">
			<div
				role="tablist"
				aria-label="Client"
				className="mg-tablist"
				onKeyDown={onKeyDown}
			>
				{clients.map((x, i) => (
					<button
						key={x.id}
						ref={(el) => {
							tabs.current[i] = el;
						}}
						type="button"
						role="tab"
						id={`tab-${x.id}`}
						aria-selected={i === at}
						aria-controls={`panel-${x.id}`}
						tabIndex={i === at ? 0 : -1}
						onClick={() => setAt(i)}
					>
						{x.name}
					</button>
				))}
			</div>
			<div
				role="tabpanel"
				id={`panel-${c.id}`}
				aria-labelledby={`tab-${c.id}`}
				tabIndex={0}
				className="mg-panel"
			>
				<ol>
					{c.steps.map((s) => (
						<li key={s}>{s}</li>
					))}
				</ol>
				{c.code ? (
					<div className="mg-codebox">
						<pre tabIndex={0}>{c.code}</pre>
						<button type="button" onClick={copy}>
							{shown || 'Copy'}
						</button>
					</div>
				) : null}
				{c.note ? <p className="mg-note">{c.note}</p> : null}
				<span className="sr-only" role="status">
					{shown}
				</span>
			</div>
		</div>
	);
}
