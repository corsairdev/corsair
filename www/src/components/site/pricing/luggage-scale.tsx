'use client';

import { useState } from 'react';
import { edge, hair, outline, Shade } from '../drawing/ironwork';
import { repeat } from '../drawing/line';
import { ProviderMark } from './provider-mark';
import '../drawing/ironwork.css';
import './luggage-scale.css';

export type Weighed = {
	name: string;
	title: string;
	// How the price adds up, in one line.
	sum: string;
	dollars: number;
	credits: number;
};
const money = (dollars: number) =>
	dollars.toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
		maximumFractionDigits: 4,
	});
const own: Weighed = {
	name: 'Slack',
	title: 'Read your Slack threads',
	sum: 'Calls to your own apps are free on every plan.',
	dollars: 0,
	credits: 0,
};
// The dial, the column and the platform of a station's luggage scale.
const cx = 190;
const cy = 150;
const radius = 126;
const point = (r: number, turn: number) => {
	const a = ((-135 + turn * 270) * Math.PI) / 180;
	return [cx + r * Math.sin(a), cy - r * Math.cos(a)].map((v) => +v.toFixed(2));
};

// How big a job's bag is. A dollar amount four times as large is a bag about
// twice as wide.
const size = (dollars: number) => 0.42 + Math.sqrt(dollars / 0.4) * 0.8;
const lean = [0, -9, 8, -5, 7, -4];
const shelf = { x: 384, y: 438, room: 404 };

