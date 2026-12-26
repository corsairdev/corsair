'use client';
import { useEffect, useState } from 'react';
import { calm } from '../kit/motion';
import savedPage from './saved-page.json';

const { logos } = savedPage;

export function Logos() {
	const [step, setStep] = useState(0);
	useEffect(() => {
		const timer = setInterval(() => {
			if (!calm() && !document.hidden) setStep((n) => n + 1);
		}, 3600);
		return () => clearInterval(timer);
	}, []);
	const first = [0, 2, 1, 5, 6, 3];
	const rest = [4, 7, 8, 9, 10, 11, 12, 13];
	return (
		<>
			<ul className="saved-logos" aria-hidden="true">
				{first.map((initial, i) => {
					const turn = Math.floor((step + 5 - i) / 6);
					const [file, width, height] =
						logos[
							turn === 0
								? initial
								: [...rest, ...first][((turn - 1) * 6 + i) % logos.length]
						];
					return (
						<li key={initial}>
							<img
								key={file}
								src={'/companies/' + file}
								width={Number(width)}
								height={Number(height)}
								alt=""
								loading="lazy"
							/>
						</li>
					);
				})}
				<li>and more</li>
			</ul>
			<span className="sr-only">
				McKinsey &amp; Company, ClickHouse, FOX, Shopee, Zomato, Turing, OLX,
				Juspay, POSCO DX, AIR Security, Aramisauto, Pocketpills, Basetool,
				Desync.ai
			</span>
		</>
	);
}
