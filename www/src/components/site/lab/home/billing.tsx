'use client';
import { memo, useState } from 'react';
import { CLAIM_HREF, ENTERPRISE_CAL_URL } from '@/lib/site-links';
import type { Plan } from './plans';
import { creditLabel, format, plans, priceLabel, usageScale } from './plans';
import { home } from './products';
import { jobs, snapshot } from './rates';
import { Tracks } from './tracks';

const buys = (credits: number, job: (typeof jobs)[number]) =>
	Math.floor(Math.round((credits / job.credits) * 1000) / 1000);
const [people, pages, searches] = jobs;
const board = jobs.slice(0, 6);

// Platform elevations grow from a single halt to a vaulted terminus.
function Platform({ level }: { level: number }) {
	return (
		<svg
			className="ae-platform"
			aria-hidden="true"
			viewBox="0 0 96 48"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.35"
		>
			<path d="M1 40.5H94m-89 3h74" opacity=".5" />
			{level === 0 && (
				<path d="M14 40V15m-5 1h17v4H9zM30 40v-6h24v6m-20 0v-6m16 0v-6m-20-3h24M72 40V11m0 4h9l3 3m-5 0h7" />
			)}
			{level === 1 && (
				<path d="M6 12l30 7 32-7-4 5-28 6-26-6zM35 40V23m3 17V23M18 40v-6h12v6m14 0v-6h13v6m19 0V19m-6 1h12v4H70zM14 18l20 11m24-11L38 29" />
			)}
			{level === 2 && (
				<path d="M3 19L27 8l21 11L69 8l24 11H3Zm4 3h82m-78 0v18m74-18v18M46 19v21m4-21v21M8 19l19-7 16 7m10 0 16-7 19 7M11 30l10-8m54 0 10 8m-49-8 10 8m4 0 10-8M18 40v-6h18v6m24 0v-6h18v6" />
			)}
			{level === 3 && (
				<>
					<path d="M3 40V23h13M80 23h13v17M7 40V27h8m66 0h8v13M16 40V22a35 35 0 0 1 64 0v18M20 40V23a31 31 0 0 1 56 0v17M20 23h56M23 32l9-9m41 9-9-9M32 23v17m32-17v17m-26 0V28h20v12M48 28v12M26 15l9 8m35-8-9 8M36 9l5 14M60 9l-5 14M48 8v3" />
					<circle cx="48" cy="16" r="4.6" />
					<path d="M48 13v3l2 1" />
				</>
			)}
		</svg>
	);
}

function Card({
	plan,
	level,
	selected,
	onSelect,
}: {
	plan: Plan;
	level: number;
	selected: boolean;
	onSelect: () => void;
}) {
	const custom = plan.price === null;
	return (
		<article data-selected={selected}>
			<h2>
				<button type="button" aria-pressed={selected} onClick={onSelect}>
					{plan.name}
				</button>
				<Platform level={level} />
			</h2>
			<div className="ae-price">
				{priceLabel(plan)}
				{!custom && <span>/ month</span>}
			</div>
			<p className="ae-yearly">
				{plan.yearly
					? `$${plan.yearly[0]} a month if you pay yearly`
					: custom
						? 'Priced with you on a call'
						: 'No card needed'}
			</p>
			<p className="ae-reason">{plan.reason}</p>
			<a
				className={selected ? 'as-start' : 'as-copy'}
				href={custom ? ENTERPRISE_CAL_URL : CLAIM_HREF}
			>
				{custom
					? 'Book a call'
					: plan.price === 0
						? 'Start free'
						: 'Get ' + plan.name}
			</a>
			<ul>
				<li>
					<strong>{creditLabel(plan)}</strong> credits
					{!custom && ' a month'}
					{plan.worth && (
						<small>Worth up to ${format(plan.worth)} of data</small>
					)}
				</li>
				{plan.includes.map((item) => (
					<li key={item}>{item}</li>
				))}
				{plan.extra && <li>Extra credits at {plan.extra} per 1,000</li>}
			</ul>
		</article>
	);
}

// One unit of slider travel per plan. The handle stays exactly where it is
// dropped; only the readout rounds, and only the card settles.
const ranges = plans.map((plan, i) => ({
	min: plans[i - 1]?.credits ?? usageScale.min,
	max: plan.credits ?? usageScale.max,
	step: usageScale.steps[i],
}));
function positionFor(credits: number) {
	const index = ranges.findIndex((range) => credits <= range.max);
	const { min, max } = ranges[index];
	return index + (credits - min) / (max - min);
}
function creditsAt(position: number, index: number) {
	const { min, max, step } = ranges[index];
	const steps = Math.round(((position - index) * (max - min)) / step);
	// Anything past a plan's limit belongs to the next one.
	return Math.min(max, min + Math.max(index ? 1 : 0, steps) * step);
}
const planPosition = (index: number) =>
	plans[index]?.credits === null ? index + 0.5 : index + 1;
