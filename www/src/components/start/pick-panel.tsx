'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useState } from 'react';

import type { AppCatalog } from '@/lib/claim-apps';
import { MAX_APPS } from '@/lib/claim-passage';
import type { StartSkill } from '@/lib/claim-skills';
import { listNames, skillApps, skillBySlug } from '@/lib/gateway-skills';
import { cn } from '@/lib/utils';

import { AppIcon } from './start-icons';
import type { PassageApi } from './use-passage';

const SEARCH_LIMIT = 18;

/** Step 2: the apps this URL reaches, up to 8. A skill's apps lead the shelf. */
export function PickPanel({
	api,
	catalog,
	skills,
	appNames,
}: {
	api: PassageApi;
	catalog: AppCatalog;
	skills: readonly StartSkill[];
	appNames: Record<string, string>;
}) {
	const { p, send } = api;
	const [query, setQuery] = useState('');
	const skill = p.skill ? skillBySlug(skills, p.skill) : undefined;
	const nameOf = (id: string) => catalog.byId(id)?.name ?? id;
	const grid = query
		? catalog.search(query, SEARCH_LIMIT).map((a) => a.id)
		: catalog.shelf(skill ? skillApps(skill) : []);
	const full = p.apps.length >= MAX_APPS;
	const needs = skill ? skill.required.filter((id) => catalog.byId(id)) : [];

	return (
		<div className="border-t border-border px-5 pt-4 pb-5 sm:px-6">
			{skill ? (
				<p className="mb-3 text-[13px] text-muted-foreground">
					Setting up{' '}
					<span className="font-medium text-foreground">{skill.name}</span>
					{needs.length
						? `. It needs ${listNames(appNames, needs)}; the others add to it.`
						: '. Keep the apps you use.'}
				</p>
			) : null}
			<div className="mb-3 flex items-baseline justify-between gap-3">
				<h2 className="text-[15px] font-medium text-foreground">
					Which apps should your agents reach?
				</h2>
				<span className="shrink-0 text-[12px] tabular-nums text-foreground/40">
					{`${p.apps.length} of ${MAX_APPS}`}
				</span>
			</div>
			<label className="mb-3 flex h-10 items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-[14px] transition-colors focus-within:border-primary/60 focus-within:bg-card">
				<MagnifyingGlass
					size={15}
					className="shrink-0 text-foreground/40"
					aria-hidden
				/>
				<span className="sr-only">Search apps</span>
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder={`Search ${catalog.countLabel} apps`}
					className="w-full bg-transparent text-foreground outline-none placeholder:text-foreground/40"
				/>
			</label>
			<div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
				{grid.map((id) => {
					const on = p.apps.includes(id);
					const name = nameOf(id);
					return (
						<button
							key={id}
							type="button"
							aria-pressed={on}
							disabled={!on && full}
							title={!on && full ? `Up to ${MAX_APPS} apps` : undefined}
							onClick={() => send({ type: 'toggleApp', id })}
							className={cn(
								'relative flex min-w-0 flex-col items-center gap-1.5 rounded-xl border px-2 pt-3 pb-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40',
								on
									? 'border-primary bg-primary/[0.05]'
									: 'border-border bg-card enabled:hover:border-foreground/20',
							)}
						>
							<AppIcon id={id} name={name} size={28} />
							<span
								className="w-full truncate text-[12px] text-foreground"
								translate="no"
							>
								{name}
							</span>
							{on ? <Check className="absolute top-1.5 right-1.5" /> : null}
						</button>
					);
				})}
			</div>
			{query && grid.length === 0 ? (
				<p className="ph-no-capture py-6 text-center text-[13px] text-foreground/40">
					Nothing called “{query}” yet.
				</p>
			) : null}
			{!query && grid.length === 0 ? (
				<p className="py-6 text-center text-[13px] text-foreground/40">
					The app list didn't load. Refresh the page to try again.
				</p>
			) : null}
		</div>
	);
}

export function Check({ className }: { className?: string }) {
	return (
		<span
			aria-hidden
			className={cn(
				'grid size-4 place-items-center rounded-[5px] bg-primary',
				className,
			)}
		>
			<svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
				<path
					d="m2.5 6.2 2.3 2.3 4.7-5"
					stroke="#fff"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</span>
	);
}
