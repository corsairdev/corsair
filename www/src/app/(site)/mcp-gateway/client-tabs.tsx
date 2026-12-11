'use client';

import { useState } from 'react';

export type ClientGuide = {
	id: string;
	name: string;
	steps: readonly string[];
	code?: string;
	note?: string;
};

/** One client at a time: its steps, and the exact text to copy. */
export function ClientTabs({ clients }: { clients: readonly ClientGuide[] }) {
	const [at, setAt] = useState(0);
	const [copied, setCopied] = useState(false);
	const c = clients[at];

	function copy() {
		if (!c.code) return;
		navigator.clipboard.writeText(c.code).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 1600);
		});
	}

	return (
		<div className="mg-tabs">
			<div role="tablist" aria-label="Client" className="mg-tablist">
				{clients.map((x, i) => (
					<button
						key={x.id}
						type="button"
						role="tab"
						id={`tab-${x.id}`}
						aria-selected={i === at}
						aria-controls={`panel-${x.id}`}
						tabIndex={i === at ? 0 : -1}
						onClick={() => setAt(i)}
						onKeyDown={(e) => {
							if (e.key === 'ArrowRight') setAt((at + 1) % clients.length);
							if (e.key === 'ArrowLeft')
								setAt((at - 1 + clients.length) % clients.length);
						}}
					>
						{x.name}
					</button>
				))}
			</div>
			<div
				role="tabpanel"
				id={`panel-${c.id}`}
				aria-labelledby={`tab-${c.id}`}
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
						<button type="button" onClick={copy} aria-live="polite">
							{copied ? 'Copied' : 'Copy'}
						</button>
					</div>
				) : null}
				{c.note ? <p className="mg-note">{c.note}</p> : null}
			</div>
		</div>
	);
}
