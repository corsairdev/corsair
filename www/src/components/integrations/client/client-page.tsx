import Link from 'next/link';
import type { ReactNode } from 'react';

import { IntegrationRiskChip } from '@/components/integrations/detail/integration-risk-chip';
import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { CopyableCodeSnippet } from '@/components/landing/copyable-code-snippet';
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
import { CHATGPT_LISTING_URL, hubMcpConnectUrl } from '@/lib/site-links';

// The page text holds a little HTML (<b>, <code>, <a>) written and checked
// with the data; it is ours, not user input.
// When the official options were last read, for apps without a comparison.
const OPTIONS_CHECKED = '15 Dec 2026';

const html = (text: string) => ({ __html: text });
const plain = (text: string) =>
	text.replaceAll('<code>', '').replaceAll('</code>', '');

function setupHref(href: string, appId: string) {
	if (href === 'connect-app') return hubMcpConnectUrl(appId);
	if (href === 'chatgpt-listing') return CHATGPT_LISTING_URL;
	return href;
}

const RICH =
	'[&_a]:font-medium [&_a]:text-primary [&_a]:no-underline hover:[&_a]:underline [&_b]:font-medium [&_b]:text-foreground [&_code]:font-[family-name:var(--font-code)] [&_code]:text-[0.9em] [&_code]:text-foreground';
const H2 =
	'font-[family-name:var(--font-sign)] text-[clamp(1.5rem,3vw,2rem)] tracking-[0.02em] text-foreground';
const LABEL =
	'mb-2 font-[family-name:var(--font-code)] text-[11px] uppercase tracking-[0.08em] text-foreground/40';
const LINK = 'font-medium text-primary no-underline hover:underline';

const RANK: Record<IntegrationRiskLevel, number> = {
	read: 0,
	write: 1,
	destructive: 2,
};
const SIGNAL: Record<IntegrationRiskLevel, string> = {
	read: 'runs in every mode',
	write: 'runs in Cautious, asks first in Strict',
	destructive: 'asks first in Cautious, refused in Strict and Read',
};
type Outcome = 'no' | 'ask' | 'go';
const MODES: Record<'write' | 'destructive', [string, Outcome][]> = {
	write: [
		['Read', 'no'],
		['Cautious', 'go'],
		['Strict', 'ask'],
		['Open', 'go'],
	],
	destructive: [
		['Read', 'no'],
		['Cautious', 'ask'],
		['Strict', 'no'],
		['Open', 'go'],
	],
};
const OUTCOME: Record<Outcome, { text: string; className: string }> = {
	no: { text: 'Refused', className: 'text-foreground/40' },
	ask: { text: 'Asks you first', className: 'text-primary' },
	go: { text: 'Runs at once', className: 'text-foreground' },
};

