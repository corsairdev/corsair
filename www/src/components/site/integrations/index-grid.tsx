'use client';
import { useEffect, useRef, useState } from 'react';
import { markStyle } from '../kit/app-mark';
import { CatalogFilter } from '../kit/catalog-filter';
import { count as countOf } from '../kit/numbers';
import type { Row } from './app-card';
import { AppCard, size, task } from './app-card';
import type { Category } from './category-link';
import { categoryIn, withCategory } from './category-link';
import { findApps } from './find-app';
import './directory.css';

const batch = 36;

// Keep search examples specific to the action that matches the query.
const actions: Record<string, [string, string, 'read' | 'write'][]> = {
	gmail: [
		['Send a reply by email', 'messages.send', 'write'],
		['Find unread email', 'messages.list', 'read'],
	],
	outlook: [['Send a reply by email', 'messages.reply', 'write']],
	slack: [
		['Send a reply in a thread', 'messages.post', 'write'],
		['Search messages', 'messages.search', 'read'],
	],
	github: [
		['Create an issue', 'issues.create', 'write'],
		['List pull requests', 'pullRequests.list', 'read'],
	],
	jira: [['Create an issue', 'issues.create', 'write']],
	linear: [['Create an issue', 'issues.create', 'write']],
	googlecalendar: [['List meetings and events', 'events.getMany', 'read']],
	googledrive: [['List files in a folder', 'files.list', 'read']],
	hubspot: [['Find contacts', 'contacts.getMany', 'read']],
	stripe: [['List charges', 'charges.list', 'read']],
	notion: [['Create a page', 'pages.createPage', 'write']],
};
function actionMatch(id: string, term: string) {
	if (!term || !Object.hasOwn(actions, id)) return;
	return actions[id].find(([label, op]) =>
		(label + ' ' + op).toLowerCase().includes(term),
	);
}
const tools = [
	['people', 'Find a work email or company'],
	['phone', 'Look up a business number'],
	['social', 'Find creator profiles and posts'],
];

// An HTML route to the long tail even without client-side filtering.
function AlphabeticalIndex({ rows }: { rows: Row[] }) {
	const groups = new Map<string, Row[]>();
	for (const row of [...rows].sort((a, b) =>
		a.name.localeCompare(b.name, 'en-US'),
	)) {
		const letter = row.name.charAt(0).toUpperCase();
		const key = /[A-Z]/.test(letter) ? letter : '#';
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key)?.push(row);
	}
	return (
		<details className="ae-alphabet">
			<summary>All apps from A to Z</summary>
			{[...groups].map(([letter, list]) => (
				<div key={letter}>
					<strong>{letter}</strong>
					<nav className="ae-jumps" aria-label={'Apps · ' + letter}>
						{list.map((a) => (
							<a key={a.id} href={'/integrations/' + a.id}>
								{a.name}
							</a>
						))}
					</nav>
				</div>
			))}
		</details>
	);
}

