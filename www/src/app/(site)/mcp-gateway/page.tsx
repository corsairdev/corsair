import type { Metadata } from 'next';
import Link from 'next/link';

import type { FaqItem } from '@/components/gateway/gateway-ui';
import { JsonLd, pageJsonLd } from '@/components/gateway/gateway-ui';
import { AppLogo } from '@/components/site/catalog/app-logo';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

import './mcp-gateway.css';

const PATH = '/mcp-gateway';
const TITLE = 'What is an MCP gateway? One URL for Claude, ChatGPT and Cursor';
const DESCRIPTION =
	'An MCP gateway gives your AI agents one URL for all your apps. Corsair is a hosted MCP gateway: connect 1,000+ apps once and approve risky actions before they run.';
// Change both only after a substantive edit to the page.
const UPDATED = '2026-12-12';
const UPDATED_LABEL = '12 December 2026';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const URL_EXAMPLE = 'https://yourname.lug.dev/work';

const TASKS = [
	{
		ask: 'Post this week’s customer emails in #support.',
		apps: [
			{ id: 'gmail', name: 'Gmail' },
			{ id: 'slack', name: 'Slack' },
		],
	},
	{
		ask: 'Turn this Slack thread into a Linear issue.',
		apps: [
			{ id: 'slack', name: 'Slack' },
			{ id: 'linear', name: 'Linear' },
		],
	},
	{
		ask: 'Add this week’s merged pull requests to the release notes.',
		apps: [
			{ id: 'github', name: 'GitHub' },
			{ id: 'notion', name: 'Notion' },
		],
	},
	{
		ask: 'Find an hour with Sam on Thursday and send the invite.',
		apps: [{ id: 'googlecalendar', name: 'Google Calendar' }],
	},
] as const;

const COMPARE = [
	{
		row: 'Setup',
		server: 'Add each server to every client’s config.',
		gateway: 'Paste one URL into each client.',
	},
	{
		row: 'Sign-in',
		server: 'Each server has its own: a token, an API key or OAuth.',
		gateway: 'Sign in to each app once, in Corsair.',
	},
	{
		row: 'Permissions',
		server: 'Whatever that server offers.',
		gateway: 'One mode per URL: Read, Cautious, Strict or Open.',
	},
	{
		row: 'Tokens in config files',
		server: 'Common for servers that run on your machine.',
		gateway: 'None. Clients sign in with OAuth and never see an app token.',
	},
	{
		row: 'Adding an app',
		server: 'Edit the config in every client.',
		gateway: 'Connect it in Corsair. Reconnect the client if it doesn’t show.',
	},
] as const;

const CLIENTS = [
	{
		name: 'Claude',
		text: 'Customize, Connectors, + Add, Add custom connector. Paste the URL, then Continue and Add.',
		note: 'On the Free plan, Claude allows one custom connector.',
	},
	{
		name: 'ChatGPT',
		text: 'Plugins, +, Add custom MCP server. Paste the URL and set Authentication to OAuth.',
		note: 'Works on the web, on Business, Enterprise and Edu plans. Your workspace admin may need to allow it.',
	},
	{
		name: 'Cursor',
		text: 'Add this to ~/.cursor/mcp.json, then enable the server.',
		code: `{ "mcpServers": { "corsair": { "url": "${URL_EXAMPLE}" } } }`,
	},
	{
		name: 'Codex',
		text: 'Run these two commands.',
		code: `codex mcp add corsair --url ${URL_EXAMPLE}\ncodex mcp login corsair`,
	},
	{
		name: 'Claude Code',
		text: 'Run these two commands.',
		code: `claude mcp add --transport http corsair ${URL_EXAMPLE}\nclaude mcp login corsair`,
	},
] as const;

const MODES = [
	{ name: 'Read', note: '', reads: 'ok', writes: 'off', deletes: 'off' },
	{
		name: 'Cautious',
		note: 'Default',
		reads: 'ok',
		writes: 'ok',
		deletes: 'ask',
	},
	{ name: 'Strict', note: '', reads: 'ok', writes: 'ask', deletes: 'off' },
	{ name: 'Open', note: '', reads: 'ok', writes: 'ok', deletes: 'ok' },
] as const;

const OUTCOME = {
	ok: { label: 'Allowed', cls: 'ok' },
	ask: { label: 'Asks you', cls: 'warn' },
	off: { label: 'Refused', cls: 'off' },
} as const;

