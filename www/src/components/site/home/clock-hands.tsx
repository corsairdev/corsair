'use client';
import { useEffect, useState } from 'react';
export function ClockHands() {
	const [time, setTime] = useState([10, 10, 0]);
	useEffect(() => {
		const tick = () => {
			const d = new Date();
			setTime([d.getHours(), d.getMinutes(), d.getSeconds()]);
		};
		tick();
		const timer = setInterval(tick, 1000);
		return () => clearInterval(timer);
	}, []);
	const [h, m, s] = time;
	return (
		<>
			<path
				d="M0 4V-19"
				strokeWidth="3.6"
				transform={'rotate(' + (30 * h + m / 2 + s / 120) + ')'}
			/>
			<path
				d="M0 5V-28"
				strokeWidth="2.8"
				transform={'rotate(' + (6 * m + s / 10) + ')'}
			/>
			<path
				d="M0 9V-30"
				strokeWidth="1.1"
				stroke="var(--primary)"
				transform={'rotate(' + 6 * s + ')'}
			/>
		</>
	);
}
