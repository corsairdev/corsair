'use client';

import { useState } from 'react';
import type {
	IntegrationCapabilityGroup,
	IntegrationRiskLevel,
} from '@/lib/site/catalog/types';
import {
	flattenCapabilityGroups,
	matchesCapabilityQuery,
	triggerLabel,
} from '@/lib/site/integration-capabilities';

// The runtime treats an action with no risk level as a write, so the chip does too.
const RISK: Record<IntegrationRiskLevel, string> = {
	read: 'Read',
	write: 'Write',
	destructive: 'Destructive',
};
const OPEN_GROUPS = 3; // the first few groups start open; the rest are a click away

function Groups({
	groups,
	kind,
	query,
}: {
	groups: IntegrationCapabilityGroup[];
	kind: 'tools' | 'triggers';
	query: string;
}) {
	const q = query.trim();
	if (q) {
		const hits = flattenCapabilityGroups(groups, kind).filter((c) =>
			matchesCapabilityQuery(c, q),
		);
		if (hits.length === 0)
			return <p className="empty-note">Nothing matches “{q}”.</p>;
		return (
			<ul className="ops">
				{hits.map((c) => (
					<Op
						key={`${c.resource}.${c.id}`}
						label={c.label}
						id={c.id}
						description={c.description}
						risk={kind === 'tools' ? (c.riskLevel ?? 'write') : undefined}
						group={c.resourceLabel}
					/>
				))}
			</ul>
		);
	}
	return (
		<div className="op-groups">
			{groups.map((g, i) => (
				<details key={g.resource} open={i < OPEN_GROUPS}>
					<summary>
						{g.resourceLabel}
						<span>{g.actions.length}</span>
					</summary>
					<ul className="ops">
						{g.actions.map((a) => (
							<Op
								key={a.id}
								label={
									kind === 'triggers'
										? triggerLabel(g.resourceLabel, a.label)
										: a.label
								}
								id={a.id}
								description={a.description}
								risk={kind === 'tools' ? (a.riskLevel ?? 'write') : undefined}
							/>
						))}
					</ul>
				</details>
			))}
		</div>
	);
}

function Op({
	label,
	id,
	description,
	risk,
	group,
}: {
	label: string;
	id: string;
	description?: string;
	risk?: IntegrationRiskLevel;
	group?: string;
}) {
	return (
		<li className="op">
			<div className="op-main">
				<b>{label}</b>
				<code>{id}</code>
				{group && <span className="op-group">{group}</span>}
			</div>
			{description && <p title={description}>{description}</p>}
			{risk && <span className={`risk ${risk}`}>{RISK[risk]}</span>}
		</li>
	);
}

export function Capabilities({
	name,
	tools,
	triggers,
}: {
	name: string;
	tools: IntegrationCapabilityGroup[];
	triggers: IntegrationCapabilityGroup[];
}) {
	const toolCount = tools.reduce((n, g) => n + g.actions.length, 0);
	const triggerCount = triggers.reduce((n, g) => n + g.actions.length, 0);
	const [tab, setTab] = useState<'tools' | 'triggers'>('tools');
	const [query, setQuery] = useState('');

	return (
		<div className="caps">
			<div className="caps-bar">
				<div
					role="tablist"
					aria-label={`${name} tools and triggers`}
					className="tablist"
				>
					<button
						type="button"
						role="tab"
						aria-selected={tab === 'tools'}
						onClick={() => setTab('tools')}
					>
						Tools <span>{toolCount}</span>
					</button>
					{triggerCount > 0 && (
						<button
							type="button"
							role="tab"
							aria-selected={tab === 'triggers'}
							onClick={() => setTab('triggers')}
						>
							Triggers <span>{triggerCount}</span>
						</button>
					)}
				</div>
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder={`Search ${name} ${tab}`}
					aria-label={`Search ${name} ${tab}`}
				/>
			</div>
			<Groups
				groups={tab === 'tools' ? tools : triggers}
				kind={tab}
				query={query}
			/>
		</div>
	);
}
