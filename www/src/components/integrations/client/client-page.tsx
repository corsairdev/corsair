import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { CodeLine } from '@/components/site/reading/code-line';
import {
	AccessLevel,
	CrumbSeparator,
	FaqList,
	ReadingCrumbs,
	ReadingFrame,
	ReadingSection,
} from '@/components/site/reading/reading-frame';
import type { ReadingTocItem } from '@/components/site/reading/reading-toc';
import { CopyPromptButton } from '@/components/use-cases/copy-prompt-button';
import type {
	ClientPageApp,
	ClientPageClient,
	ClientPagePair,
} from '@/lib/client-pages';
import {
	CLIENT_IDS,
	clientName,
	fillApp,
	otherAppsFor,
} from '@/lib/client-pages';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { escapeJsonLd } from '@/lib/integration-seo';
import { STARTS_OPEN } from '@/lib/link-modes';
import { CHATGPT_LISTING_URL, hubMcpConnectUrl } from '@/lib/site-links';

// The page text holds a little HTML (<b>, <code>, <a>) written and checked
// with the data; it is ours, not user input.
// When the official options were last read, for apps without a comparison.
const OPTIONS_CHECKED = '15 Dec 2026';

const html = (text: string) => ({ __html: text });
const plain = (text: string) =>
	text.replaceAll('<code>', '').replaceAll('</code>', '');

/**
 * The ChatGPT page says "Clip recorded" for a clip the page doesn't show;
 * what it means is that the steps were run on that day.
 */
function checkedLabel(text: string) {
	return text.replace(/^Clip recorded/, 'Steps tested');
}

function setupHref(href: string, appId: string) {
	if (href === 'connect-app') return hubMcpConnectUrl(appId);
	if (href === 'chatgpt-listing') return CHATGPT_LISTING_URL;
	return href;
}

const RANK: Record<IntegrationRiskLevel, number> = {
	read: 0,
	write: 1,
	destructive: 2,
};
const SIGNAL: Record<IntegrationRiskLevel, string> = {
	read: 'runs in every mode',
	write: 'runs in Open and Cautious, asks first in Strict',
	destructive:
		'runs in Open, asks first in Cautious, refused in Strict and Read',
};
type Outcome = 'no' | 'ask' | 'go';
// Strictest first, so "asks you first" moves down the table in one direction.
const MODES: {
	mode: string;
	isDefault?: boolean;
	write: Outcome;
	destructive: Outcome;
}[] = [
	{ mode: 'Read', write: 'no', destructive: 'no' },
	{ mode: 'Strict', write: 'ask', destructive: 'no' },
	{ mode: 'Cautious', write: 'go', destructive: 'ask' },
	{ mode: 'Open', isDefault: true, write: 'go', destructive: 'go' },
];
const OUTCOME: Record<Outcome, { text: string; className: string }> = {
	no: { text: 'Refused', className: 'text-[var(--read-muted)]' },
	ask: {
		text: 'Asks you first',
		className: 'font-semibold text-[var(--read-ink)]',
	},
	go: { text: 'Runs at once', className: 'text-[var(--read-text)]' },
};

function toolIds(app: ClientPageApp, pair: ClientPagePair) {
	const ids: string[] = [];
	for (const prompt of pair.prompts)
		for (const op of prompt.uses) if (!ids.includes(op)) ids.push(op);
	for (const kind of ['write', 'destructive'] as const) {
		const op = app.approval[kind]?.op;
		if (op && !ids.includes(op)) ids.push(op);
	}
	return ids;
}

function jsonLd(
	app: ClientPageApp,
	client: ClientPageClient,
	clientId: string,
	faqs: { q: string; a: string }[],
) {
	const url = `https://corsair.dev/integrations/${app.id}`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Integrations',
						item: 'https://corsair.dev/integrations',
					},
					{ '@type': 'ListItem', position: 2, name: app.name, item: url },
					{
						'@type': 'ListItem',
						position: 3,
						name: client.name,
						item: `${url}/${clientId}`,
					},
				],
			},
			{
				'@type': 'FAQPage',
				mainEntity: faqs.map((f) => ({
					'@type': 'Question',
					name: plain(f.q),
					acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
				})),
			},
		],
	};
}

