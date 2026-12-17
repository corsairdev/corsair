'use client';

import Link from 'next/link';
import { useState } from 'react';
import { apps } from './catalog.json';
import { Arch } from './details';
import { Insignia } from './marks';

const examples: Record<string, string> = {
	github: 'Merge a pull request',
	gmail: 'Send an email',
	slack: 'Post a message',
	linear: 'Update an issue',
	stripe: 'Create a refund',
	notion: 'Create a page',
};
const popular = Object.keys(examples).flatMap((id) =>
	apps.filter((app) => app.id === id),
);
export function Directory() {
	const [query, setQuery] = useState('');
	const term = query.trim().toLowerCase();
	const results = term
		? apps
				.filter(
					({ name, id }) =>
						name.toLowerCase().includes(term) || id.includes(term),
				)
				.sort(
					(a, b) =>
						Number(b.id.startsWith(term)) - Number(a.id.startsWith(term)),
				)
		: popular;
	return (
		<section className="as-width as-slice as-rule">
			<div className="as-deck">
				<div>
					<h2>Find your apps.</h2>
					<Link href="/lab/home/integrations" className="as-link">
						Browse all integrations
					</Link>
				</div>
				<div className="as-search">
					<input
						type="search"
						placeholder="Search the app catalog"
						aria-label="Search the app catalog"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
					<span role="status">
						{term
							? results.length
								? `Showing ${Math.min(results.length, 6)} of ${results.length}`
								: 'No matching apps. Try a different name.'
							: ''}
					</span>
				</div>
			</div>
			<div className="as-arcade">
				{results.slice(0, 6).map(({ name, id, count }) => (
					<Link key={id} href={'/lab/home/integrations/' + id}>
						<div>
							<Arch />
							{examples[id] ? (
								<Insignia app={id} />
							) : (
								<i
									className="as-insignia"
									style={{
										backgroundImage: `url(/plugin-icons/${id}?theme=light&v=4)`,
									}}
								/>
							)}
						</div>
						<strong>{name}</strong>
						{examples[id] && <span>{examples[id]}</span>}
						<small>
							{count.toLocaleString('en-US')}{' '}
							{count === 1 ? 'operation' : 'operations'}
						</small>
					</Link>
				))}
			</div>
		</section>
	);
}
