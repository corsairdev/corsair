'use client';

import type { KeyboardEvent, ReactNode } from 'react';
import { useId, useState } from 'react';
import { AgentMark } from '../kit/agent-mark';

/**
 * One tab per client. Every panel is rendered into the page (the others are
 * `hidden`), so search engines and find-in-page still read each client's steps.
 */
export function ConnectTabs({
	names,
	ids,
	panels,
}: {
	names: string[];
	ids: string[];
	panels: ReactNode[];
}) {
	const base = useId();
	const [active, setActive] = useState(0);
	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		const last = names.length - 1;
		const next =
			e.key === 'ArrowRight'
				? active === last
					? 0
					: active + 1
				: e.key === 'ArrowLeft'
					? active === 0
						? last
						: active - 1
					: e.key === 'Home'
						? 0
						: e.key === 'End'
							? last
							: null;
		if (next === null) return;
		e.preventDefault();
		e.stopPropagation();
		setActive(next);
		document.getElementById(`${base}-t${next}`)?.focus();
	};
	return (
		<div className="ig-tabs">
			<div
				className="ig-tablist"
				role="tablist"
				aria-label="AI clients"
				onKeyDown={onKeyDown}
			>
				{names.map((n, i) => (
					<button
						key={n}
						type="button"
						role="tab"
						id={`${base}-t${i}`}
						aria-selected={active === i}
						aria-controls={`${base}-p${i}`}
						tabIndex={active === i ? 0 : -1}
						onClick={() => setActive(i)}
						translate="no"
					>
						<AgentMark id={ids[i]} />
						{n}
					</button>
				))}
			</div>
			{panels.map((p, i) => (
				<div
					key={names[i]}
					role="tabpanel"
					id={`${base}-p${i}`}
					aria-labelledby={`${base}-t${i}`}
					hidden={active !== i}
					className="ig-panel"
				>
					{p}
				</div>
			))}
		</div>
	);
}