function keyboardPosition(key: string, index: number, credits: number) {
	const { min, max, step } = ranges[index];
	switch (key) {
		case 'Home':
			return 0;
		case 'End':
			return plans.length;
		case 'PageUp':
			return index < plans.length - 1 ? planPosition(index + 1) : plans.length;
		case 'PageDown':
			return index > 0 ? planPosition(index - 1) : 0;
		case 'ArrowUp':
		case 'ArrowRight':
			return positionFor(
				Math.min(
					usageScale.max,
					credits +
						(credits === max ? (ranges[index + 1]?.step ?? step) : step),
				),
			);
		case 'ArrowDown':
		case 'ArrowLeft':
			return positionFor(Math.max(min, credits - step));
	}
}

const Cards = memo(function Cards({
	index,
	onSelect,
}: {
	index: number;
	onSelect: (position: number) => void;
}) {
	return (
		<div className="ae-plans">
			{plans.map((plan, i) => (
				<Card
					key={plan.name}
					plan={plan}
					level={i}
					selected={index === i}
					onSelect={() => onSelect(planPosition(i))}
				/>
			))}
		</div>
	);
});

const Board = memo(function Board({
	credits,
	index,
	onSelect,
}: {
	credits: number;
	index: number;
	onSelect: (position: number) => void;
}) {
	return (
		<section className="ae-credits" id="credits">
			<div className="as-width as-slice">
				<div className="ae-credits-top">
					<h2>What {format(credits)} credits buy.</h2>
					<div role="group" aria-label="Show a plan’s credits">
						{plans.map(
							(plan, i) =>
								plan.credits && (
									<button
										key={plan.name}
										type="button"
										aria-pressed={credits === plan.credits}
										onClick={() => onSelect(i + 1)}
									>
										{plan.name}
									</button>
								),
						)}
					</div>
				</div>
				<table className="ae-board">
					<thead>
						<tr>
							<th scope="col">Call</th>
							<th scope="col">Runs on</th>
							<th scope="col">Credits</th>
							<th scope="col">You get</th>
						</tr>
					</thead>
					<tbody>
						{board.map((job) => (
							<tr key={job.provider + job.action}>
								<th scope="row">{job.action}</th>
								<td>{job.provider}</td>
								<td>{job.credits}</td>
								<td>
									<strong>{format(buys(credits, job))}</strong> {job.result}
								</td>
							</tr>
						))}
					</tbody>
				</table>
				<p>
					Spend them on one API or mix them. Prices on{' '}
					<time dateTime={snapshot.date}>18 December 2026</time>.{' '}
					<a href={home + '/paid-apis#rates'}>All API prices</a>
				</p>
			</div>
		</section>
	);
});

export function Plans() {
	const [position, setPosition] = useState(() =>
		positionFor(usageScale.initial),
	);
	// A plan's own limit is covered by that plan.
	const index = Math.max(0, Math.ceil(position) - 1);
	const credits = creditsAt(position, index);
	const count = format(credits) + (credits === usageScale.max ? '+' : '');
	return (
		<>
			<div
				className="as-width ae-plan-wrap"
				style={
					{
						'--plans': plans.length,
						'--selected': index,
					} as React.CSSProperties
				}
			>
				<div className="ae-picker">
					<div>
						<strong aria-hidden="true">{count}</strong>
						<label htmlFor="usage">credits a month</label>
					</div>
					<p>
						{format(buys(credits, people))} people,{' '}
						{format(buys(credits, pages))} web pages or{' '}
						{format(buys(credits, searches))} searches
					</p>
				</div>
				<div className="ae-track">
					<div aria-hidden="true" className="ae-rail">
						<div style={{ width: (position / plans.length) * 100 + '%' }} />
						{plans.map(
							(plan) =>
								plan.credits && (
									<span key={plan.name}>{creditLabel(plan)}</span>
								),
						)}
					</div>
					<input
						id="usage"
						type="range"
						min={0}
						max={plans.length}
						step="any"
						value={position}
						aria-valuetext={
							count + ' credits a month, ' + plans[index].name + ' plan'
						}
						onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
						onKeyDown={(event) => {
							const next = keyboardPosition(event.key, index, credits);
							if (next === undefined) return;
							event.preventDefault();
							setPosition(next);
						}}
					/>
				</div>
				<div className="ae-ranges" role="group" aria-label="Plans">
					{plans.map((plan, i) => (
						<button
							key={plan.name}
							type="button"
							aria-pressed={index === i}
							onClick={() => setPosition(planPosition(i))}
						>
							{plan.name}
						</button>
					))}
				</div>
				<Cards index={index} onSelect={setPosition} />
			</div>
			<Board credits={credits} index={index} onSelect={setPosition} />
			<section className="ae-runout">
				<div className="as-width as-slice">
					<h2>At zero credits, your apps keep running.</h2>
					<Tracks />
					<dl>
						<div>
							<dt>Buy a pack</dt>
							<dd>$1.50 per 1,000 credits on any plan. They never expire.</dd>
						</div>
						<div>
							<dt>Set a spend limit</dt>
							<dd>
								On Pro and Team, extra credits bill in $5 steps and stop at the
								limit you choose.
							</dd>
						</div>
						<div>
							<dt>Wait for the refill</dt>
							<dd>Your plan’s credits come back each billing month.</dd>
						</div>
					</dl>
				</div>
			</section>
		</>
	);
}
