'use client';
import { useState } from 'react';
import { Flaps } from './flaps';

// list_operations on Corsair Cloud, 2026-12-18, after the change to 1,000 credits per dollar.
const prices: [string, string, number, string][] = [
	['Firecrawl', 'Read a web page', 10, 'pages'],
	['TinyFish', 'Search the web', 10, 'searches'],
	['Reducto', 'Parse a PDF page', 10, 'pages'],
	['Apollo', 'Search for people', 10, 'searches'],
	['Apollo', 'Look up a person', 40, 'people'],
];
const amounts = [1000, 5000, 10000];

export function Prices() {
	const [credits, setCredits] = useState(amounts[0]);
	return (
		<div className="ho-prices">
			<div className="ho-prices-top">
				<strong>What {credits.toLocaleString('en-US')} credits buy</strong>
				<div role="group" aria-label="Credits to spend">
					{amounts.map((n) => (
						<button
							key={n}
							type="button"
							aria-pressed={n === credits}
							onClick={() => setCredits(n)}
						>
							{n.toLocaleString('en-US')}
						</button>
					))}
				</div>
			</div>
			<table>
				<thead>
					<tr>
						<th scope="col">API</th>
						<th scope="col">Call</th>
						<th scope="col">Credits each</th>
						<th scope="col">You get</th>
					</tr>
				</thead>
				<tbody>
					{prices.map(([api, call, price, unit]) => (
						<tr key={api + call}>
							<th scope="row">{api}</th>
							<td>{call}</td>
							<td>{price}</td>
							<td>
								<Flaps
									text={(credits / price).toLocaleString('en-US').padStart(5)}
									length={5}
								/>
								<span>{unit}</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<small>
				Prices on <time dateTime="2026-12-18">18 December 2026</time>. Harder
				web pages can cost more.
			</small>
		</div>
	);
}
