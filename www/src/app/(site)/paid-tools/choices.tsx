'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { DataIcon } from '@/components/site/kit/data-icons';
import { Answer } from '@/components/site/kit/kit';
import { Outcomes } from '@/components/site/kit/rows';

export type Example = {
	name: string;
	// Each call says what it did and what it cost.
	calls: { call: string; did: string }[];
	rows: [string, ReactNode][];
};
// Pick what to look up. The answer shows the calls, their prices and the result.
export function Examples({ app, all }: { app: string; all: Example[] }) {
	const [chosen, choose] = useState(0);
	return (
		<div className="k-stack">
			<Choices label="Example" options={all} chosen={chosen} pick={choose} />
			<div aria-live="polite">
				{all.map(({ name, calls, rows }, i) => (
					<div key={name} hidden={i !== chosen}>
						<Answer
							app={app}
							title={name}
							calls={calls.map((one) => ({ app, ...one }))}
							rows={rows}
						/>
					</div>
				))}
			</div>
		</div>
	);
}

// What the same lookup costs when it finds something and when it does not.
export function HitOrMiss({
	tools,
	stamp,
}: {
	tools: { name: string; hit: string; miss: string }[];
	stamp: string;
}) {
	const [miss, setMiss] = useState(false);
	return (
		<figure className="k-panel pt-costs">
			<figcaption>
				<strong>What does one lookup cost?</strong>
			</figcaption>
			<div>
				<Choices
					label="Result"
					options={[{ name: 'It finds a match' }, { name: 'It finds nothing' }]}
					chosen={Number(miss)}
					pick={(i) => setMiss(i === 1)}
				/>
				<Outcomes
					rows={tools.map((tool) => ({
						name: tool.name,
						mark: <DataIcon name={tool.name} />,
						is: miss ? tool.miss : tool.hit,
					}))}
				/>
				<p>{stamp}</p>
			</div>
		</figure>
	);
}
