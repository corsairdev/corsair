'use client';

import { CaretDown, MagnifyingGlass } from '@phosphor-icons/react';
import { useId, useMemo, useState } from 'react';

import {
	AccessLevel,
	ReadingSection,
} from '@/components/site/reading/reading-frame';
import type { CapabilityCard } from '@/lib/integration-capabilities';
import {
	countActions,
	flattenCapabilityGroups,
	matchesCapabilityQuery,
	toolDisplayLabel,
} from '@/lib/integration-capabilities';
import type { IntegrationCapabilityGroup } from '@/lib/integration-page.types';
import { pluginDocsUrl } from '@/lib/site-links';
import { cn } from '@/lib/utils';

// Enough rows to show what the app can do; the rest stay in the page (hidden)
// so search engines and Ctrl+F still find them.
const COLLAPSED_COUNT = 12;

type Kind = 'tools' | 'triggers';

/** Lets a long id wrap after a dot rather than in the middle of a word. */
function breakAtDots(id: string) {
	return id.split('.').map((part, index) => (
		<span key={index}>
			{index ? '.' : null}
			{index ? <wbr /> : null}
			{part}
		</span>
	));
}

/** One tool as a table row: name and id, what it does, what it may change. */
function ToolRow({
	card,
	hidden,
	label,
}: {
	card: CapabilityCard;
	hidden: boolean;
	label: string;
}) {
	return (
		<li
			className={cn(
				'grid gap-x-6 gap-y-1.5 py-3.5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_6.5rem]',
				hidden && 'hidden',
			)}
		>
			<div className="min-w-0">
				<p className="text-[15px] font-semibold leading-snug text-[var(--read-ink)] [overflow-wrap:anywhere]">
					{label}
				</p>
				<p
					translate="no"
					className="mt-0.5 font-[family-name:var(--font-code)] text-[13px] text-[var(--read-muted)]"
				>
					{breakAtDots(card.id)}
				</p>
			</div>
			<p className="line-clamp-2 self-start text-pretty text-[15px] leading-relaxed text-[var(--read-text)]">
				{card.description}
			</p>
			<div className="sm:pt-0.5 sm:text-right">
				{card.riskLevel ? <AccessLevel level={card.riskLevel} /> : null}
				{card.needs ? (
					<p className="mt-0.5 text-[13px] text-[var(--read-muted)]">
						{card.needs === 'sign_in' ? 'Needs sign-in' : 'Needs API key'}
					</p>
				) : null}
			</div>
		</li>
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
	const areaId = useId();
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
	const needs = operations.flatMap((group) =>
		group.actions.map((action) => action.needs),
	);
	const signIns = needs.filter((need) => need === 'sign_in').length;
	const triggerCount = countActions(triggers);

	const visible = cards.filter(
		(card) =>
			(resource === 'all' || card.resource === resource) &&
			matchesCapabilityQuery(
				card,
				query,
				kind === 'tools' ? toolDisplayLabel(card.label, displayName) : '',
			),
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
		<ReadingSection
			id="tools"
			title={
				triggerCount > 0
					? `${displayName} tools and triggers`
					: `${displayName} tools`
			}
			intro={
				<>
					Tools are what your agent can do in {displayName} through
					Corsair&apos;s MCP server.
					{signIns > 0
						? ` A ${displayName} sign-in runs ${signIns} of them${needs.includes('key') ? `, and your own ${displayName} API key runs the other ${toolTotal - signIns}` : ''}.`
						: null}
					{triggerCount > 0
						? ` Triggers are the ${displayName} events a routine can start from.`
						: null}
				</>
			}
		>
			{/* No triggers: no tabs, so nothing points at an empty list. */}
			{triggerCount > 0 ? (
				<div className="reading-tabs">
					<div role="tablist" aria-label={`${displayName} tools or triggers`}>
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
								className="disabled:cursor-not-allowed disabled:opacity-40"
							>
								{label}{' '}
								<span className="font-[family-name:var(--font-code)] text-[13px] font-normal text-[var(--read-muted)]">
									{count}
								</span>
							</button>
						))}
					</div>
				</div>
			) : null}

			<div className="mt-5 flex flex-col gap-3 sm:flex-row">
				<label
					htmlFor={searchId}
					className="flex h-11 w-full items-center sm:flex-1 gap-2.5 rounded-md border border-[var(--read-line)] px-3.5 transition-colors focus-within:border-[var(--read-ink)]"
				>
					<MagnifyingGlass
						size={16}
						className="shrink-0 text-[var(--read-muted)]"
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
						className="w-full min-w-0 bg-transparent text-[15px] text-[var(--read-ink)] outline-none placeholder:text-[var(--read-muted)]"
					/>
				</label>
				{groups.length > 1 ? (
					<div className="relative sm:w-60">
						<label htmlFor={areaId} className="sr-only">
							Filter {noun} by area
						</label>
						<select
							id={areaId}
							value={resource}
							onChange={(event) => setResource(event.target.value)}
							className="h-11 w-full appearance-none rounded-md border border-[var(--read-line)] bg-transparent pr-9 pl-3.5 text-[15px] text-[var(--read-ink)] outline-none transition-colors focus:border-[var(--read-ink)]"
						>
							<option value="all">All areas</option>
							{groups.map((group) => (
								<option key={group.resource} value={group.resource}>
									{group.resourceLabel} ({group.actions.length})
								</option>
							))}
						</select>
						<CaretDown
							size={14}
							aria-hidden
							className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[var(--read-muted)]"
						/>
					</div>
				) : null}
			</div>

			{visible.length === 0 ? (
				<p className="reading-note mt-8">
					No {displayName} {noun} match &ldquo;{query}&rdquo;.
				</p>
			) : (
				// Grouped by area: catalog names are verbs ("Post", "List"), so the
				// group says what they act on.
				<div className="mt-8 space-y-10">
					{groups.map((group) => {
						const groupCards = visible.filter(
							(card) => card.resource === group.resource,
						);
						if (groupCards.length === 0) return null;
						const shownCount = groupCards.filter(
							(card) =>
								!(collapsed && visible.indexOf(card) >= COLLAPSED_COUNT),
						).length;
						const firstIndex = visible.indexOf(groupCards[0]);
						return (
							<div
								key={group.resource}
								className={cn(
									collapsed && firstIndex >= COLLAPSED_COUNT && 'hidden',
								)}
							>
								<h3
									className="mb-3 flex items-baseline justify-between gap-4 font-[family-name:var(--font-body)] normal-case tracking-normal"
									aria-label={`${group.resourceLabel}, ${shownCount}`}
								>
									<span className="font-[family-name:var(--font-sign)] text-[11px] font-normal uppercase tracking-[0.18em] text-[var(--read-ink)]">
										{group.resourceLabel}
									</span>
									<span className="font-[family-name:var(--font-code)] text-[13px] tracking-normal text-[var(--read-muted)]">
										{shownCount}
									</span>
								</h3>
								<ul className="reading-rows">
									{groupCards.map((card) => (
										<ToolRow
											key={`${card.resource}:${card.id}`}
											card={card}
											label={
												kind === 'tools'
													? toolDisplayLabel(card.label, displayName)
													: card.label
											}
											hidden={
												collapsed && visible.indexOf(card) >= COLLAPSED_COUNT
											}
										/>
									))}
								</ul>
							</div>
						);
					})}
				</div>
			)}

			<div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
				{collapsed ? (
					<button
						type="button"
						onClick={() => setExpanded(true)}
						className="reading-button"
						data-variant="outline"
					>
						Show all {visible.length} {noun}
					</button>
				) : (
					<span />
				)}
				<p className="reading-note">
					{toolsShown < toolTotal
						? `This page lists ${toolsShown} of ${displayName}'s ${toolTotal} tools. `
						: null}
					<a href={pluginDocsUrl(pluginId)}>{displayName} SDK docs</a>
				</p>
			</div>
		</ReadingSection>
	);
}
