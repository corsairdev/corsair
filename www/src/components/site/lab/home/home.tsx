import Link from 'next/link';
import { formatPostDate } from '@/lib/blog';
import { getBuiltWith } from '@/lib/built-with';
import { GITHUB_URL, MCP_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';
import { AppMark } from './app-mark';
import { now, then } from './arrivals.json';
import { Approvals, Copy } from './controls';
import { counts } from './counts';
import { Coverage } from './coverage';
import { Drawing } from './drawing';
import { Departure } from './drawings/departure';
import { StoryArt } from './drawings/illustration';
import type { Questions } from './faq';
import { Cases, FAQ, Frame, Hero, Section } from './frame';
import { journal } from './journal';
import { free, freeSummary, paidSummary, pricingQuestions } from './plans';
import { Prices } from './prices';
import type { Product } from './products';
import { home, products, prompt, slugs } from './products';
import { snapshot } from './rates';
import { RunLog } from './run-log';
import { Station } from './station';
import { Ticket } from './ticket';
import { Tools } from './tools';
import './home.css';
import './ticket.css';

async function Proof() {
	const [stars, built] = await Promise.all([
		getGithubStarCount(),
		getBuiltWith(),
	]);
	const added = now.count - then.count;
	return (
		<div className="as-band">
			<div className="as-width as-proof">
				<a href={GITHUB_URL}>
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						width="22"
						height="22"
						stroke="currentColor"
						fill="none"
						strokeWidth="1.6"
					>
						<path d="M12 2l3 6.4 7 1-5 4.9 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-4.9 7-1Z" />
					</svg>
					{stars === null
						? 'SDK on GitHub'
						: stars.toLocaleString('en-US') + ' GitHub stars'}
				</a>
				<a href="/built-with">
					{built?.projects.length
						? built.projects.length + ' projects built with Corsair'
						: 'Built with Corsair'}
				</a>
				<a href="https://chatgpt.com/plugins/plugin_asdk_app_6ae189f951708191920e9f41269c8cde">
					<i />
					Published on ChatGPT
				</a>
				<Link href={home + '/integrations#new'}>
					{added.toLocaleString('en-US')} apps added since{' '}
					{new Date(then.date).toLocaleDateString('en-US', {
						month: 'short',
						day: 'numeric',
						timeZone: 'UTC',
					})}
				</Link>
			</div>
		</div>
	);
}

function Route() {
	return (
		<Section band id="route">
			<h2>One request. Many apps.</h2>
			<p>
				“Check Stripe for a duplicate charge, flag it in Linear and refund the
				extra payment.”
			</p>
			<RunLog />
			<div className="as-grid as-run-notes">
				<article id="sign-in">
					<h3>Sign in once.</h3>
					<p>
						Use the app’s sign-in screen. For managed OAuth connections, Corsair
						refreshes the token as it expires.
					</p>
				</article>
				<article>
					<h3>Read a file in parts.</h3>
					<p>
						Your agent can read a document one page at a time and pass its file
						ID to another app that accepts files.
					</p>
				</article>
				<article>
					<h3>Hold the refund.</h3>
					<p>
						In Cautious mode, the Linear update goes through. The Stripe refund
						waits for your approval.
					</p>
				</article>
			</div>
		</Section>
	);
}

const examples: Record<Product, [string, string, string][]> = {
	apps: [
		['gmail', 'Gmail · Work', 'Strict'],
		['gmail', 'Gmail · Personal', 'Read'],
		['linear', 'Linear · Product', 'Cautious'],
		['stripe', 'Stripe · Billing', 'Cautious'],
	],
	agents: [
		['stripe', 'Claude · Requested refund', 'Held'],
		['linear', 'Claude · Updated issue', '10:02'],
		['stripe', 'Claude · Listed charges', '10:02'],
		['gmail', 'Codex · Read thread', '09:58'],
	],
	team: [
		['github', 'GitHub · Engineering', 'Read only'],
		['', 'Shared with', 'Design team'],
		['', 'Access ends', 'Dec 24'],
		['', 'Recipient link', 'Research'],
	],
	board: [
		['', 'Triage duplicate charge', 'Claimed by billing'],
		['', 'billing · Checking Stripe.', '10:02'],
		['', 'billing · Found both payments.', '10:02'],
		['', 'support · I’ll draft the reply.', '10:03'],
	],
};
const features: Record<Product, [string, string[]]> = {
	apps: [
		'Give your agent different rules for your work and personal inboxes.',
		['Multiple accounts', 'App permissions', 'Approval modes'],
	],
	agents: [
		'Open a session to inspect its calls or sign that agent out.',
		['Sign-ins', 'Call history', 'Sign out'],
	],
	team: [
		'Choose a person or a whole team and set a date for access to end.',
		['Read or write', 'Expiry', 'Stop sharing'],
	],
	board: [
		'One agent takes the task while the others follow its progress in the thread.',
		['Channels', 'Task claims', 'Replies'],
	],
};
function ConnectAgent() {
	return (
		<Section className="as-rule as-connect">
			<div className="as-heading">
				<h2>Connect your agent to Corsair.</h2>
				<Link className="as-link" href={home + '/connect'}>
					Setup for 30+ agents
				</Link>
			</div>
			<div className="as-grid">
				{[
					[
						'Prompt',
						'Ask Claude Code or Codex to walk you through setup.',
						prompt,
						'Connect an agent',
						'/connect',
					],
					[
						'MCP',
						'Add this server in ChatGPT, Claude or Cursor and sign in.',
						MCP_URL,
						'Choose your apps',
						'/integrations',
					],
					[
						'SDK',
						'Call app operations from your own TypeScript agent.',
						'npm install corsair',
						'Use the SDK',
						'/developers',
					],
				].map(([name, copy, value, label, path]) => (
					<article key={name}>
						<h3>{name}</h3>
						<p>{copy}</p>
						<Copy text={value} />
						<Link href={home + path} className="as-link">
							{label}
						</Link>
					</article>
				))}
			</div>
		</Section>
	);
}

function Products() {
	return (
		<Section>
			<div className="as-heading">
				<h2>Control access across your team.</h2>
				<span>Example workspace</span>
			</div>
			<div className="as-grid as-two as-products">
				{slugs.map((slug) => {
					const { name, line } = products[slug];
					return (
						<Link key={slug} href={home + '/' + slug}>
							<div>
								<h3>{name}</h3>
								<span className="as-link">Explore {name}</span>
							</div>
							<p>
								{line} {features[slug][0]}
							</p>
							<div className="as-traits">
								{features[slug][1].map((feature) => (
									<span key={feature}>{feature}</span>
								))}
							</div>
							<ul>
								{examples[slug].map(([app, label, value]) => (
									<li key={label}>
										{app && <AppMark id={app} />}
										<span>{label}</span>
										<small>{value}</small>
									</li>
								))}
							</ul>
						</Link>
					);
				})}
			</div>
			<nav className="as-also" aria-label="Also in Corsair">
				<strong>Also in Corsair</strong>
				{[
					['Approvals', '/approvals'],
					['Managed sign-in', '#sign-in'],
					['Search', '#search'],
					['Skills', '/skills'],
					['Paid APIs', '/paid-apis'],
					['Webhooks', '/developers#webhooks'],
				].map(([name, path]) => (
					<a key={path} href={home + path}>
						{name}
					</a>
				))}
			</nav>
		</Section>
	);
}
function Security() {
	return (
		<Section band id="security">
			<div className="as-heading">
				<h2>Corsair Cloud keeps keys out of agent scripts.</h2>
			</div>
			<div className="as-grid">
				{[
					[
						'credentials',
						'Separate account keys',
						'Corsair Cloud encrypts each account’s credentials with a separate key. Only the runtime attaches them to a call.',
						'How encryption works',
					],
					[
						'permissions',
						'Read-only access',
						'A Read link blocks changes, even when an app or account would otherwise allow a write.',
						'How permissions work',
					],
					[
						'retention',
						'Expiring files',
						'Download links last one hour. Stored files expire after 30 days unless you choose to keep them.',
						'File retention',
					],
				].map(([id, title, line, label]) => (
					<Link key={id} href={home + '/security#' + id}>
						<h3>{title}</h3>
						<p>{line}</p>
						<span className="as-link">{label}</span>
					</Link>
				))}
			</div>
		</Section>
	);
}
async function Updates() {
	const posts = await journal();
	return (
		<Section className="as-news">
			<div className="as-heading">
				<h2>Guides to choosing and connecting tools.</h2>
				<Link className="as-link" href="/lab/home/blog">
					All posts
				</Link>
			</div>

			<div className="as-grid">
				{posts.slice(0, 3).map((post) => (
					<Link key={post.slug} href={'/lab/home/blog/' + post.slug}>
						<time dateTime={post.publishedAt}>
							{formatPostDate(post.publishedAt)}
						</time>
						<h3>{post.title}</h3>
						<p>{post.description}</p>
						<StoryArt slug={post.slug} />
					</Link>
				))}
			</div>
		</Section>
	);
}
const questions: Questions = {
	General: [
		[
			'What is Corsair?',
			'Corsair connects an AI agent to your apps through one Model Context Protocol (MCP) server. Your agent can look up a conversation, update an issue or pass a file from one app to another.',
		],
		[
			'Can I search across apps?',
			'Yes. Ask your agent to search mail, chat, issues, documents, calendars and files together. It can also read directly from a connected app.',
		],
		[
			'Which agents can I use?',
			'Corsair has setup guides for 31 clients, including Claude, ChatGPT, Cursor and Codex. You can connect several agents to the same link.',
		],
		[
			'Do I need to write code?',
			'No. Choose your apps, sign in and give your agent the MCP URL. You can ask for work in plain language.',
		],
	],
	Access: [
		[
			'How many tools does my agent load?',
			'Most links expose seven tools. Your agent uses list_operations to look up app actions and their arguments when it needs them.',
		],
		[
			'How far back can I check a call?',
			'Activity keeps 30 days of calls. Filter by agent or app, then open a call to see its actions.',
		],
		[
			'How many times can I share one account?',
			'One connected account can have up to 50 shares. You can share it with individual people or a whole team.',
		],
		[
			'Can I run a task on a schedule?',
			'Personal schedules and app triggers require a Corsair repo. Every team can schedule messages on its board.',
		],
	],
	Security: [
		[
			'Where do my keys go?',
			'Corsair Cloud encrypts credentials at rest and attaches them to app requests outside the agent’s script.',
		],
		[
			'Can I give an agent read-only access?',
			'Yes. Set the link to Read. That blocks writes even if an individual account has a more permissive setting.',
		],
		[
			'How do approvals work?',
			'When an action needs approval, your agent gives you a link. Check the exact arguments and approve that call once or deny it.',
		],
		[
			'How long do file links work?',
			'A download URL lasts one hour. Stored files expire after 30 days unless you keep them.',
		],
	],
	Pricing: [
		['What comes with ' + free.name + '?', freeSummary],
		['What do the paid plans include?', paidSummary],
		...pricingQuestions,
		[
			'Where can I see my balance?',
			'Ask your agent to list your integrations. The result includes your remaining credits and what you’ve spent this month.',
		],
	],
};
export function Home() {
	return (
		<Frame scene={<Departure />}>
			<Hero
				ticket={<Ticket />}
				title={
					<>
						One gateway.
						<br />
						{counts.apps} apps.
					</>
				}
				drawing={
					<Drawing>
						<Station />
					</Drawing>
				}
			>
				Give your AI agent one MCP URL to read files, send emails and update
				issues on your terms.
			</Hero>
			<Proof />
			<Coverage />
			<Route />
			<Approvals />
			<Section band>
				<Tools />
			</Section>
			<Products />
			<ConnectAgent />
			<Section band className="as-half">
				<div>
					<h2>
						One balance covers{' '}
						{new Set(snapshot.rates.map(([name]) => name)).size} paid APIs.
					</h2>
					<p>
						Scrape a page or transcribe a call using Corsair’s provider keys.
					</p>
					<Link href="/lab/home/pricing" className="as-link">
						Compare plans and credits
					</Link>
				</div>
				<Prices />
			</Section>
			<Cases />

			<Security />
			<Updates />
			<FAQ groups={questions} />
		</Frame>
	);
}
