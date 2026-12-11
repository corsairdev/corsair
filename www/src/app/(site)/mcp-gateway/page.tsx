import type { Metadata } from 'next';
import Link from 'next/link';

import type { FaqItem } from '@/components/gateway/gateway-ui';
import { JsonLd, pageJsonLd } from '@/components/gateway/gateway-ui';
import { AppLogo } from '@/components/site/catalog/app-logo';
import { ClaimForm } from '@/components/site/claim-form';
import { HomeHow } from '@/components/site/home-how';
import { PosterBlocks } from '@/components/site/patterns';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

import './mcp-gateway.css';

const PATH = '/mcp-gateway';
const TITLE = 'MCP gateway: one URL for Claude, ChatGPT and Cursor';
const DESCRIPTION =
	'Corsair is a hosted MCP gateway. Connect 1,000+ apps once, give Claude, ChatGPT, Cursor and Codex one URL, and approve risky actions before they run.';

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
		q: 'What is an MCP gateway?',
		a: 'An MCP gateway is one server that sits between your AI agents and your apps. Instead of adding a separate MCP server for Gmail, Slack and GitHub to every client, you add one URL. The gateway signs in to each app for you and passes the agent’s requests on.',
	},
	{
		q: 'Do I need one if my client already supports MCP?',
		a: 'No. A client can talk to apps directly. A gateway helps when you use several apps or several clients. You connect each app once, and every client you paste the URL into can reach it. You also get one place to set what agents may do.',
	},
	{
		q: 'What stops an agent from deleting my data?',
		a: 'Each URL has a mode. In Cautious, the default, reads and writes run, but a delete waits for your approval. The agent gives you a link that shows exactly what would run. You approve or deny it, and an approval covers that one action once.',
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

export default function McpGatewayPage() {
	return (
		<>
			<JsonLd
				data={pageJsonLd({
					path: PATH,
					title: TITLE,
					description: DESCRIPTION,
					crumbs: [{ name: 'MCP gateway', path: PATH }],
					faq: FAQ,
				})}
			/>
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
								<h1 className="mg-h1">One MCP URL for all your apps</h1>
								<p className="mg-lede">
									Corsair is a hosted MCP gateway. Connect 1,000+ apps once,
									paste one URL into Claude, ChatGPT, Cursor or Codex, and
									choose what each agent may do.
								</p>
								<ClaimForm />
							</div>
							<PosterBlocks />
						</div>
					</div>
				</section>

				<section className="block" aria-label="One URL for every client">
					<div className="wrap">
						<HomeHow />
					</div>
				</section>

				<section className="block" id="tasks">
					<div className="wrap">
						<div className="center-head">
							<h2>What your agents can do</h2>
							<p>Real jobs that cross your apps. Ask in plain words.</p>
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

				<section className="block" id="setup">
					<div className="wrap">
						<div className="center-head">
							<h2>Add it to your client</h2>
							<p>
								Use your own URL in place of yourname. Each client sends you to
								Corsair to sign in.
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

				<section className="block" id="control">
					<div className="wrap">
						<div className="center-head">
							<h2>You decide what agents may do</h2>
							<p>
								Every URL has a mode. Each path has its own apps and its own
								mode, so /work can differ from /personal.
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

				<section className="block" id="faq">
					<div className="wrap">
						<div className="center-head">
							<h2>FAQ</h2>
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
							<h2>Claim your URL</h2>
							<p>Free to start. No card.</p>
						</div>
						<div className="center-cta">
							<a href={CLAIM_HREF} className="btn primary">
								Get your MCP URL
							</a>
						</div>
					</div>
				</section>
			</main>
			<SiteFooter />
		</>
	);
}
