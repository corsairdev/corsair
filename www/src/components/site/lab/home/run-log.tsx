'use client';
import { useEffect, useRef, useState } from 'react';
import { Junction } from './details';
import { OnView } from './on-view';

const events = [
	['Charges fetched', 'stripe.charges.list'],
	['Page 2 fetched · duplicate found', 'stripe.charges.list'],
	['Linear token refreshed', ''],
	['Issue updated', 'linear.issues.update'],
	['Refund held for approval', 'stripe.refunds.create'],
	['Refund approved', ''],
	['Done · extra payment refunded', ''],
];
const hold = 4;
export function RunLog() {
	const ref = useRef<HTMLDivElement>(null);
	const start = useRef(0);
	const [times, setTimes] = useState<number[]>([]);
	const [instant, setInstant] = useState(true);
	const [started, setStarted] = useState(false);
	useEffect(() => {
		const media = matchMedia('(prefers-reduced-motion: reduce)');
		const sync = () => setInstant(media.matches);
		sync();
		media.addEventListener('change', sync);
		const observer = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				observer.disconnect();
				start.current = performance.now();
				setStarted(true);
			},
			{ threshold: 0.35 },
		);
		if (ref.current) observer.observe(ref.current);
		return () => {
			media.removeEventListener('change', sync);
			observer.disconnect();
		};
	}, []);
	const count = times.length;
	const waiting = count === hold + 1;
	const done = count === events.length;
	useEffect(() => {
		if (!started || waiting || done) return;
		const timer = setTimeout(
			() => {
				const elapsed = performance.now() - start.current;
				setTimes((prev) => [...prev, elapsed]);
			},
			instant || !count ? 0 : 530,
		);
		return () => clearTimeout(timer);
	}, [started, waiting, done, count, instant]);
	return (
		<div className="as-run" ref={ref}>
			<div className="as-log">
				<span>Example run · Cautious mode</span>
				<span>{instant ? 'Status' : 'Demo time'}</span>
			</div>
			<div className="as-route">
				<OnView className="as-switch as-sketch">
					<Junction />
					<i />
					<i />
					<i />
				</OnView>
				<ol aria-label="Example steps">
					{events.map(([task, op], i) => (
						<li
							key={task}
							data-current={i === count - 1}
							data-pending={started && i >= count}
						>
							<div>
								{task}
								{op && <code>{op}</code>}
							</div>
							<span>
								{times[i] !== undefined
									? instant
										? i === hold && waiting
											? 'Held'
											: 'Done'
										: (times[i] / 1000).toFixed(1) + 's'
									: ''}
							</span>
						</li>
					))}
				</ol>
			</div>
			<div className="as-log" aria-live="polite">
				<span>
					{waiting
						? 'Waiting for you'
						: done
							? 'Example complete'
							: 'Simulated app calls'}
				</span>
				{waiting ? (
					<button
						className="as-start"
						type="button"
						onClick={() =>
							setTimes([...times, performance.now() - start.current])
						}
					>
						Approve example
					</button>
				) : done ? (
					<button
						type="button"
						className="as-replay"
						onClick={() => {
							start.current = performance.now();
							setTimes([]);
						}}
					>
						Replay
					</button>
				) : null}
			</div>
		</div>
	);
}
