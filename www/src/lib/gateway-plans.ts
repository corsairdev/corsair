import { CLAIM_HREF, claimHref, ENTERPRISE_CAL_URL } from './site-links';

/**
 * Plans for an MCP URL (the gateway), moved here from lug.dev/pricing.
 * They match the products in Stripe: Pro and Team monthly and yearly,
 * Enterprise and credit packs; no subscription is Free. On 12-18 the pricing
 * doc set 1 credit = $0.001, added Team ($99) and the startup deals
 * (hub#1713). App actions are unlimited on every plan; credits pay for the
 * APIs that run on Corsair's account. Keep these in step with the home page's
 * cards (components/site/pricing.tsx). The SDK's own plans are on /developers.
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
	/** `yearHref` goes with the yearly price: the plan is kept through sign-up to its checkout. */
	cta: { label: string; href: string; yearHref?: string; external?: boolean };
};

/** Pro ($192) and Team ($950) paid yearly: 20% off the monthly price. */
export const PRO_YEARLY_SAVING = '20%';

/** Credit packs, on every plan; pack credits never expire. */
export const CREDIT_PACK = '$1.50 per 1,000';

/**
 * How the "worth up to" lines are worked out (the 12-18 pricing doc): every credit spent on Corsair People at
 * 2 credits a person lookup, priced at $0.026, the lowest public price for an Apollo person enrichment (Treg and
 * Monid catalogs, Dec 2026). Recheck that price every quarter.
 */
export const VALUE_NOTE =
	'"Worth up to" is what the credits would buy if every one went on Corsair People person lookups (2 credits each), priced at $0.026 a lookup, the lowest public price for an Apollo person enrichment in December 2026.';

export const DEALS_MAIL =
	'mailto:team@corsair.dev?subject=Corsair%20startup%20deal';

export const GATEWAY_PLANS: readonly GatewayPlan[] = [
	{
		id: 'free',
		name: 'Free',
		price: '$0',
		blurb: 'For trying it with your own apps.',
		features: [
			'30 connections',
			'Unlimited app actions',
			'1,000 credits a month, worth up to $13 of data',
			`More credits at ${CREDIT_PACK}`,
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
			'20,000 credits a month, worth up to $260 of data',
			'Share integrations with your team',
			"Governance: see which apps and tools your team's agents use",
			'Dedicated Slack support',
			'Everything in Free',
		],
		cta: {
			label: 'Get Pro',
			href: claimHref({ plan: 'pro' }),
			yearHref: claimHref({ plan: 'pro-year' }),
		},
	},
	{
		id: 'team',
		name: 'Team',
		price: '$99',
		yearPrice: '$79',
		per: '/month',
		yearNote: 'Billed $950 a year',
		blurb: 'For a team whose agents work together.',
		features: [
			'100,000 credits a month, worth up to $1,300 of data',
			'One price for the workspace, not per person',
			'Everything in Pro',
		],
		cta: {
			label: 'Get Team',
			href: claimHref({ plan: 'team' }),
			yearHref: claimHref({ plan: 'team-year' }),
		},
	},
	{
		id: 'enterprise',
		name: 'Enterprise',
		price: 'Custom',
		blurb: 'For teams that need more seats and control.',
		features: [
			'Custom seats and credits',
			'Data retention terms and a custom contract',
			'Priority support with an SLA',
			'Everything in Team',
		],
		cta: { label: 'Contact us', href: ENTERPRISE_CAL_URL, external: true },
	},
];

export type StartupDeal = {
	who: string;
	/** The plan, how long it is free and the credits it comes with. */
	deal: string;
	after: string;
};

/**
 * The startup deals (the 12-18 pricing doc), entered as a code on Hub's Billing page and verified by an email to team@.
 * YC's codes are on Bookface; startups and open-source companies email for theirs.
 */
export const YC_DEALS: readonly StartupDeal[] = [
	{
		who: 'YC current batch',
		deal: 'Team free for 24 months, 100,000 credits a month',
		after: 'Team at 50% off for life',
	},
	{
		who: 'YC-funded companies',
		deal: 'Team free for 24 months, 100,000 credits a month in year 1 and 50,000 in year 2',
		after: 'Team at 50% off for life',
	},
	{
		who: 'Companies founded by YC alumni',
		deal: 'Team free for 12 months, 50,000 credits a month',
		after: 'Team at 50% off for life',
	},
	{
		who: 'Pre-YC programs, including YC Fellows',
		deal: 'Pro free for 12 months',
		after: 'Free plan, or the YC-funded deal once funded',
	},
	{
		who: 'YC college events',
		deal: 'Pro free for 12 months',
		after: 'Free plan',
	},
	{
		who: 'YC major events',
		deal: 'Pro free for 6 months',
		after: 'Free plan',
	},
];

export const STARTUP_DEALS: readonly StartupDeal[] = [
	{
		who: 'Startups that raised under $5M and were founded under 2 years ago',
		deal: 'Team free for 6 months, 50,000 credits a month',
		after: 'Team at 50% off for 12 months',
	},
	{
		who: 'Open-source companies: the main product is in a public repo under an OSI-approved license',
		deal: 'Team free for 6 months, 50,000 credits a month',
		after: 'Team at 50% off for 12 months',
	},
];
