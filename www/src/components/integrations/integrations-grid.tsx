'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useEffect, useMemo, useState } from 'react';

import { IntegrationCard } from '@/components/integrations/integration-card';
import type { IntegrationCatalogEntry } from '@/lib/integrations-catalog.types';
import type { PluginCategory } from '@/lib/plugin-categories';
import { partitionIntegrations } from '@/lib/popular-integrations';

const ALL = 'all';

/** The category in the address (?category=), so a filtered list can be linked. */
function readCategory(known: PluginCategory[]): string {
	if (typeof window === 'undefined') return ALL;
	const value = new URLSearchParams(window.location.search).get('category');
	return value && known.some((c) => c.id === value) ? value : ALL;
}

function writeCategory(category: string) {
	const url = new URL(window.location.href);
	if (category === ALL) url.searchParams.delete('category');
	else url.searchParams.set('category', category);
	window.history.replaceState(window.history.state, '', url);
}

const CATEGORY_ITEM =
	'flex w-full items-center justify-between gap-3 rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors';

/** Every category with its count: a column beside the grid on wide screens, a row of chips above it on phones. */
function CategoryList({
	categories,
	counts,
	total,
	selected,
	onSelect,
}: {
	categories: PluginCategory[];
	counts: Map<string, number>;
	total: number;
	selected: string;
	onSelect: (category: string) => void;
}) {
	const items = [{ id: ALL, label: 'All integrations' }, ...categories];
	return (
		<>
			<nav
				aria-label="Categories"
				className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block"
			>
				<h2 className="mb-3 px-2.5 font-[family-name:var(--font-sign)] text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
					Categories
				</h2>
				<ul className="space-y-0.5">
					{items.map((item) => {
						const on = selected === item.id;
						return (
							<li key={item.id}>
								<button
									type="button"
									aria-pressed={on}
									onClick={() => onSelect(item.id)}
									className={`${CATEGORY_ITEM} ${on ? 'bg-foreground/[0.06] font-medium text-foreground' : 'text-foreground/80 hover:bg-foreground/[0.03] hover:text-foreground'}`}
								>
									<span className="truncate">{item.label}</span>
									<span
										className={`shrink-0 font-[family-name:var(--font-code)] text-xs tabular-nums ${on ? 'text-foreground/80' : 'text-muted-foreground'}`}
									>
										{item.id === ALL ? total : (counts.get(item.id) ?? 0)}
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			</nav>
			<div
				role="group"
				aria-label="Categories"
				className="-mx-4 flex gap-2 overflow-x-auto px-4 pt-3 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:hidden"
			>
				{items.map((item) => {
					const on = selected === item.id;
					return (
						<button
							key={item.id}
							type="button"
							aria-pressed={on}
							// The picked chip may sit past the right edge (a ?category= link): bring it into view.
							ref={
								on
									? (el) =>
											el?.scrollIntoView({ inline: 'center', block: 'nearest' })
									: undefined
							}
							onClick={() => onSelect(item.id)}
							className={`shrink-0 rounded-full border px-3.5 py-2 text-sm whitespace-nowrap transition-colors ${on ? 'border-foreground bg-foreground text-background' : 'border-foreground/15 text-foreground/80 hover:text-foreground'}`}
						>
							{item.id === ALL ? 'All' : item.label}
						</button>
					);
				})}
			</div>
		</>
	);
}

function filterIntegrations(
	integrations: IntegrationCatalogEntry[],
	query: string,
) {
	const normalizedQuery = query.trim().toLowerCase();
	if (!normalizedQuery) return integrations;

	return integrations.filter(
		(integration) =>
			integration.displayName.toLowerCase().includes(normalizedQuery) ||
			integration.id.toLowerCase().includes(normalizedQuery) ||
			integration.npmPackageName.toLowerCase().includes(normalizedQuery),
	);
}

function IntegrationGrid({
	integrations,
}: {
	integrations: IntegrationCatalogEntry[];
}) {
	return (
		<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
			{integrations.map((integration) => (
				<IntegrationCard key={integration.id} integration={integration} />
			))}
		</div>
	);
}

export function IntegrationsGrid({
	integrations,
	categories = [],
}: {
	integrations: IntegrationCatalogEntry[];
	categories?: PluginCategory[];
}) {
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState(ALL);
	// After hydration, so the server and the first client render agree.
	useEffect(() => setCategory(readCategory(categories)), [categories]);
	const selectCategory = (next: string) => {
		setCategory(next);
		writeCategory(next);
	};

	const counts = useMemo(() => {
		const map = new Map<string, number>();
		for (const integration of integrations) {
			const id = integration.category ?? 'other';
			map.set(id, (map.get(id) ?? 0) + 1);
		}
		return map;
	}, [integrations]);

	const inCategory = useMemo(
		() =>
			category === ALL
				? integrations
				: integrations.filter((i) => (i.category ?? 'other') === category),
		[integrations, category],
	);

	const { popular, rest } = useMemo(
		() => partitionIntegrations(inCategory),
		[inCategory],
	);

	const filteredPopular = useMemo(
		() => filterIntegrations(popular, query),
		[popular, query],
	);
	const filteredRest = useMemo(
		() => filterIntegrations(rest, query),
		[rest, query],
	);

	const hasResults = filteredPopular.length > 0 || filteredRest.length > 0;
	const isSearching = query.trim().length > 0;
	const categoryLabel = categories.find((c) => c.id === category)?.label;
	// A category shows its apps as one list: Popular first, under the category's name.
	const sections =
		category === ALL
			? [
					{ key: 'popular', title: 'Popular', items: filteredPopular },
					{
						key: 'rest',
						title: filteredPopular.length > 0 ? 'All integrations' : null,
						items: filteredRest,
					},
				]
			: [
					{
						key: 'category',
						title: `${categoryLabel ?? 'Integrations'} · ${filteredPopular.length + filteredRest.length}`,
						items: [...filteredPopular, ...filteredRest],
					},
				];

	return (
		<section className="mx-auto max-w-[1440px] px-4 pb-20 pt-8 sm:px-6 md:px-10 md:pt-10">
			<div
				className={
					categories.length > 0
						? 'lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10'
						: undefined
				}
			>
				{categories.length > 0 ? (
					<div className="hidden lg:block">
						<CategoryList
							categories={categories}
							counts={counts}
							total={integrations.length}
							selected={category}
							onSelect={selectCategory}
						/>
					</div>
				) : null}
				<div className="min-w-0">
					<div className="-mx-4 border-b border-foreground/10 px-4 pb-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:mx-0 lg:px-0">
						<div className="relative">
							<MagnifyingGlass
								size={16}
								className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
								aria-hidden
							/>
							<input
								type="search"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="Search integrations…"
								className="w-full rounded-sm border border-border bg-card py-3 pr-3 pl-9 font-[family-name:var(--font-body)] text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/45"
							/>
						</div>
						{categories.length > 0 ? (
							<div className="lg:hidden">
								<CategoryList
									categories={categories}
									counts={counts}
									total={integrations.length}
									selected={category}
									onSelect={selectCategory}
								/>
							</div>
						) : null}
					</div>

					{!hasResults ? (
						<div className="mt-12 rounded-sm border border-dashed border-foreground/15 bg-card px-6 py-16 text-center">
							<p className="text-sm text-muted-foreground">
								{category === ALL
									? 'No integrations match your search.'
									: `No ${categoryLabel ?? ''} integrations match your search.`}
							</p>
						</div>
					) : (
						<div className="mt-6 space-y-10">
							{sections.map((section) =>
								section.items.length > 0 ? (
									<div key={section.key}>
										{section.title && !(isSearching && category === ALL) ? (
											<h2 className="mb-4 font-[family-name:var(--font-sign)] text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
												{section.title}
											</h2>
										) : null}
										<IntegrationGrid integrations={section.items} />
									</div>
								) : null,
							)}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}
