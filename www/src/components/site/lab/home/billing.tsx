'use client';
import { memo, useState } from 'react';
import { CLAIM_HREF, ENTERPRISE_CAL_URL } from '@/lib/site-links';
import type { Plan } from './plans';
import {
	callsLabel,
	creditLabel,
	customExample,
	format,
	free,
	plans,
	priceLabel,
	usageScale,
} from './plans';
import { home } from './products';
import { RateTable } from './rate-table';
import { jobs, snapshot } from './rates';

function amount(total: number, job: (typeof jobs)[number]) {
	const units = Math.floor((total * 1000) / Math.round(job.credits * 1000));
	if (job.result === 'minutes of audio')
		return format(Math.floor(units / 60)) + ' hours of audio';
	if (job.result === 'characters')
		return format(units * job.multiplier) + ' characters';
	return (job.variable ? 'Up to ' : '') + format(units) + ' ' + job.result;
}
function Balance({ plan }: { plan: Plan }) {
	const balance = plan.credits ?? customExample;
	return (
		<section className="ae-credits" id="credits">
			<div className="as-width as-slice ae-balance">
				<div className="as-heading">
					<h2>One balance, every API.</h2>
					<a href={home + '/paid-apis'} className="as-link">
						How paid APIs work
					</a>
				</div>
				<p>
					{plan.credits === null
						? plan.name +
							' includes a custom balance. Here’s an example with ' +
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
			{level >= 3 && (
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
			<Platform level={level} />
			<h2>
				<button type="button" aria-pressed={selected} onClick={onSelect}>
					{plan.name}
				</button>
				{selected && <span>Recommended</span>}
			</h2>
			<p>{plan.line}</p>
			<div className="ae-price">
				{priceLabel(plan)}
				{!custom && <span>/ month</span>}
			</div>
			<a
				className={selected ? 'as-start' : 'as-copy'}
				href={custom ? ENTERPRISE_CAL_URL : CLAIM_HREF}
			>
				{custom
					? 'Book a call'
					: plan.price === 0
						? 'Start free'
						: 'Sign up for ' + plan.name}
			</a>
			<ul>
				<li>
					<span>
						<strong>{callsLabel(plan)}</strong> tool calls / month
					</span>
				</li>
				<li>
					<span>
						<strong>{creditLabel(plan)}</strong> credits / month
					</span>
				</li>
				<li>
					{plan.price === 0
						? 'Unlimited connected apps'
						: 'Everything in ' + free.name}
				</li>
				<li>
					{custom
						? 'Volume pricing'
						: plan.members
							? plan.members + ' team members on the board'
							: plan.price === 0
								? 'Approval modes per account'
								: 'One balance for all paid APIs'}
				</li>
			</ul>
		</article>
	);
}

// One unit of slider travel per plan. Keep the native thumb position separate
// from the rounded readout, including when a drag ends between two steps.
const ranges = plans.map((plan, index) => {
	const min = plans[index - 1]?.calls ?? usageScale.min;
	const max = plan.price === null ? usageScale.max : plan.calls;
	const step =
		plan === free
			? usageScale.freeStep
			: plan.price === null
				? usageScale.customStep
				: usageScale.paidStep;
	// Keep the first half-thousand over Free reachable from either direction.
	const first = plans[index - 1] === free ? usageScale.freeStep : step;
	return { min, max, step, first };
});

function positionFor(calls: number) {
	const index = ranges.findIndex((range) => calls <= range.max);
	const { min, max } = ranges[index];
	return index + (calls - min) / (max - min);
}

function callsAt(position: number, index: number) {
	const { min, max, step, first } = ranges[index];
	const offset = (position - index) * (max - min);
	if (index === 0 && offset < step / 2) return min;
	if (offset < (first + step) / 2) return min + first;
	return min + Math.round(offset / step) * step;
}

function planPosition(index: number) {
	const { min, max } = ranges[index];
	return plans[index].price === null
		? positionFor(Math.min(max, min * 2))
		: index + 1;
}

function keyboardPosition(key: string, index: number, calls: number) {
	const { min, max, step, first } = ranges[index];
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
			if (calls === max)
				return positionFor(calls + (ranges[index + 1]?.first ?? 0));
			return positionFor(min + (Math.floor((calls - min) / step) + 1) * step);
		case 'ArrowDown':
		case 'ArrowLeft':
			if (calls <= min + first) return positionFor(min);
			return positionFor(calls === min + step ? min + first : calls - step);
	}
}

const Recommendations = memo(function Recommendations({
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
const CreditEstimate = memo(Balance);

export function Plans() {
	const [position, setPosition] = useState(() =>
		positionFor(usageScale.initial),
	);
	// The limit itself is covered by the lower plan.
	const index = Math.max(0, Math.ceil(position) - 1);
	const selected = plans[index];
	const calls = callsAt(position, index);
	const count = format(calls) + (calls === usageScale.max ? '+' : '');
	const quote =
		selected.price === null
			? 'custom pricing'
			: priceLabel(selected) + ' a month';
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
					<strong aria-hidden="true">{count}</strong>
					<label htmlFor="usage">Tool calls a month</label>
					<output htmlFor="usage" aria-live="polite">
						{selected.name} · {quote}
					</output>
				</div>
				<div className="ae-track">
					<div aria-hidden="true" className="ae-rail">
						<div style={{ width: (position / plans.length) * 100 + '%' }} />
						{plans.slice(0, -1).map((plan) => (
							<span key={plan.name}>{callsLabel(plan, true)}</span>
						))}
					</div>
					<input
						id="usage"
						type="range"
						min={0}
						max={plans.length}
						step="any"
						value={position}
						aria-valuetext={
							count + ' tool calls a month, ' + selected.name + ' plan'
						}
						onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
						onKeyDown={(event) => {
							const next = keyboardPosition(event.key, index, calls);
							if (next === undefined) return;
							event.preventDefault();
							setPosition(next);
						}}
					/>
				</div>
				<div className="ae-ranges" aria-hidden="true">
					{plans.map((plan, i) => (
						<span key={plan.name} data-selected={index === i}>
							{plan.name}
						</span>
					))}
				</div>
				<Recommendations index={index} onSelect={setPosition} />
			</div>
			<CreditEstimate plan={selected} />
		</>
	);
}
