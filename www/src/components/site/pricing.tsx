'use client';

import Link from 'next/link';
import { useState } from 'react';

// Plans and features as on corsair.dev today. Yearly Pro is $192 a year ($16 a month, "Save 20%").
const CAL_URL = 'https://cal.com/dev-jain-ar3ec6/30min';

type Plan = {
	name: string;
	price: { monthly: string; yearly: string };
	per?: string;
	note?: { monthly: string; yearly: string };
	blurb: string;
	cta: { label: string; href: string; external?: boolean };
	features: string[];
	/** a second list under its own heading, for what a team gets */
	team?: string[];
	lead?: boolean;
};

const PLANS: Plan[] = [
	{
		name: 'Free',
		price: { monthly: '$0', yearly: '$0' },
		blurb: 'For trying it with your own apps.',
		cta: { label: 'Claim your URL', href: '#claim' },
		features: ['30 connections', '10,000 tool calls a month'],
	},
	{
		name: 'Pro',
		price: { monthly: '$20', yearly: '$16' },
		per: '/month',
		note: { monthly: 'or $192 a year', yearly: 'billed $192 yearly' },
		blurb: 'For agents that work every day.',
		cta: { label: 'Claim your URL', href: '#claim' },
		features: [
			'Unlimited connections',
			'100,000 tool calls a month',
			'Dedicated Slack support',
			'Everything in Free',
		],
		team: [
			'Share integrations with your team',
			"Governance: see which apps and tools your team's agents use",
		],
		lead: true,
	},
	{
		name: 'Enterprise',
		price: { monthly: 'Custom', yearly: 'Custom' },
		blurb: 'For teams that need more seats and control.',
		cta: { label: 'Contact us', href: CAL_URL, external: true },
		features: [
			'Custom seats',
			'Priority support with an SLA',
			'Everything in Pro',
		],
	},
];

export function Pricing() {
	const [yearly, setYearly] = useState(false);
	const period = yearly ? 'yearly' : 'monthly';

	return (
		<div className="pricing">
			<div className="billing" role="radiogroup" aria-label="Billing period">
				<i
					className="billing-mark"
					style={{ transform: `translateX(${yearly ? 100 : 0}%)` }}
				/>
				<button
					type="button"
					role="radio"
					aria-checked={!yearly}
					onClick={() => setYearly(false)}
				>
					Monthly
				</button>
				<button
					type="button"
					role="radio"
					aria-checked={yearly}
					onClick={() => setYearly(true)}
				>
					Yearly <span className="save">Save 20%</span>
				</button>
			</div>

			<ul className="plans">
				{PLANS.map((p) => (
					<li key={p.name} className={`card${p.lead ? ' lead' : ''}`}>
						<div className="card-body plan">
							<span className="eyebrow">{p.name}</span>
							<div className="price">
								<b>{p.price[period]}</b>
								{p.per && <span>{p.per}</span>}
							</div>
							{/* every card keeps this line so the buttons line up */}
							<p className="price-note">{p.note ? p.note[period] : '\u00a0'}</p>
							<p className="plan-blurb">{p.blurb}</p>
							{p.cta.external ? (
								<a
									className="btn outline plan-cta"
									href={p.cta.href}
									target="_blank"
									rel="noreferrer"
								>
									{p.cta.label}
								</a>
							) : (
								<a
									className={`btn plan-cta ${p.lead ? 'primary' : 'outline'}`}
									href={p.cta.href}
								>
									{p.cta.label}
								</a>
							)}
							<ul className="plan-features">
								{p.features.map((f) => (
									<li key={f}>{f}</li>
								))}
							</ul>
							{p.team ? (
								<>
									<span className="plan-sub">For teams</span>
									<ul className="plan-features">
										{p.team.map((f) => (
											<li key={f}>{f}</li>
										))}
									</ul>
								</>
							) : null}
						</div>
					</li>
				))}
			</ul>

			<p className="pricing-foot">
				Building on the SDK?{' '}
				<Link href="/developers">See Hub and SDK plans</Link>
			</p>
		</div>
	);
}
