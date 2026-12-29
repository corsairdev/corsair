import type { ClientPageClient } from '@/lib/client-pages';
import { fillApp } from '@/lib/client-pages';
import { CHATGPT_LISTING_URL } from '@/lib/site-links';
import { Copy } from '../kit/controls';
import { Steps } from '../kit/kit';
import { clean } from '../kit/plain-text';
import './agent-picker.css';

// The steps to add Corsair to one agent, for one app.
export function Guide({
	client,
	managed,
	account,
	name,
}: {
	client: ClientPageClient;
	managed: boolean;
	account?: string;
	name: string;
}) {
	const fill = (s: string) => clean(fillApp(s, name, client.name));
	const link = (url: string) =>
		url === 'chatgpt-listing' ? CHATGPT_LISTING_URL : url;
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
								{step.cmd && <Copy text={step.cmd} />}
								{step.link && step.link.href !== 'connect-app' && (
									<a href={link(step.link.href)} className="as-copy">
										{fill(step.link.label)}
									</a>
								)}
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
