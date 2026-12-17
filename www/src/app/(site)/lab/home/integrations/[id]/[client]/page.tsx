import { notFound } from 'next/navigation';
import { Copy } from '@/components/site/lab/home/controls';
import {
	Chapter,
	Coupler,
	Edition,
	meta,
} from '@/components/site/lab/home/edition';
import { FAQ } from '@/components/site/lab/home/frame';
import { Guide } from '@/components/site/lab/home/integrations/setup';
import { clean } from '@/components/site/lab/home/plain-text';
import { home } from '@/components/site/lab/home/products';
import { managedProviders } from '@/components/site/lab/home/rates';
import { unavailable } from '@/components/site/lab/home/task';
import {
	clientPageParams,
	clientPageTitle,
	fillApp,
	getClientPage,
} from '@/lib/client-pages';
import { hubMcpConnectUrl } from '@/lib/site-links';

type Params = { id: string; client: string };
type Props = { params: Promise<Params> };
const valid = clientPageParams().filter((p) => !unavailable.has(p.slug));
export const dynamicParams = false;
export function generateStaticParams() {
	return valid.map(({ slug, client }) => ({ id: slug, client }));
}
async function lookup({ id, client }: Params) {
	if (!valid.some((p) => p.slug === id && p.client === client)) notFound();
	const page = await getClientPage(id, client);
	if (!page) notFound();
	return page;
}
export async function generateMetadata({ params }: Props) {
	const { app, client, pair, clientId } = await lookup(await params);
	return meta(
		'/integrations/' + app.id + '/' + clientId,
		clientPageTitle(pair, app.name, client.name),
		'Connect ' +
			app.name +
			' to ' +
			client.name +
			' through Corsair. Follow the setup guide, try example prompts and choose how to review changes.',
	);
}
export default async function Page({ params }: Props) {
	const { app, client, pair, clientId } = await lookup(await params);
	const root = '/integrations/' + app.id;
	const managed = managedProviders.has(app.id);
	const fill = (s: string) => clean(fillApp(s, app.name, client.name));
	const faq: [string, string][] = [...client.faq, ...(managed ? [] : pair.faq)]
		.filter(
			(f) =>
				!/(cautious|default|by default|approval|without asking|every operation|full api|directory|marketplace|\blug\.dev|routine|automati)/i.test(
					f.q + f.a,
				),
		)
		.map((f) => [fill(f.q), fill(f.a)]);
	faq.push([
		'Which calls need my approval?',
		'New links start Open. Strict asks about writes and blocks destructive calls. Cautious asks about destructive calls. Read refuses both.',
	]);
	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				[app.name, root],
				[client.name, root + '/' + clientId],
			]}
			title={app.name + ' in ' + client.name + '.'}
			lead={fill(client.sub)}
			art={<Coupler ids={[app.id]} />}
			actions={
				<>
					<a
						className="as-start"
						href={managed ? home + '/paid-apis' : hubMcpConnectUrl(app.id)}
					>
						{managed ? 'See credit rates' : 'Connect ' + app.name}
					</a>
					<a className="as-copy" href="#setup">
						Setup guide
					</a>
				</>
			}
		>
			<Chapter
				band
				title={client.setupH2 + '.'}
				id="setup"
				intro={
					<p>
						{managed
							? 'Corsair Cloud uses its own provider key. Your balance covers the calls you make.'
							: clean(app.signin.text)}
					</p>
				}
			>
				<Guide id={app.id} name={app.name} client={client} />
			</Chapter>
			<Chapter
				title={'Try asking ' + client.name + '.'}
				intro={
					<>
						<p>
							{managed
								? 'Check the operation and price before running a prompt.'
								: 'These example prompts use your connected account. Set a Read link to explore without making changes.'}
						</p>
						<a className="as-link" href={home + root + '#operations'}>
							Browse {app.name} operations
						</a>
					</>
				}
			>
				<div className="ae-rows">
					{pair.prompts.map((prompt) => (
						<div key={clean(prompt.q)}>
							<strong>{clean(prompt.q)}</strong>
							<code>{prompt.uses.join(' · ')}</code>
							<Copy label="Copy prompt" text={clean(prompt.q)} />
						</div>
					))}
				</div>
			</Chapter>
			<Chapter band title="Review a call.">
				<p>
					New links start Open. Switch to Strict for approval before writes.{' '}
					{client.approvalHow}
				</p>
				<a className="as-link" href={home + '/approvals'}>
					Compare modes
				</a>
			</Chapter>
			<FAQ groups={{ Setup: faq }} />
		</Edition>
	);
}
