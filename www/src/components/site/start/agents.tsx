import { Check } from '@phosphor-icons/react';
import { AgentMark } from '@/components/site/kit/agent-mark';
import { CLAIM_CLIENTS, claimClientById } from '@/lib/claim-clients';
import type { Flow } from './use-setup';

/** Step 3: the agents that will use it. */
export function Agents({ flow }: { flow: Flow }) {
	const {
		api: { p, send },
	} = flow;
	const only = p.clients.length === 1;
	return (
		<>
			<div
				className="setup-options setup-agents"
				role="group"
				aria-label="Agents"
			>
				{CLAIM_CLIENTS.map((c) => {
					const on = p.clients.includes(c.id);
					return (
						<button
							type="button"
							key={c.id}
							aria-pressed={on}
							aria-disabled={only && on}
							aria-describedby={only && on ? 'first-agent' : undefined}
							onClick={() => send({ type: 'toggleClient', id: c.id })}
						>
							<AgentMark id={c.id} />
							<span translate="no">{c.name}</span>
							{on && <Check aria-hidden weight="bold" size={16} />}
						</button>
					);
				})}
			</div>
			<p className="setup-hint" id="first-agent" aria-live="polite">
				{only
					? 'To switch, select another agent before removing ' +
						claimClientById(p.clients[0]).name +
						'.'
					: 'First to set up: ' + claimClientById(p.clients[0]).name + '.'}
			</p>
		</>
	);
}
