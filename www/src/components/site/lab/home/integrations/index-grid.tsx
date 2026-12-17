'use client';
import { useState } from 'react';
import { home } from '../products';

type Row = {
	id: string;
	name: string;
	count: number;
	category: string;
	auth: string;
};
const size = 36;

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
							<a key={a.id} href={home + '/integrations/' + a.id}>
								{a.name}
							</a>
						))}
					</nav>
				</div>
			))}
		</details>
	);
}

export function Grid({ rows }: { rows: Row[] }) {
	const [query, setQuery] = useState('');
	const [filter, setFilter] = useState('');
	const [limit, setLimit] = useState(size);
	const term = query.toLowerCase().trim();
	const matches = rows.filter((r) =>
		[r.name, r.id, r.category].some((s) => s.toLowerCase().includes(term)),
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
		setFilter(s);
		setLimit(size);
	}
	return (
		<section className="as-width ae-grid">
			<div className="ae-search">
				<input
					type="search"
					placeholder="Find an app or category"
					aria-label="Find an app or category"
					value={query}
					onChange={(e) => {
						setQuery(e.target.value);
						setLimit(size);
					}}
				/>
				<select
					value={filter}
					aria-label="Filter by category"
					onChange={(e) => choose(e.target.value)}
				>
					{categories.map((c) => (
						<option key={c} value={c}>
							{c || 'All categories'} (
							{c ? (counts.get(c) ?? 0) : matches.length})
						</option>
					))}
				</select>
				<span role="status">
					{visible.length.toLocaleString('en-US')}{' '}
					{visible.length === 1 ? 'app' : 'apps'}
				</span>
			</div>
			<aside aria-label="Categories">
				{categories.map((c) => (
					<button
						type="button"
						key={c}
						aria-pressed={filter === c}
						onClick={() => choose(c)}
					>
						{c || 'All categories'}
						<small>{c ? (counts.get(c) ?? 0) : matches.length}</small>
					</button>
				))}
			</aside>
			<div>
				<div className="ae-directory">
					{visible.slice(0, limit).map((r) => (
						<a href={home + '/integrations/' + r.id} key={r.id}>
							<i
								className="ae-icon"
								style={{
									backgroundImage:
										'url(/plugin-icons/' + r.id + '?theme=light&v=4)',
								}}
							/>
							<strong>{r.name}</strong>
							<span>{r.category}</span>
							<small>
								{r.count.toLocaleString('en-US')}{' '}
								{r.count === 1 ? 'operation' : 'operations'}
							</small>
						</a>
					))}
				</div>
				{visible.length > limit && (
					<button
						className="as-copy"
						type="button"
						onClick={() => setLimit(limit + size)}
					>
						Show more apps
					</button>
				)}
				{!term && !filter && <AlphabeticalIndex rows={rows} />}
				{!visible.length && (
					<>
						<p>No apps match these filters.</p>
						<button
							type="button"
							className="as-link"
							onClick={() => {
								setQuery('');
								choose('');
							}}
						>
							Clear search and filters
						</button>
					</>
				)}
			</div>
		</section>
	);
}
