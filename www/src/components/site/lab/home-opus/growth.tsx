'use client';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { useArrival } from './arrive';
import { days } from './growth.json';

const top = 1650;
const day = (iso: string) =>
	new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		timeZone: 'UTC',
	});
const weekly = days.filter((_, i) => i % 7 === 0 || i === days.length - 1);

/** One column a day, catalog size at the end of that day. */
export function Growth() {
	const [ref, arrival] = useArrival<HTMLDivElement>(0.3);
	const [at, setAt] = useState<number>();
	const pick = at === undefined ? undefined : days[at];
	return (
		<div ref={ref} className="ho-growth" data-arrival={arrival}>
			<div
				className="ho-columns"
				aria-hidden="true"
				onPointerMove={(e) => {
					const { left, width } = e.currentTarget.getBoundingClientRect();
					const n = Math.floor(((e.clientX - left) / width) * days.length);
					setAt(Math.max(0, Math.min(days.length - 1, n)));
				}}
				onPointerLeave={() => setAt(undefined)}
			>
				{days.map(([date, count], i) => (
					<i
						key={date}
						data-at={i === at}
						style={
							{
								height: (Number(count) / top) * 100 + '%',
								'--i': i,
							} as CSSProperties
						}
					/>
				))}
				{pick && (
					<span
						className="ho-tip"
						style={
							{
								'--x': (at! + 0.5) / days.length,
								bottom: (Number(pick[1]) / top) * 100 + '%',
							} as CSSProperties
						}
					>
						<b>{Number(pick[1]).toLocaleString('en-US')}</b>
						{day(String(pick[0]))}
					</span>
				)}
			</div>
			<div className="ho-axis" aria-hidden="true">
				<span>1 November</span>
				<span>1 December</span>
				<span>{day(String(days[days.length - 1][0]))}</span>
			</div>
			<table className="sr-only">
				<caption>Apps in the public catalog, weekly</caption>
				<tbody>
					{weekly.map(([date, count]) => (
						<tr key={date}>
							<th scope="row">{day(String(date))}</th>
							<td>{count}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