function Section({
	id,
	label,
	title,
	children,
}: {
	id?: string;
	label: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-24 py-8 md:py-10">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<p className={LABEL}>{label}</p>
				<h2 className={H2}>{title}</h2>
				{children}
			</div>
		</section>
	);
}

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
		<ol className="mt-6 space-y-7">
			{client.steps.map((step, i) => (
				<li
					key={step.h}
					className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3"
				>
					<span className="mt-0.5 flex size-7 items-center justify-center rounded-full border border-border bg-card font-[family-name:var(--font-code)] text-xs text-muted-foreground">
						{i + 1}
					</span>
					<div className="min-w-0">
						<h3 className="text-base font-medium text-foreground">
							{fill(step.h)}
						</h3>
						<p
							className={`mt-1.5 text-[15px] leading-relaxed text-muted-foreground ${RICH}`}
							dangerouslySetInnerHTML={html(fill(step.p))}
						/>
						{step.link ? (
							<p className="mt-2 text-[15px]">
								<a
									href={setupHref(step.link.href, app.id)}
									className={LINK}
									target={
										step.link.href === 'connect-app' ? '_blank' : undefined
									}
									rel="noopener noreferrer"
								>
									{fill(step.link.label)}
								</a>
							</p>
						) : null}
						{step.cmd ? (
							<CopyableCodeSnippet code={fill(step.cmd)} className="mt-2" />
						) : null}
					</div>
				</li>
			))}
		</ol>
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

	return (
		<main className="pb-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(
						JSON.stringify(jsonLd(app, client, clientId, faqs)),
					),
				}}
			/>

			<section className="pb-6 pt-8 md:pt-10">
				<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
					<nav
						aria-label="Breadcrumb"
						className="mb-8 flex flex-wrap items-center gap-1.5 font-[family-name:var(--font-code)] text-[11px] text-foreground/40"
					>
						<Link
							href="/integrations"
							className="text-foreground/40 no-underline hover:text-foreground"
						>
							← All integrations
						</Link>
						<span aria-hidden>/</span>
						<Link
							href={`/integrations/${app.id}`}
							className="text-foreground/40 no-underline hover:text-foreground"
						>
							{N}
						</Link>
						<span aria-hidden>/</span>
						<span>{C}</span>
					</nav>
					<div className="flex items-start gap-4">
						<IntegrationLogo id={app.id} displayName={N} size={48} />
						<div className="min-w-0">
							<h1 className="font-[family-name:var(--font-sign)] text-[clamp(1.75rem,4vw,2.5rem)] leading-tight tracking-[0.02em] text-foreground">
								{N} MCP in {C}
							</h1>
							<p
								className={`mt-3 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground ${RICH}`}
								dangerouslySetInnerHTML={html(pair.hero)}
							/>
							<p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-[family-name:var(--font-code)] text-[12px] text-foreground/50">
								<span>
									{app.stats.total} {N} tools
								</span>
								<span>{app.stats.read} read</span>
								<span>{app.stats.write} write</span>
								<span>{app.stats.destructive} destructive</span>
							</p>
							<div className="mt-5 flex flex-wrap items-center gap-3">
								<a
									href={client.cta.href}
									className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background no-underline hover:bg-foreground/85"
								>
									{fill(client.cta.label)}
								</a>
								<span className="text-xs text-foreground/40">
									{client.checkedShort}
								</span>
							</div>
						</div>
					</div>
				</div>
			</section>

			<Section id="setup" label="Setup" title={fill(client.setupH2)}>
				<p
					className={`mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground ${RICH}`}
					dangerouslySetInnerHTML={html(fill(client.sub))}
				/>
				<ClientSetupSteps app={app} client={client} />
				{client.note ? (
					<p
						className={`mt-6 text-sm leading-relaxed text-muted-foreground ${RICH}`}
						dangerouslySetInnerHTML={html(fill(client.note))}
					/>
				) : null}
				<div className="mt-6 rounded-md border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
					<p className="font-medium text-foreground">{app.signin.label}</p>
					<p
						className={`mt-1 ${RICH}`}
						dangerouslySetInnerHTML={html(app.signin.text)}
					/>
					{app.signin.warn ? (
						<p
							className={`mt-2 text-foreground ${RICH}`}
							dangerouslySetInnerHTML={html(app.signin.warn)}
						/>
					) : null}
				</div>
				<p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
					{client.guidelinks.map((g) => (
						<a key={g.href} href={g.href} className={LINK}>
							{fill(g.label)}
						</a>
					))}
				</p>
			</Section>

			<Section label="Approval" title={`What ${C} may do on its own`}>
				<p
					className={`mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground ${RICH}`}
					dangerouslySetInnerHTML={html(fill(client.approvalSub))}
				/>
				{(['write', 'destructive'] as const).map((kind) => {
					const action = app.approval[kind];
					if (!action) return null;
					return (
						<div key={kind} className="mt-5">
							<p className="text-sm text-muted-foreground">
								{action.label} (
								<code className="font-[family-name:var(--font-code)] text-[0.9em]">
									{action.op}
								</code>
								, {kind === 'write' ? 'a write' : 'destructive'})
							</p>
							<div className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4">
								{MODES[kind].map(([mode, outcome]) => (
									<div key={mode} className="bg-card px-3 py-2.5">
										<p className="text-sm font-medium text-foreground">
											{mode}
											{mode === 'Cautious' ? (
												<span className="ml-1 text-xs font-normal text-foreground/40">
													default
												</span>
											) : null}
										</p>
										<p className={`text-sm ${OUTCOME[outcome].className}`}>
											{OUTCOME[outcome].text}
										</p>
									</div>
								))}
							</div>
						</div>
					);
				})}
				<p
					className={`mt-5 text-sm leading-relaxed text-muted-foreground ${RICH}`}
					dangerouslySetInnerHTML={html(
						`${pair.approvalNote} ${fill(client.approvalHow)}`,
					)}
				/>
			</Section>

			<Section label="Use it" title={`Three things to ask ${C}`}>
				<div className="mt-6 grid gap-4 md:grid-cols-3">
					{pair.prompts.map((prompt) => {
						const risk = prompt.uses
							.map((op) => app.tools[op].risk)
							.reduce<IntegrationRiskLevel>(
								(max, r) => (RANK[r] > RANK[max] ? r : max),
								'read',
							);
						return (
							<div
								key={prompt.q}
								className="flex flex-col rounded-md border border-border bg-card p-4"
							>
								<p className="text-[15px] font-medium leading-snug text-foreground">
									“{plain(prompt.q)}”
								</p>
								<p
									className={`mt-2 flex-1 text-sm leading-relaxed text-muted-foreground ${RICH}`}
									dangerouslySetInnerHTML={html(prompt.p)}
								/>
								<p className="mt-3 flex items-center gap-2 text-xs text-foreground/50">
									<IntegrationRiskChip riskLevel={risk} />
									{SIGNAL[risk]}
								</p>
							</div>
						);
					})}
				</div>
				<p className="mt-3 text-xs text-foreground/40">
					Example names are made up.
				</p>
			</Section>

			<Section
				label="Choose"
				title={compare ? compare.h2 : `Other ways to add ${N}`}
			>
				{compare ? (
					<div className="mt-6 overflow-x-auto">
						<table className="w-full min-w-[560px] border-collapse text-left text-sm">
							<thead>
								<tr className="border-b border-border text-foreground">
									<th className="py-2 pr-4 font-medium" />
									{compare.cols.map((col) => (
										<th
											key={col}
											className="py-2 pr-4 font-medium"
											dangerouslySetInnerHTML={html(col)}
										/>
									))}
									<th className="py-2 font-medium">Corsair</th>
								</tr>
							</thead>
							<tbody className="text-muted-foreground">
								{compare.rows.map((row) => (
									<tr key={row.k} className="border-b border-border/60">
										<td
											className={`py-2.5 pr-4 align-top font-medium text-foreground ${RICH}`}
											dangerouslySetInnerHTML={html(row.k)}
										/>
										{row.cells.map((cell, i) => (
											<td
												key={i}
												className={`py-2.5 pr-4 align-top ${RICH}`}
												dangerouslySetInnerHTML={html(cell)}
											/>
										))}
									</tr>
								))}
								{pair.choose.inclient ? (
									<tr className="border-b border-border/60">
										<td className="py-2.5 pr-4 align-top font-medium text-foreground">
											In {C}
										</td>
										{pair.choose.inclient.map((cell, i) => (
											<td
												key={i}
												className={`py-2.5 pr-4 align-top ${RICH}`}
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
						className={`mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground ${RICH}`}
						dangerouslySetInnerHTML={html(pair.choose.none)}
					/>
				) : null}
				{picks.length ? (
					<div className="mt-5 space-y-2">
						{picks.map((pick) => (
							<p
								key={pick.t}
								className={`rounded-md border px-4 py-3 text-sm leading-relaxed text-muted-foreground ${pick.us ? 'border-foreground/25 bg-card' : 'border-border'} ${RICH}`}
								dangerouslySetInnerHTML={html(pick.t)}
							/>
						))}
					</div>
				) : null}
				<p className="mt-4 text-xs text-foreground/40">
					{compare ? (
						<>
							Checked {compare.checked}:{' '}
							{compare.src.map((s, i) => (
								<span key={s.url}>
									{i ? ', ' : ''}
									<a href={s.url} className="text-foreground/50 underline">
										{s.label}
									</a>
								</span>
							))}
							.
						</>
					) : (
						(app.noneChecked ?? `Checked ${OPTIONS_CHECKED}.`)
					)}
				</p>
			</Section>

			<Section label="Tools" title={`${N} tools ${C} gets`}>
				<div className="mt-6 grid gap-3 sm:grid-cols-2">
					{toolIds(app, pair).map((op) => {
						const tool = app.tools[op];
						return (
							<div
								key={op}
								className="rounded-md border border-border bg-card px-4 py-3"
							>
								<p className="flex items-center gap-2 text-sm font-medium text-foreground">
									{tool.label} <IntegrationRiskChip riskLevel={tool.risk} />
								</p>
								<code className="font-[family-name:var(--font-code)] text-[12px] text-foreground/50">
									{op}
								</code>
								<p className="mt-1 text-sm text-muted-foreground">
									{tool.desc}
								</p>
							</div>
						);
					})}
				</div>
				<p className="mt-4 text-sm">
					<Link href={`/integrations/${app.id}`} className={LINK}>
						All {app.stats.total} {N} tools
					</Link>
				</p>
			</Section>

			<Section id="faq" label="Questions" title={`${N} in ${C}`}>
				<div className="mt-6 divide-y divide-border rounded-md border border-border bg-card">
					{faqs.map((f, i) => (
						<details key={f.q} open={i === 0} className="group px-4 py-4">
							<summary className="cursor-pointer text-[15px] font-medium text-foreground">
								{plain(f.q)}
							</summary>
							<p
								className={`mt-2 text-[15px] leading-relaxed text-muted-foreground ${RICH}`}
								dangerouslySetInnerHTML={html(f.a)}
							/>
						</details>
					))}
				</div>
			</Section>

			<section className="py-8">
				<div className="mx-auto max-w-[960px] space-y-2 px-4 text-sm sm:px-6 md:px-10">
					{otherClients.length ? (
						<p className="flex flex-wrap gap-x-4 gap-y-1">
							<span className="text-foreground/40">{N} in</span>
							{otherClients.map((c) => (
								<Link
									key={c}
									href={`/integrations/${app.id}/${c}`}
									className={LINK}
								>
									{clientName(c)}
								</Link>
							))}
						</p>
					) : null}
					<p className="flex flex-wrap gap-x-4 gap-y-1">
						<span className="text-foreground/40">{C} with</span>
						{otherAppsFor(app.id, clientId).map((other) => (
							<Link
								key={other.id}
								href={`/integrations/${other.id}/${clientId}`}
								className={LINK}
							>
								{other.name}
							</Link>
						))}
					</p>
					<p className="pt-4 text-xs text-foreground/40">
						{client.footerChecked} ·{' '}
						{compare ? 'Comparison' : 'Official options'} checked{' '}
						{compare ? compare.checked : OPTIONS_CHECKED}
					</p>
				</div>
			</section>
		</main>
	);
}
