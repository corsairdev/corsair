'use client';

import type { KeyboardEvent, ReactNode } from 'react';
import { useId, useState } from 'react';

/**
 * One tab per MCP client. Every panel stays in the page (inactive ones are
 * `hidden`), so search engines and Ctrl+F still find each client's steps.
 */
export function ClientSetupTabs({
	clients,
}: {
	clients: { name: string; body: ReactNode }[];
}) {
	const baseId = useId();
	const [active, setActive] = useState(0);

	// The ARIA tabs pattern: one Tab stop, arrows move between clients.
	const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const last = clients.length - 1;
		const next =
			event.key === 'ArrowRight'
				? active === last
					? 0
					: active + 1
				: event.key === 'ArrowLeft'
					? active === 0
						? last
						: active - 1
					: event.key === 'Home'
						? 0
						: event.key === 'End'
							? last
							: null;
		if (next === null) return;
		event.preventDefault();
		setActive(next);
		document.getElementById(`${baseId}-tab-${next}`)?.focus();
	};

	return (
		<div className="reading-tabs mt-6">
			<div role="tablist" aria-label="MCP clients" onKeyDown={onKeyDown}>
				{clients.map((client, index) => (
					<button
						key={client.name}
						type="button"
						role="tab"
						id={`${baseId}-tab-${index}`}
						aria-selected={active === index}
						aria-controls={`${baseId}-panel-${index}`}
						tabIndex={active === index ? 0 : -1}
						onClick={() => setActive(index)}
						translate="no"
					>
						{client.name}
					</button>
				))}
			</div>
			{clients.map((client, index) => (
				<div
					key={client.name}
					role="tabpanel"
					id={`${baseId}-panel-${index}`}
					aria-labelledby={`${baseId}-tab-${index}`}
					hidden={active !== index}
					className="reading-copy"
				>
					{client.body}
				</div>
			))}
		</div>
	);
}
