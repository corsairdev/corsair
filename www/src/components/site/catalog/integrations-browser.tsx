'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { AppLogo } from '@/components/site/catalog/app-logo';
import type { IntegrationCatalogEntry } from '@/lib/site/catalog/types';
import { partitionIntegrations } from '@/lib/site/popular-integrations';

function matches(i: IntegrationCatalogEntry, q: string) {
	return (
		i.displayName.toLowerCase().includes(q) ||
		i.id.includes(q) ||
		i.npmPackageName.toLowerCase().includes(q)
	);
}

function Card({ i }: { i: IntegrationCatalogEntry }) {
	return (
		<li>
			<Link href={`/integrations/${i.id}`} className="icard">
				<div className="icard-head">
					<AppLogo id={i.id} name={i.displayName} size={36} />
					<div>
						<h3>{i.displayName}</h3>
						<span className="icard-meta">
							{i.counts.api} {i.counts.api === 1 ? 'operation' : 'operations'}
							{i.counts.webhooks > 0 &&
								` · ${i.counts.webhooks} ${i.counts.webhooks === 1 ? 'trigger' : 'triggers'}`}
						</span>
					</div>
				</div>
				{i.description && <p>{i.description}</p>}
			</Link>
		</li>
	);
}

export function IntegrationsBrowser({
	integrations,
}: {
	integrations: IntegrationCatalogEntry[];
}) {
	const [query, setQuery] = useState('');
	const q = query.trim().toLowerCase();
	const { popular, rest } = useMemo(
		() => partitionIntegrations(integrations),
		[integrations],
	);
	const shownPopular = q ? popular.filter((i) => matches(i, q)) : popular;
	const shownRest = q ? rest.filter((i) => matches(i, q)) : rest;
	const total = shownPopular.length + shownRest.length;

	return (
		<div className="browser">
			<div className="search">
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder={`Search ${integrations.length} integrations`}
					aria-label="Search integrations"
				/>
				{q && (
					<span className="search-count">
						{total} {total === 1 ? 'match' : 'matches'}
					</span>
				)}
			</div>
			{total === 0 && (
				<p className="empty-note">No integrations match “{query}”.</p>
			)}
			{shownPopular.length > 0 && (
				<section className="pg-sec">
					{!q && <h2>Popular</h2>}
					<ul className="igrid">
						{shownPopular.map((i) => (
							<Card key={i.id} i={i} />
						))}
					</ul>
				</section>
			)}
			{shownRest.length > 0 && (
				<section className="pg-sec">
					{!q && <h2>All integrations</h2>}
					<ul className="igrid">
						{shownRest.map((i) => (
							<Card key={i.id} i={i} />
						))}
					</ul>
				</section>
			)}
		</div>
	);
}
