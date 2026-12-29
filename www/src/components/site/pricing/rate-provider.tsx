import { count } from '../kit/numbers';
import { ProviderMark } from './provider-mark';
import { providerId } from './providers';
import type { Rates } from './rates';
import { rateUnit, readablePrice, unitCost, usd } from './rates';

const about: Record<string, string> = {
	'Corsair People':
		'Finds a person, a company or a work email. You pay for each record it finds, and a miss is free.',
	'Corsair Phone':
		'Finds a phone number from a LinkedIn profile. A number from the standard search uses 5 units, one from the deep search uses 250, and a miss is free.',
	'Corsair X':
		'Reads posts, replies, profiles and trends on X. A failed call is free.',
	'Corsair Social':
		'Reads creators and posts. You pay for each call, even if a creator lists no email.',
};

export type Price = {
	price: string;
	unit: string;
	floor: string;
	ops: string[];
};
// A provider's operations, together where they cost the same.
export function pricesOf(rows: Rates['rows'], perUsd: number) {
	const prices = new Map<string, Price>();
	const cheapest = [...rows].sort(
		(a, b) => (a.credits ?? a.minCredits) - (b.credits ?? b.minCredits),
	);
	for (const { description, credits, minCredits } of cheapest) {
		const [op] = description.split(' · ');
		const free = credits === 0 && !minCredits;
		const basis = rateUnit(description);
		const cost = unitCost(basis, credits ?? 0, minCredits);
		const { amount, unit } = readablePrice(cost.credits, basis, perUsd);
		const key = JSON.stringify([basis, credits === null, cost]);
		const entry = prices.get(key) ?? {
			price: credits === null ? 'By use' : free ? 'Free' : amount,
			unit: credits === null || free || !unit ? '' : 'per ' + unit,
			floor: cost.minimum
				? 'at least ' + usd(cost.minimum, perUsd) + ' a call'
				: '',
			ops: [],
		};
		entry.ops.push(op);
		prices.set(key, entry);
	}
	return [...prices.values()];
}

function Ops({ ops }: { ops: string[] }) {
	return (
		<ul>
			{ops.map((op) => (
				<li key={op} className="k-call">
					<code>{op}</code>
				</li>
			))}
		</ul>
	);
}
// One provider with all of its prices, or the ones that match a search.
export function Provider({
	name,
	prices,
	alone,
}: {
	name: string;
	prices: Price[];
	alone: boolean;
}) {
	const ops = prices.reduce((sum, { ops }) => sum + ops.length, 0);
	const limit = alone ? 12 : 4;
	return (
		<figure className="k-panel rt-provider">
			<figcaption>
				<ProviderMark name={name} />
				<strong>{name}</strong>
				<span>{count(ops, 'operation')}</span>
			</figcaption>
			{alone && about[name] && (
				<p className="rt-about">
					{about[name]}{' '}
					<a href={'/paid-tools/' + providerId(name).replace('corsair', '')}>
						See how to use it
					</a>
				</p>
			)}
			{prices.map(({ price, unit, floor, ops }) => (
				<div key={price + unit + floor} className="rt-price">
					<p>
						<strong>{price}</strong> {unit}
						{floor && <span>{floor}</span>}
					</p>
					<div>
						<Ops ops={ops.slice(0, limit)} />
						{ops.length > limit && (
							<details>
								<summary>{count(ops.length - limit, 'more operation')}</summary>
								<Ops ops={ops.slice(limit)} />
							</details>
						)}
					</div>
				</div>
			))}
		</figure>
	);
}
