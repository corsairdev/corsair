'use client';

import type { CSSProperties } from 'react';
import {
	CLAIM_HREF,
	ENTERPRISE_CAL_URL,
	hubMcpConnectUrl,
	hubPlanUrl,
} from '@/lib/site-links';
import { PlanMark } from '../drawing/page-drawings';
import { useLastApp } from '../integrations/last-app';
import { Choices } from '../kit/choices';
import { number } from '../kit/numbers';
import { TrackedLink } from '../tracked-link';
import { useChoice } from './budget';
import { CreditBar } from './credit-bar';
import type { Plan } from './plans';
import { everyPlan, plans, priceLabel } from './plans';
import './plan-cards.css';

const buttons: Record<string, [label: string, href: string]> = {
	Pro: ['Get Pro', hubPlanUrl('pro')],
	Team: ['Get Team', hubPlanUrl('team')],
	Enterprise: ['Book a call', ENTERPRISE_CAL_URL],
};

// Someone who comes from an app's page goes on with that app.
function StartFree({ className }: { className: string }) {
	const app = useLastApp();
	return (
		<TrackedLink
			className={className}
			href={app ? hubMcpConnectUrl(app.id) : CLAIM_HREF}
			cta={{ surface: 'pricing_free', plugin: app?.id }}
		>
			{!app
				? 'Start free'
				: app.name.length > 16
					? 'Connect your app'
					: 'Connect ' + app.name}
		</TrackedLink>
	);
}

function Card({ plan, level }: { plan: Plan; level: number }) {
	const { plan: chosen, spend, choose } = useChoice();
	const lit = chosen === level;
	const [label, href] = buttons[plan.name] ?? [];
	const look = lit ? 'as-start' : 'as-copy';
	return (
		<article data-lit={lit}>
			<h2>
				<button
					type="button"
					aria-pressed={lit}
					onClick={() => {
						spend(level + 1);
						choose(level);
					}}
				>
					{plan.name}
				</button>
				<PlanMark level={level} />
			</h2>
			<p className="bl-price">
				{priceLabel(plan)}
				{plan.price !== null && <span>a month</span>}
			</p>
			<p>
				{plan.price && plan.yearly
					? `$${number(plan.yearly)} a year, ${Math.round(100 - plan.yearly / plan.price / 0.12)}% less`
					: null}
			</p>
			{href ? (
				<a className={look} href={href}>
					{label}
				</a>
			) : (
				<StartFree className={look} />
			)}
			<ul>
				<li>
					{plan.credits ? (
						<>
							<strong>{number(plan.credits)}</strong> credits a month
						</>
					) : (
						'Custom credits'
					)}
				</li>
				{plan.includes.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</article>
	);
}
// A drawing for each thing on the board: no end, a pin board, a letter, coins.
const shared = [
	'M10 22c0-5.5 4-9 9-9 9.5 0 16.5 18 26 18 5 0 9-3.5 9-9s-4-9-9-9c-9.5 0-16.5 18-26 18-5 0-9-3.5-9-9Z',
	'M10 11h44v28H10ZM14 15h36v20H14ZM20 11V6m24 5V6M18.5 6h3m21 0h3M20 19l9-1 1 11-9 1ZM36 18l9 1-1 11-9-1Z',
	'M11 10h42v28H11ZM11 11l21 15 21-15',
	'M14 14c0-3.3 8-6 18-6s18 2.7 18 6-8 6-18 6-18-2.7-18-6Zv8c0 3.3 8 6 18 6s18-2.7 18-6v-8M14 22v8c0 3.3 8 6 18 6s18-2.7 18-6v-8',
].map((d) => (
	<svg key={d} viewBox="6 2 52 40" aria-hidden="true">
		<path d={d} />
	</svg>
));
export function PlanCards() {
	const { plan, choose } = useChoice();
	return (
		<section
			id="plans"
			aria-label="Plans"
			className="as-width bl-plans"
			style={{ '--lit': plan } as CSSProperties}
		>
			<CreditBar />
			<Choices
				label="Plans"
				options={plans}
				chosen={plan}
				pick={(next) => choose(next)}
			/>
			<div className="bl-cards">
				<div className="bl-lit" aria-hidden="true" />
				{plans.map((one, i) => (
					<Card key={one.name} plan={one} level={i} />
				))}
			</div>
			<div className="bl-hang">
				<div className="bl-every">
					<h3>
						Every plan has{' '}
						<span>{plans.map(({ name }) => name).join(', ')}</span>
					</h3>
					<dl>
						{everyPlan.map(([amount, name], i) => (
							<div key={name}>
								{shared[i]}
								<dt>{name}</dt>
								<dd>{amount}</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</section>
	);
}