export function Grid({
	rows,
	fresh,
	categories: known,
}: {
	rows: Row[];
	fresh: string[];
	categories: Category[];
}) {
	const grid = useRef<HTMLElement>(null);
	function firstResults() {
		const node = grid.current;
		if (
			node &&
			node.getBoundingClientRect().top <
				Number.parseFloat(getComputedStyle(node).scrollMarginTop) - 1
		)
			node.scrollIntoView({ block: 'start', behavior: 'instant' });
	}
	const [query, setQuery] = useState('');
	const [filter, setFilter] = useState('');
	const [limit, setLimit] = useState(batch);
	// The address is only known in the browser, so a category link opens there.
	useEffect(() => {
		setFilter(categoryIn(window.location.search, known));
	}, [known]);
	const term = query.toLowerCase().trim();
	const toolMatches =
		term && !filter
			? tools.filter(
					([slug, description]) =>
						('corsair ' + slug + ' ' + description)
							.toLowerCase()
							.includes(term) || 'corsair' + slug === term,
				)
			: [];
	const { found: matches, close } = findApps(rows, query, (r) =>
		Boolean(actionMatch(r.id, term)),
	);
	const counts = new Map<string, number>();
	for (const row of matches)
		counts.set(row.category, (counts.get(row.category) ?? 0) + 1);
	const categories = [
		'',
		...Array.from(new Set(rows.map((r) => r.category))).sort(),
	];
	const visible = matches.filter((r) => !filter || r.category === filter);
	function choose(s: string) {
		firstResults();
		setFilter(s);
		setLimit(batch);
		window.history.replaceState(
			window.history.state,
			'',
			withCategory(window.location.href, s, known),
		);
	}
	return (
		<>
			<section
				ref={grid}
				className="as-width ae-grid directory-grid"
				aria-label="Integration directory"
			>
				<div className="ae-search">
					<label className="directory-field">
						<svg
							viewBox="0 0 24 24"
							width="21"
							height="21"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.7"
							aria-hidden="true"
						>
							<circle cx="10" cy="10" r="7" />
							<path d="m15 15 6 6" />
						</svg>
						<input
							type="search"
							placeholder="Search apps, categories or tasks"
							aria-label="Search apps, categories or tasks"
							value={query}
							onChange={(e) => {
								firstResults();
								setQuery(e.target.value);
								setLimit(batch);
							}}
						/>
					</label>
					<CatalogFilter
						label="Filter by category"
						selected={filter}
						onChange={choose}
						options={categories.map((c) => ({
							value: c,
							name: c || 'All categories',
							count: c ? (counts.get(c) ?? 0) : matches.length,
						}))}
					/>
					<span role="status">
						{filter && <b>{filter} · </b>}
						{countOf(visible.length, 'app')}
						{toolMatches.length > 0 &&
							' · ' + countOf(toolMatches.length, 'paid tool')}
					</span>
				</div>
				{!term && !filter && (
					<nav className="ae-new" id="new" aria-label="Recently added apps">
						<strong>Recently added</strong>
						{fresh
							.flatMap((id) => rows.filter((r) => r.id === id))
							.slice(0, 6)
							.map((r) => (
								<a key={r.id} href={'/integrations/' + r.id}>
									<i
										aria-hidden="true"
										className="ae-icon"
										data-app={r.id}
										style={markStyle(r.id)}
									/>
									{r.name}
								</a>
							))}
					</nav>
				)}
				<aside aria-label="Categories">
					{categories.map((c) => (
						<button
							type="button"
							key={c}
							aria-pressed={filter === c}
							onClick={() => choose(c)}
						>
							{c || 'All categories'}
							<small>
								{(c ? (counts.get(c) ?? 0) : matches.length).toLocaleString(
									'en-US',
								)}
							</small>
						</button>
					))}
				</aside>
				<div>
					{close && (
						<p className="ae-close">
							No app has the name “{query.trim()}”. These are close.
						</p>
					)}
					{toolMatches.length > 0 && (
						<nav className="ae-jumps mb-6" aria-label="Matching paid tools">
							{toolMatches.map(([slug, description]) => (
								<a key={slug} href={'/paid-tools/' + slug}>
									Corsair {slug[0].toUpperCase() + slug.slice(1)} ·{' '}
									{description} · Uses credits
								</a>
							))}
						</nav>
					)}
					<div className="ae-directory">
						{visible.slice(0, limit).map((r) => {
							const match = actionMatch(r.id, term);
							return (
								<AppCard
									key={r.id}
									id={r.id}
									name={r.name}
									line={
										match ? match[0] : (task(r) ?? (r.summary || r.category))
									}
									note={
										match
											? match[1] +
												(match[2] === 'read'
													? ' · Read only'
													: ' · Strict asks first')
											: size(r)
									}
								/>
							);
						})}
					</div>
					{visible.length > limit && (
						<button
							className="as-copy"
							type="button"
							onClick={() => setLimit(limit + batch)}
						>
							Show more apps
						</button>
					)}
					{!term && !filter && <AlphabeticalIndex rows={rows} />}
					{!visible.length && !toolMatches.length && (
						<>
							<p>
								{filter && matches.length
									? 'No matches in ' + filter + '.'
									: `We don’t have “${query.trim()}” yet.`}
							</p>
							{!matches.length && (
								<a
									className="as-start ae-ask"
									href={
										'mailto:team@corsair.dev?subject=' +
										encodeURIComponent('App request: ' + query.trim())
									}
								>
									Ask for this app
								</a>
							)}
							<button
								type="button"
								className="as-link"
								onClick={() => {
									if (!matches.length) setQuery('');
									choose('');
								}}
							>
								{matches.length
									? 'Show matches in all categories'
									: 'Clear search and filters'}
							</button>
						</>
					)}
				</div>
			</section>
		</>
	);
}
