import Link from 'next/link';
import type { ReactNode } from 'react';

import { Mark } from '@/components/site/brand';
import { BpHeader } from '@/components/site/lab/blueprint/bp-header';
import { RevisionCloud } from '@/components/site/lab/blueprint/revision-cloud';
import clientsJson from '@/data/client-pages/clients.json';
import type { ClientPageClient } from '@/lib/client-pages';
import { integrationAuthSummary } from '@/lib/integration-seo';
import { integrationIconUrl } from '@/lib/integrations-catalog';
import {
	CHATGPT_LISTING_URL,
	CLAIM_HREF,
	hubMcpConnectUrl,
	MCP_DOCS_URL,
	MCP_URL,
} from '@/lib/site-links';

import { BayDrawing } from './bay-drawing';
import { ConnectTabs } from './connect-tabs';
import { CopyText } from './copy-text';
import type { Group, IgData, Op, Risk } from './data';
import { IgFooter } from './ig-footer';
import { integrationJsonLd, jsonLdString } from './jsonld';
import { OpFilter } from './op-filter';

import '@/components/site/lab/blueprint/blueprint.css';
import '@/components/site/lab/blueprint/bp-chrome.css';
import './integration.css';

const fmt = (n: number) => n.toLocaleString('en-US');
const CLIENTS = clientsJson as Record<string, ClientPageClient>;
const CLIENT_ORDER = ['claude', 'chatgpt', 'cursor', 'codex', 'claude-code'];
const SCHEDULE_ROWS = 10;
const OPEN_ALL_UNDER = 60;

/** Text with `backticks` set as code. */
function Ticks({ text }: { text: string }) {
	return (
		<>
			{text.split(/(`[^`]+`)/).map((part, i) =>
				part.startsWith('`') ? (
					<code key={i} translate="no">
						{part.slice(1, -1)}
					</code>
				) : (
					part
				),
			)}
		</>
	);
}

/** clients.json writes code as <code>…</code> in its step text. */
function StepText({ html }: { html: string }) {
	return (
		<>
			{html.split(/<code>(.*?)<\/code>/).map((part, i) =>
				i % 2 ? (
					<code key={i} translate="no">
						{part}
					</code>
				) : (
					part
				),
			)}
		</>
	);
}

/** The drawing set's caption strip; the header reads it to name the sheet. */
function Strip({
	app,
	title,
	scale,
	number,
}: {
	app: string;
	title: string;
	scale: string;
	number: string;
}) {
	return (
		<footer className="bp-strip" aria-label={`Sheet ${number}`}>
			<span className="bp-strip-project">
				<Mark className="bp-block-mark" />
				corsair.dev / {app}
			</span>
			<span>{title}</span>
			<span>Scale {scale}</span>
			<span className="bp-strip-number">{number}</span>
		</footer>
	);
}

function Head({
	id,
	title,
	children,
	aside,
}: {
	id: string;
	title: ReactNode;
	children?: ReactNode;
	aside?: ReactNode;
}) {
	return (
		<header className="ig-head" data-aside={aside ? true : undefined}>
			<div>
				<h2 id={id}>{title}</h2>
				{children ? <p>{children}</p> : null}
			</div>
			{aside}
		</header>
	);
}

function AppIcon({ id, size = 20 }: { id: string; size?: number }) {
	return (
		<span className="ig-icon" style={{ width: size + 10, height: size + 10 }}>
			<img
				className="ig-on-light"
				src={integrationIconUrl(id)}
				alt=""
				width={size}
				height={size}
				loading="lazy"
			/>
			<img
				className="ig-on-dark"
				src={`/plugin-icons/${id}?theme=dark&v=4`}
				alt=""
				width={size}
				height={size}
				loading="lazy"
			/>
		</span>
	);
}

const RISK_WORD: Record<Risk, string> = {
	read: 'Read',
	write: 'Write',
	destructive: 'Can’t undo',
};

/** The risk mark in a row: what happens under Cautious, the default. */
function RiskMark({ risk }: { risk: Risk }) {
	return risk === 'destructive' ? (
		<span className="ig-mark" data-risk="destructive">
			<span className="ig-mark-kind">{RISK_WORD[risk]}</span>
			<span className="ig-mark-pen">Asks you</span>
		</span>
	) : (
		<span className="ig-mark" data-risk={risk}>
			<span className="ig-mark-kind">{RISK_WORD[risk]}</span>
			<span>Runs</span>
		</span>
	);
}

