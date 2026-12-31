'use client';

import type { ReactNode } from 'react';

export type Choice = { name: string; mark?: ReactNode };
// Pick one from a short row.
export function Choices({
	label,
	options,
	chosen,
	pick,
}: {
	label: string;
	options: Choice[];
	chosen?: number;
	pick: (index: number) => void;
}) {
	return (
		<div className="st-choices" role="group" aria-label={label}>
			{options.map(({ name, mark }, i) => (
				<button
					key={name}
					type="button"
					aria-pressed={chosen === i}
					onClick={() => pick(i)}
				>
					{mark}
					{name}
				</button>
			))}
		</div>
	);
}