export function LuggageScale({ jobs }: { jobs: Weighed[] }) {
	const rows = [own, ...jobs].sort((a, b) => a.dollars - b.dollars);
	const [chosen, setChosen] = useState<string[]>(['Reducto']);
	const picked = rows.filter((row) => chosen.includes(row.name));
	const total = picked.reduce((sum, row) => sum + row.dollars, 0);
	const credits = picked.reduce((sum, row) => sum + row.credits, 0);
	const full = Math.max(0.4, Math.ceil(total / 0.4 - 1e-9) * 0.4);
	// The largest bag goes at the bottom. A tall pile shrinks to fit.
	const bags = picked.filter((row) => row.dollars > 0).reverse();
	const tall = bags.reduce((sum, row) => sum + size(row.dollars) * 112, 0);
	const fit = Math.min(1, shelf.room / Math.max(1, tall));
	let level = shelf.y;
	const pile = bags.map((row, i) => {
		const scale = size(row.dollars) * fit;
		const y = level;
		level -= 112 * scale;
		return { name: row.name, scale, y, x: shelf.x + lean[i % lean.length] };
	});
	const line =
		picked.length === 0
			? 'Pick one job or more to weigh them.'
			: picked.length === 1
				? picked[0].sum
				: picked.length +
					' jobs together cost ' +
					money(total) +
					'. They take ' +
					credits.toLocaleString('en-US') +
					' credits from your plan.';
	const toggle = (name: string) =>
		setChosen(
			chosen.includes(name)
				? chosen.filter((one) => one !== name)
				: [...chosen, name],
		);
	return (
		<div className="ls">
			<svg
				className="as-draft iron"
				viewBox="0 0 560 486"
				role="img"
				aria-label={
					picked.map((row) => row.title).join(', ') +
					': ' +
					money(total) +
					' on the scale.'
				}
			>
				<defs>
					<Shade id="ls-shade" />
				</defs>
				<g fill="var(--background)">
					<path
						d={`M${cx - 26} 270L${cx - 34} 440H${cx + 34}L${cx + 26} 270Z`}
						strokeWidth={outline}
					/>
					<path
						d={`M${cx + 6} 270L${cx + 10} 440H${cx + 34}L${cx + 26} 270Z`}
						fill="url(#ls-shade)"
						stroke="none"
					/>
					<path
						d={`M${cx - 16} 290L${cx - 21} 424H${cx + 2}L${cx + 1} 290Z`}
						strokeWidth={hair}
					/>
					<path d={`M${cx - 52} 438h348v12h-348Z`} strokeWidth={outline} />
					<path
						d={`M${cx - 30} 466h26v10h-26ZM${cx + 246} 466h26v10h-26ZM${cx - 44} 450h332v16h-332Z`}
						strokeWidth={edge}
					/>
					<path
						d={`M${cx - 44} 450h332v16h-332Z`}
						fill="url(#ls-shade)"
						stroke="none"
					/>
				</g>
				<path d="M0 476H560" strokeWidth={outline} />
				<g fill="var(--background)">
					<circle cx={cx} cy={cy} r={radius + 14} strokeWidth="2.4" />
					<circle cx={cx} cy={cy} r={radius + 9} strokeWidth={hair} />
					<circle
						cx={cx}
						cy={cy}
						r={radius}
						strokeWidth={edge}
						className="ls-face"
					/>
				</g>
				<path
					d={repeat(81, (i) => {
						const long = i % 20 === 0 ? 20 : i % 10 === 0 ? 14 : 9;
						return `M${point(radius - 4, i / 80)}L${point(radius - long, i / 80)}`;
					})}
					strokeWidth="1.2"
				/>
				{[0, 0.25, 0.5, 0.75, 1].map((turn) => {
					const [x, y] = point(radius - 38, turn);
					return (
						<text key={turn} x={x} y={y + 5} textAnchor="middle">
							{turn ? money(full * turn) : '$0'}
						</text>
					);
				})}
				<text x={cx} y={cy + 98} textAnchor="middle" className="ls-sum">
					{money(total)}
				</text>
				<g
					className="ls-needle"
					style={{
						transformOrigin: `${cx}px ${cy}px`,
						transform: `rotate(${-135 + (total / full) * 270}deg)`,
					}}
				>
					<path
						d={`M${cx - 3} ${cy + 24}L${cx - 1} ${cy - radius + 12}h2L${cx + 3} ${cy + 24}Z`}
					/>
				</g>
				<circle cx={cx} cy={cy} r="8" fill="currentColor" />
				<circle cx={cx} cy={cy} r="3" fill="var(--background)" stroke="none" />
				{pile.map(({ name, scale, x, y }) => (
					<g
						key={name}
						className="ls-bag"
						fill="var(--background)"
						style={{
							transform: `translate(${x}px, ${y}px) scale(${scale.toFixed(3)})`,
						}}
					>
						<g className="ls-drop">
							<path
								d="M-24 -110v-14a6 6 0 0 1 6 -6h36a6 6 0 0 1 6 6v14"
								fill="none"
								strokeWidth="6"
							/>
							<path
								d="M-24 -110v-14a6 6 0 0 1 6 -6h36a6 6 0 0 1 6 6v14"
								fill="none"
								strokeWidth="3"
								stroke="var(--background)"
							/>
							<rect
								x="-84"
								y="-112"
								width="168"
								height="112"
								rx="9"
								strokeWidth={outline}
								className="ls-face"
							/>
							<rect
								x="-78"
								y="-106"
								width="156"
								height="100"
								rx="5"
								fill="none"
								strokeWidth={hair}
							/>
							<rect
								x="58"
								y="-111"
								width="25"
								height="110"
								rx="7"
								fill="url(#ls-shade)"
								stroke="none"
							/>
							<path
								d="M-58 -112h16v112h-16ZM42 -112h16v112h-16ZM-61 -74h22v14h-22ZM39 -74h22v14h-22Z"
								strokeWidth={edge}
							/>
							<path
								d="M-84 -92q14 -2 18 -20M84 -92q-14 -2 -18 -20M-84 -20q14 2 18 20M84 -20q-14 2 -18 20"
								fill="none"
								strokeWidth="1.2"
							/>
							<rect
								x="-25"
								y="-79"
								width="50"
								height="50"
								strokeWidth={edge}
								className="ls-label"
							/>
							<foreignObject x="-25" y="-79" width="50" height="50">
								<span className="ls-mark">
									<ProviderMark name={name} />
								</span>
							</foreignObject>
						</g>
					</g>
				))}
			</svg>
			<div>
				<ul>
					{rows.map((row) => (
						<li key={row.name}>
							<button
								type="button"
								role="checkbox"
								aria-checked={chosen.includes(row.name)}
								onClick={() => toggle(row.name)}
							>
								<svg className="ls-tick" viewBox="0 0 20 20" aria-hidden="true">
									<path d="M4.5 10.5l4 4l7.5-8.5" />
								</svg>
								<span className="ls-icon">
									<ProviderMark name={row.name} />
								</span>
								<span>
									<strong>{row.title}</strong>
									<small>{row.name}</small>
								</span>
								<b>{row.dollars ? money(row.dollars) : 'Free'}</b>
							</button>
						</li>
					))}
				</ul>
				<p aria-live="polite">{line}</p>
			</div>
		</div>
	);
}
