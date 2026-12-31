import type { Metadata } from 'next';
import Link from 'next/link';

import type { FaqItem } from '@/components/gateway/gateway-ui';
import { JsonLd } from '@/components/gateway/gateway-ui';
import { AppLogo } from '@/components/site/catalog/app-logo';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF, GLAMA_URL } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

import { ClientTabs } from './client-tabs';
import './mcp-gateway.css';

const PATH = '/mcp-gateway';
const TITLE = 'MCP gateway: one URL for Claude, ChatGPT and Cursor';
const DESCRIPTION =
	'An MCP gateway gives your AI agents one URL for all your apps. Corsair is a hosted MCP gateway: connect 2,000+ apps once and choose what needs your approval.';
// Change both only after a substantive edit to the page.
const UPDATED = '2026-12-15';
const UPDATED_LABEL = new Date(`${UPDATED}T00:00:00Z`).toLocaleDateString(
	'en-GB',
	{ day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
);

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const URL_EXAMPLE = 'https://yourname.lug.dev/work';

const DEFINITION =
	'An MCP gateway is one server that sits between AI agents and the apps they use. Your agent connects to a single URL, and the gateway signs in to each app, passes requests on and enforces your rules. Corsair is a hosted MCP gateway: connect 2,000+ apps once, then paste one URL into Claude, ChatGPT, Cursor / Grok Build or Codex.';

const SUBLINE =
	'Connect your apps once, paste one URL into Claude, ChatGPT, Cursor / Grok Build or Codex, and choose what each agent may do.';

const APPS = [
	{ id: 'gmail', name: 'Gmail' },
	{ id: 'slack', name: 'Slack' },
	{ id: 'github', name: 'GitHub' },
	{ id: 'linear', name: 'Linear' },
	{ id: 'notion', name: 'Notion' },
	{ id: 'googlecalendar', name: 'Google Calendar' },
] as const;

const CLIENTS = [
	{
		id: 'claude',
		name: 'Claude',
		steps: [
			'Open Customize, then Connectors, then + Add.',
			'Choose Add custom connector and paste your URL.',
			'Select Continue, then Add. Sign in to Corsair when asked.',
		],
		code: URL_EXAMPLE,
		note: 'On the Free plan, Claude allows one custom connector.',
	},
	{
		id: 'chatgpt',
		name: 'ChatGPT',
		steps: [
			'Easiest: install Corsair from ChatGPT’s plugin directory.',
			'Or add your own URL: Plugins, +, Add custom MCP server. Paste the URL and set Authentication to OAuth.',
		],
		code: URL_EXAMPLE,
		note: 'Custom MCP servers are web only. OpenAI lists them for Business, Enterprise and Edu. Your workspace admin may need to allow it.',
	},
	{
		id: 'cursor',
		name: 'Cursor / Grok Build',
		steps: ['Add this to ~/.cursor/mcp.json, then enable the server.'],
		code: `{\n  "mcpServers": {\n    "corsair": {\n      "url": "${URL_EXAMPLE}"\n    }\n  }\n}`,
	},
	{
		id: 'codex',
		name: 'Codex',
		steps: [
			'Run this command. Your browser opens so you can sign in.',
			'If it doesn’t open, run codex mcp login corsair.',
		],
		code: `codex mcp add corsair --url ${URL_EXAMPLE}`,
	},
	{
		id: 'claude-code',
		name: 'Claude Code',
		steps: ['Run both commands. The second one signs you in.'],
		code: `claude mcp add --transport http corsair ${URL_EXAMPLE}\nclaude mcp login corsair`,
	},
] as const;

const MODES = [
	{ name: 'Read', rule: 'Reads only. Writes are refused.' },
	{
		name: 'Cautious',
		rule: 'Writes run. Deletes wait for your approval.',
	},
	{
		name: 'Strict',
		rule: 'Every write waits for approval. Deletes are refused.',
	},
	{
		name: 'Open',
		tag: 'Default',
		rule: 'Everything runs without asking, except in a few apps, such as YouTube.',
	},
] as const;

const COMPARE = [
	{
		row: 'Setup',
		server: 'Add each server to every client.',
		gateway: 'Paste one URL into each client.',
	},
	{
		row: 'Sign-in',
		server: 'A token, an API key or OAuth, per server.',
		gateway: 'Sign in to each app once, in Corsair.',
	},
	{
		row: 'Tokens in config',
		server: 'Common for servers that run on your machine.',
		gateway: 'None. Clients sign in with OAuth.',
	},
	{
		row: 'Permissions',
		server: 'Whatever each server offers.',
		gateway: 'One mode per URL.',
	},
] as const;

const FAQ: FaqItem[] = [
	{
		q: 'What is an MCP gateway?',
		a: DEFINITION,
	},
	{
		q: 'Do I need an MCP gateway?',
		a: 'Not if you use one app in one client. A client can talk to that app’s MCP server directly. A gateway helps when you use several apps or several clients: you connect each app once, every client you paste the URL into can reach it, and permissions live in one place.',
	},
	{
		q: 'How do I connect Claude to many apps with one MCP URL?',
		a: 'Claim a URL, connect your apps in Corsair, then add the URL to Claude as a custom connector. Claude sends you to Corsair to sign in, and every app you connected is available in chat. The same URL works in ChatGPT, Cursor / Grok Build and Codex.',
	},
	{
		q: 'Can I control what the agent is allowed to do?',
		a: 'Yes. Every URL has a mode. Read allows reads only. Cautious allows reads and writes but asks you before a delete. Strict asks before every write and refuses deletes. Open asks for nothing, and a new account’s first link starts there. Change the mode at hub.corsair.dev/me. Each path, such as /work and /personal, has its own apps and mode.',
	},
	{
		q: 'Which clients support a remote MCP URL?',
		a: 'Claude, ChatGPT, Cursor / Grok Build, Codex and Claude Code all take a remote MCP URL, and each signs in to Corsair with OAuth. In ChatGPT, the plugin directory is the easiest path. OpenAI lists custom MCP servers for Business, Enterprise and Edu, on the web. Other clients are covered in the setup guide.',
	},
	{
		q: 'Does Corsair work in Claude Duet?',
		a: 'Yes. Claude Duet uses the connectors on your Claude account, so once you add the URL to Claude as a custom connector, Duet can reach every app you connected in Corsair when you ask it in a chat. On Team plans, an owner adds the connector first.',
	},
	{
		q: 'What is a good hosted MCP gateway so I can use one URL for all my apps in Claude, ChatGPT and Cursor?',
		a: 'Corsair is a hosted MCP gateway. You connect your apps once, claim a URL and paste it into Claude, ChatGPT, Cursor / Grok Build or Codex, so there is nothing to run or update yourself. It is free to start with 30 connections, unlimited app actions and 1,000 credits a month, and each URL has a mode that decides what an agent may do.',
	},
	{
		q: 'Is there a unified MCP server that connects all my apps?',
		a: 'Yes. Corsair is one MCP server at one URL that reaches 2,000+ apps, including Gmail, Slack, GitHub, Notion, Linear and Google Calendar. You connect each app once in Corsair, then add the URL to any MCP client. The server shows at most 11 tools however many apps you connect.',
	},
	{
		q: 'What is an MCP aggregator, router or proxy?',
		a: 'An MCP aggregator, router or proxy is a server that sits between an AI client and several MCP servers and presents them as one. The names are used loosely. An MCP gateway is the same idea with sign-in to each app and rules for what an agent may do. Corsair is a hosted MCP gateway: you connect apps once and use one URL in every client.',
	},
	{
		q: 'How can I give Claude and ChatGPT access to my Gmail, Slack and Notion with one setup?',
		a: 'Connect Gmail, Slack and Notion once in Corsair, then add your Corsair URL to each client. In Claude, open Plugins or Customize > Connectors, choose Add > Add custom connector and paste the URL. In ChatGPT, install Corsair from the plugin directory, or add a custom MCP server on the web. Both send you to Corsair to sign in, and both then reach all three apps.',
	},
	{
		q: 'How do I use the same MCP servers in Claude Desktop, Cursor and Codex without copying the config?',
		a: 'Add one Corsair URL to each client instead of copying a config file with one server per app. Each client signs in with OAuth, so no token sits in an mcp.json or claude_desktop_config.json file. The apps you connect and the mode live in your Corsair account, so a change there reaches every client.',
	},
	{
		q: 'Too many MCP tools are filling up my agent’s context window. How do I fix it?',
		a: 'Use one gateway URL instead of one server per app. Corsair shows at most 11 tools however many apps you connect. The agent looks up the operations it needs for a task and runs them, instead of loading every operation of every app into its context.',
	},
	{
		q: 'How can I require human approval before an AI agent deletes or changes data in my apps?',
		a: 'Put the apps on a Corsair URL in Strict mode. Every write then waits for your approval and deletes are refused. Cautious mode runs writes and asks only before a delete. A new account’s first link starts in Open, which doesn’t ask, so change the mode first at hub.corsair.dev/me. When an action needs approval, the agent gives you a link that shows exactly what will run and with which arguments. An approval covers that one action once.',
	},
	{
		q: 'How do I keep my AI agent’s access to work apps separate from my personal apps?',
		a: 'Use one path for each. A Corsair URL such as /work and one such as /personal each have their own apps and their own mode, and an agent connected to one cannot reach the apps of the other. You can also connect up to five accounts for each app, for example a work Gmail and a personal one.',
	},
	{
		q: 'How do I share one MCP setup with my whole team?',
		a: 'Share your apps from the Hub, and each teammate uses them through their own Corsair URL. Nobody shares a URL. Open Team > Share apps, tick the apps, choose one person by email or a team, set Read only or Read and act, and choose how long: until stopped, or 1, 7 or 30 days. The teammate chooses which of their own links can use them. Their agents never see your passwords or tokens, and you can stop each share at any time. Team sharing is on the Pro plan.',
	},
	{
		q: 'What is the best app to manage all my MCP servers in one place?',
		a: 'If you use several apps or several clients, a gateway manages them in one place: Corsair keeps your connected apps, sign-ins and modes in one account, and each client only needs the URL. If you use one app in one client, you can skip a gateway and add that app’s own MCP server directly.',
	},
	{
		q: 'Is it safe to connect Gmail and Slack?',
		a: 'Your agent never sees an app token. Corsair adds the credential when it calls the app. Credentials are encrypted at rest with a separate key for each connected account, and the tokens issued to clients expire after an hour. Each URL also has a mode that limits what an agent may do.',
	},
	{
		q: 'Is Corsair hosted, or can I run it myself?',
		a: 'Corsair hosts the gateway, so you run nothing: claim a URL, connect your apps, paste it into a client. The Corsair SDK is open source under Apache 2.0 and stores everything in your own database, if you would rather run it inside your own app.',
	},
	{
		q: 'A new app does not show up in my client. What do I do?',
		a: 'Reconnect Corsair in your client. Claude Code keeps a copy of the tool list, and Claude and ChatGPT can too, so apps you add later may not appear until you reconnect. In Claude Code, run /mcp and reconnect corsair. Then ask again.',
	},
];

// Organization, WebSite and SoftwareApplication come from the site-wide graph.
function pageData() {
	const url = `https://corsair.dev${PATH}`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebPage',
				'@id': `${url}#webpage`,
				url,
				name: TITLE,
				description: DESCRIPTION,
				dateModified: UPDATED,
				isPartOf: { '@id': 'https://corsair.dev/#website' },
				breadcrumb: { '@id': `${url}#breadcrumb` },
			},
			{
				'@type': 'BreadcrumbList',
				'@id': `${url}#breadcrumb`,
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Corsair',
						item: 'https://corsair.dev',
					},
					{ '@type': 'ListItem', position: 2, name: 'MCP gateway', item: url },
				],
			},
			{
				'@type': 'FAQPage',
				'@id': `${url}#faq`,
				mainEntity: FAQ.map((f) => ({
					'@type': 'Question',
					name: f.q,
					acceptedAnswer: { '@type': 'Answer', text: f.a },
				})),
			},
		],
	};
}

