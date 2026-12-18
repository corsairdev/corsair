'use client';
import { useState } from 'react';
import { CLAIM_HREF, ENTERPRISE_CAL_URL } from '@/lib/site-links';
import type { Plan } from './plans';
import { callsLabel, format, growthExample, plans, priceLabel } from './plans';
import { home } from './products';
import { RateTable } from './rate-table';
import { jobs, snapshot } from './rates';

function stop(plan: Plan) {
	return (
		new Intl.NumberFormat('en-US', { notation: 'compact' }).format(plan.calls) +
		(plan.name === 'Growth' ? '+' : '')
	);
}
function amount(total: number, job: (typeof jobs)[number]) {
	const units = Math.floor((total * 1000) / Math.round(job.credits * 1000));
	if (job.result === 'minutes of audio')
		return format(Math.floor(units / 60)) + ' hours of audio';
	if (job.result === 'characters')
		return format(units * job.multiplier) + ' characters';
	return (job.variable ? 'Up to ' : '') + format(units) + ' ' + job.result;
}
function Balance({ plan }: { plan: Plan }) {
	const balance = plan.credits ?? growthExample;
	return (
		<section className="as-band" id="credits">
			<div className="as-width as-slice ae-balance">
				<div className="as-heading">
					<h2>One balance, every API.</h2>
					<a href={home + '/paid-apis'} className="as-link">
						How paid APIs work
					</a>
				</div>
				<p>
					{plan.credits === null
						? 'Growth includes a custom balance. Here’s an example with ' +
							format(balance) +
							' credits.'
						: 'With ' +
							plan.name +
							', spend your ' +
							format(balance) +
							' monthly credits on any mix of paid APIs.'}
				</p>
				<table>
					<caption>
						Corsair Cloud rates ·{' '}
						<time dateTime={snapshot.date}>{snapshot.date}</time>
					</caption>
					<thead>
						<tr>
							<th>What you do</th>
							<th>Provider</th>
							<th>Credits</th>
							<th>With {format(balance)} credits</th>
						</tr>
					</thead>
					<tbody>
						{jobs.slice(0, 7).map((job) => (
							<tr key={job.provider + job.action}>
								<th scope="row">{job.action}</th>
								<td>{job.provider}</td>
								<td>
									{job.variable ? 'From ' : ''}
									{job.credits}
								</td>
								<td>{amount(balance, job)}</td>
							</tr>
						))}
					</tbody>
				</table>
				<details>
					<summary>View all API prices</summary>
					<RateTable />
				</details>
			</div>
		</section>
	);
}
function Card({
	plan,
	selected,
	onSelect,
}: {
	plan: Plan;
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
				{selected && <span>Selected</span>}
			</h2>
			<div className="ae-price">
				{priceLabel(plan)}
				{!custom && <span>/ month</span>}
			</div>
			<p>{plan.line}</p>
			<ul>
				<li>{callsLabel(plan)} tool calls per month</li>
				<li>
					{custom
						? 'Custom credits'
						: format(plan.credits) + ' credits per month'}
				</li>
				<li>
					{plan.name === 'Starter' ? 'Everything in Free' : 'Unlimited apps'}
				</li>
				<li>
					{custom
						? 'Volume pricing'
						: plan.name === 'Pro'
							? plan.members + ' team members on the board'
							: plan.name === 'Starter'
								? 'Paid APIs on one balance'
								: 'Approval modes per account'}
				</li>
			</ul>
			<a
				className={selected ? 'as-start' : 'as-copy'}
				href={custom ? ENTERPRISE_CAL_URL : CLAIM_HREF}
			>
				{custom
					? 'Book a call'
					: plan.name === 'Free'
						? 'Start free'
						: 'Sign up for ' + plan.name}
			</a>
		</article>
	);
}
export function Plans() {
	const [index, setIndex] = useState(1);
	const selected = plans[index];
	const choice = callsLabel(selected) + ' tool calls a month';
	return (
		<>
			<div className="as-width ae-plan-wrap">
				<div className="ae-picker">
					<label htmlFor="usage">Monthly tool calls</label>
					<span aria-live="polite">
						{selected.name} · {choice}
					</span>
					<div className="ae-track">
						<div aria-hidden="true" className="ae-rail">
							<div
								style={{ width: (index / (plans.length - 1)) * 100 + '%' }}
							/>
							{plans.map((p) => (
								<i key={p.name} />
							))}
						</div>
						<input
							id="usage"
							type="range"
							min={0}
							max={plans.length - 1}
							step={1}
							value={index}
							aria-valuetext={choice + ', ' + selected.name + ' plan'}
							onChange={(event) => setIndex(event.currentTarget.valueAsNumber)}
						/>
					</div>
					<div className="ae-stops">
						{plans.map((plan, i) => (
							<button
								key={plan.name}
								type="button"
								aria-pressed={index === i}
								onClick={() => setIndex(i)}
								aria-label={stop(plan) + ' · ' + plan.name}
							>
								{stop(plan)}
								<span>{plan.name}</span>
							</button>
						))}
					</div>
				</div>
				<div className="ae-plans">
					{plans.map((plan, i) => (
						<Card
							key={plan.name}
							plan={plan}
							selected={index === i}
							onSelect={() => setIndex(i)}
						/>
					))}
				</div>
			</div>
			<Balance plan={selected} />
		</>
	);
}
