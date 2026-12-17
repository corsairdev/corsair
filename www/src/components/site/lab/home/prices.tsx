'use client';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { arrivals, now } from './arrivals.json';
import { apps } from './catalog.json';
import { OnView } from './on-view';
import { snapshot } from './rates';
import './flaps.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
	day: '2-digit',
	month: 'short',
	timeZone: 'UTC',
});
const newest = arrivals.map(({ id, date }) => {
	const app = apps.find((a) => a.id === id);
	if (!app) throw new Error('Regenerate the catalog and arrivals together');
	return [
		app.name,
		dateFormat.format(new Date(date)),
		app.count.toLocaleString('en-US'),
	] as const;
});

function Tiles({ value, start = 0 }: { value: string; start?: number }) {
	return (
		<>
			<span className="sr-only">{value}</span>
			<span className="as-tiles" aria-hidden="true">
				{Array.from(value.toUpperCase(), (char, i) => (
					// Positions, including duplicate letters, are the identity of a flap.
					<span
						key={i}
						style={{ '--turn': (start + i) * 25 + 'ms' } as CSSProperties}
					>
						<b data-char={char}>
							<span>{char}</span>
						</b>
					</span>
				))}
			</span>
		</>
	);
}
export function Arrivals() {
	return <Panel title="App arrivals" date={now.date} rows={newest} size={6} />;
}
export function Prices({
	data = snapshot,
	expanded = false,
}: {
	expanded?: boolean;
	data?: typeof snapshot;
}) {
	return (
		<Panel
			title="API prices"
			date={data.date}
			rows={data.rates}
			size={7}
			expanded={expanded}
			prices
		/>
	);
}
function Panel({
	title,
	date,
	rows,
	size,
	prices = false,
	expanded = false,
}: {
	title: string;
	date: string;
	rows: readonly (readonly [string, string, number | string])[];
	size: number;
	prices?: boolean;
	expanded?: boolean;
}) {
	const [page, setPage] = useState(0);
	const [all, setAll] = useState(expanded);
	const [paused, setPaused] = useState(false);
	const [motion, setMotion] = useState(false);
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);
	const pages = Math.ceil(rows.length / size);
	useEffect(() => {
		const media = matchMedia('(prefers-reduced-motion: no-preference)');
		const sync = () => setMotion(media.matches);
		sync();
		media.addEventListener('change', sync);
		const observer = new IntersectionObserver(
			([e]) => setVisible(e.isIntersecting),
			{ threshold: 0.25 },
		);
		if (ref.current) observer.observe(ref.current);
		return () => {
			observer.disconnect();
			media.removeEventListener('change', sync);
		};
	}, []);
	useEffect(() => {
		if (!prices || !motion || !visible || paused || all) return;
		const timer = setInterval(() => {
			if (!document.hidden) setPage((p) => (p + 1) % pages);
		}, 8500);
		return () => clearInterval(timer);
	}, [all, motion, pages, paused, prices, visible]);
	const slice = all ? rows : rows.slice(page * size, (page + 1) * size);
	return (
		<div className="as-flap-board" ref={ref}>
			<OnView
				className={'as-timetable ' + (prices ? 'as-rates' : 'as-arrivals')}
			>
				<div className="as-mount" aria-hidden="true">
					<i />
					<i />
				</div>
				<table>
					<caption>
						<span>{title}</span>
						<time dateTime={date}>{date}</time>
					</caption>
					<thead>
						<tr>
							<th>{prices ? 'API' : 'App'}</th>
							<th>{prices ? 'Unit' : 'Added'}</th>
							<th>{prices ? 'Credits' : 'Operations'}</th>
						</tr>
					</thead>
					<tbody key={all ? 'all' : page}>
						{slice.map(([name, unit, amount], row) => (
							<tr
								key={name + unit}
								style={
									{ '--row': Math.min(row, 6) * 95 + 'ms' } as CSSProperties
								}
							>
								<th scope="row">
									<Tiles value={name} />
								</th>
								<td>{prices ? unit : <Tiles value={unit} start={10} />}</td>
								<td>
									<Tiles value={String(amount)} start={prices ? 12 : 18} />
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</OnView>
			<div className="as-board-actions">
				{prices ? (
					<button
						type="button"
						aria-expanded={all}
						onClick={() => setAll(!all)}
					>
						{all ? 'Show fewer prices' : 'All rates'}
					</button>
				) : (
					<a href="/lab/home/integrations">Browse integrations</a>
				)}
				{prices && motion && !all && (
					<button type="button" onClick={() => setPaused(!paused)}>
						{paused ? 'Resume' : 'Pause'}
					</button>
				)}
				{!all && (
					<div>
						<span>
							{page + 1} / {pages}
						</span>
						<button
							type="button"
							onClick={() => {
								setPaused(true);
								setPage((page + 1) % pages);
							}}
							aria-label={prices ? 'Next prices' : 'Next arrivals'}
						>
							Next
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
