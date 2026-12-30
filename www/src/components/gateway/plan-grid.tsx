'use client';

import { useState } from 'react';
import type { Billing } from '@/lib/gateway-plans';
import { GATEWAY_PLANS, PRO_YEARLY_SAVING } from '@/lib/gateway-plans';

/** The four plans with a Monthly / Yearly switch; Pro and Team have yearly prices. Monthly is what the server renders. */
export function PlanGrid() {
	const [billing, setBilling] = useState<Billing>('month');
	return (
		<div className="mt-10">
			<fieldset className="mb-6 inline-flex border border-border bg-card p-1">
				<legend className="sr-only">Billing period</legend>
				{(['month', 'year'] as const).map((b) => (
					<button
						key={b}
						type="button"
						aria-pressed={billing === b}
						onClick={() => setBilling(b)}
						className={`touch-manipulation px-4 py-1.5 text-sm font-medium transition-colors ${
							billing === b
								? 'bg-foreground text-background'
								: 'text-muted-foreground hover:text-foreground'
						}`}
					>
						{b === 'month' ? 'Monthly' : 'Yearly'}
						{b === 'year' ? (
							<span
								className={`ml-2 font-[family-name:var(--font-code)] text-[11px] ${
									billing === b ? 'text-background/70' : 'text-primary'
								}`}
							>
								Save {PRO_YEARLY_SAVING}
							</span>
						) : null}
					</button>
				))}
			</fieldset>

			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
				{GATEWAY_PLANS.map((plan) => {
					const yearly = billing === 'year' && plan.yearPrice;
					const pro = plan.id === 'pro';
					return (
						<article
							key={plan.id}
							aria-labelledby={`plan-${plan.id}`}
							className={`flex flex-col border bg-card p-6 ${pro ? 'border-primary' : 'border-border'}`}
						>
							<h2
								id={`plan-${plan.id}`}
								className="font-[family-name:var(--font-code)] text-xs font-medium uppercase tracking-[0.06em] text-primary"
							>
								{plan.name}
							</h2>
							<p className="mt-3 flex items-baseline gap-1">
								<span className="font-[family-name:var(--font-sign)] text-4xl tracking-[0.02em] text-foreground">
									{yearly ? plan.yearPrice : plan.price}
								</span>
								{plan.per ? (
									<span className="text-sm text-foreground/40">{plan.per}</span>
								) : null}
							</p>
							<p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-muted-foreground">
								{yearly && plan.yearNote ? (
									<span className="block">{`${plan.yearNote}.`}</span>
								) : null}
								<span>{plan.blurb}</span>
							</p>
							<a
								href={(yearly && plan.cta.yearHref) || plan.cta.href}
								className={`mt-5 inline-flex touch-manipulation items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium no-underline transition-colors ${
									pro
										? 'bg-primary text-primary-foreground hover:bg-primary/85'
										: 'border border-border bg-card text-foreground hover:bg-background'
								}`}
								{...(plan.cta.external
									? { target: '_blank', rel: 'noopener noreferrer' }
									: {})}
							>
								{plan.cta.label}
								{plan.cta.external ? (
									<span className="sr-only"> (opens in a new tab)</span>
								) : null}
							</a>
							<ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
								{plan.features.map((f) => (
									<li
										key={f}
										className="flex gap-2 text-sm leading-snug text-foreground"
									>
										<span aria-hidden className="text-primary">
											✓
										</span>
										{f}
									</li>
								))}
							</ul>
						</article>
					);
				})}
			</div>
		</div>
	);
}
