import { integrationMetaTitle, withMcp } from '@/lib/integration-seo';
import {
	GITHUB_URL,
	hubMcpConnectUrl,
	MCP_URL,
	pluginDocsUrl,
} from '@/lib/site-links';
import { useCasesForApp } from '@/lib/use-cases';
import { now } from '../arrivals.json';
import { cases } from '../cases';
import { apps } from '../catalog.json';
import { Copy } from '../controls';
import { comparisons } from '../coverage';
import { Chapter, Coupler, Edition, meta } from '../edition';
import { Cases, FAQ, Section } from '../frame';
import { clean } from '../plain-text';
import { home } from '../products';
import { managedProviders } from '../rates';
import { HAND_ASKS } from './asks';
import type { App } from './data';
import { directory, number } from './data';
import { OpFilter } from './op-filter';
import { pairKeys } from './pairs';
import { Setup } from './setup';

const path = '/integrations/';
export function appMeta(app: App) {
	return meta(
		path + app.id,
		app.sdkOnly
			? app.name + ' SDK integration'
			: integrationMetaTitle(app.name),
		app.description +
			' Explore ' +
			number(app.count) +
			' API operations, authentication and permissions in Corsair.',
	);
}

function Index({ app }: { app: App }) {
	return (
		<Section className="as-rule ae-ops" id="operations">
			<h2>{app.name} operations.</h2>
			<OpFilter target="catalog" counts={{ all: app.count, ...app.risk }} />
			<div id="catalog">
				{app.groups.map((group, i) => {
					const expanded =
						app.count <= 12 || (i === 0 && group.actions.length <= 8);
					return (
						<details
							key={group.resource}
							data-group
							data-open={expanded}
							open={expanded}
						>
							<summary>
								{group.resourceLabel}
								<small>
									<span data-hits />
									{number(group.actions.length)}
								</small>
							</summary>
							{group.actions.map(
								({ id, label, description, riskLevel = 'write' }) => (
									<div key={id} data-op data-risk={riskLevel}>
										<code>{id}</code>
										<div>
											{clean(label)}
											{description && <p>{clean(description)}</p>}
										</div>
										<span>{riskLevel}</span>
									</div>
								),
							)}
						</details>
					);
				})}
			</div>
		</Section>
	);
}
export async function Detail({ app }: { app: App }) {
	const { name, id, count, auth, ops, counts, risk } = app;
	const title = app.sdkOnly
		? name + ' SDK integration'
		: withMcp(name) + ' for AI agents.';
	const types =
		number(count) + ' ' + (count === 1 ? 'operation' : 'operations');
	const managed = managedProviders.has(id);
	const lead = app.sdkOnly
		? 'Explore ' +
			types +
			' in the open-source Corsair SDK. This provider is unavailable through Corsair Cloud credits.'
		: managed
			? 'The Corsair SDK lists ' +
				types +
				' for ' +
				name +
				'. In Corsair Cloud, ask your agent to check which calls are available and how many credits they use.'
			: 'Connect ' +
				name +
				' to Claude, ChatGPT, Cursor or Codex through Corsair. Your agent can use ' +
				types +
				' within the permissions you set.';
	const asks = HAND_ASKS[id]?.filter((a) =>
		a.calls.every((call) => ops.some((o) => o.id === call)),
	);
	const examples = asks?.length
		? asks
		: app.groups
				.slice(0, 4)
				.flatMap((g) =>
					g.actions
						.slice(0, app.groups.length === 1 ? 4 : 1)
						.map((o) => ({ ask: clean(o.label), calls: [o.id] })),
				);
	const jobs = useCasesForApp(id).flatMap((job) =>
		cases.filter((c) => c.slug === job.slug),
	);
	const { rows } = await directory();
	const pairs = (await pairKeys()).filter(
		(p) => p.slugA === id || p.slugB === id,
	);
	const related = rows
		.filter((r) => r.id !== id && r.category === app.category)
		.slice(0, 6);
	const comparison = comparisons.find(([key]) => key === id);
	const snapshot = apps.find((a) => a.id === id);
	const help: [string, string][] = [
		[
			'What can I do with ' + name + ' in Corsair?',
			name +
				' has ' +
				types +
				' in the catalog. ' +
				examples.map((e) => e.calls[0]).join(', ') +
				(examples.length > 1 ? ' are examples.' : ' is one example.'),
		],
		[
			'How does ' + name + ' authenticate?',
			managed
				? 'Corsair Cloud uses its own provider key and settles usage in credits. The SDK supports ' +
					auth +
					'.'
				: 'The ' +
					name +
					' integration supports ' +
					auth +
					'. Access depends on the permissions granted by the account owner.',
		],
		[
			'Where can I check the arguments for a call?',
			'Open the SDK reference for ' +
				name +
				' and look up the operation by its path.',
		],
	];
	if (!app.sdkOnly)
		help.push(
			[
				'How do I add ' + name + ' to my agent?',
				'Add ' +
					MCP_URL +
					' as a remote MCP server and sign in. Choose the link with access to ' +
					name +
					'.',
			],
			[
				'Can I block changes to ' + name + '?',
				'Yes. Set the link to Read to refuse writes and destructive operations. New links start Open.',
			],
			[
				'When does Corsair ask before making a change?',
				'With Strict, writes need approval and destructive calls are refused. With Cautious, destructive calls need approval. Each approval covers one call.',
			],
		);
	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				[name, path + id],
			]}
			title={title}
			lead={lead}
			kind="WebAPI"
			extra={{ documentation: pluginDocsUrl(id) }}
			art={<Coupler ids={[id]} />}
			actions={
				<>
					{!app.sdkOnly && (
						<a
							className="as-start"
							href={managed ? home + '/paid-apis' : hubMcpConnectUrl(id)}
						>
							{managed ? 'See credit rates' : 'Connect ' + name}
						</a>
					)}
					<a href="#operations" className="as-copy">
						Browse operations
					</a>
				</>
			}
		>
			<Chapter
				band
				title={name + ' at a glance.'}
				intro={
					<>
						<p>{app.description}</p>
						<a className="as-link" href={pluginDocsUrl(id)}>
							SDK reference
						</a>
					</>
				}
			>
				<dl className="ae-ledger">
					{[
						['Category', app.category],
						['API operations', number(count)],
						['SDK authentication', auth],
						['Webhook events', number(counts.webhooks)],
						['Database entities', number(counts.db)],
					].map(([l, value]) => (
						<div key={l}>
							<dt>{l}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
				<span className="ae-note">
					{app.stamp
						? 'SDK catalog · ' + app.stamp
						: 'Corsair integrations catalog'}
					{managed ? ' · Cloud calls use credits.' : ''}
				</span>
			</Chapter>
			<Chapter
				title={
					managed || app.sdkOnly
						? name + ' SDK examples.'
						: 'What your agent can do in ' + name + '.'
				}
				intro={
					<p>
						{number(risk.read)} read, {number(risk.write)} write and{' '}
						{number(risk.destructive)} destructive{' '}
						{count === 1 ? 'operation' : 'operations'}.{' '}
						{app.sdkOnly
							? 'Review the operation’s risk level before running it.'
							: 'New links start Open. Switch to Strict to review writes before they run.'}
					</p>
				}
			>
				<div className="ae-rows">
					{examples.map((e) => (
						<div key={e.calls.join()}>
							<strong>{e.ask}</strong>
							<code>{e.calls.join(' · ')}</code>
							{!!asks?.length && <Copy label="Copy example" text={e.ask} />}
						</div>
					))}
				</div>
			</Chapter>
			{!app.sdkOnly && (
				<Chapter
					band
					id="setup"
					title={'Connect ' + name + ' to your agent.'}
					intro={
						<>
							<p>
								Choose a client for setup instructions. Sign in to Corsair and
								select the link your agent should use.
							</p>
							<a className="as-link" href={home + '/connect'}>
								More agents
							</a>
						</>
					}
				>
					<Setup id={id} name={name} />
				</Chapter>
			)}
			{comparison && snapshot && (
				<Chapter
					title={name + ' MCP coverage.'}
					intro={
						<p>
							One MCP tool can call several API methods. These counts describe
							what each catalog lists.
						</p>
					}
				>
					<dl className="ae-ledger">
						<div>
							<dt>
								<a
									className="ae-source"
									href={
										GITHUB_URL +
										'/blob/' +
										now.sha +
										'/explorer/data/catalog.json'
									}
								>
									Corsair SDK
								</a>
							</dt>
							<dd>{number(snapshot.count)} operations</dd>
						</div>
						<div>
							<dt>{name} MCP</dt>
							<dd>{comparison[1]}</dd>
						</div>
					</dl>
					<a className="as-link" href={comparison[3]}>
						{comparison[2]} · {now.date}
					</a>
				</Chapter>
			)}
			<Index app={app} />
			{jobs.length > 0 ? (
				<Cases jobs={jobs} band />
			) : (
				<div className="as-width ae-endnote">
					<a className="as-link" href={home + '/use-cases'}>
						Explore use cases across apps
					</a>
				</div>
			)}
			{pairs.length > 0 && (
				<Chapter title={'Use ' + name + ' with other apps.'}>
					<div className="ae-rows">
						{pairs.map(({ slugA, slugB }) => {
							const other = slugA === id ? slugB : slugA;
							return (
								<a key={other} href={home + path + slugA + '/and/' + slugB}>
									{name} and {rows.find((r) => r.id === other)?.name ?? other}
								</a>
							);
						})}
					</div>
				</Chapter>
			)}
			<FAQ groups={{ [name]: help }} />
			{related.length > 0 && (
				<Chapter title={'More in ' + app.category + '.'}>
					<div className="ae-rows">
						{related.map((r) => (
							<a key={r.id} href={home + path + r.id}>
								{r.name}
								<small>
									{number(r.count)} {r.count === 1 ? 'operation' : 'operations'}
								</small>
							</a>
						))}
					</div>
				</Chapter>
			)}
		</Edition>
	);
}
