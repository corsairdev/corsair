'use client';
import { useState } from 'react';
import { AppMark } from '../home/app-mark';
import { apps } from '../home/catalog.json';
import { repeat } from '../home/drawings/line';
import { Insignia } from '../home/marks';
import { home } from '../home/products';

const featured = ['github', 'stripe', 'linear', 'slack', 'notion', 'gmail'];
const first = featured.flatMap((id) => apps.filter((app) => app.id === id));
const plain = (text: string) => text.toLowerCase().replace(/[\s._-]/g, '');

// One span, pier centre to pier centre. The arch springs at 152 and the parapet runs on into the next bay.
const ray = (r: number, i: number, n: number) => {
	const a = (Math.PI * i) / n;
	return `${(110 - Math.cos(a) * r).toFixed(2)} ${(152 - Math.sin(a) * r).toFixed(2)}`;
};
export function Span() {
	return (
		<symbol id="ho-span" viewBox="0 0 220 320" overflow="visible">
			<path
				d="M-1 34H221V152H218A108 108 0 0 0 2 152H-1Z"
				fill="currentColor"
				stroke="none"
			/>
			<path
				d={
					'M-1 4H221M-1 12H221M-1 28H221M-1 34H221' +
					repeat(11, (i) => `M${i * 20 + 4} 12v16h12v-16`)
				}
				strokeWidth="1.5"
			/>
			<path
				d="M2 152A108 108 0 0 1 218 152M16 152A94 94 0 0 1 204 152M12 152A98 98 0 0 1 208 152"
				strokeWidth="1.8"
			/>
			<path
				d={repeat(27, (i) => `M${ray(98, i, 26)}L${ray(108, i, 26)}`)}
				strokeWidth="1.2"
			/>
			<path
				d="M-1 152H18V160H-1M221 152H202V160H221M-1 306H22V318H-1M221 306H198V318H221"
				strokeWidth="1.8"
			/>
			<path d="M14 160V306M206 160V306" strokeWidth="1.8" />
			<path d="M206 160H213V306H206Z" fill="currentColor" stroke="none" />
			<path
				d={repeat(11, (i) => `M-1 ${173 + i * 12}h15m192 0h15`)}
				strokeWidth="1"
			/>
			<path d="M-1 319H221" strokeWidth="2.5" />
		</symbol>
	);
}

// The same span carries on past both edges of the column.
function Further() {
	return (
		<div className="ho-further" aria-hidden="true">
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<svg key={i} viewBox="0 0 220 320">
					<use href="#ho-span" />
				</svg>
			))}
		</div>
	);
}

export function Viaduct() {
	const [query, setQuery] = useState('');
	const term = plain(query);
	const found = term
		? apps
				.filter(
					(app) => app.id.includes(term) || plain(app.name).includes(term),
				)
				.sort(
					(a, b) =>
						Number(b.id === term) - Number(a.id === term) ||
						Number(b.id.startsWith(term)) - Number(a.id.startsWith(term)) ||
						b.count - a.count,
				)
		: first;
	const bays = Array.from({ length: 6 }, (_, i) => found[i]);
	return (
		<>
			<div className="as-width ho-apps-top">
				<div>
					<h2>Find your app.</h2>
					<p>
						1,500+ apps and 129,000+ operations. Look one up to see how much
						your agent can do with it.
					</p>
				</div>
				<div className="ho-search">
					<input
						type="search"
						placeholder="Try HubSpot or Airtable"
						aria-label="Find an app"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
					<span role="status">
						{!term
							? ''
							: found.length === 0
								? 'No match. Try another name.'
								: found.length > 6
									? `Showing 6 of ${found.length}`
									: `${found.length} ${found.length === 1 ? 'app' : 'apps'}`}
					</span>
				</div>
			</div>
			<div className="ho-viaduct">
				<svg width="0" height="0" aria-hidden="true">
					<Span />
				</svg>
				<div className="as-width ho-bays">
					<Further />
					<ul>
						{bays.map((app, i) => (
							<li key={app?.id ?? 'bay' + i}>
								<svg viewBox="0 0 220 320" aria-hidden="true">
									<use href="#ho-span" />
								</svg>
								{app && (
									<a href={home + '/integrations/' + app.id}>
										{featured.includes(app.id) ? (
											<Insignia app={app.id} />
										) : (
											<AppMark id={app.id} />
										)}
										<strong>{app.name}</strong>
										<b>{app.count.toLocaleString('en-US')}</b>
										<span>{app.count === 1 ? 'operation' : 'operations'}</span>
									</a>
								)}
							</li>
						))}
					</ul>
					<Further />
				</div>
			</div>
		</>
	);
}
