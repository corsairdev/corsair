import { CLAIM_HREF, ENTERPRISE_CAL_URL } from './site-links';

/**
 * Plans for an MCP URL (the gateway), moved here from lug.dev/pricing.
 * They match the products in Stripe: Pro monthly and yearly, Enterprise and
 * credit packs; no subscription is Free. Pro became 10,000 credits a month and
 * $5 per 1,000 extra on the 11-20 call. On 12-10 the redesign priced plans in
 * connections and tool calls (Free 30, Pro unlimited; Hub enforces it from
 * hub#1478) and moved governance to Pro. Keep these in step with the home
 * page's cards (components/site/pricing.tsx). The SDK's own plans are on /developers.
 */

export type Billing = 'month' | 'year';

export type GatewayPlan = {
	id: 'free' | 'pro' | 'enterprise';
	name: string;
	price: string;
	/** Price per month when paid yearly; absent when the plan has no yearly price. */
	yearPrice?: string;
	per?: string;
	/** Shown under the price when paid yearly. */
	yearNote?: string;
	blurb: string;
	features: readonly string[];
	cta: { label: string; href: string; external?: boolean };
};

/** Pro paid yearly: $192, i.e. $16 a month, 20% off the monthly price. */
export const PRO_YEARLY_SAVING = '20%';

export const DEALS_MAIL =
	'mailto:team@corsair.dev?subject=Corsair%20startup%20discount';

export const GATEWAY_PLANS: readonly GatewayPlan[] = [
	{
		id: 'free',
		name: 'Free',
		price: '$0',
		blurb: 'For trying it with your own apps.',
		features: [
			'30 connections',
			'10,000 tool calls a month',
			'100 credits a month',
			'5 GB of files',
		],
		cta: { label: 'Claim your URL', href: CLAIM_HREF },
	},
	{
		id: 'pro',
		name: 'Pro',
		price: '$20',
		yearPrice: '$16',
		per: '/month',
		yearNote: 'Billed $192 a year',
		blurb: 'For agents that work every day.',
		features: [
			'Unlimited connections',
			'100,000 tool calls a month',
			'10,000 credits a month',
			'More credits at $5 per 1,000',
			'Share integrations with your team',
			"Governance: see which apps and tools your team's agents use",
			'Dedicated Slack support',
			'Everything in Free',
		],
		cta: { label: 'Claim your URL', href: CLAIM_HREF },
	},
	{
		id: 'enterprise',
		name: 'Enterprise',
		price: 'Custom',
		blurb: 'For teams that need more seats and control.',
		features: [
			'Custom seats',
			'Priority support with an SLA',
			'Everything in Pro',
		],
		cta: { label: 'Contact us', href: ENTERPRISE_CAL_URL, external: true },
	},
];
