'use client';
import { useEffect, useRef, useState } from 'react';
import { home } from './products';
import { jobs, snapshot } from './rates';
import './flaps.css';

const slots = 6;
export function Prices() {
	const [paused, setPaused] = useState(false);
	const [motion, setMotion] = useState(false);
	const [step, setStep] = useState(0);
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const media = matchMedia('(prefers-reduced-motion: no-preference)');
		const sync = () => setMotion(media.matches);
		sync();
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	}, []);
	useEffect(() => {
		if (!motion || paused) return;
		const timer = setInterval(() => {
			const box = ref.current?.getBoundingClientRect();
			if (!document.hidden && box && box.bottom > 0 && box.top < innerHeight)
				setStep((n) => n + 1);
		}, 4500);
		return () => clearInterval(timer);
	}, [motion, paused]);
	return (
		<div className="as-flap-board" ref={ref}>
			<div className="as-timetable">
				<table>
					<caption>
						API prices <time dateTime={snapshot.date}>{snapshot.date}</time>
					</caption>
					<thead>
						<tr>
							<th>Task</th>
							<th>Provider</th>
							<th>Credits</th>
						</tr>
					</thead>
					<tbody>
						{jobs.slice(0, slots).map((_, i) => {
							// Turn over two slots per beat, leaving the other rows in place.
							const turns = Math.floor((step * 2 + slots - 1 - i) / slots);
							const { provider, action, credits, variable } =
								jobs[(i + turns * slots) % jobs.length];
							return (
								<tr key={action + provider}>
									<th scope="row">{action}</th>
									<td>{provider}</td>
									<td>
										{variable ? 'from ' : ''}
										<span className="as-tiles">{credits}</span>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			<div className="as-board-actions">
				<a href={home + '/paid-apis#rates'}>All API prices</a>
				{motion && (
					<button type="button" onClick={() => setPaused(!paused)}>
						{paused ? 'Resume' : 'Pause'}
					</button>
				)}
				<button
					type="button"
					onClick={() => {
						setPaused(true);
						setStep((n) => n + 1);
					}}
				>
					Next prices
				</button>
			</div>
		</div>
	);
}
