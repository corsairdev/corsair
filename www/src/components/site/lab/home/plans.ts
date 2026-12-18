// Dev's pricing doc, "Corsair pricing: plans, credits, overage and value",
// 2026-12-17. App calls are unlimited, so credits are the only meter.
// Scale ($299, 350,000 credits) stays off the page until bulk rates from Exa
// or Firecrawl are signed.
export type Plan = {
	name: string;
	price: number | null;
	// Per month when paid yearly, and the yearly total.
	yearly?: [number, number];
	credits: number | null;
	// Why someone picks this plan over the one before it.
	reason: string;
	worth?: number;
	extra?: string;
	includes: string[];
};
export const plans: Plan[] = [
	{
		name: 'Free',
		price: 0,
		credits: 1_000,
		reason: 'Enough to try every API',
		worth: 13,
		includes: ['30 connected accounts', '3 members'],
	},
	{
		name: 'Pro',
		price: 20,
		yearly: [16, 192],
		credits: 20_000,
		reason: '20× the credits of Free',
		worth: 260,
		extra: '$1.50',
		includes: ['Unlimited connected accounts', '5 members'],
	},
	{
		name: 'Team',
		price: 99,
		yearly: [79, 950],
		credits: 100_000,
		reason: 'One board for 20 people',
		worth: 1_300,
		extra: '$1.25',
		includes: ['20 members', 'Team board and SSO'],
	},
	{
		name: 'Enterprise',
		price: null,
		credits: null,
		reason: 'Terms written for you',
		includes: [
			'Unlimited members',
			'Data retention terms',
			'SLA and custom contract',
		],
	},
];
export const free = plans[0];
export const packPrice = '$1.50';
// The slider's far end and rounding are display choices, not plan limits.
export const usageScale = {
	min: 100,
	max: 500_000,
	initial: 10_000,
	steps: [100, 1_000, 1_000, 10_000],
};
export const format = (n: number) => n.toLocaleString('en-US');
export const priceLabel = (plan: Plan) =>
	plan.price === null ? 'Custom' : '$' + format(plan.price);
export const creditLabel = (plan: Plan) =>
	plan.credits === null ? 'Custom' : format(plan.credits);
export const freeSummary = `${free.name} includes unlimited app calls, ${creditLabel(free)} credits a month, 30 connected accounts and 3 members.`;
export const paidSummary = plans
	.filter((p) => p.price !== 0)
	.map((p) =>
		p.price === null
			? p.name + ' has custom pricing.'
			: `${p.name} costs ${priceLabel(p)} a month and includes ${creditLabel(p)} credits.`,
	)
	.join(' ');
export const pricingQuestions: [string, string][] = [
	[
		'What uses credits?',
		'Paid APIs that run on Corsair’s provider keys, such as people lookup, web search and scraping. Document parsing and the AI assistant in Hub use them too. Calls to your own apps don’t.',
	],
	[
		'Do unused credits roll over?',
		'Monthly credits expire at the end of each billing month. Credits you buy in a pack never expire, and they’re used after your monthly ones.',
	],
	[
		'Do I pay for a lookup that finds nothing?',
		'No. A call that returns nothing is free.',
	],
	[
		'Do I pay per person?',
		'No. You pay per workspace. Free has 3 members, Pro 5 and Team 20.',
	],
	[
		'How do you work out what credits are worth?',
		'We take the number of people you could look up with Corsair People, at 2 credits each, and multiply by $0.026. That was the lowest public price we found for an Apollo person lookup in December 2026. It compares prices; the records aren’t identical.',
	],
];
