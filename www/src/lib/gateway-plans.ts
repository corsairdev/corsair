import { credits, members, packPrice, plans, yearly } from './plans';
import { ENTERPRISE_CAL_URL, hubMeSignInUrl, hubPlanUrl } from './site-links';

/**
 * Plans for an MCP URL (the gateway), moved here from lug.dev/pricing.
 * They match the products in Stripe: Pro and Team monthly and yearly,
 * Enterprise and credit packs; no subscription is Free. On 12-18 the pricing
 * doc set 1 credit = $0.001, added Team ($99) and the startup deals
 * (hub#1713). App actions are unlimited on every plan; credits pay for the
 * APIs that run on Corsair's account. The numbers come from ./plans. The SDK's
 * own plans are on /developers.
 */

export type Billing = 'month' | 'year';

export type GatewayPlan = {
	id: 'free' | 'pro' | 'team' | 'enterprise';
	name: string;
	price: string;
	/** Price per month when paid yearly; absent when the plan has no yearly price. */
	yearPrice?: string;
	per?: string;
	/** Shown under the price when paid yearly. */
	yearNote?: string;
	blurb: string;
	features: readonly string[];
	/** `yearHref` goes with the yearly price. */
	cta: { label: string; href: string; yearHref?: string; external?: boolean };
};

/** Pro ($192) and Team ($950) paid yearly: 20% off the monthly price. */
export const PRO_YEARLY_SAVING = '20%';

/** Credit packs, on every plan; pack credits never expire. */
export const CREDIT_PACK = packPrice + ' per 1,000';

/**
 * How the "worth up to" lines are worked out (the 12-18 pricing doc): every credit spent on Corsair People at
 * 2 credits a person lookup, priced at $0.026, the lowest public price for an Apollo person enrichment (Treg and
 * Monid catalogs, Dec 2026). Recheck that price every quarter.
 */
export const VALUE_NOTE =
	'"Worth up to" is what the credits would buy if every one went on Corsair People person lookups (2 credits each), priced at $0.026 a lookup, the lowest public price for an Apollo person enrichment in December 2026.';

const { free, pro, team } = plans;

export const GATEWAY_PLANS: readonly GatewayPlan[] = [
	{
		id: 'free',
		name: 'Free',
		price: '$0',
		blurb: 'For trying it with your own apps.',
		features: [
			free.connections + ' connections',
			members(free),
			'Unlimited app actions',
			credits(free) + ', worth up to $13 of data',
			`More credits at ${CREDIT_PACK}`,
		],
		cta: { label: 'Claim your URL', href: hubMeSignInUrl() },
	},
	{
		id: 'pro',
		name: 'Pro',
		price: '$' + pro.price,
		yearPrice: '$' + Math.round(pro.yearly / 12),
		per: '/month',
		yearNote: 'Billed ' + yearly(pro),
		blurb: 'For agents that work every day.',
		features: [
			'Unlimited connections',
			credits(pro) + ', worth up to $260 of data',
			members(pro),
			'Share integrations with your team',
			"Governance: see which apps and tools your team's agents use",
			'Everything in Free',
		],
		cta: {
			label: 'Get Pro',
			href: hubPlanUrl('pro'),
			yearHref: hubPlanUrl('pro-year'),
		},
	},
	{
		id: 'team',
		name: 'Team',
		price: '$' + team.price,
		yearPrice: '$' + Math.round(team.yearly / 12),
		per: '/month',
		yearNote: 'Billed ' + yearly(team),
		blurb: 'For a team whose agents work together.',
		features: [
			credits(team) + ', worth up to $1,300 of data',
			members(team) + ', at one price for the workspace',
			'Dedicated Slack support',
			'Everything in Pro',
		],
		cta: {
			label: 'Get Team',
			href: hubPlanUrl('team'),
			yearHref: hubPlanUrl('team-year'),
		},
	},
	{
		id: 'enterprise',
		name: 'Enterprise',
		price: 'Custom',
		blurb: 'For teams that need more seats and control.',
		features: [
			'Unlimited members and custom credits',
			'Data retention terms and a custom contract',
			'Priority support with an SLA',
			'Everything in Team',
		],
		cta: { label: 'Contact us', href: ENTERPRISE_CAL_URL, external: true },
	},
];
