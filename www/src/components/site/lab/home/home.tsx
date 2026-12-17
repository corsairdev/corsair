import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/blog';
import { getBuiltWith } from '@/lib/built-with';
import { GITHUB_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';
import { now, then } from './arrivals.json';
import { Approvals, Barrier } from './controls';
import { counts } from './counts';
import { Coverage } from './coverage';
import { Archive, Safe } from './details';
import { Drawing } from './drawing';
import type { Questions } from './faq';
import { Cases, FAQ, Frame, Hero, Section } from './frame';
import { OnView } from './on-view';
import { Plate } from './plates';
import { Arrivals, Prices } from './prices';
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
	const projects = built?.projects.slice(0, 2);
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
				<div>
					<a href="/built-with">
						{built?.projects.length
							? built.projects.length + ' projects built with Corsair'
							: 'Built with Corsair'}
					</a>
					{projects?.map((project) => (
						<a
							key={project.id}
							href={project.url}
							rel="ugc noopener noreferrer"
						>
							{project.name}
						</a>
					))}
				</div>
				<a href="https://chatgpt.com/plugins/plugin_asdk_app_6ae189f951708191920e9f41269c8cde">
					<i />
					Published on ChatGPT
				</a>
			</div>
		</div>
	);
}

function Growth() {
	const format = new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC',
	});
	return (
		<Section className="as-half" id="arrivals">
			<div>
				<h2>New arrivals.</h2>
				<p className="as-growth">
					{[then, now].map((snapshot) => (
						<a
							key={snapshot.sha}
							href={
								GITHUB_URL +
								'/blob/' +
								snapshot.sha +
								'/explorer/data/catalog.json'
							}
						>
							<strong>{snapshot.count.toLocaleString('en-US')}</strong>{' '}
							<span>apps on {format.format(new Date(snapshot.date))}</span>
						</a>
					))}
				</p>
				<p>
					The SDK catalog now covers {counts.operations} operations across{' '}
					{counts.categories} categories. Dates mark the first appearance of
					each app in the catalog.
				</p>
				<a
					className="as-link"
					href={GITHUB_URL + '/commits/main/explorer/data/catalog.json'}
				>
					Catalog history · {now.date}
				</a>
			</div>
			<Arrivals />
		</Section>
	);
}
function Route() {
	return (
		<Section band className="as-half" id="route">
			<div>
				<h2>
					One request.
					<br />
					Many apps.
				</h2>
				<p>
					“Check Stripe for a duplicate charge, flag it in Linear and refund the
					extra payment.”
				</p>
				<p>
					Try approving the refund.
					<span className="as-timed">
						{' '}
						The timer measures this demo, including the time you take to decide.
					</span>
				</p>
			</div>
			<RunLog />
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
					<OnView className="as-sketch">
						<Safe />
					</OnView>
					<h3>Keys stay in Corsair.</h3>
					<p>
						Corsair Cloud signs each request. Your agent never sees the app’s
						API key.
					</p>
				</Link>
				<Link href="/security">
					<OnView className="as-sketch">
						<Barrier state="Ask first" />
					</OnView>
					<h3>You decide what runs.</h3>
					<p>
						Check the action and its arguments before you approve it. Each
						approval works once.
					</p>
				</Link>
				<Link href="/security">
					<OnView className="as-sketch">
						<Archive />
					</OnView>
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
				issues. You decide what needs approval.
			</Hero>
			<Proof />
			<Growth />
			<Route />
			<Approvals />
			<Section band>
				<Tools />
			</Section>
			<Coverage />
			<Products />
			<Section band className="as-half as-price">
				<div>
					<h2>
						One balance.
						<br />
						{new Set(snapshot.rates.map(([name]) => name)).size} paid APIs.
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

			<Security />
			{/* Customer stories will go here once we have approved case studies. */}
			<Updates />
			<FAQ groups={questions} />
		</Frame>
	);
}
