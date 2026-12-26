import { addKeys, envFile, install, keepKek, terminal } from './first-steps';
import * as source from './guide-code';
import { icons } from './icons';
import { docs, GuidePage } from './index';

const reads = [
	{ app: 'github', call: 'db.issues.search', did: 'Search issue titles' },
	{ app: 'slack', call: 'db.messages.search', did: 'Search messages' },
];
const question = 'What could block the Atlas launch?';

export function KnowledgeBase() {
	return (
		<GuidePage
			slug="knowledge-base"
			what={{
				title: 'Find a launch blocker.',
				label: 'Who asks',
				intro: (
					<>
						<p>
							Someone asks: “What could block the Atlas launch? Show me a GitHub
							issue and a Slack message that mention it.”
						</p>
						<p>
							The answer depends on what that person can open. Pick a case to
							see it change.
						</p>
					</>
				),
				cases: [
					{
						name: 'A channel member',
						app: 'slack',
						title: question,
						calls: [
							...reads,
							{
								app: 'slack',
								call: 'messages.getPermalink',
								did: 'Get the message link',
							},
						],
						rows: [
							['GitHub #458', 'Atlas export drops a row.'],
							['Slack message', 'Atlas launch waits on the export fix.'],
						],
						text: 'The export bug could block the launch. Both sources have a link.',
					},
					{
						name: 'Not in the channel',
						app: 'slack',
						title: question,
						calls: reads,
						rows: [
							['GitHub #458', 'Atlas export drops a row.'],
							[
								'Slack',
								'Missing. The model gets no private text and no link, so it can’t repeat them.',
							],
						],
						text: 'One source supports this. Slack had no message this person can open.',
					},
					{
						name: 'No match',
						app: 'slack',
						title: question,
						calls: reads,
						rows: [
							['GitHub', 'Missing.'],
							['Slack', 'Missing.'],
						],
						text: 'No record names a blocker. The model says so and does not guess.',
					},
				],
			}}
			setup={{
				title: 'Load the records.',
				lead: 'You need Node.js, the sqlite3 command, and one GitHub repository and one Slack channel to test with.',
				link: ['Full quick start', docs + '/quick-start'],
				steps: [
					install(),
					addKeys(keepKek),
					{
						title: 'Configure both apps',
						body: 'Each organization in your product is a tenant with its own accounts.',
						file: 2,
					},
					{
						title: 'Connect GitHub and Slack',
						body: (
							<>
								Mount one route and send yourself to sign in.{' '}
								<a href="/developers#connect">See the two files</a>. Use one
								account for each app.
							</>
						),
					},
					{
						title: 'Load past messages and issues',
						body: (
							<>
								Call sync(orgId, channelId) once. Then{' '}
								<a href={docs + '/guides/webhooks'}>subscribe to webhooks</a> to
								pick up changes.
							</>
						),
						file: 3,
					},
				],
				files: [
					terminal(source.install),
					envFile(source.env),
					{
						name: 'corsair.ts',
						file: 'corsair.ts',
						line: 'Two apps and your own database.',
						code: source.configure,
					},
					{
						name: 'sync.ts',
						file: 'sync.ts',
						line: 'Replace acme/app with your repository.',
						code: source.syncBoth,
					},
				],
			}}
			code={{
				id: 'example',
				title: 'Rank a sample of matches.',
				lead: 'One file searches both apps, drops what the person can’t open and returns ten results at most.',
				link: ['Database docs', docs + '/concepts/database'],
				files: [
					{
						name: 'search.ts',
						file: 'search.ts',
						line: 'Give its result to your model as the only source for the answer.',
						code: source.search,
						parts: [
							{
								title: 'What this person can open',
								body: 'Build both lists on your server from the person’s own repositories and channels, private ones too. Leave out what you can’t confirm.',
								icon: icons.lock,
								lit: ['type Access = {', 4],
							},
							{
								title: 'Search your own copy',
								body: 'Both searches read your database. They don’t use up an app’s rate limit.',
								icon: icons.search,
								lit: ['const [issues, messages]', 9],
							},
							{
								title: 'Drop the rest',
								body: 'A row stays only if the person can open its repository or channel. The model never sees the others.',
								icon: icons.filter,
								lit: ['const visible = [', 14],
							},
							{
								title: 'Say what is missing',
								body: 'Each app gets at least one of the ten places. An app with no match goes into missing.',
								icon: icons.missing,
								lit: ['const missing', 11],
							},
							{
								title: 'Link to the message',
								body: 'Slack needs one more call for a link. It checks the channel again first.',
								icon: icons.link,
								lit: ['export async function slackLink', 10],
							},
						],
					},
				],
			}}
			test={{
				title: 'Test who sees what.',
				lead: 'Two records and two people are enough to find a mistake.',
				steps: [
					{
						title: 'Search for Atlas',
						body: 'Sync one issue called “Atlas export drops a row” and one message that says “Atlas launch waits on the export fix.” Expect both, and an empty missing list.',
						file: 0,
					},
					{
						title: 'Add ten newer issues',
						body: 'Put Atlas in each title and sync again. The Slack message must still be in the ten results.',
					},
					{
						title: 'Ask as someone outside the channel',
						body: 'Take the channel out of the list in try.mts. Expect Slack in missing, and no private text or link. Test again after you remove a member.',
					},
					{
						title: 'Open every link',
						body: 'Open the GitHub URL and the result of slackLink. Check that each quote is in the source before you send it to the model.',
					},
				],
				files: [
					{
						name: 'try.mts',
						file: 'try.mts',
						line: 'It searches as one person. Put in your own repository and channel ID.',
						code: source.trySearch,
					},
				],
				expect: {
					title: 'What a correct run prints',
					rows: [
						['matches, Slack', 'Atlas launch waits on the export fix.'],
						['matches, GitHub', '#458 Atlas export drops a row'],
						['missing', 'Empty. Without the channel, it says Slack.'],
					],
				},
			}}
			limits={{
				title: 'Know what it can miss.',
				lead: 'The sample is small on purpose. These are the first things to change.',
				facts: [
					[
						'25 rows from each app',
						'It filters after it reads 25 rows, so 25 pull requests can hide a matching issue. Page further with offset and limit.',
					],
					[
						'Titles and messages only',
						'It looks for your words in issue titles and message text. It doesn’t read issue bodies, comments or files.',
					],
					[
						'A tenant is not a permission',
						'withTenant picks the organization. It doesn’t know which channels one person can open. Your access lists do that.',
					],
					[
						'The copy gets old',
						'Most apps don’t promise to deliver every webhook. Sync on a timer too.',
					],
					[
						'A missing app is a clue',
						'Check the person’s access and the last sync before you trust an empty result.',
					],
					[
						'Sources can disagree',
						'Show both and their dates. Don’t let the model pick one without saying so.',
					],
				],
			}}
			next={{
				title: 'Build the next one.',
				lead: 'The setup stays the same. Only the code in the middle changes.',
				link: ['Knowledge base docs', docs + '/use-cases/knowledge-base'],
			}}
		/>
	);
}
