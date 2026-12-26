'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { AgentMark } from '@/components/site/kit/agent-mark';
import { Choices } from '@/components/site/kit/choices';
import { Steps } from '@/components/site/kit/kit';

export type ClientGuide = {
	id: string;
	name: string;
	steps: readonly string[];
	// What to paste, already drawn.
	code: ReactNode;
	note?: string;
};

// Choose an agent and see where the URL goes.
export function ClientTabs({ clients }: { clients: readonly ClientGuide[] }) {
	const [at, setAt] = useState(0);
	return (
		<div className="gw-clients">
			<Choices
				label="Your agent"
				options={clients.map(({ id, name }) => ({
					name,
					mark: <AgentMark id={id} />,
				}))}
				chosen={at}
				pick={setAt}
			/>
			{clients.map(({ id, steps, code, note }, i) => (
				<div key={id} hidden={i !== at}>
					{code}
					<Steps steps={steps.map((title) => ({ title }))} />
					{note && <p>{note}</p>}
				</div>
			))}
		</div>
	);
}
