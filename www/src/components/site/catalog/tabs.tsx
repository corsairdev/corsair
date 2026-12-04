'use client';

import type { ReactNode } from 'react';
import { useId, useState } from 'react';

/** Tabs whose panels all stay in the page (inactive ones hidden), so search and Ctrl+F still find them. */
export function Tabs({
	tabs,
	label,
}: {
	tabs: { name: string; body: ReactNode }[];
	label: string;
}) {
	const id = useId();
	const [active, setActive] = useState(0);
	return (
		<div className="tabs">
			<div role="tablist" aria-label={label} className="tablist">
				{tabs.map((t, i) => (
					<button
						key={t.name}
						type="button"
						role="tab"
						id={`${id}-t${i}`}
						aria-selected={active === i}
						aria-controls={`${id}-p${i}`}
						onClick={() => setActive(i)}
					>
						{t.name}
					</button>
				))}
			</div>
			{tabs.map((t, i) => (
				<div
					key={t.name}
					role="tabpanel"
					id={`${id}-p${i}`}
					aria-labelledby={`${id}-t${i}`}
					hidden={active !== i}
				>
					{t.body}
				</div>
			))}
		</div>
	);
}
