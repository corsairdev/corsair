'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useId, useMemo, useState } from 'react';

import { IntegrationRiskChip } from '@/components/integrations/detail/integration-risk-chip';
import type { CapabilityCard } from '@/lib/integration-capabilities';
import {
	countActions,
	flattenCapabilityGroups,
	matchesCapabilityQuery,
} from '@/lib/integration-capabilities';
import type { IntegrationCapabilityGroup } from '@/lib/integration-page.types';
import { pluginDocsUrl } from '@/lib/site-links';
import { cn } from '@/lib/utils';

// Enough to show what the app can do without a wall of cards; the rest stay in
// the page (hidden) so search engines and Ctrl+F still find them.
const COLLAPSED_COUNT = 12;

type Kind = 'tools' | 'triggers';

function ToolCard({ card }: { card: CapabilityCard }) {
	return (
		<div className="flex w-full min-w-0 flex-col rounded-md border border-foreground/10 bg-card px-4 py-3.5">
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
				<span className="min-w-0 text-[14px] font-medium leading-snug text-foreground">
					{card.label}
				</span>
				{card.riskLevel ? (
					<IntegrationRiskChip riskLevel={card.riskLevel} />
				) : null}
			</div>
			{card.description ? (
				<p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
					{card.description}
				</p>
			) : null}
			<p className="mt-auto pt-2 font-[family-name:var(--font-code)] text-[11px] text-foreground/40 [overflow-wrap:anywhere]">
				{card.id}
			</p>
		</div>
	);
}

