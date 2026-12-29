import type { ComponentProps } from 'react';
import { CLIENT_PAGE_DATA } from '@/data/client-pages/index';
import type { ClientPageApp } from '@/lib/client-pages';
import { connectFacts } from '@/lib/connect-facts';
import { integrationAsks } from '@/lib/integration-asks';
import { integrationNote } from '@/lib/integration-notes';
import { withMcp } from '@/lib/integration-seo';
import { pluginDocsUrl } from '@/lib/site-links';
import { count, number } from '../kit/numbers';
import { clean } from '../kit/plain-text';
import { providerRates } from '../pricing/providers';
import { Chapter, Coupler, Edition } from '../shell/edition';
import { FAQ } from '../shell/frame';
import { ViewTabs } from '../shell/tabs';
import { levelsOf, Permissions } from './access';
import { AgentPicker } from './agent-picker';
import { AppAbout, AppUses } from './app-about';
import { callExamples, pickCalls, writtenExamples } from './app-examples';
import { AppName } from './app-name';
import { appQuestions } from './app-questions';
import { RelatedPages, relatedTo } from './app-related';
import { AppTask, findTask } from './app-task';
import { BeforeYouConnect } from './before-connect';
import { ConnectApp } from './connect-app';
import type { App } from './data';
import { FreeCredits } from './free-credits';
import { OpList } from './op-list';
import { Rule } from './rule';
import { signInLine } from './sign-in';
import { Signals } from './signals';
import { SlackPage } from './slack';
import { MoreAsks } from './views';

/** An app's page. Its parts are tabs, and all of them are in the HTML. */
export async function Detail({ app }: { app: App }) {
	const { id, name, managed, sdkOnly } = app;
	const loadGuide =
		managed || sdkOnly || id === 'apollo' ? undefined : CLIENT_PAGE_DATA[id];
	const [signIn, related, guide = null] = await Promise.all([
		signInLine(id, name, app.authTypes),
		relatedTo(app),
		loadGuide?.(),
	]);
	const pages = <RelatedPages app={app} related={related} />;
	if (id === 'slack')
		return (
			<SlackPage
				app={app}
				signIn={signIn}
				operations={<OpList app={app} />}
				works={pages}
				pairs={related.pairs.length}
			/>
		);

	// Corsair pays for some apps it runs with its own key.
	const free = managed && signIn.method === 'corsair_account_free';
	const paid = managed && !free;
	const size = count(app.count, 'operation');
	const picks = pickCalls(app);
	const task = findTask(app, guide, picks);
	const written = writtenExamples(app);
	const asks = integrationAsks(id);
	const note = integrationNote(id);
	const examples = written.length ? [] : callExamples(picks);

	const views: ComponentProps<typeof ViewTabs>['views'] = [
		{
			id: 'first-task',
			label: 'Example',
			body: (
				<>
					{task && <AppTask app={app} task={task} free={free} />}
					<MoreAsks
						name={name}
						asks={asks.length ? asks : written.map((one) => one.ask)}
					/>
					{!asks.length && examples.length > 0 && (
						<AppUses app={app} examples={examples} />
					)}
				</>
			),
		},
	];
	const facts = connectFacts(id);
	if (facts.length)
		views.push({
			id: 'before-you-connect',
			label: 'What to know',
			body: <BeforeYouConnect id={id} name={name} facts={facts} />,
		});
	if (!managed && !sdkOnly && picks.length > 0)
		views.push({
			id: 'permissions',
			label: 'Permissions',
			body: <Access app={app} guide={guide} />,
		});
	views.push({
		id: 'operations',
		label: 'Operations',
		note: number(app.count),
		body: (
			<>
				<OpList app={app} />
				<AppAbout app={app} />
			</>
		),
	});
	const { pairs, jobs, similar } = related;
	if (pairs.length || jobs.length || similar.length)
		views.push({
			// Without partner apps, the tab shows apps of the same kind.
			id: pairs.length ? 'pairings' : 'similar',
			label: pairs.length ? 'Works with' : 'Similar apps',
			note: pairs.length ? number(pairs.length) : undefined,
			body: pages,
		});
	views.push({
		id: 'faq',
		label: 'FAQ',
		body: <FAQ groups={appQuestions(app, signIn)} />,
	});

	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				[name, '/integrations/' + id],
			]}
			title={titleOf(app)}
			lead={
				(task?.from === 'guide' && task.result?.lead) || leadOf(app, size, free)
			}
			kind="WebAPI"
			extra={{ documentation: pluginDocsUrl(id) }}
			icon={sdkOnly ? undefined : id}
			kicker={sdkOnly ? undefined : withMcp(name) + ' server'}
			facts={
				sdkOnly ? undefined : (
					<>
						{paid && <FreeCredits id={id} />}
						<p className="ig-account">
							Corsair connects your apps to your AI agents. {signIn.line}
							{note && <> {note}</>}
						</p>
					</>
				)
			}
			actions={
				<>
					{!sdkOnly && (
						<ConnectApp app={app} surface="integration_hero" signIn={signIn}>
							Connect {name}
						</ConnectApp>
					)}
					{paid ? (
						<a href={providerRates(id)} className="as-link">
							See prices
						</a>
					) : (
						<a href="#operations" className="as-link">
							Browse {size}
						</a>
					)}
				</>
			}
			layout={sdkOnly ? undefined : 'setup'}
			art={
				sdkOnly ? <Coupler ids={[id]} /> : <AgentPicker id={id} name={name} />
			}
			views={(opening) => (
				<ViewTabs
					name={sdkOnly ? 'Overview' : 'Setup'}
					opening={opening}
					views={views}
					sides={{
						subject: <AppName id={id} name={name} />,
						action: sdkOnly ? (
							<a className="as-start" href={pluginDocsUrl(id)}>
								Read the docs
							</a>
						) : (
							<ConnectApp app={app} surface="integration_bar" signIn={signIn}>
								Connect
							</ConnectApp>
						),
					}}
				/>
			)}
		/>
	);
}

function titleOf({ name, managed, sdkOnly }: App) {
	if (sdkOnly) return name + ' SDK integration';
	return (
		(managed ? name + ' for ' : 'Connect ' + name + ' to ') +
		'Claude, ChatGPT, Cursor and Codex.'
	);
}

function leadOf(app: App, size: string, free: boolean) {
	if (app.sdkOnly)
		return `Explore ${size} in the open-source Corsair SDK. This provider is unavailable through Corsair Cloud credits.`;
	if (!app.managed) return app.description;
	return `${app.description} You need no ${app.name} account, and ${free ? 'the calls are free.' : 'you pay for each call.'}`;
}

/** What the agent may do in the app, under each of the four rules. */
function Access({ app, guide }: { app: App; guide: ClientPageApp | null }) {
	const { id, name } = app;
	const warning = guide?.signin.warn;
	return (
		<Rule>
			<Chapter
				id="permissions"
				title={'Decide what it may do in ' + name + '.'}
				intro={
					<>
						<p>
							Pick a rule to see what happens to real {name} calls. You can have
							one rule for everything, or one for each account.
						</p>
						{warning && !/\$/.test(warning) && <p>{clean(warning)}</p>}
						<a className="as-link" href="/approvals">
							How approvals work
						</a>
						<Signals app={{ id, name }} levels={levelsOf(app)} />
					</>
				}
			>
				<Permissions app={app} guide={guide} />
			</Chapter>
		</Rule>
	);
}
