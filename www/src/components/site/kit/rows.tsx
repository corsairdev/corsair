'use client';

import type { ReactNode } from 'react';
import type { Choice } from './choices';

// Rows you can turn on and off.
export function Switches({
	label,
	options,
	on,
	flip,
}: {
	label: string;
	options: Choice[];
	on: readonly boolean[];
	flip: (index: number) => void;
}) {
	return (
		<div className="st-rows" role="group" aria-label={label}>
			{options.map(({ name, mark }, i) => (
				<button
					key={name}
					type="button"
					role="switch"
					aria-checked={on[i]}
					onClick={() => flip(i)}
				>
					{mark}
					<span>{name}</span>
					<i aria-hidden="true" />
				</button>
			))}
		</div>
	);
}

// Rows with an answer at the end: Runs, Ask first, Blocked, Done, Failed.
export function Outcomes({
	rows,
}: {
	rows: { name: string; mark?: ReactNode; is: string }[];
}) {
	return (
		<ul className="st-rows" aria-live="polite">
			{rows.map(({ name, mark, is }) => (
				<li key={name}>
					{mark}
					<span>{name}</span>
					<b data-is={is}>{is}</b>
				</li>
			))}
		</ul>
	);
}