export function IntegrationToolsSection({
	pluginId,
	displayName,
	operations,
	toolTotal,
	triggers,
}: {
	pluginId: string;
	displayName: string;
	/** May be the first part of the list: see toolTotal. */
	operations: IntegrationCapabilityGroup[];
	toolTotal: number;
	triggers: IntegrationCapabilityGroup[];
}) {
	const searchId = useId();
	const [kind, setKind] = useState<Kind>('tools');
	const [resource, setResource] = useState('all');
	const [query, setQuery] = useState('');
	const [expanded, setExpanded] = useState(false);

	const groups = kind === 'tools' ? operations : triggers;
	const cards = useMemo(
		() => flattenCapabilityGroups(groups, kind),
		[groups, kind],
	);
	const toolsShown = countActions(operations);
	const triggerCount = countActions(triggers);

	const visible = cards.filter(
		(card) =>
			(resource === 'all' || card.resource === resource) &&
			matchesCapabilityQuery(card, query),
	);
	const filtering = resource !== 'all' || query.trim() !== '';
	const collapsed = !expanded && !filtering && visible.length > COLLAPSED_COUNT;
	const noun = kind === 'tools' ? 'tools' : 'triggers';

	const switchKind = (next: Kind) => {
		setKind(next);
		setResource('all');
		setExpanded(false);
	};

	if (toolTotal === 0 && triggerCount === 0) return null;

	return (
		<section id="tools" className="scroll-mt-24 pt-8 pb-6 md:pt-10">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<h2 className="font-[family-name:var(--font-sign)] text-[clamp(1.5rem,3vw,2rem)] tracking-[0.02em] text-foreground">
					{displayName} tools and triggers
				</h2>
				<p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
					Tools are what your agent can do in {displayName} through
					Corsair&apos;s MCP server. Triggers are the {displayName} events a
					routine can start from.
				</p>

				<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div
						role="tablist"
						aria-label={`${displayName} tools or triggers`}
						className="inline-flex w-fit rounded-md border border-foreground/10 bg-card p-1"
					>
						{(
							[
								['tools', 'Tools', toolTotal],
								['triggers', 'Triggers', triggerCount],
							] as const
						).map(([value, label, count]) => (
							<button
								key={value}
								type="button"
								role="tab"
								aria-selected={kind === value}
								disabled={count === 0}
								onClick={() => switchKind(value)}
								className={cn(
									'rounded px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40',
									kind === value
										? 'bg-foreground text-background'
										: 'text-muted-foreground hover:text-foreground',
								)}
							>
								{label}{' '}
								<span
									className={cn(
										'font-[family-name:var(--font-code)] text-[11px]',
										kind === value
											? 'text-primary-foreground/70'
											: 'text-foreground/40',
									)}
								>
									{count}
								</span>
							</button>
						))}
					</div>

					<label
						htmlFor={searchId}
						className="flex w-full items-center gap-2 rounded-md border border-foreground/10 bg-card px-3 py-2 focus-within:border-primary/50 sm:w-72"
					>
						<MagnifyingGlass
							size={16}
							className="shrink-0 text-foreground/40"
							aria-hidden
						/>
						<span className="sr-only">
							Search {displayName} {noun}
						</span>
						<input
							id={searchId}
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder={`Search ${displayName} ${noun}`}
							className="w-full min-w-0 bg-transparent text-[14px] text-foreground outline-none placeholder:text-foreground/40"
						/>
					</label>
				</div>

				{groups.length > 1 ? (
					<div
						className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
						aria-label={`Filter ${noun} by area`}
					>
						{[
							{ resource: 'all', resourceLabel: 'All', size: cards.length },
							...groups.map((group) => ({
								resource: group.resource,
								resourceLabel: group.resourceLabel,
								size: group.actions.length,
							})),
						].map((chip) => (
							<button
								key={chip.resource}
								type="button"
								aria-pressed={resource === chip.resource}
								onClick={() => setResource(chip.resource)}
								className={cn(
									'shrink-0 rounded-full border px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
									resource === chip.resource
										? 'border-foreground bg-foreground text-background'
										: 'border-foreground/10 bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground',
								)}
							>
								{chip.resourceLabel}{' '}
								<span className="opacity-60">{chip.size}</span>
							</button>
						))}
					</div>
				) : null}

				{visible.length === 0 ? (
					<p className="mt-5 rounded-md border border-dashed border-foreground/15 bg-card px-6 py-8 text-center text-sm text-muted-foreground">
						No {displayName} {noun} match &ldquo;{query}&rdquo;.
					</p>
				) : (
					// Grouped by area: catalog names are verbs ("Post", "List"), so
					// the heading says what they act on.
					<div className="mt-5 space-y-6">
						{groups.map((group) => {
							const groupCards = visible.filter(
								(card) => card.resource === group.resource,
							);
							if (groupCards.length === 0) return null;
							const firstIndex = visible.indexOf(groupCards[0]);
							return (
								<div
									key={group.resource}
									className={cn(
										collapsed && firstIndex >= COLLAPSED_COUNT && 'hidden',
									)}
								>
									<h3 className="mb-2.5 text-[13px] font-medium text-muted-foreground">
										{group.resourceLabel}
									</h3>
									<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
										{groupCards.map((card) => (
											<li
												key={`${card.resource}:${card.id}`}
												className={cn(
													'flex',
													collapsed &&
														visible.indexOf(card) >= COLLAPSED_COUNT &&
														'hidden',
												)}
											>
												<ToolCard card={card} />
											</li>
										))}
									</ul>
								</div>
							);
						})}
					</div>
				)}

				{collapsed ? (
					<div className="mt-4 flex justify-center">
						<button
							type="button"
							onClick={() => setExpanded(true)}
							className="rounded-md border border-foreground/15 bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
						>
							Show all {visible.length} {noun}
						</button>
					</div>
				) : null}

				<p className="mt-5 text-[13px] leading-relaxed text-muted-foreground">
					{toolsShown < toolTotal
						? `This page lists ${toolsShown} of ${displayName}'s ${toolTotal} tools. `
						: null}
					<a
						href={pluginDocsUrl(pluginId)}
						className="font-medium text-[#4a38f5] no-underline hover:underline"
					>
						{displayName} SDK docs
					</a>
				</p>
			</div>
		</section>
	);
}