const FAQ: FaqItem[] = [
	{
		q: 'Do I need an MCP gateway?',
		a: 'Not if you use one app in one client. A client can talk to that app’s MCP server directly. A gateway helps when you use several apps or several clients: you connect each app once, every client you paste the URL into can reach it, and permissions live in one place.',
	},
	{
		q: 'Is Corsair hosted, or can I run it myself?',
		a: 'Corsair hosts the gateway, so you run nothing: claim a URL, connect your apps, paste it into a client. The Corsair SDK is open source under Apache 2.0 and stores everything in your own database, if you would rather run it inside your own app.',
	},
	{
		q: 'Is it safe to connect Gmail and Slack?',
		a: 'Your agent never sees an app token. Corsair adds the credential when it calls the app. Credentials are encrypted at rest with a separate key for each connected account, and the tokens issued to clients expire after an hour. Each URL also has a mode that limits what an agent may do.',
	},
	{
		q: 'What does Corsair cost?',
		a: 'Free covers 30 connections and 10,000 tool calls a month. Pro is $20 a month, or $192 a year, with unlimited connections and 100,000 tool calls. Every plan has the same URL, paths and approvals. Apps that run on Corsair’s own account, such as Exa and Firecrawl, cost credits per call.',
	},
	{
		q: 'A new app does not show up in my client. What do I do?',
		a: 'Reconnect Corsair in your client. Claude Code keeps a copy of the tool list, and Claude and ChatGPT can too, so apps you add later may not appear until you reconnect. In Claude Code, run /mcp and reconnect corsair. Then ask again.',
	},
];

function pageData() {
	const base = pageJsonLd({
		path: PATH,
		title: TITLE,
		description: DESCRIPTION,
		crumbs: [{ name: 'MCP gateway', path: PATH }],
		faq: FAQ,
	}) as { '@graph': Record<string, unknown>[] };
	const [page, ...rest] = base['@graph'];
	return {
		...base,
		'@graph': [
			{ ...page, dateModified: UPDATED },
			{
				'@type': 'SoftwareApplication',
				'@id': 'https://corsair.dev/mcp-gateway#software',
				name: 'Corsair',
				description: DESCRIPTION,
				applicationCategory: 'DeveloperApplication',
				operatingSystem: 'Web',
				url: 'https://corsair.dev',
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD',
					description:
						'Free plan: 30 connections and 10,000 tool calls a month',
				},
			},
			...rest,
		],
	};
}

