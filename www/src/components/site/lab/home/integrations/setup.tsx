import clients from '@/data/client-pages/clients.json';
import type { ClientPageClient } from '@/lib/client-pages';
import { CLIENT_IDS, clientPagesFor, fillApp } from '@/lib/client-pages';
import { CHATGPT_LISTING_URL, hubMcpConnectUrl } from '@/lib/site-links';
import { Copy } from '../controls';
import { clean } from '../plain-text';
import { home } from '../products';
import { managedProviders } from '../rates';
import { ConnectTabs } from './connect-tabs';

export function Guide({
	client,
	id,
	name,
}: {
	client: ClientPageClient;
	id: string;
	name: string;
}) {
	const managed = managedProviders.has(id);
	const fill = (s: string) => clean(fillApp(s, name, client.name));
	const link = (url: string) =>
		url === 'chatgpt-listing'
			? CHATGPT_LISTING_URL
			: url === 'connect-app'
				? hubMcpConnectUrl(id)
				: url;
	return (
		<>
			<ol className="ae-steps">
				{client.steps.map((step) => (
					<li key={step.h}>
						{managed && step.h.includes('{App}') ? (
							<>
								<strong>Check {name} rates</strong>
								<p>
									Corsair uses its own provider key for paid calls. Check the
									operation and its credit cost before you run it.
								</p>
								<a className="as-link" href={home + '/paid-apis'}>
									View rates
								</a>
							</>
						) : (
							<>
								<strong>{fill(step.h)}</strong>
								<p>{fill(step.p)}</p>
								{step.cmd && <Copy text={step.cmd} />}
								{step.link && (
									<a href={link(step.link.href)} className="as-link">
										{fill(step.link.label)}
									</a>
								)}
							</>
						)}
					</li>
				))}
			</ol>
			<span className="ae-note">{client.checkedShort}</span>
		</>
	);
}
export function Setup({ id, name }: { id: string; name: string }) {
	const pages = clientPagesFor(id);
	return (
		<ConnectTabs
			names={CLIENT_IDS.map((c) => clients[c].name)}
			panels={CLIENT_IDS.map((c) => {
				const page = pages.find((p) => p.client === c);
				return (
					<div key={c}>
						<Guide id={id} name={name} client={clients[c]} />
						{page && (
							<a className="as-link" href={home + page.href}>
								{name} in {page.name} · Setup and prompts
							</a>
						)}
					</div>
				);
			})}
		/>
	);
}
