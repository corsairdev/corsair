'use client';

import { useEffect, useRef, useState } from 'react';
import { Choices } from '../kit/choices';
import { Search, ShowEverything } from '../kit/filters';
import { count } from '../kit/numbers';
import { Providers } from './price-board';
import { startingPrices } from './price-lists';
import { byProvider, providerId, providerRates } from './providers';
import { Provider, pricesOf } from './rate-provider';
import type { Rates } from './rates';
import { rateStamp } from './rates';
import './rate-table.css';

const categories: Record<string, string[]> = {
	'People & companies': [
		'Corsair People',
		'Corsair Phone',
		'BlitzAPI',
		'Context.dev',
	],
	'Search & web': [
		'Brave Search',
		'SearchAPI',
		'Exa',
		'Tavily',
		'Parallel',
		'Firecrawl',
		'Serper',
		'TinyFish',
		'Crawl4AI',
		'Jina',
		'LiteScrape',
		'DataForSEO',
	],
	Social: ['Corsair Social', 'Corsair X', 'TikHub', 'ScrapeCreators'],
	'Documents & audio': ['Deepgram', 'ElevenLabs', 'Reducto'],
	Photos: ['Openverse', 'Pexels', 'Pixabay'],
};

export function RateTable({ data }: { data: Rates }) {
	const { rows, creditsPerUsd } = data;
	const [category, setCategory] = useState(0);
	const [query, setQuery] = useState('');
	const [provider, setProvider] = useState('');
	const [unlisted, setUnlisted] = useState(false);
	const top = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const id = new URLSearchParams(window.location.search).get('provider');
		if (!id) return;
		const match = rows.find((row) => providerId(row.name) === id);
		setProvider(match?.name ?? '');
		setUnlisted(!match);
	}, [rows]);
	function choose(value: string) {
		setProvider(value);
		setQuery('');
		setUnlisted(false);
		const url = new URL(window.location.href);
		if (value) url.searchParams.set('provider', providerId(value));
		else url.searchParams.delete('provider');
		window.history.replaceState(null, '', url);
		requestAnimationFrame(() => {
			top.current?.focus({ preventScroll: true });
			document.getElementById('rates')?.scrollIntoView({ block: 'start' });
		});
	}
	const names = [...new Set(rows.map((row) => row.name))].sort(byProvider);
	const topics = ['All', ...Object.keys(categories)].filter(
		(name, i) => !i || categories[name].some((one) => names.includes(one)),
	);
	const topic = topics[category];
	const starts = new Map(
		startingPrices(data).map(({ name, price }) => [name, price]),
	);
	const words = query.trim().toLowerCase().split(/\s+/);
	const found = rows.filter(
		(row) =>
			(provider
				? row.name === provider
				: !category || categories[topic].includes(row.name)) &&
			words.every((word) =>
				(row.name + ' ' + row.description).toLowerCase().includes(word),
			),
	);
	const shown = names.filter((name) => found.some((row) => row.name === name));
	const free = found.filter((row) => row.credits === 0 && !row.minCredits);
	const list = !provider && !query.trim();
	return (
		<div className="pb rt" ref={top} tabIndex={-1}>
			<div className="k-tools rt-tools">
				{provider ? (
					<div className="st-choices">
						<button type="button" onClick={() => choose('')}>
							<svg viewBox="0 0 16 16" aria-hidden="true">
								<path d="M10 3L5 8l5 5" />
							</svg>
							All providers
						</button>
					</div>
				) : (
					<Choices
						label="Browse by task"
						options={topics.map((name) => ({ name }))}
						chosen={category}
						pick={setCategory}
					/>
				)}
				<Search
					label={
						provider ? 'Search ' + provider : 'Search providers and operations'
					}
					placeholder={provider ? 'Search ' + provider : 'Exa, scrape or email'}
					query={query}
					search={setQuery}
				/>
			</div>
			{unlisted && (
				<p role="status">
					This provider has no price here. These are the ones that do.
				</p>
			)}
			{list ? (
				<Providers
					prices={shown.map((name) => ({
						name,
						price: starts.get(name) ?? 'Free',
					}))}
					href={providerRates}
					pick={choose}
				/>
			) : (
				<div className="rt-found" data-alone={!!provider}>
					{shown.map((name) => (
						<Provider
							key={name}
							name={name}
							alone={!!provider}
							prices={pricesOf(
								found.filter((row) => row.name === name),
								creditsPerUsd,
							)}
						/>
					))}
				</div>
			)}
			<p role="status">
				{found.length ? (
					<>
						{!provider && count(shown.length, 'provider') + ', '}
						{count(found.length, 'operation')}
						{free.length > 0 &&
							(free.length === found.length
								? ', all free'
								: `, ${free.length} of them free`)}
						. {rateStamp(data)}.
					</>
				) : (
					<>
						Nothing matches “{query}”. Try the name of an app, or a word such as
						search or email.
					</>
				)}
			</p>
			{!found.length && (
				<ShowEverything
					show={() => {
						setCategory(0);
						if (provider) choose('');
						else setQuery('');
					}}
				/>
			)}
		</div>
	);
}
