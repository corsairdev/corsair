'use client';

import { useState } from 'react';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { Choices } from '../kit/choices';
import type { Outcome } from '../kit/kit';
import { Steps } from '../kit/kit';
import { modes, operationOutcome } from '../products/access-modes';
import './task-prompt.css';

// The calls of one task, and what each mode does with them.
export function TaskCalls({
	calls,
}: {
	calls: {
		app: string;
		name: string;
		call: string;
		why: string;
		risk?: IntegrationRiskLevel;
	}[];
}) {
	const [mode, setMode] = useState(
		modes.findIndex(({ name }) => name === 'Strict'),
	);
	const { note, actions } = modes[mode];
	return (
		<div className="k-stack task-calls">
			<div>
				<Choices
					label="Approval mode"
					options={modes.map(({ name }) => ({ name }))}
					chosen={mode}
					pick={setMode}
				/>
				<p aria-live="polite">{note}</p>
			</div>
			<Steps
				steps={calls.map(({ app, name, call, why, risk }) => ({
					title: why,
					call: {
						app,
						name,
						call,
						href: '/integrations/' + app + '#operations',
					},
					is: risk && (operationOutcome(app, risk, actions) as Outcome),
				}))}
			/>
		</div>
	);
}
