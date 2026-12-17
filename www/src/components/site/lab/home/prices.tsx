'use client';

import { useEffect, useRef, useState } from 'react';

// list_operations, Corsair Cloud, 2026-12-17. Holds are reservations, not rates.
const prices: [string, string, number][] = [
	['Firecrawl', 'Per Firecrawl credit', 1],
	['Apollo', 'People search', 1],
	['Deepgram', 'Per second of audio', 0.02],
	['Reducto', 'Parse a page', 1],
	['Exa', 'Per $1 of cost, minimum 1 credit', 100],
	['Serper', 'Per Serper credit', 0.1],
	['Context.dev', 'Per Context.dev credit', 0.3],
	['Tavily', 'Per Tavily credit', 0.8],
	['Parallel', 'Search', 2],
	['Brave Search', 'Per call', 2],
	['Jina', 'Per million tokens', 5],
	['TikHub', 'Per call', 1],
	['LiteScrape', 'Per call', 1],
	['AnyAPI', 'Per $1 of cost, catalog search free', 100],
	['DataForSEO', 'Per $1 of cost', 100],
	['TinyFish', 'Search', 1],
	['TypeSafe', 'systemOne.ask', 1],
	['ScrapeCreators', 'Per ScrapeCreators credit', 1],
	['Apollo', 'Enrichment, organization search or news', 4],
	['Deepgram', 'Per character of speech synthesis', 0.005],
	['Reducto', 'Split a page', 2],
];
const total = new Set(prices.map(([name]) => name)).size;
function Rate({ value, animate }: { value: number; animate: boolean }) {
	const [display, setDisplay] = useState(value);
	useEffect(() => {
		if (!animate) {
			setDisplay(value);
			return;
		}
		const start = performance.now();
		let frame: number;
		const step = (now: number) => {
			const t = Math.min(1, (now - start) / 460);
			setDisplay(Number((value * (1 - (1 - t) ** 3)).toFixed(3)));
			if (t < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [value, animate]);
	return (
		<>
			<span aria-hidden="true">{display}</span>
			<span className="sr-only">{value}</span>
		</>
	);
}
export function Prices() {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);
	const [paused, setPaused] = useState(false);
	const [all, setAll] = useState(false);
	const [offset, setOffset] = useState(0);
	const [motion, setMotion] = useState(false);
	useEffect(() => {
		const media = matchMedia('(prefers-reduced-motion: no-preference)');
		const sync = () => setMotion(media.matches);
		sync();
		media.addEventListener('change', sync);
		const observer = new IntersectionObserver(([e]) =>
			setVisible(e.isIntersecting),
		);
		if (ref.current) observer.observe(ref.current);
		return () => {
			observer.disconnect();
			media.removeEventListener('change', sync);
		};
	}, []);
	const rotate = motion && visible && !paused && !all;
	useEffect(() => {
		if (!rotate) return;
		const id = setInterval(() => setOffset((n) => n + 1), 3600);
		return () => clearInterval(id);
	}, [rotate]);
	const rows = all
		? prices
		: Array.from({ length: 6 }, (_, i) => prices[(offset + i) % prices.length]);
	return (
		<div className="as-prices" ref={ref}>
			<div className="as-timetable">
				<table>
					<caption>
						Prices on <time dateTime="2026-12-17">2026-12-17</time>
					</caption>
					<thead>
						<tr>
							<th>API</th>
							<th>Unit</th>
							<th>Credits</th>
						</tr>
					</thead>
					<tbody>
						{rows.map(([name, unit, amount], i) => (
							<tr
								key={name + unit}
								className={rotate && offset > 0 && i === 5 ? 'as-incoming' : ''}
							>
								<th scope="row">{name}</th>
								<td>{unit}</td>
								<td>
									<Rate
										value={amount}
										animate={rotate && offset > 0 && i === 5}
									/>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<div className="as-board-actions">
				<button type="button" aria-expanded={all} onClick={() => setAll(!all)}>
					{all ? 'Show fewer prices' : `See all ${total} APIs`}
				</button>
				{motion && !all && (
					<button type="button" onClick={() => setPaused(!paused)}>
						{paused ? 'Resume rotation' : 'Pause rotation'}
					</button>
				)}
			</div>
		</div>
	);
}