export default function McpGatewayPage() {
	return (
		<>
			<JsonLd data={pageData()} />
			<SiteHeader />
			<main>
				<section className="hero">
					<div className="wrap">
						<div>
							<div className="cant" />
							<div className="cant red" />
						</div>
						<div className="hero-main">
							<div className="hero-copy">
								<p className="eyebrow">MCP gateway</p>
								<h1 className="mg-h1">What is an MCP gateway?</h1>
								<p className="mg-def">
									An MCP gateway is one server that sits between AI agents and
									the apps they use. Your agent connects to a single URL, and
									the gateway signs in to each app, passes requests on and
									enforces your rules. Corsair is a hosted MCP gateway: connect
									1,000+ apps once, then paste one URL into Claude, ChatGPT,
									Cursor or Codex.
								</p>
								<div className="mg-cta">
									<a href={CLAIM_HREF} className="btn primary">
										Get your gateway URL
									</a>
									<a href="#setup" className="btn">
										Setup for Claude, ChatGPT and Cursor
									</a>
								</div>
								<p className="mg-meta">
									Free to start, no card. Last updated{' '}
									<time dateTime={UPDATED}>{UPDATED_LABEL}</time>.
								</p>
							</div>
							<div
								className="mg-board"
								role="img"
								aria-label="Claude, ChatGPT, Cursor and Codex connect to one URL, which reaches Gmail, Slack, GitHub, Linear and more than 1,000 other apps."
							>
								<ul>
									<li>Claude</li>
									<li>ChatGPT</li>
									<li>Cursor</li>
									<li>Codex</li>
								</ul>
								<p className="mg-url">
									yourname.lug.dev
									<br />
									/work
								</p>
								<ul>
									<li>Gmail</li>
									<li>Slack</li>
									<li>GitHub</li>
									<li>Linear</li>
									<li>+ 1,000 more</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				<section className="block" id="vs-server">
					<div className="wrap">
						<div className="center-head">
							<h2>MCP gateway vs MCP server</h2>
							<p>
								An MCP server exposes one app’s tools to an agent. A gateway
								sits in front of many apps and gives the agent one address, with
								sign-in and permissions handled in one place. You use your apps
								the same way. You stop wiring each one to each client.
							</p>
						</div>
						<table className="mg-compare">
							<caption className="sr-only">
								One MCP server per app compared with one gateway URL
							</caption>
							<thead>
								<tr>
									<th scope="col" />
									<th scope="col">One MCP server per app</th>
									<th scope="col">One gateway URL (Corsair)</th>
								</tr>
							</thead>
							<tbody>
								{COMPARE.map((r) => (
									<tr key={r.row}>
										<th scope="row">{r.row}</th>
										<td>{r.server}</td>
										<td>{r.gateway}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>

				<section className="block" id="tasks">
					<div className="wrap">
						<div className="center-head">
							<h2>What can an agent do through a gateway?</h2>
							<p>
								Anything the connected apps allow, across apps in one request.
								Ask in plain words, and Corsair runs the calls under your mode.
							</p>
						</div>
						<ul className="mg-tasks">
							{TASKS.map((t) => (
								<li key={t.ask}>
									<p>{t.ask}</p>
									<span className="mg-apps">
										<span className="sr-only">
											{t.apps.map((a) => a.name).join(', ')}
										</span>
										{t.apps.map((a, i) => (
											<span key={a.id} aria-hidden="true">
												{i > 0 ? <em>→</em> : null}
												<AppLogo id={a.id} name={a.name} size={28} />
											</span>
										))}
									</span>
								</li>
							))}
						</ul>
						<p className="mg-more">
							<Link href="/skills">Browse ready-made jobs →</Link>
						</p>
					</div>
				</section>

				<section className="block" id="connect">
					<div className="wrap">
						<div className="center-head">
							<h2>How do I connect Claude to many apps with one MCP URL?</h2>
							<p>
								Claim a URL, connect your apps in Corsair, then add the URL to
								Claude as a custom connector. Claude sends you to Corsair to
								sign in, and every app you connected is available in chat. The
								same URL works in ChatGPT, Cursor and Codex.
							</p>
						</div>
						<ol className="mg-steps">
							<li>
								<h3>Claim</h3>
								<p>Pick a name. Your URL is yourname.lug.dev.</p>
							</li>
							<li>
								<h3>Connect</h3>
								<p>Add each app once. Each opens that app’s own sign-in.</p>
							</li>
							<li>
								<h3>Paste</h3>
								<p>Add the URL to your client. Steps are below.</p>
							</li>
						</ol>
					</div>
				</section>

				<section className="block" id="control">
					<div className="wrap">
						<div className="center-head">
							<h2>Can I control what the agent is allowed to do?</h2>
							<p>
								Yes. Every URL has a mode. Read allows reads only. Cautious, the
								default, allows reads and writes but asks you before a delete.
								Strict asks before every write. Open asks for nothing. Each
								path, such as /work and /personal, has its own apps and mode.
							</p>
						</div>
						<div className="mg-control">
							<table className="mg-modes">
								<thead>
									<tr>
										<th scope="col">Mode</th>
										<th scope="col">Reads</th>
										<th scope="col">Writes</th>
										<th scope="col">Deletes</th>
									</tr>
								</thead>
								<tbody>
									{MODES.map((m) => (
										<tr key={m.name}>
											<th scope="row">
												{m.name}
												{m.note ? <small>{m.note}</small> : null}
											</th>
											{[m.reads, m.writes, m.deletes].map((o, i) => (
												<td key={`${m.name}-${i}`}>
													<span className={`badge ${OUTCOME[o].cls}`}>
														<i />
														{OUTCOME[o].label}
													</span>
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
							<div className="mg-approve">
								<p className="mg-cap">CAUTIOUS · AN AGENT ASKS TO DELETE</p>
								<div className="approve">
									<div className="approve-head">Approval needed</div>
									<dl>
										<dt>App</dt>
										<dd>Google Calendar</dd>
										<dt>Action</dt>
										<dd>Delete event</dd>
										<dt>Event</dt>
										<dd>Pricing review, Thu 14:00</dd>
									</dl>
									<p>Runs once, only if you approve.</p>
									<div className="approve-actions">
										<span className="btn ink">Approve</span>
										<span className="btn">Deny</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="block" id="setup">
					<div className="wrap">
						<div className="center-head">
							<h2>Which clients support a remote MCP URL?</h2>
							<p>
								Claude, ChatGPT, Cursor, Codex and Claude Code all take a remote
								MCP URL, and each signs in to Corsair with OAuth. ChatGPT needs
								a Business, Enterprise or Edu workspace for custom servers, on
								the web. Use your own URL in place of yourname.
							</p>
						</div>
						<ul className="mg-setup">
							{CLIENTS.map((c) => (
								<li key={c.name}>
									<h3>{c.name}</h3>
									<div>
										<p>{c.text}</p>
										{'code' in c ? (
											<code className="mg-code" tabIndex={0}>
												{c.code}
											</code>
										) : null}
										{'note' in c ? <small>{c.note}</small> : null}
									</div>
								</li>
							))}
						</ul>
						<p className="mg-more">
							<Link href="/connect">Setup for every client →</Link>
						</p>
					</div>
				</section>

				<section className="block" id="faq">
					<div className="wrap">
						<div className="center-head">
							<h2>Questions</h2>
						</div>
						<div className="faq home-faq">
							{FAQ.map((f) => (
								<details key={f.q}>
									<summary>{f.q}</summary>
									<p>{f.a}</p>
								</details>
							))}
						</div>
					</div>
				</section>

				<section className="block">
					<div className="wrap">
						<div className="center-head">
							<h2>Get your gateway URL</h2>
							<p>Free to start. No card.</p>
						</div>
						<div className="center-cta">
							<a href={CLAIM_HREF} className="btn primary">
								Get your gateway URL
							</a>
						</div>
					</div>
				</section>
			</main>
			<SiteFooter />
		</>
	);
}