/** Reads, writes and can't-undo as one dimension string across the page. */
function RiskBar({ d }: { d: IgData }) {
	const total = d.counts.api || 1;
	const parts: { k: Risk; n: number; label: string; note: string }[] = [
		{ k: 'read', n: d.risk.read, label: 'read', note: 'Run at once' },
		{ k: 'write', n: d.risk.write, label: 'write', note: 'Run at once' },
		{
			k: 'destructive',
			n: d.risk.destructive,
			label: 'can’t be undone',
			note: 'Wait for your OK',
		},
	];
	return (
		<figure className="ig-dimbar">
			<div className="ig-dimbar-row">
				{parts
					.filter((p) => p.n > 0)
					.map((p) => (
						<div
							key={p.k}
							className="ig-dimbar-seg"
							data-risk={p.k}
							style={{ flexGrow: p.n / total, flexBasis: 0 }}
						>
							<span className="ig-dimbar-n">
								<strong>{fmt(p.n)}</strong> {p.label}
							</span>
							<span className="ig-dimbar-line" aria-hidden />
							<span className="ig-dimbar-note">{p.note}</span>
						</div>
					))}
			</div>
			<figcaption>
				{fmt(d.counts.api)} operations under Cautious, the default mode.
			</figcaption>
		</figure>
	);
}

function OpRow({ op }: { op: Op }) {
	return (
		<li className="ig-op" data-op data-risk={op.risk}>
			<span className="ig-op-label">{op.label}</span>
			<code className="ig-op-path" translate="no">
				{op.path}
			</code>
			<span className="ig-op-line">{op.line}</span>
			<RiskMark risk={op.risk} />
		</li>
	);
}

function IndexGroup({ g, open }: { g: Group; open: boolean }) {
	return (
		<details
			className="ig-ix-group"
			id={`ops-${g.resource}`}
			data-group
			data-open={open ? 'true' : 'false'}
			open={open}
		>
			<summary>
				<span className="ig-ix-name">{g.label}</span>
				<code translate="no">{g.resource}.*</code>
				<span className="ig-ix-count">
					<span data-hits />
					{fmt(g.ops.length)}
				</span>
			</summary>
			<ul>
				{g.ops.map((op) => (
					<OpRow key={op.path} op={op} />
				))}
			</ul>
		</details>
	);
}

