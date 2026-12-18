'use client';

import { useState } from 'react';
import { AppMark } from './app-mark';
import { apps } from './catalog.json';
import { home } from './products';
import { unavailable } from './task';

const normalize = (text: string) => text.toLowerCase().replace(/[\s._-]/g, '');
export function Lookup({
	paths,
	featured,
}: {
	paths: Record<string, string[]>;
	featured: string[];
}) {
	const [query, setQuery] = useState('');
	const needle = normalize(query);
	const matches = needle
		? apps
				.filter(
					(a) => a.id.includes(needle) || normalize(a.name).includes(needle),
				)
				.sort((a, b) => Number(b.id === needle) - Number(a.id === needle))
		: featured.flatMap((id) => apps.find((a) => a.id === id) ?? []);
	const results = matches.slice(0, 6);
	return (
		<>
			<div className="as-find">
				<input
					aria-label="Find an app"
					type="search"
					placeholder="Find an app"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
				<span role="status">
					{!needle
						? ''
						: matches.length === 0
							? 'No matching apps. Try another name.'
							: matches.length > 6
								? 'Showing 6 of ' + matches.length + ' matches'
								: matches.length + (matches.length === 1 ? ' app' : ' apps')}
				</span>
			</div>
			{results.length > 0 && (
				<table>
					<thead>
						<tr>
							<th scope="col">App</th>
							<th scope="col">Example actions</th>
							<th scope="col">Operations</th>
						</tr>
					</thead>
					<tbody>
						{results.map(({ id, name, count }) => (
							<tr key={id}>
								<th scope="row">
									<a href={home + '/integrations/' + id}>
										<AppMark id={id} />
										{name}
									</a>
									{unavailable.has(id) && <small>SDK only</small>}
								</th>
								<td>
									{paths[id].map((path) => (
										<code key={path}>{path}</code>
									))}
								</td>
								<td>
									<a
										href={home + '/integrations/' + id + '#operations'}
										aria-label={
											count.toLocaleString('en-US') + ' ' + name + ' operations'
										}
									>
										{count.toLocaleString('en-US')}
									</a>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</>
	);
}
