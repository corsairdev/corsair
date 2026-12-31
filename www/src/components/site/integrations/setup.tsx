import type { ClientPageClient } from '@/lib/client-pages';
import { fillApp } from '@/lib/client-pages';
import { Copy } from '../kit/controls';
import { Steps } from '../kit/kit';
import { clean } from '../kit/plain-text';
import { OpenAgent } from './agent-picker';
import './agent-picker.css';

// The steps to add Corsair to one agent, for one app.
export function Guide({
	app,
	client,
	clientId,
	managed,
	account,
	name,
}: {
	app: string;
	client: ClientPageClient;
	clientId: string;
	managed: boolean;
	account?: string;
	name: string;
}) {
	const fill = (s: string) => clean(fillApp(s, name, client.name));
	const opens =
		clientId === 'claude' || clientId === 'chatgpt' || clientId === 'cursor'
			? clientId
			: undefined;
	return (
		<>
			<Steps
				steps={client.steps.map((step) => {
					const own = step.h.includes('{App}');
					if (managed && own)
						return {
							title: 'Check the price of a ' + name + ' call',
							body: 'Corsair uses its own provider key. Look at the price before you run a call.',
						};
					return {
						title: fill(step.h),
						body: (
							<>
								<p>
									{own
										? (account ??
											'Connect ' +
												name +
												' in Corsair. Then sign in to Corsair from ' +
												client.name +
												'.')
										: client.name === 'Claude' && step.cmd
											? 'Choose Add to Claude, then Continue, then Confirm and add. To add it by hand, open Connectors in Customize, add a custom connector named Corsair and paste this address.'
											: fill(step.p)}
								</p>
								{opens && step.link && step.link.href !== 'connect-app' && (
									<OpenAgent
										agent={opens}
										app={app}
										surface="integration_setup"
									>
										{fill(step.link.label)}
									</OpenAgent>
								)}
								{step.cmd && <Copy text={step.cmd} />}
							</>
						),
					};
				})}
			/>
			<div className="ap-note">
				{client.note && (
					<details>
						<summary>Notes for {client.name}</summary>
						<p>{fill(client.note)}</p>
					</details>
				)}
				{client.checkedShort}
			</div>
		</>
	);
}
