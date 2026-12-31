'use client';
import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { calm } from '../kit/motion';
import savedPage from './saved-page.json';

const { logos } = savedPage;
const PLACES = 6;

function Mark({ logo: [file, width, height] }: { logo: (string | number)[] }) {
	return (
		<img
			src={'/companies/' + file}
			width={Number(width)}
			height={Number(height)}
			alt=""
			loading="lazy"
		/>
	);
}

// Six places on a wide page. On a phone, one line that passes by.
export function Logos() {
	const [step, setStep] = useState(0);
	useEffect(() => {
		const timer = setInterval(() => {
			if (!calm() && !document.hidden) setStep((n) => n + 1);
		}, 3600);
		return () => clearInterval(timer);
	}, []);
	return (
		<>
			<ul className="saved-logos" aria-hidden="true">
				{Array.from({ length: PLACES }, (_, i) => {
					// One place turns at a time, and every name comes by.
					const turn = Math.floor((step + PLACES - 1 - i) / PLACES);
					const logo = logos[(turn * PLACES + i) % logos.length];
					return (
						<li key={i}>
							<Mark key={logo[0]} logo={logo} />
						</li>
					);
				})}
				<li>and more</li>
			</ul>
			<div className="passing-logos" aria-hidden="true">
				<div style={{ '--pass': logos.length * 3.2 + 's' } as CSSProperties}>
					{['first', 'again'].map((round) => (
						<ul key={round}>
							{logos.map((logo) => (
								<li key={logo[0]}>
									<Mark logo={logo} />
								</li>
							))}
						</ul>
					))}
				</div>
			</div>
			<span className="sr-only">
				{logos.map(([, , , name]) => name).join(', ')}
			</span>
		</>
	);
}