export function ClientSetupSteps({
	app,
	client,
}: {
	app: ClientPageApp;
	client: ClientPageClient;
}) {
	const fill = (text: string) => fillApp(text, app.name, client.name);
	return (
		<ol className="reading-steps">
			{client.steps.map((step) => (
				<li key={step.h} className="reading-step">
					<div>
						<h3 className="reading-h3">{fill(step.h)}</h3>
						<p
							className="reading-copy"
							dangerouslySetInnerHTML={html(fill(step.p))}
						/>
						{step.link ? (
							<div className="mt-4">
								<a
									href={setupHref(step.link.href, app.id)}
									target={
										step.link.href === 'connect-app' ? '_blank' : undefined
									}
									rel="noopener noreferrer"
									className="reading-button"
									data-variant="ink"
								>
									{fill(step.link.label)}
									<ArrowRight size={16} weight="bold" aria-hidden />
								</a>
							</div>
						) : null}
						{step.cmd ? <CodeLine code={fill(step.cmd)} /> : null}
					</div>
				</li>
			))}
		</ol>
	);
}

/** The prompt's riskiest tool decides what the agent may do with it. */
function promptRisk(app: ClientPageApp, uses: string[]) {
	return uses
		.map((op) => app.tools[op].risk)
		.reduce<IntegrationRiskLevel>(
			(max, r) => (RANK[r] > RANK[max] ? r : max),
			'read',
		);
}

