import Link from 'next/link';
import { formatPostDate } from '@/lib/blog';
import { getBuiltWith } from '@/lib/built-with';
import { GITHUB_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';
import { AppMark } from './app-mark';
import { now, then } from './arrivals.json';
import { Approvals } from './controls';
import { counts } from './counts';
import { Coverage } from './coverage';
import { Drawing } from './drawing';
import type { Questions } from './faq';
import { Cases, FAQ, Frame, Hero, Section } from './frame';
import { journal } from './journal';
import { Prices } from './prices';
import type { Product } from './products';
import { home, products, slugs } from './products';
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
		</Section>
	);
}

const examples: Record<Product, [string, string, string][]> = {
	apps: [
		['gmail', 'Gmail · Work', 'Strict'],
		['gmail', 'Gmail · Personal', 'Read'],
	],
	agents: [
		['stripe', 'Claude · Listed charges', '10:02'],
		['linear', 'Claude · Updated issue', '10:03'],
	],
	team: [
		['github', 'GitHub · Engineering', 'Read only'],
		['', 'Shared with Design', 'Expires Dec 24'],
	],
	board: [
		['', 'Triage duplicate charge', 'Claimed by billing'],
		['', 'billing · Found both payments.', '10:04'],
	],
};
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
							<p>{line}</p>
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
						'Corsair encrypts credentials separately for each account.',
					],
					[
						'permissions',
						'You can review the exact arguments and approve a single call.',
					],
					[
						'retention',
						'Stored files expire after 30 days unless you choose to keep them.',
					],
				].map(([id, line]) => (
					<Link key={id} href={home + '/security#' + id}>
						{line}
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
				<h2>New guides for working with agents.</h2>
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
			'Claude, ChatGPT, Cursor and Codex are among the clients with setup guides. You can connect several agents to the same link.',
		],
		[
			'Do I need to write code?',
			'No. Choose your apps, sign in and give your agent the MCP URL. You can ask for work in plain language.',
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
		[
			'What comes with Free?',
			'Free includes 30 connections and 100 credits each month.',
		],
		[
			'What uses credits?',
			'Paid APIs use credits when you run them on Corsair’s account. The browser assistant in the hub and document parsing with Reducto also use credits.',
		],
		[
			'Do monthly credits roll over?',
			'No. Monthly credits reset each month. One-time bonus credits do not expire.',
		],
		[
			'Where can I see my balance?',
			'Ask your agent to list your integrations. The result includes your remaining credits and what you’ve spent this month.',
		],
	],
};
export function Home() {
	return (
		<Frame>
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