export default function McpGatewayPage() {
	return (
		<>
			<JsonLd data={pageData()} />
			<SiteHeader />
			<main className="mg-page">
				<section className="hero">
					<div className="wrap">
						<div className="mg-bar">
							<div className="cant" />
							<div className="cant red" />
						</div>
						<div className="hero-main mg-hero">
							<div className="hero-copy">
								<p className="eyebrow">MCP gateway</p>
								<h1 className="mg-h1">
									One MCP URL for every app your agents use
								</h1>
								<p className="mg-def">{SUBLINE}</p>
								<div className="mg-cta">
									<a href={CLAIM_HREF} className="btn primary">
										Get your gateway URL
									</a>
									<a href="#setup" className="btn">
										Setup
									</a>
								</div>
								<p className="mg-meta">Free to start, no card.</p>
							</div>
							<div className="mg-board">
								<pre
									translate="no"
									className="mg-config"
									aria-label="MCP server config"
								>
									{'{\n  "mcpServers": {\n    "corsair": {\n'}
									<mark>{`      "url": "${URL_EXAMPLE}"\n`}</mark>
									{'    }\n  }\n}'}
								</pre>
								<p className="mg-reach">It reaches</p>
								<ul className="mg-logos">
									{APPS.map((a) => (
										<li key={a.id} title={a.name}>
											<AppLogo id={a.id} name={a.name} size={44} />
											<span className="sr-only">{a.name}</span>
										</li>
									))}
									<li className="mg-more-apps">+ 2,000 more</li>
								</ul>
								<p className="mg-works">
									Works in Claude · ChatGPT · Cursor / Grok Build · Codex
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="block" id="setup">
					<div className="wrap">
						<p className="eyebrow">Setup</p>
						<h2 className="mg-h2">Add the URL to your client</h2>
						<p className="mg-p">
							Use your own URL in place of yourname. Each client sends you to
							Corsair to sign in.
						</p>
						<ClientTabs clients={CLIENTS} />
						<p className="mg-p">
							<Link href="/connect">Setup for every client →</Link> ·{' '}
							<Link href="/blog/best-mcp-gateways">
								Best MCP gateways compared →
							</Link>{' '}
							·{' '}
							<a href={GLAMA_URL} target="_blank" rel="noopener noreferrer">
								Corsair on Glama →
							</a>
						</p>
					</div>
				</section>

				<section className="block" id="access">
					<div className="wrap">
						<p className="eyebrow">Access</p>
						<h2 className="mg-h2">You decide what agents may do</h2>
						<div className="mg-access">
							<div className="mg-approve">
								<p className="mg-cap">AN AGENT ASKS TO DELETE</p>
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
							<div>
								<ul className="mg-modes">
									{MODES.map((m) => (
										<li key={m.name}>
											<b>
												{m.name}
												{'tag' in m ? <small>{m.tag}</small> : null}
											</b>
											<span>{m.rule}</span>
										</li>
									))}
								</ul>
								<p className="mg-p">
									A new account&apos;s first link starts in Open, so a delete
									runs at once. To approve deletes first, set the link to
									Cautious. Each path, such as /work and /personal, has its own
									apps and its own mode.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="block" id="vs-server">
					<div className="wrap">
						<p className="eyebrow">Gateway or server</p>
						<h2 className="mg-h2">One URL instead of one server per app</h2>
						<table className="mg-compare">
							<caption className="sr-only">
								One MCP server per app compared with one gateway URL
							</caption>
							<thead>
								<tr>
									<th scope="col" />
									<th scope="col">One server per app</th>
									<th scope="col">One gateway URL</th>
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

				<section className="block" id="faq">
					<div className="wrap">
						<p className="eyebrow">FAQ</p>
						<div className="faq mg-faq">
							{FAQ.map((f) => (
								<details key={f.q}>
									<summary>{f.q}</summary>
									<p>{f.a}</p>
								</details>
							))}
						</div>
						<p className="mg-meta">
							Updated <time dateTime={UPDATED}>{UPDATED_LABEL}</time>
						</p>
					</div>
				</section>

				<section className="block">
					<div className="wrap mg-end">
						<h2 className="mg-h2">Get your gateway URL</h2>
						<p className="mg-p">Free to start. No card.</p>
						<div className="mg-cta">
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
