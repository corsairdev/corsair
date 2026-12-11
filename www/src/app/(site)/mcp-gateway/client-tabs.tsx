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
	const [status, setStatus] = useState('');
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const timer = useRef<number>(undefined);
	const c = clients[at];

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
		window.clearTimeout(timer.current);
		try {
			await navigator.clipboard.writeText(c.code);
			setStatus('Copied');
		} catch {
			setStatus('Copy failed. Select the text instead.');
		}
		timer.current = window.setTimeout(() => setStatus(''), 2000);
	}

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
							{status === 'Copied' ? 'Copied' : 'Copy'}
						</button>
					</div>
				) : null}
				{c.note ? <p className="mg-note">{c.note}</p> : null}
				<span className="sr-only" role="status">
					{status}
				</span>
			</div>
		</div>
	);
}
