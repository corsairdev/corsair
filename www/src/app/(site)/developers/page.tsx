import { counts } from '@/components/site/catalog/counts';
import { guideCards } from '@/components/site/developers/guides';
import { StepFiles } from '@/components/site/developers/guides/files';
import { Parts } from '@/components/site/developers/sdk/parts';
import { Runs } from '@/components/site/developers/sdk/runs';
import * as code from '@/components/site/developers/sdk/samples';
import { TrackPlan } from '@/components/site/developers/sdk/track-plan';
import { Code } from '@/components/site/kit/code';
import { Answer, Cards, Facts } from '@/components/site/kit/kit';
import { number } from '@/components/site/kit/numbers';
import { Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { CONSOLE_URL, DOCS_URL, GITHUB_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';

const lead =
	'Install one package per app and call it with typed functions. Corsair handles your users’ sign-ins, renews their tokens and keeps those tokens encrypted in your database.';
export const metadata = meta(
	'/developers',
	'Corsair for developers · TypeScript SDK and Hub',
	lead,
);

const limits: [string, string][] = [
	[
		'An agent’s script runs in your process',
		'With the SDK’s agent adapters, a script can reach the credential methods on the instance you pass. Pass one tenant and connect only agents you trust. Corsair Cloud runs scripts in a sandbox.',
	],
	[
		'Read-only covers Corsair calls',
		'The readonly mode blocks every Corsair call that writes. It doesn’t block other JavaScript in the same script.',
	],
	[
		'A webhook can get lost',
		'Most apps don’t promise to deliver every event, so ask for changes on a timer too. In some apps you paste your webhook URL by hand once.',
	],
	[
		'You keep the key',
		'CORSAIR_KEK unlocks every saved credential. If you lose it, nobody can read them again. Back it up like a password.',
	],
	[
		'Records are not encrypted at first',
		'Credentials always are. For records, set encryptDataAtRest to true before the first sync. One search then opens 5,000 rows at most and stops with an error.',
	],
	[
		'Types need one setting',
		'Set moduleResolution to bundler. With nodenext the app packages load, but their calls lose their types.',
	],
];

const plans = [
	{
		name: 'The SDK',
		price: '$0',
		unit: 'Apache 2.0',
		line: 'Run it on your own servers. No account and no limits from us.',
		has: [
			`${counts.apps} app packages`,
			'Your database and your keys',
			'Webhooks, approvals and agent tools',
		],
	},
	{
		name: 'Hobby',
		price: '$0',
		unit: '',
		line: 'Hub and Corsair Cloud, to build and test.',
		has: [
			'50 connected accounts',
			'100,000 webhook events',
			'Up to 5 apps on Corsair’s OAuth',
			'Up to 3 team members',
			'Help in Discord',
		],
	},
	{
		name: 'Pro',
		price: '$200',
		unit: 'a month',
		line: 'For a product with paying users.',
		has: [
			'Unlimited connected accounts',
			'Unlimited webhook events',
			'Every app on Corsair’s OAuth',
			'Your branding on the sign-in screen',
			'Help in Slack',
		],
	},
	{
		name: 'Enterprise',
		price: 'Custom',
		unit: '',
		line: 'For your own terms and limits.',
		has: [
			'Custom accounts and events',
			'Custom sign-in screen',
			'Custom support',
		],
	},
];

export default async function Page() {
	const stars = await getGithubStarCount();
	return (
		<Edition
			title="Add integrations to your product."
			lead={lead}
			trail={[['Developers', '/developers']]}
			layout="track"
			art={<TrackPlan />}
			actions={
				<>
					<a className="as-start" href={DOCS_URL + '/quick-start'}>
						Quick start
					</a>
					<a
						className="sk-star"
						href={GITHUB_URL}
						aria-label={
							'Star Corsair on GitHub' +
							(stars ? ', ' + number(stars) + ' stars' : '')
						}
					>
						<span>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
							</svg>
							Star on GitHub
						</span>
						{stars && (
							<span>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M12 2l3.1 6.5l7.1.9l-5.2 4.9l1.3 7L12 17.8l-6.3 3.5l1.3-7L1.8 9.4l7.1-.9Z" />
								</svg>
								{number(stars)}
							</span>
						)}
					</a>
				</>
			}
		>
			<Folio
				band
				id="first-call"
				title="Run it in an empty folder."
				stop="First call"
				lead="No account and no API key. Hacker News is public, so this prints real posts before you set anything up."
				link={['Full quick start', DOCS_URL + '/quick-start']}
			>
				<StepFiles
					steps={[
						{
							title: 'Make the folder ready',
							body: 'You need Node.js and the sqlite3 command. This installs one app package, makes five tables and creates a key.',
							file: 0,
						},
						{
							title: 'Save one file',
							body: 'It asks Hacker News for the front page. Then it reads the saved copy from your own database.',
							file: 1,
						},
						{
							title: 'Run it',
							body: (
								<>
									You get today’s posts. Every app works like this:{' '}
									<code>api</code> calls the app, and <code>db</code> reads what
									earlier calls saved.
								</>
							),
							file: 2,
						},
					]}
					files={[
						{
							name: 'Terminal',
							file: 'Terminal',
							line: 'Run this in an empty folder.',
							code: code.install,
						},
						{
							name: 'front-page.ts',
							file: 'front-page.ts',
							line: 'The whole program. Save it in the same folder.',
							code: code.hello,
						},
						{
							name: 'Run',
							file: 'Terminal',
							line: 'Use the same terminal, because it has your key.',
							code: code.run,
						},
					]}
				>
					<Answer
						app="hackernews"
						title="What came back"
						kind="Our run, 24 December"
						calls={[
							{
								app: 'hackernews',
								call: 'api.search.getFrontpage',
								did: '17 posts from the API',
							},
							{
								app: 'hackernews',
								call: 'db.items.search',
								did: '3 titles from the database',
							},
						]}
						rows={[
							['First title', 'Shellvetica'],
							['Second title', 'We are entering the software singularity'],
						]}
					/>
				</StepFiles>
			</Folio>

			<Folio
				id="connect"
				title="Let a user connect GitHub."
				stop="Connect a user"
				lead="Hub hosts the sign-in page and the callback, so you don’t build either. The token goes to your database. Hub doesn’t keep it."
				link={['Hub setup', DOCS_URL + '/hub/setup']}
			>
				<StepFiles
					steps={[
						{
							title: 'Configure Corsair',
							body: (
								<>
									Get a development key and a signing secret from your{' '}
									<a href="https://hub.corsair.dev/dashboard">Hub dashboard</a>.
								</>
							),
							file: 0,
						},
						{
							title: 'Mount one route',
							body: 'This is Next.js. There are handlers for Express, Fastify, Hono, Node, Nuxt, SvelteKit, Remix, Astro and TanStack too.',
							file: 1,
						},
						{
							title: 'Send the user to sign in, then call',
							body: 'Take the tenant ID from your own session, never from the browser. Here it is acme.',
							file: 2,
						},
					]}
					files={[
						{
							name: 'corsair.ts',
							file: 'server/corsair.ts',
							line: 'One app, your database, your key and your Hub project.',
							code: code.configure,
						},
						{
							name: 'route.ts',
							file: 'app/api/corsair/[[...path]]/route.ts',
							line: 'Hub sends each user’s token to this route. The customer comes from your own session.',
							code: code.mount,
						},
						{
							name: 'First issue',
							file: 'Your server',
							line: 'One link to sign in, then a call as that user.',
							code: code.connect,
						},
					]}
				/>
			</Folio>

			<Folio
				band
				id="parts"
				title="What you don’t have to build."
				stop="What you get"
				lead="Every integration needs the same eight jobs. Pick one to see the work it saves and the code you write instead."
			>
				<Parts />
			</Folio>

			<Folio
				id="run"
				stop="Plans"
				title="Pick who runs what."
				lead="There are three pieces: the sign-in page, your users’ tokens and the calls. Choose what Corsair runs, and the rest stays with you."
				link={['Hub or manual', DOCS_URL + '/hub/manual-vs-hub']}
			>
				<Runs
					own={
						<div className="cg sk-own" id="self-host">
							<div>
								<h3>Host all of it yourself</h3>
								<p>
									Leave out hub and nothing goes through Corsair. You host three
									small things: a page that starts the sign-in, a route that
									receives the callback, and a page to approve calls.
								</p>
								<a
									className="as-link"
									href={DOCS_URL + '/concepts/oauth-process'}
								>
									How the sign-in works
								</a>
							</div>
							<Code
								file="server/corsair.ts"
								line="The three addresses are in your own app."
								code={code.manual}
							/>
						</div>
					}
				/>
				<div className="sk-price" id="pricing">
					<h3>The SDK is free. Hub and Cloud have a free plan.</h3>
					<p>
						The SDK and every app package are Apache 2.0. The other plans are
						for Hub and Corsair Cloud. To connect your own agent, see the{' '}
						<a href="/pricing">MCP URL plans</a>.
					</p>
					<div className="sk-plans">
						{plans.map(({ name, price, unit, line, has }) => (
							<div key={name}>
								<h4>{name}</h4>
								<strong>
									{price}
									{unit && <small>{unit}</small>}
								</strong>
								<p>{line}</p>
								<ul>
									{has.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</div>
						))}
					</div>
					<a className="as-link" href={CONSOLE_URL}>
						Open the console
					</a>
				</div>
			</Folio>

			<Folio
				band
				id="limits"
				title="Know this before you build."
				stop="Limits"
				lead="Six limits, and what to do about each one."
				link={['Error handling', DOCS_URL + '/concepts/error-handling']}
			>
				<Facts facts={limits} />
			</Folio>

			<Folio
				id="guides"
				title="Build something whole."
				stop="Guides"
				lead="Four guides with setup, code and a test you can run on your own accounts."
				link={['Compare the guides', '/use-cases/build']}
			>
				<Cards cards={guideCards()} />
				<div className="cg sk-agent">
					<div>
						<h3>Let your coding agent set it up</h3>
						<p>
							Add the Corsair skill to your project. Then tell your agent which
							apps you need.
						</p>
						<nav aria-label="More for developers">
							<a
								className="as-link"
								href={DOCS_URL + '/guides/create-your-own-plugin'}
							>
								Build a plugin
							</a>
							<a className="as-link" href={DOCS_URL + '/changelog'}>
								Changelog
							</a>
						</nav>
					</div>
					<Code
						file="Terminal"
						line="Run this in your project."
						code={code.skill}
					/>
				</div>
			</Folio>
			<FAQ
				groups={{
					SDK: [
						[
							'What is a good TypeScript SDK for adding third-party integrations and MCP tools to an AI app?',
							`Corsair is one. It is open source under Apache 2.0. You install corsair and one package for each app. The ${counts.apps} packages have the same syntax, and there are adapters for the common agent frameworks.`,
						],
						[
							'What is the best way to give an AI agent OAuth access to my users’ apps like Gmail, Slack and GitHub?',
							'Give each user their own connection and keep the token away from the agent. In Corsair each user is a tenant. Hub hosts the sign-in, and Corsair adds the token to each call. With the SDK’s own agent adapter, a script can reach credential methods, so connect only agents you trust.',
						],
						[
							'How should I store my users’ OAuth tokens securely when building an AI agent?',
							'Encrypted, in your own database, with a key you hold. Keep them out of prompts and logs. Corsair gives each connected account its own data key and locks that key with your CORSAIR_KEK. Keep the KEK safe: without it, nobody can read the saved credentials.',
						],
						[
							'What is an open-source alternative to Composio or Nango?',
							'Corsair is one, under Apache 2.0. You can host all of it yourself for free, or use Hub for the sign-in pages and webhooks. The comparison pages list the differences and link to sources.',
						],
						[
							'Which tool lets an AI agent integrate with hundreds of SaaS APIs without writing each integration?',
							`Corsair does. Each of its ${counts.apps} packages has typed operations for one app. Install the ones you need and call them. The same packages run Corsair’s hosted MCP gateway.`,
						],
						[
							'What if you don’t have the app I need?',
							'Write it. The generator makes the files, and we review pull requests.',
						],
						[
							'Do I need the SDK for my own agent?',
							'No. Add the MCP URL to your agent and sign in.',
						],
					],
				}}
			/>
		</Edition>
	);
}
