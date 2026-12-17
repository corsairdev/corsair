'use client';
import { useState } from 'react';
import { GATEWAY_PLANS, PRO_YEARLY_SAVING } from '@/lib/gateway-plans';
import { snapshot } from './rates';
export function Plans() {
	const [annual, setAnnual] = useState(false);
	return (
		<>
			<div className="as-options" role="group" aria-label="Billing frequency">
				<button
					type="button"
					aria-pressed={!annual}
					onClick={() => setAnnual(false)}
				>
					Monthly
				</button>
				<button
					type="button"
					aria-pressed={annual}
					onClick={() => setAnnual(true)}
				>
					Yearly · save {PRO_YEARLY_SAVING}
				</button>
			</div>
			<div className="ae-plans">
				{GATEWAY_PLANS.map((plan) => (
					<article key={plan.id}>
						<h2>{plan.name}</h2>
						<p>{plan.blurb}</p>
						<div className="ae-price">
							{annual && plan.yearPrice ? plan.yearPrice : plan.price}
							<span>{plan.per}</span>
						</div>
						<span>
							{annual ? plan.yearNote : plan.yearNote?.replace('Billed', 'Or')}
						</span>
						<a
							className={plan.id === 'pro' ? 'as-start' : 'as-copy'}
							href={plan.cta.href}
						>
							{plan.cta.label}
						</a>
						<ul>
							{plan.features.map((line) => (
								<li key={line}>{line.replace('Governance: see', 'See')}</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</>
	);
}

function estimate(amount: number, price: number, unit: string) {
	// Whole calls, tokens, seconds or provider credits. Cost-based rows
	// measure budget in dollars, independently of the credit pack price.
	if (unit.startsWith('Per $1'))
		return '$' + (amount / price).toFixed(2) + ' of cost';
	const factor = unit === 'Per million tokens' ? 1_000_000 : 1;
	const units = Math.floor((amount * 1000 * factor) / Math.round(price * 1000));
	return units.toLocaleString('en-US') + (factor !== 1 ? ' tokens' : '');
}
export function Converter() {
	const [value, setValue] = useState('100');
	const credits = Number(value);
	const valid =
		/^\d+$/.test(value) && Number.isSafeInteger(credits * 1_000_000_000);
	return (
		<div className="ae-converter">
			<div className="ae-amount">
				<label>
					Credit balance
					<input
						type="number"
						min="0"
						step="1"
						value={value}
						onChange={(e) => setValue(e.target.value)}
						aria-invalid={!valid}
					/>
				</label>
				<div className="as-options">
					{[100, 1000, 10000].map((n) => (
						<button
							key={n}
							type="button"
							aria-pressed={value === String(n)}
							onClick={() => setValue(String(n))}
						>
							{n.toLocaleString('en-US')}
						</button>
					))}
				</div>
			</div>
			{!valid && (
				<p role="alert">Enter a whole number of credits from 0 to 9,007,199.</p>
			)}
			<table>
				<caption>
					Corsair Cloud rates ·{' '}
					<time dateTime={snapshot.date}>{snapshot.date}</time>
				</caption>
				<thead>
					<tr>
						<th>API</th>
						<th>Unit</th>
						<th>Credits</th>
						<th aria-live="polite">
							{valid ? 'With ' + credits.toLocaleString('en-US') : 'Estimate'}
						</th>
					</tr>
				</thead>
				<tbody>
					{snapshot.rates.map(([name, unit, price]) => (
						<tr key={name + unit}>
							<th scope="row">{name}</th>
							<td>{unit}</td>
							<td>{price}</td>
							<td>{valid ? estimate(credits, price, unit) : '—'}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
