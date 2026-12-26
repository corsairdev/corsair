import { addKeys, envFile, install, terminal } from './first-steps';
import * as source from './guide-code';
import { icons } from './icons';
import { docs, GuidePage } from './index';

const event = {
	app: 'github',
	call: 'pullRequest.closed',
	did: 'GitHub sends the event',
};
const flag = {
	app: 'github',
	call: 'pull_request.merged',
	did: 'Read the merge flag',
};
const post = { app: 'slack', call: 'messages.post', did: 'Post the note' };

export function Workflow() {
	return (
		<GuidePage
			slug="workflows"
			what={{
				title: 'Notify the release team.',
				label: 'How the pull request closes',
				intro: (
					<>
						<p>
							When a maintainer merges “Fix CSV export”, the title and a link to
							the pull request go to #releases.
						</p>
						<p>
							GitHub sends the same event for a merge and a plain close. Pick a
							case to see what your code does with it.
						</p>
					</>
				),
				cases: [
					{
						name: 'Merged',
						app: 'github',
						title: 'Fix CSV export',
						calls: [event, flag, post],
						rows: [
							['In #releases', 'Merged Fix CSV export'],
							['Next line', 'https://github.com/acme/app/pull/7'],
						],
					},
					{
						name: 'Closed, not merged',
						app: 'github',
						title: 'Fix CSV export',
						calls: [event, flag],
						rows: [['In #releases', 'No message. The hook stops at the flag.']],
					},
					{
						name: 'Sent twice',
						app: 'github',
						title: 'Fix CSV export',
						calls: [
							event,
							{
								app: 'github',
								call: 'X-GitHub-Delivery',
								did: 'Read the delivery ID',
							},
							post,
						],
						rows: [
							['With the first version', 'Two posts in #releases.'],
							['With “Post once”', 'One post. The second delivery stops.'],
						],
					},
				],
			}}
			setup={{
				title: 'Set up the webhook.',
				lead: 'You need a Next.js app, a GitHub repository you manage and a private Slack channel to test in.',
				link: ['Full quick start', docs + '/quick-start'],
				steps: [
					install(),
					addKeys(
						'Use the ID of a channel where the Slack app can post, and make up a long webhook secret.',
					),
					{
						title: 'Add one route for webhooks',
						body: 'Corsair finds the app, checks the signature and runs your hook for the tenant in this file.',
						file: 2,
					},
					{
						title: 'Register the webhook in GitHub',
						body: (
							<>
								Use your public URL with /api/webhook, the type
								application/json, the same secret and the pull request event.
								Another tenant needs its own route and its own secret.{' '}
								<a href={docs + '/guides/webhooks'}>See each click</a>.
							</>
						),
					},
					{
						title: 'Connect GitHub and Slack',
						body: (
							<>
								Sign in to both as the tenant acme.{' '}
								<a href="/developers#connect">See the two files</a>.
							</>
						),
					},
				],
				files: [
					terminal(source.install),
					envFile(source.workflowEnv),
					{
						name: 'webhook route',
						file: 'app/api/webhook/route.ts',
						line: 'Every app can send its events to this route.',
						code: source.webhookRoute,
					},
				],
			}}
			code={{
				id: 'example',
				title: 'Post to one Slack workspace.',
				lead: 'The whole workflow is one hook in corsair.ts. Start with the first version, then add the guard.',
				link: ['Webhook docs', docs + '/concepts/webhooks'],
				files: [
					{
						name: 'First version',
						file: 'server/corsair.ts',
						line: 'If GitHub sends an event twice, this version posts twice.',
						code: source.announce,
						parts: [
							{
								title: 'Runs after the check',
								body: 'Corsair checks the signature and saves the event. Then it runs your code.',
								icon: icons.check,
								lit: ['after: async (ctx, result)', 1],
							},
							{
								title: 'Only a real merge',
								body: 'A pull request closed without a merge stops here.',
								icon: icons.filter,
								lit: ['const pr = result.data', 2],
							},
							{
								title: 'The right customer',
								body: 'The route says which tenant the event is for. That tenant’s Slack gets the message.',
								icon: icons.person,
								lit: ['if (!ctx.tenantId)', 2],
							},
							{
								title: 'The message',
								body: 'Change the text here. Each next step is one more line of TypeScript.',
								icon: icons.send,
								lit: ['await tenant.slack', 4],
							},
						],
					},
					{
						name: 'Post once',
						file: 'server/corsair.ts',
						line: 'The same hook with a list of deliveries it has already handled.',
						code: source.announceOnce,
						parts: [
							{
								title: 'A list of deliveries',
								body: 'One small table in the same database. A tenant and a delivery ID can be in it once.',
								icon: icons.save,
								lit: ['database.exec(', 8],
							},
							{
								title: 'Read the delivery ID',
								body: 'GitHub keeps the same ID when it sends an event again. The before hook hands it to after.',
								icon: icons.search,
								lit: ['before(ctx, args)', 9],
							},
							{
								title: 'Claim it, then post',
								body: 'Only the first delivery gets the claim. A second one stops before Slack.',
								icon: icons.lock,
								lit: ['if (!claim.run', 1],
							},
							{
								title: 'Keep Slack’s timestamp',
								body: 'A claim without a timestamp tells you the post is not confirmed.',
								icon: icons.clock,
								lit: ['if (!sent.ok', 2],
							},
						],
					},
				],
			}}
			test={{
				title: 'Test a merge and a repeat.',
				lead: 'Use a test repository and a private channel. Every merge posts a message.',
				steps: [
					{
						title: 'Close without merging',
						body: 'Close a test pull request. Expect no message in the channel.',
					},
					{
						title: 'Merge “Fix CSV export”',
						body: 'Expect one message, with the pull request URL on the second line.',
					},
					{
						title: 'Send it again',
						body: 'Open the webhook in GitHub, find the delivery and press Redeliver. The first version posts again. “Post once” does not.',
					},
					{
						title: 'Read the record',
						body: 'With “Post once”, expect one row with a Slack timestamp.',
						file: 0,
					},
				],
				files: [
					{
						name: 'corsair.db',
						file: 'corsair.db',
						line: 'Only “Post once” makes this table.',
						code: source.deliveries,
					},
				],
				expect: {
					title: 'What a correct run posts',
					rows: [
						['Closed, not merged', 'Nothing'],
						['Merged', 'One message with the link'],
						['Sent again, first version', 'A second message'],
						[
							'Sent again, “Post once”',
							'Nothing new, and one row in the table',
						],
					],
				},
			}}
			limits={{
				title: 'Plan for the quiet days.',
				lead: 'Most problems look the same: no message in Slack. Check these first.',
				link: ['Error handling', docs + '/concepts/error-handling'],
				facts: [
					[
						'Slack stays quiet',
						'Look for the closed event and a true merge flag in GitHub’s delivery log. Then check the tenant, the channel ID and the app’s membership.',
					],
					[
						'A webhook gets lost',
						'Most apps don’t promise to deliver every event. If every merge must appear, ask GitHub on a timer too.',
					],
					[
						'A claim has no timestamp',
						'Search the channel for the link first. Remove the claim and send again only when you know the post failed.',
					],
					[
						'One server only',
						'The list is in a local SQLite file. For several servers, use a shared database with the same unique key.',
					],
					[
						'One channel for everyone',
						'The channel comes from .env. With several customers, look it up by tenant.',
					],
					[
						'Slow work',
						'GitHub expects a fast answer. Give long jobs to a queue and return.',
					],
				],
			}}
			next={{
				title: 'Build the next one.',
				lead: 'The setup stays the same. Only the code in the middle changes.',
				link: ['Workflow docs', docs + '/use-cases/workflows'],
			}}
		/>
	);
}
