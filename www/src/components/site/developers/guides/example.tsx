'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Choices } from '../../kit/choices';
import type { Outcome } from '../../kit/kit';
import { Answer, Tag } from '../../kit/kit';

export type Case = {
	name: string;
	title: string;
	app: string;
	calls: { app?: string; call: string; did: string }[];
	rows: readonly (readonly [string, ReactNode])[];
	text?: string;
};

// A row that ends with what the call does.
export function Says({ children, is }: { children: ReactNode; is: Outcome }) {
	return (
		<span className="cg-says">
			<span>{children}</span>
			<Tag>{is}</Tag>
		</span>
	);
}

// The same request with different facts. All cases lie in one place, so the
// page keeps its height when you pick another one.
export function Example({ label, cases }: { label: string; cases: Case[] }) {
	const [at, setAt] = useState(0);
	return (
		<div className="k-stack">
			<Choices label={label} options={cases} chosen={at} pick={setAt} />
			<div className="cg-cases" aria-live="polite">
				{cases.map(({ name, ...run }, i) => (
					<div
						// A new key plays the answer again.
						key={name + (at === i)}
						data-on={at === i}
						inert={at !== i}
					>
						<Answer {...run} kind="Example run" />
					</div>
				))}
			</div>
		</div>
	);
}
