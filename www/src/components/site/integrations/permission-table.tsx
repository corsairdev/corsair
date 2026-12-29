'use client';

import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import type { Outcome } from '../kit/kit';
import { Tag } from '../kit/kit';
import { clean } from '../kit/plain-text';
import { modeNote, modes, operationOutcome } from '../products/access-modes';
import { useRule } from './rule';
import './permission-table.css';

// What a rule does to real calls of this app. Pick a rule and the answers
// change, as on the homepage.
export function PermissionTable({
	app,
	operations,
}: {
	app: { id: string; name: string };
	operations: { id: string; label: string; riskLevel: IntegrationRiskLevel }[];
}) {
	const [mode, setMode] = useRule();
	if (!operations.length) return null;
	const { name, actions } = modes[mode];
	return (
		<div className="pm">
			<Choices
				label={app.name + ' rule'}
				options={modes}
				chosen={mode}
				pick={setMode}
			/>
			<p aria-live="polite">{modeNote(app.id, modes[mode])}</p>
			<ul aria-label={'With ' + name}>
				{operations.map(({ id, label, riskLevel }) => (
					<li key={id}>
						<AppMark id={app.id} />
						<span>
							{clean(label)}
							<code>{id}</code>
						</span>
						<Tag>{operationOutcome(app.id, riskLevel, actions) as Outcome}</Tag>
					</li>
				))}
			</ul>
		</div>
	);
}
