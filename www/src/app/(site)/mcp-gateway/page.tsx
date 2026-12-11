import type { Metadata } from 'next';
import Link from 'next/link';

import type { FaqItem } from '@/components/gateway/gateway-ui';
import { JsonLd } from '@/components/gateway/gateway-ui';
import { AppLogo } from '@/components/site/catalog/app-logo';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

import { ClientTabs } from './client-tabs';
import './mcp-gateway.css';

const PATH = '/mcp-gateway';
const TITLE = 'MCP gateway: one URL for Claude, ChatGPT and Cursor';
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

const DEFINITION =
	'An MCP gateway is one server that sits between AI agents and the apps they use. Your agent connects to a single URL, and the gateway signs in to each app, passes requests on and enforces your rules. Corsair is a hosted MCP gateway: connect 1,000+ apps once, then paste one URL into Claude, ChatGPT, Cursor or Codex.';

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
			'Open Plugins, then +, then Add custom MCP server.',
			'Paste your URL and set Authentication to OAuth.',
		],
		code: URL_EXAMPLE,
		note: 'Web only, on Business, Enterprise and Edu plans. Your workspace admin may need to allow it.',
	},
	{
		id: 'cursor',
		name: 'Cursor',
		steps: ['Add this to ~/.cursor/mcp.json, then enable the server.'],
		code: `{\n  "mcpServers": {\n    "corsair": {\n      "url": "${URL_EXAMPLE}"\n    }\n  }\n}`,
	},
	{
		id: 'codex',
		name: 'Codex',
		steps: ['Run both commands. The second one signs you in.'],
		code: `codex mcp add corsair --url ${URL_EXAMPLE}\ncodex mcp login corsair`,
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
		tag: 'Default',
		rule: 'Writes run. Deletes wait for your approval.',
	},
	{
		name: 'Strict',
		rule: 'Every write waits for approval. Deletes are refused.',
	},
	{ name: 'Open', rule: 'Everything runs without asking.' },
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
		a: 'Claim a URL, connect your apps in Corsair, then add the URL to Claude as a custom connector. Claude sends you to Corsair to sign in, and every app you connected is available in chat. The same URL works in ChatGPT, Cursor and Codex.',
	},
	{
		q: 'Can I control what the agent is allowed to do?',
		a: 'Yes. Every URL has a mode. Read allows reads only. Cautious, the default, allows reads and writes but asks you before a delete. Strict asks before every write. Open asks for nothing. Each path, such as /work and /personal, has its own apps and mode.',
	},
	{
		q: 'Which clients support a remote MCP URL?',
		a: 'Claude, ChatGPT, Cursor, Codex and Claude Code all take a remote MCP URL, and each signs in to Corsair with OAuth. ChatGPT needs a Business, Enterprise or Edu workspace for custom servers, on the web. Other clients are covered in the setup guide.',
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
			<main>
				<section className="hero">
					<div className="wrap">
						<div>
							<div className="cant" />
							<div className="cant red" />
						</div>
						<div className="hero-main mg-hero">
							<div className="hero-copy">
								<p className="eyebrow">MCP gateway</p>
								<h1 className="mg-h1">
									One MCP URL for every app your agents use
								</h1>
								<p className="mg-def">{DEFINITION}</p>
								<div className="mg-cta">
									<a href={CLAIM_HREF} className="btn primary">
										Get your gateway URL
									</a>
									<a href="#setup" className="btn">
										Setup
									</a>
								</div>
								<p className="mg-meta">
									Free to start, no card. Updated{' '}
									<time dateTime={UPDATED}>{UPDATED_LABEL}</time>.
								</p>
							</div>
							<div className="mg-board">
								<pre className="mg-config" aria-label="MCP server config">
									<span>{'{ "mcpServers": {'}</span>
									{'\n'}
									<span>{'    "corsair": {'}</span>
									{'\n'}
									<mark>{`      "url": "${URL_EXAMPLE}"`}</mark>
									{'\n'}
									<span>{'} } }'}</span>
								</pre>
								<p className="mg-reach">It reaches</p>
								<ul className="mg-logos">
									{APPS.map((a) => (
										<li key={a.id} title={a.name}>
											<AppLogo id={a.id} name={a.name} size={44} />
											<span className="sr-only">{a.name}</span>
										</li>
									))}
									<li className="mg-more-apps">+ 1,000 more</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				<section className="block" id="what">
					<div className="wrap">
						<p className="eyebrow">What it does</p>
						<div className="mg-three">
							<div>
								<h2>Connect apps once</h2>
								<p>Sign in to each app in Corsair. 1,000+ apps.</p>
								<ul className="mg-logos mg-logos-s">
									{APPS.slice(0, 4).map((a) => (
										<li key={a.id}>
											<AppLogo id={a.id} name={a.name} size={32} />
											<span className="sr-only">{a.name}</span>
										</li>
									))}
								</ul>
							</div>
							<div>
								<h2>One URL in every client</h2>
								<p>Claude, ChatGPT, Cursor and Codex take the same address.</p>
								<code className="mg-line">{URL_EXAMPLE}</code>
							</div>
							<div>
								<h2>You decide what agents may do</h2>
								<p>A mode per URL. Risky actions wait for you.</p>
								<ul className="mg-badges">
									<li>
										Read email{' '}
										<span className="badge ok">
											<i />
											Allowed
										</span>
									</li>
									<li>
										Delete event{' '}
										<span className="badge warn">
											<i />
											Asks you
										</span>
									</li>
								</ul>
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
							<Link href="/connect">Setup for every client →</Link>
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
									Each path, such as /work and /personal, has its own apps and
									its own mode.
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
