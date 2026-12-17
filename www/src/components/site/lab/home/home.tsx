import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/blog';
import { GITHUB_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';
import { Approvals, Barrier } from './controls';
import { counts } from './counts';
import { Archive, Junction, Safe } from './details';
import { Directory } from './directory';
import { Drawing } from './drawing';
import type { Questions } from './faq';
import { Cases, FAQ, Frame, Hero, Section } from './frame';
import { Plate } from './plates';
import { Prices } from './prices';
import { home, products, slugs } from './products';
import { Station } from './station';
import './home.css';

async function Numbers() {
	const stars = await getGithubStarCount();
	const figures = [
		[counts.apps, 'Apps', '/integrations'],
		[counts.operations, 'Operations', '/developers'],
		['30+', 'Agents', '/connect'],
		[
			stars?.toLocaleString('en-US') ?? 'GitHub',
			stars === null ? 'View repository' : 'GitHub stars',
			GITHUB_URL,
		],
	];
	return (
		<Section className="as-numbers">
			<div>
				{figures.map(([value, name, url]) => (
					<a key={name} href={url}>
						<strong>{value}</strong>
						{name}
					</a>
				))}
			</div>
			<p>
				Source ·{' '}
				<a href={GITHUB_URL + '/blob/0c9df1425/explorer/data/catalog.json'}>
					App catalog, {counts.date}
				</a>{' '}
				· <a href="/connect">Agent setup guides</a> ·{' '}
				<a href={GITHUB_URL}>GitHub</a>
			</p>
		</Section>
	);
}

const stops = [
	[
		'Find the duplicate charge',
		'stripe.charges.list',
		'Read two pages of charges',
	],
	[
		'Flag the issue in Linear',
		'linear.issues.update',
		'Refresh the Linear token first',
	],
	[
		'Refund the extra payment',
		'stripe.refunds.create',
		'Waiting for your approval',
	],
];
function Route() {
	return (
		<Section band className="as-half" id="route">
			<div>
				<span className="as-sign">How it works</span>
				<h2>
					One request.
					<br />
					Many apps.
				</h2>
				<p>
					“Check Stripe for a duplicate charge, flag it in Linear and refund the
					extra payment.”
				</p>
			</div>
			<div>
				<div className="as-log">
					<span>Example run</span>
					<span>Cautious mode</span>
				</div>
				<div className="as-route">
					<div className="as-switch">
						<Junction />
						<i />
						<i />
						<i />
					</div>
					<ol>
						{stops.map(([task, op, note]) => (
							<li key={op}>
								<strong>{task}</strong>
								<code>{op}</code>
								<span>{note}</span>
							</li>
						))}
					</ol>
				</div>
				<div className="as-log">
					<span>1 run · 4 app calls</span>
					<span>1 held for approval</span>
				</div>
			</div>
		</Section>
	);
}
function Products() {
	return (
		<Section>
			<div className="as-heading">
				<h2>Inside Corsair.</h2>
			</div>
			<div className="as-grid as-two as-products">
				{slugs.map((slug) => {
					const { name, line, tags } = products[slug];
					return (
						<Link key={name} href={home + '/' + slug}>
							<div>
								<h3>{name}</h3>
								<span className="as-link">Explore {name}</span>
							</div>
							<p>{line}</p>
							<Plate product={slug} />
							<span className="as-tags">{tags.join('  ·  ')}</span>
						</Link>
					);
				})}
			</div>
			<div className="as-also">
				<strong>Also in Corsair</strong>
				{[
					['Approvals', '#modes'],
					['Managed sign-in', home + '/apps'],
					['Search across apps', '#faq'],
					['Skills', '/skills'],
					['Files', '#security'],
					['Webhooks for developers', '/developers'],
				].map(([name, url]) => (
					<a key={name} href={url}>
						{name}
					</a>
				))}
			</div>
		</Section>
	);
}
function Security() {
	return (
		<Section band id="security">
			<div className="as-heading">
				<h2>Security in Corsair Cloud.</h2>
			</div>
			<div className="as-grid as-security">
				<Link href="/security">
					<Safe />
					<h3>Keys stay in Corsair.</h3>
					<p>
						Corsair Cloud signs each request. Your agent never sees the app’s
						API key.
					</p>
				</Link>
				<Link href="/security">
					<Barrier state="Ask first" />
					<h3>You decide what runs.</h3>
					<p>
						Check the action and its arguments before you approve it. Each
						approval works once.
					</p>
				</Link>
				<Link href="/security">
					<Archive />
					<h3>Files expire in 30 days.</h3>
					<p>
						Corsair encrypts stored files at rest and deletes them after 30 days
						unless you choose to keep them.
					</p>
				</Link>
			</div>
		</Section>
	);
}
async function Updates() {
	const published = await getAllPosts().catch(() => []);
	// Latest published Sanity records on 2026-12-17, for the lab without a project ID.
	const posts = published.length
		? published
		: [
				{
					slug: 'best-claude-connectors',
					title: 'Best Claude connectors in 2026, and what each can change',
					publishedAt: '2026-12-17T09:42:52.997Z',
				},
				{
					slug: 'mcp-vs-cli',
					title: 'MCP vs CLI for AI agents: same task, tokens counted',
					publishedAt: '2026-12-17T09:42:22.997Z',
				},
				{
					slug: 'chatgpt-connectors',
					title: 'ChatGPT connectors are now plugins: how to add one',
					publishedAt: '2026-12-17T09:27:39.165Z',
				},
			];
	return (
		<Section className="as-news">
			<div className="as-heading">
				<h2>Latest updates.</h2>
				<Link className="as-link" href="/blog">
					All posts
				</Link>
			</div>

			<div className="as-grid">
				{posts.slice(0, 3).map((post) => (
					<Link
						key={post.slug}
						href={
							(published.length ? '' : 'https://corsair.dev') +
							'/blog/' +
							post.slug
						}
					>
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
				issues across your apps. You decide what needs approval.
			</Hero>
			<Numbers />
			<Route />
			<Products />
			<Approvals />
			<Section band className="as-half as-price">
				<div>
					<span className="as-sign">Paid APIs</span>
					<h2>
						One balance.
						<br />
						18 APIs.
					</h2>
					<p>
						Scrape a page, look up a company or transcribe a call. Corsair uses
						its own provider keys and charges you in credits.
					</p>
					<Link href="/pricing" className="as-link">
						See plans
					</Link>
				</div>
				<Prices />
			</Section>
			<Cases />
			<Directory />
			<Security />
			{/* Customer stories will go here once we have approved case studies. */}
			<Updates />
			<FAQ groups={questions} />
		</Frame>
	);
}