export function ClientPage({
	app,
	client,
	clientId,
	pair,
}: {
	app: ClientPageApp;
	client: ClientPageClient;
	clientId: string;
	pair: ClientPagePair;
}) {
	const N = app.name;
	const C = client.name;
	const fill = (text: string) => fillApp(text, N, C);
	const faqs = [
		...pair.faq,
		...client.faq.map((f) => ({ q: fill(f.q), a: fill(f.a) })),
	];
	const compare = pair.compare ?? app.compare;
	const picks = pair.choose.picks ?? [];
	const otherClients = CLIENT_IDS.filter((c) => c !== clientId && app.pairs[c]);
	const kinds = (['write', 'destructive'] as const).filter(
		(kind) => app.approval[kind],
	);
	const tools = toolIds(app, pair);

	const toc: ReadingTocItem[] = [
		{ id: 'setup', label: 'Setup' },
		{ id: 'approval', label: 'Approval' },
		{ id: 'prompts', label: 'Prompts' },
		{ id: 'compare', label: compare ? 'Compare' : 'Other ways' },
		{ id: 'tools', label: 'Tools', count: tools.length },
		...(faqs.length ? [{ id: 'faq', label: 'FAQ' }] : []),
		{ id: 'related', label: 'Related' },
	];

	return (
		<main>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(
						JSON.stringify(jsonLd(app, client, clientId, faqs)),
					),
				}}
			/>
			<ReadingFrame
				toc={toc}
				head={
					<>
						<ReadingCrumbs>
							<Link href="/integrations">Integrations</Link>
							<CrumbSeparator />
							<Link href={`/integrations/${app.id}`}>{N}</Link>
							<CrumbSeparator />
							<span>{C}</span>
						</ReadingCrumbs>
						<div className="flex items-center gap-4">
							<IntegrationLogo
								id={app.id}
								displayName={N}
								size={48}
								className="shrink-0 rounded-md"
							/>
							<h1 className="reading-title">
								{N} MCP in {C}
							</h1>
						</div>
						<p
							className="reading-lede reading-rich"
							dangerouslySetInnerHTML={html(pair.hero)}
						/>
						{kinds.length ? (
							<p className="reading-note mt-3">
								{STARTS_OPEN} <a href="#approval">Choose when it asks</a>
							</p>
						) : null}
						<p className="reading-facts">
							<span>
								{app.stats.total} {N} tools
							</span>
							<span>{app.stats.read} read</span>
							<span>{app.stats.write} write</span>
							<span>{app.stats.destructive} destructive</span>
							<span>{checkedLabel(client.checkedShort)}</span>
						</p>
						<div className="reading-actions">
							<a
								href={client.cta.href}
								className="reading-button"
								data-variant="primary"
							>
								{/* One wording on every client page (the data says "Set up" for ChatGPT). */}
								Add {N} to {C}
								<ArrowRight size={16} weight="bold" aria-hidden />
							</a>
							<a
								href="#setup"
								className="reading-button"
								data-variant="outline"
							>
								Setup steps
							</a>
						</div>
					</>
				}
			>
				<ReadingSection
					id="setup"
					title={fill(client.setupH2)}
					intro={
						<span
							className="reading-rich"
							dangerouslySetInnerHTML={html(fill(client.sub))}
						/>
					}
				>
					<ClientSetupSteps app={app} client={client} />
					{client.note ? (
						<p
							className="reading-note mt-8"
							dangerouslySetInnerHTML={html(fill(client.note))}
						/>
					) : null}
					<div className="reading-plane mt-6 max-w-[62ch]">
						<p className="text-[15px] font-semibold text-[var(--read-ink)]">
							{app.signin.label}
						</p>
						<p
							className="reading-copy reading-rich mt-1.5 text-[15px]"
							dangerouslySetInnerHTML={html(app.signin.text)}
						/>
						{app.signin.warn ? (
							<p
								className="reading-copy reading-rich mt-2 text-[15px] text-[var(--read-ink)]"
								dangerouslySetInnerHTML={html(app.signin.warn)}
							/>
						) : null}
					</div>
					<p className="reading-note mt-5 flex flex-wrap gap-x-5 gap-y-1">
						{client.guidelinks.map((g) => (
							<a key={g.href} href={g.href}>
								{fill(g.label)}
							</a>
						))}
					</p>
				</ReadingSection>

				{/* The notes stand on their own and describe Cautious mode; the table
				    needs a write example. */}
				<ReadingSection
					id="approval"
					title={`What ${C} may do on its own`}
					intro={
						<span
							className="reading-rich"
							dangerouslySetInnerHTML={html(fill(client.approvalSub))}
						/>
					}
				>
					{kinds.length ? (
						<div className="reading-table-scroll mb-6">
							<table className="reading-table sm:min-w-[520px]">
								<thead>
									<tr>
										<th scope="col">Mode</th>
										{kinds.map((kind) => {
											const action = app.approval[kind];
											if (!action) return null;
											return (
												<th key={kind} scope="col">
													<span className="block">{action.label}</span>
													<span className="mt-1 flex items-center gap-3 font-normal">
														<code
															translate="no"
															className="font-[family-name:var(--font-code)] text-[13px]"
														>
															{action.op}
														</code>
														<AccessLevel level={kind} />
													</span>
												</th>
											);
										})}
									</tr>
								</thead>
								<tbody>
									{MODES.map((row) => (
										<tr key={row.mode}>
											<th scope="row">
												{row.mode}
												{row.isDefault ? (
													<span className="ml-2 text-[13px] font-normal text-[var(--read-muted)]">
														default
													</span>
												) : null}
											</th>
											{kinds.map((kind) => (
												<td key={kind} className={OUTCOME[row[kind]].className}>
													{OUTCOME[row[kind]].text}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : null}
					<p
						className="reading-copy reading-rich"
						dangerouslySetInnerHTML={html(
							`${app.approval.destructive ? '<b>In Cautious mode:</b> ' : ''}${pair.approvalNote} ${fill(client.approvalHow)}`,
						)}
					/>
				</ReadingSection>

				<ReadingSection id="prompts" title={`Three things to ask ${C}`}>
					<ol className="reading-rows">
						{pair.prompts.map((prompt) => {
							const risk = promptRisk(app, prompt.uses);
							return (
								<li
									key={prompt.q}
									className="grid gap-x-8 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto]"
								>
									<div className="min-w-0">
										<p className="max-w-[36rem] text-[17px] font-semibold leading-snug text-pretty text-[var(--read-ink)]">
											&ldquo;{plain(prompt.q)}&rdquo;
										</p>
										<p
											className="reading-copy reading-rich mt-2"
											dangerouslySetInnerHTML={html(prompt.p)}
										/>
										<p className="reading-note mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
											<AccessLevel level={risk} />
											<span>{SIGNAL[risk]}</span>
										</p>
									</div>
									<CopyPromptButton
										prompt={plain(prompt.q)}
										className="h-10 self-start border border-[var(--read-line)] bg-transparent text-foreground hover:border-foreground/45 hover:bg-transparent"
									/>
								</li>
							);
						})}
					</ol>
					<p className="reading-note mt-4">Example names are made up.</p>
				</ReadingSection>

				<ReadingSection
					id="compare"
					title={compare ? compare.h2 : `Other ways to add ${N}`}
				>
					{compare ? (
						<div className="reading-table-scroll">
							<table className="reading-table min-w-[600px]">
								<thead>
									<tr>
										<th scope="col">
											<span className="sr-only">Compared on</span>
										</th>
										{compare.cols.map((col) => (
											<th
												key={col}
												scope="col"
												className="reading-rich"
												dangerouslySetInnerHTML={html(col)}
											/>
										))}
										<th scope="col">Corsair</th>
									</tr>
								</thead>
								<tbody>
									{compare.rows.map((row) => (
										<tr key={row.k}>
											<th
												scope="row"
												className="reading-rich w-[7.5rem]"
												dangerouslySetInnerHTML={html(row.k)}
											/>
											{row.cells.map((cell, i) => (
												<td
													key={i}
													className="reading-rich"
													dangerouslySetInnerHTML={html(cell)}
												/>
											))}
										</tr>
									))}
									{pair.choose.inclient ? (
										<tr>
											<th scope="row">In {C}</th>
											{pair.choose.inclient.map((cell, i) => (
												<td
													key={i}
													className="reading-rich"
													dangerouslySetInnerHTML={html(cell)}
												/>
											))}
										</tr>
									) : null}
								</tbody>
							</table>
						</div>
					) : pair.choose.none ? (
						<p
							className="reading-copy reading-rich"
							dangerouslySetInnerHTML={html(pair.choose.none)}
						/>
					) : null}
					{picks.length ? (
						<ul className="mt-8 grid gap-4 sm:grid-cols-2">
							{picks.map((pick) => (
								<li
									key={pick.t}
									className={`reading-copy reading-rich border-t-2 pt-4 ${pick.us ? 'border-[var(--read-ink)]' : 'border-[var(--read-line)]'}`}
									dangerouslySetInnerHTML={html(pick.t)}
								/>
							))}
						</ul>
					) : null}
					<p className="reading-note mt-6">
						{compare ? (
							<>
								Checked {compare.checked}:{' '}
								{compare.src.map((s, i) => (
									<span key={s.url}>
										{i ? ', ' : ''}
										<a href={s.url}>{s.label}</a>
									</span>
								))}
								.
							</>
						) : (
							(app.noneChecked ?? `Checked ${OPTIONS_CHECKED}.`)
						)}
					</p>
				</ReadingSection>

				<ReadingSection id="tools" title={`${N} tools ${C} gets`}>
					<ul className="reading-rows">
						{tools.map((op) => {
							const tool = app.tools[op];
							return (
								<li
									key={op}
									className="grid gap-x-6 gap-y-1.5 py-3.5 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_6.5rem]"
								>
									<div className="min-w-0">
										<p className="text-[15px] font-semibold leading-snug text-[var(--read-ink)]">
											{tool.label}
										</p>
										<p
											translate="no"
											className="mt-0.5 font-[family-name:var(--font-code)] text-[13px] text-[var(--read-muted)]"
										>
											{op}
										</p>
									</div>
									<p className="self-start text-pretty text-[15px] leading-relaxed text-[var(--read-text)]">
										{tool.desc}
									</p>
									<div className="sm:pt-0.5 sm:text-right">
										<AccessLevel level={tool.risk} />
									</div>
								</li>
							);
						})}
					</ul>
					<p className="reading-copy mt-6">
						<Link href={`/integrations/${app.id}`}>
							All {app.stats.total} {N} tools
						</Link>
					</p>
				</ReadingSection>

				{faqs.length ? (
					<ReadingSection id="faq" title={`${N} in ${C} FAQ`}>
						<FaqList
							items={faqs.map((f) => ({
								id: f.q,
								question: plain(f.q),
								answer: (
									<p
										className="reading-rich"
										dangerouslySetInnerHTML={html(f.a)}
									/>
								),
							}))}
						/>
					</ReadingSection>
				) : null}

				<ReadingSection id="related" title="Related guides">
					<dl className="reading-related grid gap-y-5 text-[15px]">
						{otherClients.length ? (
							<div className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
								<dt className="text-[var(--read-muted)]">{N} in</dt>
								<dd className="flex flex-wrap gap-x-5 gap-y-1">
									{otherClients.map((c) => (
										<Link
											key={c}
											href={`/integrations/${app.id}/${c}`}
											className="reading-link"
										>
											{clientName(c)}
										</Link>
									))}
								</dd>
							</div>
						) : null}
						<div className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
							<dt className="text-[var(--read-muted)]">{C} with</dt>
							<dd className="flex flex-wrap gap-x-5 gap-y-1">
								{otherAppsFor(app.id, clientId).map((other) => (
									<Link
										key={other.id}
										href={`/integrations/${other.id}/${clientId}`}
										className="reading-link"
									>
										{other.name}
									</Link>
								))}
							</dd>
						</div>
					</dl>
				</ReadingSection>
			</ReadingFrame>
		</main>
	);
}
