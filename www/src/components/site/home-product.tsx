'use client';

import { useState } from 'react';

import { CORSAIR, MCP_SERVERS } from '@/lib/site/mcp-cost';

/**
 * How Corsair does it: four parts, one open at a time, each with its own
 * diagram. Facts behind the copy: people link only on a shared email or the
 * same login/provider id (hub packages/search/src/people.mjs); plugin webhook
 * handlers upsert the cached records search reads; tool counts and tokens
 * come from lib/site/mcp-cost.ts.
 */

const GITHUB = MCP_SERVERS.find((s) => s.id === 'github');
const PLAIN_TOKENS = MCP_SERVERS.reduce((n, s) => n + s.tokens, 0);
const PLAIN_TOOLS = MCP_SERVERS.reduce((n, s) => n + s.tools, 0);
const k = (n: number) =>
	n < 10_000 ? `${(n / 1000).toFixed(1)}K` : `${Math.round(n / 1000)}K`;

const PARTS = [
	{
		id: 'index',
		name: 'One index, every app',
		body: 'Corsair indexes every app you connect and links the people in them. Bob in Slack, bob@acme.com in Gmail and Bob on Linear are one person, matched on the email they share. Ask what Bob sent and the answer covers all three.',
		Art: IdentityArt,
	},
	{
		id: 'live',
		name: 'Always current',
		body: 'Apps send Corsair a webhook the moment something changes, and the index updates with it. Your agent reads what is true now, not what was true at the last sync.',
		Art: LiveArt,
	},
	{
		id: 'api',
		name: 'The whole API',
		body: `Most apps’ MCP servers expose a slice of their API. Corsair exposes every operation. GitHub’s server ships ${GITHUB?.tools} tools; through Corsair your agent can also cut a release, re-run failed CI jobs or add a collaborator.`,
		Art: ApiArt,
	},
	{
		id: 'tools',
		name: 'A short tool list',
		body: `Every MCP server you add puts its whole tool list in your agent’s context, on every turn. Corsair is ${CORSAIR.tools} tools however many apps you connect, so the window goes to your work.`,
		Art: ToolsArt,
	},
] as const;

export function HomeProduct() {
	const [open, setOpen] = useState(0);
	const Art = PARTS[open].Art;
	return (
		<div className="pr">
			<ul className="pr-list">
				{PARTS.map((p, i) => {
					const on = i === open;
					const PArt = p.Art;
					return (
						<li key={p.id} className={on ? 'on' : undefined}>
							<button
								type="button"
								aria-expanded={on}
								aria-controls={`pr-${p.id}`}
								onClick={() => setOpen(i)}
							>
								<span className="pr-n">{String(i + 1).padStart(2, '0')}</span>
								{p.name}
							</button>
							<div id={`pr-${p.id}`} className="pr-body" hidden={!on}>
								<p>{p.body}</p>
								{/* narrow screens show the diagram under its own text */}
								<div className="pr-art pr-art-inline">
									<PArt />
								</div>
							</div>
						</li>
					);
				})}
			</ul>
			<div className="pr-art pr-art-side" aria-hidden="true">
				<Art />
			</div>
		</div>
	);
}

function IdentityArt() {
	const apps = [
		['Gmail', 'bob@acme.com', 'Re: launch checklist'],
		['Slack', '@bob · U04B7…', '“moving it to Thursday”'],
		['Linear', 'bob@acme.com', 'ENG-212 assigned'],
		['GitHub', '@bobkim', 'public email bob@acme.com'],
	];
	return (
		<div className="art-id">
			<div className="art-q">
				<span>›</span> what did bob send?
			</div>
			<svg
				className="art-id-lines"
				viewBox="0 0 100 100"
				preserveAspectRatio="none"
			>
				{[
					[25, 22],
					[75, 22],
					[25, 78],
					[75, 78],
				].map(([x, y]) => (
					<line key={`${x}${y}`} x1="50" y1="50" x2={x} y2={y} />
				))}
			</svg>
			<div className="art-id-grid">
				{apps.map(([app, handle, rec], i) => (
					<div key={app} className={`art-card c${i}`}>
						<b>{app}</b>
						<code>{handle}</code>
						<span>{rec}</span>
					</div>
				))}
				<div className="art-person">
					<span className="art-dot" />
					<b>Bob Kim</b>
					<code>bob@acme.com</code>
					<small>one person · 4 apps</small>
				</div>
			</div>
		</div>
	);
}

function LiveArt() {
	const ev = [
		['12:04:31', 'slack', 'message.posted', '#launch'],
		['12:04:29', 'github', 'pull_request.closed', '#412 merged'],
		['12:04:22', 'linear', 'issue.updated', 'ENG-212 → In Review'],
		['12:04:10', 'gmail', 'message.received', 'Re: launch checklist'],
		['12:03:58', 'calendar', 'event.updated', 'Launch review → Thu'],
	];
	return (
		<div className="art-live">
			<div className="art-live-head">
				<span className="art-pulse" /> webhooks → index
			</div>
			<ol>
				{ev.map(([t, app, kind, what], i) => (
					<li key={t} style={{ animationDelay: `${i * 0.12}s` }}>
						<span className="t">{t}</span>
						<span className="a">{app}</span>
						<span className="e">{kind}</span>
						<span className="w">{what}</span>
						<span className="s">indexed</span>
					</li>
				))}
			</ol>
		</div>
	);
}

function ApiArt() {
	return (
		<div className="art-api">
			<div className="art-api-col">
				<div className="art-api-h">
					GitHub MCP <span>{GITHUB?.tools} tools</span>
				</div>
				<ul>
					<li>list_releases</li>
					<li>get_latest_release</li>
					<li>list_repository_collaborators</li>
					<li className="x">create a release</li>
					<li className="x">re-run failed jobs</li>
					<li className="x">add a collaborator</li>
				</ul>
			</div>
			<div className="art-api-col on">
				<div className="art-api-h">
					Corsair{' '}
					<span>
						{GITHUB?.corsairOperations.toLocaleString('en-US')} operations
					</span>
				</div>
				<ul>
					<li>releases.list</li>
					<li>releases.get</li>
					<li>repositories.listCollaborators</li>
					<li className="y">releases.create</li>
					<li className="y">actions.reRunWorkflowFailedJobs</li>
					<li className="y">repositories.addCollaborator</li>
				</ul>
			</div>
		</div>
	);
}

function ToolsArt() {
	return (
		<div className="art-tools">
			{MCP_SERVERS.map((s) => (
				<div key={s.id} className="art-bar">
					<span>{s.name} MCP</span>
					<i style={{ width: `${(s.tokens / PLAIN_TOKENS) * 100}%` }} />
					<code>
						{s.tools} tools · {k(s.tokens)}
					</code>
				</div>
			))}
			<div className="art-bar sum">
				<span>All three</span>
				<i style={{ width: '100%' }} />
				<code>
					{PLAIN_TOOLS} tools · {k(PLAIN_TOKENS)}
				</code>
			</div>
			<div className="art-bar corsair">
				<span>Corsair</span>
				<i style={{ width: `${(CORSAIR.tokens / PLAIN_TOKENS) * 100}%` }} />
				<code>
					{CORSAIR.tools} tools · {k(CORSAIR.tokens)}
				</code>
			</div>
			<small>
				Tokens of tool definitions in every request, measured in Claude Code.
			</small>
		</div>
	);
}
