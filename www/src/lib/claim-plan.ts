// A paid plan picked on the pricing page. It travels in the address: /start
// keeps it as `plan=`, the hand-off puts it on Hub's /me redirect, and Hub
// opens that plan's checkout right after sign-in (hub apps/app
// src/lib/plan-pick.ts reads the same values).
import { GATEWAY_PLANS } from './gateway-plans';

const CLAIM_PLANS = ['pro', 'team', 'pro-year', 'team-year'] as const;
export type ClaimPlan = (typeof CLAIM_PLANS)[number];

/** A known plan, or '' for none. `unknown`: it comes from the address, which anyone can edit. */
export function claimPlan(value: unknown): ClaimPlan | '' {
	return CLAIM_PLANS.find((plan) => plan === value) ?? '';
}

/** `&plan=<plan>` for Hub's redirect, or nothing. */
export function planParam(plan: string | undefined): string {
	const known = claimPlan(plan);
	return known ? `&plan=${known}` : '';
}

/** "Team, $99 a month" or "Team, billed $950 a year", as the pricing page has it. */
export function planLine(plan: ClaimPlan): string {
	const yearly = plan.endsWith('-year');
	const listed = GATEWAY_PLANS.find((p) => p.id === plan.replace(/-year$/, ''));
	if (!listed) return '';
	return yearly && listed.yearNote
		? `${listed.name}, ${listed.yearNote.replace(/^B/, 'b')}`
		: `${listed.name}, ${listed.price} a month`;
}
