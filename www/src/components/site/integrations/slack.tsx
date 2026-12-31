import type { ReactNode } from 'react';
import { integrationAsks } from '@/lib/integration-asks';
import { pluginDocsUrl } from '@/lib/site-links';
import { Answer } from '../kit/kit';
import { Chapter, Edition } from '../shell/edition';
import { FAQ } from '../shell/frame';
import { ViewTabs } from '../shell/tabs';
import { levelsOf } from './access';
import { AgentPicker } from './agent-picker';
import { AppName } from './app-name';
import { appQuestions } from './app-questions';
import { ConnectApp } from './connect-app';
import type { App } from './data';
import { PermissionTable } from './permission-table';
import { Rule } from './rule';
import type { signInLine } from './sign-in';
import { Signals } from './signals';
import { FirstTask, MoreAsks } from './views';

const prompt =
	'Summarize the last 10 messages in #launch and their replies. List decisions and open questions. Include a message permalink for each decision if available. Flag inaccessible threads. Name each follow-up owner if stated. Do not post anything.';
const messages = [
	['Maya', '9:12 AM', 'Let’s move the launch to Thursday at 10 AM Pacific.'],
	[
		'Ren',
		'9:16 AM',
		'Confirmed. I’ll send the announcement to existing customers first.',
	],
	[
		'Iris',
		'9:21 AM',
		'Maya, can you confirm whether the new pricing page goes live with the release?',
	],
];
const calls = [
	'channels.getHistory',
	'channels.getReplies',
	'messages.getPermalink',
	'messages.post',
	'messages.delete',
];

export function SlackPage({
	app,
	signIn,
	operations,
	works,
	pairs,
}: {
	app: App;
	signIn: Awaited<ReturnType<typeof signInLine>>;
	operations: ReactNode;
	works: ReactNode;
	pairs: number;
}) {
	const example = (
		<>
			<FirstTask
				title="Catch up on a channel."
				lead={
					<>
						<p>
							Replace #launch with a channel you can read, then paste this into
							your agent.
						</p>
						<p>
							If a private channel is missing, check that the connected account
							and the Slack app are in it.
						</p>
					</>
				}
				prompt={prompt}
				note="Set your link to Read first, so nothing can be posted."
			>
				<Answer
					app="slack"
					title="#launch"
					calls={[
						{ call: 'channels.getHistory', did: 'Read the last 10 messages' },
						{ call: 'channels.getReplies', did: 'Read the replies' },
					]}
					rows={[
						[
							'Decided',
							'Launch Thursday at 10 AM Pacific. Ren will notify existing customers first.',
						],
						[
							'Waiting on Maya',
							'Will the pricing page go live with the release?',
						],
					]}
				>
					<details>
						<summary>Read the three messages behind this answer</summary>
						{messages.map(([name, time, line]) => (
							<div key={name}>
								<strong>{name}</strong> <small>{time}</small>
								<p>{line}</p>
							</div>
						))}
					</details>
				</Answer>
			</FirstTask>
			<MoreAsks name="Slack" asks={integrationAsks('slack')} />
		</>
	);
	const permissions = (
		<Rule>
			<Chapter
				id="permissions"
				title="Decide what it may do in Slack."
				intro={
					<>
						<p>
							Pick a rule to see what happens to real Slack calls. You can have
							one rule for everything, or one for each workspace.
						</p>
						<a className="as-link" href="/approvals">
							How approvals work
						</a>
						<Signals
							app={{ id: app.id, name: app.name }}
							levels={levelsOf(app)}
						/>
					</>
				}
			>
				<PermissionTable
					app={{ id: app.id, name: app.name }}
					operations={calls.flatMap((id) => {
						const op = app.ops.find((o) => o.id === id);
						return op
							? [{ ...op, riskLevel: op.riskLevel ?? ('write' as const) }]
							: [];
					})}
				/>
			</Chapter>
		</Rule>
	);
	const asked = appQuestions(app, signIn);
	const faq = (
		<FAQ
			groups={{
				...asked,
				Setup: [
					...asked.Setup,
					[
						'Why can’t my agent find a private channel?',
						'Check that the Corsair link includes the right Slack workspace. Confirm that the connected account can read the channel and that the Slack app has access. Ask a channel member to invite the app if needed, then retry the channel summary.',
					],
					[
						'Can I keep two Slack workspaces separate?',
						'Yes. Connect each workspace as its own account. Each has its own mode, and you can tell your agent which one to use.',
					],
				],
				Security: [
					...asked.Security,
					[
						'Can I draft a reply without posting it?',
						'Yes. Ask for the draft in your agent’s chat and keep the link on Read. Posting to Slack is a separate write.',
					],
				],
			}}
		/>
	);
	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				['Slack', '/integrations/slack'],
			]}
			kind="WebAPI"
			extra={{ documentation: pluginDocsUrl('slack') }}
			title="Connect Slack to Claude, ChatGPT, Cursor and Codex."
			icon="slack"
			kicker="Slack MCP server"
			lead="Summarize a channel, find a decision or draft a reply."
			facts={
				<p className="ig-account">
					Corsair connects your apps to your AI agents. {signIn.line} Search and
					private channels may need your own Slack app.
				</p>
			}
			actions={
				<>
					<ConnectApp app={app} surface="integration_hero" signIn={signIn}>
						Connect Slack
					</ConnectApp>
					<a className="as-link" href="#operations">
						Browse {app.count} operations
					</a>
				</>
			}
			layout="setup"
			art={<AgentPicker id="slack" name="Slack" />}
			views={(opening) => (
				<ViewTabs
					name="Setup"
					opening={opening}
					sides={{
						subject: <AppName id="slack" name="Slack" />,
						action: (
							<ConnectApp app={app} surface="integration_bar" signIn={signIn}>
								Connect
							</ConnectApp>
						),
					}}
					views={[
						{ id: 'first-task', label: 'Example', body: example },
						{ id: 'permissions', label: 'Permissions', body: permissions },
						{
							id: 'operations',
							label: 'Operations',
							note: String(app.count),
							body: operations,
						},
						{
							id: 'pairings',
							label: 'Works with',
							note: String(pairs),
							body: works,
						},
						{ id: 'faq', label: 'FAQ', body: faq },
					]}
				/>
			)}
		/>
	);
}