export function IntegrationPage({ d }: { d: IgData }) {
	const app = d.name;
	const prompt = `Set me up with Corsair and connect ${app}: corsair.dev/skill.md`;
	const schedule = d.groups.slice(0, SCHEDULE_ROWS);
	const rest = d.groups.slice(SCHEDULE_ROWS);
	const openAll = d.counts.api <= OPEN_ALL_UNDER;
	const clients = CLIENT_ORDER.map((c) => CLIENTS[c]).filter(Boolean);
	const fill = (s: string, client: string) =>
		s.replaceAll('{App}', app).replaceAll('{Client}', client);
	const linkHref = (href: string) =>
		href === 'connect-app'
			? hubMcpConnectUrl(d.id)
			: href === 'chatgpt-listing'
				? CHATGPT_LISTING_URL
				: href;
	const EVENTS_SHOWN = 18;
	const WAITS_SHOWN = 12;

	return (
		<div className="bp ig">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: jsonLdString(integrationJsonLd(d)) }}
			/>
			<BpHeader />
			<main className="bp-set ig-set">
				{/* ── I-001 the elevation: what it is, the action, the bay ── */}
				<section
					id="i-001"
					className="bp-sheet ig-hero"
					aria-labelledby="ig-h1"
				>
					<nav className="ig-crumbs" aria-label="Breadcrumb">
						<ol>
							<li>
								<Link href="/">Home</Link>
							</li>
							<li>
								<Link href="/integrations">Integrations</Link>
							</li>
							<li aria-current="page">{app}</li>
						</ol>
					</nav>
					<div className="ig-hero-grid">
						<div className="ig-hero-copy">
							<h1 id="ig-h1">
								<span className="ig-h1-app">
									<AppIcon id={d.id} size={30} />
									<span translate="no">{d.mcpName}</span>
								</span>{' '}
								<span className="ig-h1-for">
									for Claude, ChatGPT, Cursor and Codex
								</span>
							</h1>
							<p className="ig-lede">{d.lede}</p>
							<div className="ig-actions">
								<Link href={CLAIM_HREF} className="bp-cta">
									Connect {app}
								</Link>
								<CopyText text={prompt} label="the setup prompt" />
							</div>
						</div>
						<BayDrawing
							id={d.id}
							name={app}
							ops={d.counts.api}
							events={d.counts.webhooks}
							tables={d.counts.db}
						/>
					</div>
					<dl className="ig-spec">
						<div>
							<dt>Operations</dt>
							<dd className="ig-num">{fmt(d.counts.api)}</dd>
						</div>
						<div>
							<dt>Webhooks</dt>
							<dd className="ig-num">{fmt(d.counts.webhooks)}</dd>
						</div>
						<div>
							<dt>Searchable tables</dt>
							<dd className="ig-num">{fmt(d.counts.db)}</dd>
						</div>
						<div>
							<dt>Auth</dt>
							<dd>{d.authLabel}</dd>
						</div>
						<div>
							<dt>Category</dt>
							<dd>{d.category?.label ?? 'Other'}</dd>
						</div>
					</dl>
					<Strip
						app={app}
						title="Elevation"
						scale={`1 bay : ${fmt(d.counts.api)} operations`}
						number="I-001"
					/>
				</section>

				{/* ── I-101 what it can do: a schedule of groups ── */}
				<section id="i-101" className="bp-sheet" aria-labelledby="ig-can">
					<Head id="ig-can" title={`What your agent can do in ${app}`}>
						The whole {app} API, grouped the way {app} is:{' '}
						{fmt(d.groups.length)} groups, {fmt(d.counts.api)} operations. Most
						run when asked; the few that can’t be undone wait for you.
					</Head>
					<RiskBar d={d} />
					<table className="ig-sched">
						<caption className="ig-sr">
							{app} operation groups, with counts and examples
						</caption>
						<thead>
							<tr>
								<th scope="col">Group</th>
								<th scope="col" className="ig-c-n">
									Ops
								</th>
								<th scope="col">What your agent can do</th>
								<th scope="col" className="ig-c-risk">
									Read · write · can’t undo
								</th>
							</tr>
						</thead>
						<tbody>
							{schedule.map((g) => (
								<tr key={g.resource}>
									<th scope="row">
										<a href={`#ops-${g.resource}`}>{g.label}</a>
									</th>
									<td className="ig-c-n">{fmt(g.ops.length)}</td>
									<td>
										<ul className="ig-ex">
											{g.examples.map((o) => (
												<li key={o.path}>{o.label}</li>
											))}
										</ul>
									</td>
									<td className="ig-c-risk">
										<span>{g.risk.read}</span>
										<span>{g.risk.write}</span>
										<span data-risk="destructive">{g.risk.destructive}</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
					{rest.length > 0 ? (
						<p className="ig-more-groups">
							<span>
								{fmt(rest.length)} more groups, every operation in the index
								below:
							</span>{' '}
							{rest.map((g, i) => (
								<span key={g.resource}>
									<a href={`#ops-${g.resource}`}>{g.label}</a>{' '}
									<span className="ig-num">{g.ops.length}</span>
									{i < rest.length - 1 ? ' · ' : ''}
								</span>
							))}
						</p>
					) : null}
					<Strip
						app={app}
						title="Schedule of operations"
						scale={`${fmt(d.groups.length)} groups`}
						number="I-101"
					/>
				</section>

				{/* ── I-102 try asking: requests and the calls they make ── */}
				<section id="i-102" className="bp-sheet" aria-labelledby="ig-ask">
					<Head id="ig-ask" title="Try asking">
						{d.asks.length} requests and the {app} calls each one makes. Under
						Cautious, the default, only what the red pen marks waits for your
						OK.
					</Head>
					<ol className="ig-asks">
						{d.asks.map((a) => (
							<li key={a.ask} className="ig-ask">
								<p className="ig-ask-q">{a.ask}</p>
								<ol className="ig-calls">
									{a.calls.map((c) => {
										const row = (
											<span className="ig-call-row">
												<code translate="no">
													<span>{d.id}.</span>
													{c.path}
												</code>
												<span className="ig-call-label">{c.label}</span>
												<span className="ig-call-v">
													{c.risk === 'destructive' ? 'Asks you' : 'Runs'}
												</span>
											</span>
										);
										return (
											<li key={c.path} data-risk={c.risk}>
												{c.risk === 'destructive' ? (
													<RevisionCloud label="Waits for your OK">
														{row}
													</RevisionCloud>
												) : (
													row
												)}
											</li>
										);
									})}
								</ol>
							</li>
						))}
					</ol>
					<Strip
						app={app}
						title="Details"
						scale={`${d.asks.length} requests`}
						number="I-102"
					/>
				</section>

				{/* ── I-201 connect: per-client steps ── */}
				<section id="i-201" className="bp-sheet" aria-labelledby="ig-connect">
					<Head
						id="ig-connect"
						title={`Connect ${app} to your agent`}
						aside={
							<div className="ig-url">
								<span className="bp-tag">MCP URL, every client</span>
								<CopyText text={MCP_URL} label="the MCP URL" />
								<p>
									Connect {app} once; Claude, ChatGPT, Cursor, Codex and Claude
									Code all reach it through this address.{' '}
									<a href={MCP_DOCS_URL}>Setup for every client</a>
								</p>
							</div>
						}
					>
						Three steps in each client. You sign in to Corsair once; {app} stays
						connected for every agent you add.
					</Head>
					<ConnectTabs
						names={clients.map((c) => c.name)}
						panels={clients.map((c) => (
							<div key={c.name} className="ig-steps-wrap">
								<ol className="ig-steps">
									{c.steps.map((s, i) => (
										<li key={s.h}>
											<span className="ig-bubble" aria-hidden>
												{i + 1}
											</span>
											<div>
												<h3>{fill(s.h, c.name)}</h3>
												<p>
													<StepText html={fill(s.p, c.name)} />
												</p>
												{s.cmd ? (
													<CopyText
														className="ig-cmd"
														text={s.cmd}
														label={`the ${c.name} command`}
													/>
												) : null}
												{s.link ? (
													<a
														className="ig-outline"
														href={linkHref(s.link.href)}
														target="_blank"
														rel="noopener noreferrer"
													>
														{fill(s.link.label, c.name)}
													</a>
												) : null}
											</div>
										</li>
									))}
								</ol>
								{c.note ? (
									<p className="ig-note">
										<StepText html={fill(c.note, c.name)} />
									</p>
								) : null}
							</div>
						))}
					/>
					<Strip
						app={app}
						title="Connection"
						scale={`${clients.length} clients : 1 URL`}
						number="I-201"
					/>
				</section>

				{/* ── I-301 the full index ── */}
				<section id="i-301" className="bp-sheet" aria-labelledby="ig-index">
					<Head id="ig-index" title={`Every ${app} operation`}>
						All {fmt(d.counts.api)}, by group, with what each does and whether
						it runs or asks you first under Cautious.
					</Head>
					<OpFilter
						target="ig-ix"
						counts={{
							all: d.counts.api,
							read: d.risk.read,
							write: d.risk.write,
							destructive: d.risk.destructive,
						}}
					/>
					<div id="ig-ix" className="ig-ix">
						{d.groups.map((g, i) => (
							<IndexGroup key={g.resource} g={g} open={openAll || i < 3} />
						))}
					</div>
					<Strip
						app={app}
						title="Index of operations"
						scale={`${fmt(d.counts.api)} operations`}
						number="I-301"
					/>
				</section>

				{/* ── I-302 events ── */}
				{d.events.length > 0 ? (
					<section id="i-302" className="bp-sheet" aria-labelledby="ig-events">
						<Head id="ig-events" title={`${app} events`}>
							What Corsair hears from {app}: {fmt(d.events.length)} kinds of
							event, each one able to start a workflow.
						</Head>
						<ul className="ig-events">
							{d.events.slice(0, EVENTS_SHOWN).map((e) => (
								<li key={e.path}>
									<span>{e.label}</span>
									<code translate="no">{e.path}</code>
								</li>
							))}
						</ul>
						{d.events.length > EVENTS_SHOWN ? (
							<details className="ig-rest">
								<summary>All {fmt(d.events.length)} events</summary>
								<ul className="ig-events">
									{d.events.slice(EVENTS_SHOWN).map((e) => (
										<li key={e.path}>
											<span>{e.label}</span>
											<code translate="no">{e.path}</code>
										</li>
									))}
								</ul>
							</details>
						) : null}
						<Strip
							app={app}
							title="Events"
							scale={`${fmt(d.events.length)} events`}
							number="I-302"
						/>
					</section>
				) : null}

				{/* ── I-401 keys and approvals ── */}
				<section id="i-401" className="bp-sheet" aria-labelledby="ig-keys">
					<Head id="ig-keys" title="Keys and approvals">
						Corsair holds the {app} credential and makes every call. Your agent
						asks; Corsair decides what runs.
					</Head>
					<div className="ig-keys">
						<div className="ig-keys-who">
							<h3>Who holds the {app} key</h3>
							<p>{integrationAuthSummary(app, d.authTypes)}</p>
							<dl className="ig-auth">
								{d.authTypes.map((t) => (
									<div key={t}>
										<dt>
											{t === 'oauth_2'
												? 'OAuth'
												: t === 'api_key'
													? 'API key'
													: t.replace(/_/g, ' ')}
										</dt>
										<dd>
											{t === 'oauth_2'
												? `Sign in to ${app} from Corsair; no key to copy.`
												: t === 'api_key'
													? `Paste a ${app} key once in Corsair.`
													: `Add it once in Corsair.`}
										</dd>
									</div>
								))}
								<div>
									<dt>Your agent</dt>
									<dd>Never sees either. It holds one Corsair sign-in.</dd>
								</div>
							</dl>
						</div>
						<div className="ig-keys-modes">
							<h3>What runs, what asks</h3>
							<table className="ig-modes">
								<caption className="ig-sr">
									Approval modes and what each does with {app} operations
								</caption>
								<thead>
									<tr>
										<th scope="col">Mode</th>
										<th scope="col">
											Reads <span className="ig-num">{fmt(d.risk.read)}</span>
										</th>
										<th scope="col">
											Writes <span className="ig-num">{fmt(d.risk.write)}</span>
										</th>
										<th scope="col">
											Can’t undo{' '}
											<span className="ig-num">{fmt(d.risk.destructive)}</span>
										</th>
									</tr>
								</thead>
								<tbody>
									{(
										[
											['Read', 'Runs', 'Refused', 'Refused'],
											['Strict', 'Runs', 'Asks', 'Refused'],
											['Cautious', 'Runs', 'Runs', 'Asks'],
											['Open', 'Runs', 'Runs', 'Runs'],
										] as const
									).map(([mode, ...cells]) => (
										<tr
											key={mode}
											data-default={mode === 'Cautious' || undefined}
										>
											<th scope="row">
												{mode}
												{mode === 'Cautious' ? (
													<span className="ig-default">default</span>
												) : null}
											</th>
											{cells.map((v, i) => (
												<td
													key={i}
													data-v={v}
													data-pen={
														mode === 'Cautious' && v === 'Asks'
															? true
															: undefined
													}
												>
													{v}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
					{d.waits.length > 0 ? (
						<div className="ig-waits">
							<h3>
								<span className="ig-pen-word">
									{fmt(d.waits.length)} {app} actions wait for your OK
								</span>{' '}
								by default
							</h3>
							<ul className="ig-wait-list">
								{d.waits.slice(0, WAITS_SHOWN).map((w) => (
									<li key={w.path}>
										<span>{w.label}</span>
										<code translate="no">{w.path}</code>
									</li>
								))}
							</ul>
							{d.waits.length > WAITS_SHOWN ? (
								<details className="ig-rest">
									<summary>All {fmt(d.waits.length)}</summary>
									<ul className="ig-wait-list">
										{d.waits.slice(WAITS_SHOWN).map((w) => (
											<li key={w.path}>
												<span>{w.label}</span>
												<code translate="no">{w.path}</code>
											</li>
										))}
									</ul>
								</details>
							) : null}
						</div>
					) : null}
					<Strip
						app={app}
						title="Keys and approvals"
						scale={`${fmt(d.waits.length)} wait for you`}
						number="I-401"
					/>
				</section>

				{/* ── FAQ ── */}
				<section id="i-faq" className="ig-faq-sheet" aria-labelledby="ig-faq">
					<Head id="ig-faq" title={`Questions about the ${d.mcpName}`} />
					<div className="ig-faq">
						{d.faqs.map((f, i) => (
							<details key={f.id} open={i < 2}>
								<summary>{f.question}</summary>
								<p>
									<Ticks text={f.answer} />
								</p>
							</details>
						))}
					</div>
				</section>

				{/* ── related ── */}
				{d.related.length > 0 ? (
					<section className="ig-related-sheet" aria-labelledby="ig-related">
						<Head
							id="ig-related"
							title={`More ${(d.category?.label ?? 'apps').toLowerCase()} apps`}
						/>
						<ul className="ig-related">
							{d.related.map((r) => (
								<li key={r.id}>
									<Link href={r.href}>
										<AppIcon id={r.id} />
										<span className="ig-related-name">{r.name}</span>
										<span className="ig-related-n">
											{fmt(r.count)} operations
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				) : null}

				{/* ── closing ── */}
				<section className="ig-close" aria-labelledby="ig-close">
					<h2 id="ig-close">Give your agent {app}.</h2>
					<p>
						Connect {app} once in Corsair. Every agent you use gets all{' '}
						{fmt(d.counts.api)} operations, and nothing it can’t undo happens
						without your OK.
					</p>
					<div className="ig-actions">
						<Link href={CLAIM_HREF} className="bp-cta">
							Connect {app}
						</Link>
						<CopyText text={prompt} label="the setup prompt" />
					</div>
				</section>
			</main>
			<IgFooter />
		</div>
	);
}
