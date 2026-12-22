// Tools Corsair pays the provider for: no account or key of your own, calls
// are paid in Corsair credits. On a /me link these show "Ready, no sign-in
// needed" (hub apps/app components/me/status-cell.tsx).
//
// Credit rules: hub packages/api/src/managed-pricing/credits/constants.ts.
// Prices: hub production `managed_pricing_operation_price`, checked
// 2026-12-19, after corsairdev/hub#1713 made a credit $0.001. `unit_credits` is what a call
// holds; with `credits_per_unit` set, the call settles to what it used
// (Reducto per page, TinyFish per step, Exa and Context.dev at the provider's
// cost). List a provider only once it is enabled there; `live: false` shows
// "Soon" with no price, if one ever needs announcing early.

export const CREDITS_PER_USD = 1000;
export const MONTHLY_FREE_CREDITS = 1000;

export type ManagedPrice =
	/** The same every call. */
	| { kind: 'flat'; credits: number }
	/** Settles to what the call used, per `unit`. */
	| { kind: 'per'; credits: number; unit: string }
	/** Settles to the provider's cost, never below `credits`. */
	| { kind: 'from'; credits: number }
	/** Settles to the provider's cost, at most `credits`. */
	| { kind: 'upTo'; credits: number };

export type ManagedCall = {
	label: string;
	tool: string;
	/** Required once the provider is live. */
	price?: ManagedPrice;
};

export type ManagedTool = {
	app: string;
	name: string;
	live: boolean;
	calls: ManagedCall[];
};

export const MANAGED_TOOLS: ManagedTool[] = [
	{
		app: 'firecrawl',
		name: 'Firecrawl',
		live: true,
		calls: [
			{
				label: 'Read a web page',
				tool: 'scrape.run',
				price: { kind: 'flat', credits: 10 },
			},
			{
				label: 'Search the web',
				tool: 'search.run',
				price: { kind: 'flat', credits: 20 },
			},
		],
	},
	{
		app: 'exa',
		name: 'Exa',
		live: true,
		calls: [
			{
				label: 'Search the web by meaning',
				tool: 'search.search',
				price: { kind: 'from', credits: 10 },
			},
			{
				label: 'Answer a question with sources',
				tool: 'answer.get',
				price: { kind: 'from', credits: 10 },
			},
		],
	},
	{
		app: 'apollo',
		name: 'Apollo',
		live: true,
		calls: [
			{
				label: 'Find people by title and company',
				tool: 'people.search',
				price: { kind: 'flat', credits: 10 },
			},
			{
				label: 'Enrich a person',
				tool: 'people.enrich',
				price: { kind: 'flat', credits: 40 },
			},
		],
	},
	{
		app: 'reducto',
		name: 'Reducto',
		live: true,
		calls: [
			{
				label: 'Parse a PDF or document',
				tool: 'parse.parse',
				price: { kind: 'per', credits: 10, unit: 'page' },
			},
			{
				label: 'Extract fields from a document',
				tool: 'extract.extract',
				price: { kind: 'per', credits: 20, unit: 'page' },
			},
		],
	},
	{
		app: 'tinyfish',
		name: 'TinyFish',
		live: true,
		calls: [
			{
				label: 'Search the web',
				tool: 'search.search',
				price: { kind: 'flat', credits: 10 },
			},
			{
				label: 'Fetch a page',
				tool: 'fetch.fetch',
				price: { kind: 'flat', credits: 10 },
			},
		],
	},
	{
		app: 'contextdev',
		name: 'Context.dev',
		live: true,
		calls: [
			{
				label: "Get a company's brand data",
				tool: 'brand.retrieve',
				price: { kind: 'upTo', credits: 40 },
			},
			{
				label: 'Read a web page',
				tool: 'web.scrape',
				price: { kind: 'upTo', credits: 10 },
			},
		],
	},
];

/**
 * Corsair's own tools on the same credits, for the text agents read (index.md and the pricing page). The homepage
 * cards don't show them yet. Corsair Phone joins when it is switched on in Hub.
 */
export const CORSAIR_TOOLS = [
	{
		name: 'Corsair People',
		does: "look up a person or a company, find a work email, list a company's employees",
		cost: '2 credits a record found, and a lookup that finds nobody is free',
	},
	{
		name: 'Corsair Social',
		does: 'read creators and posts on TikTok, Instagram, YouTube, X, Threads, Bluesky and Twitch',
		cost: 'from 2 credits a call',
	},
] as const;

/** "$0.01" for 10 credits, "$0.001" for 1: cents, and a third decimal only when it isn't zero. */
export function creditsInUsd(credits: number): string {
	return `$${(credits / CREDITS_PER_USD).toFixed(3).replace(/0$/, '')}`;
}

/** The price as the card shows it: credits, then dollars. */
export function priceText(price: ManagedPrice): {
	credits: string;
	usd: string;
} {
	const n = `${price.credits} ${price.credits === 1 ? 'credit' : 'credits'}`;
	const usd = creditsInUsd(price.credits);
	switch (price.kind) {
		case 'flat':
			return { credits: n, usd };
		case 'per':
			return {
				credits: `${n} / ${price.unit}`,
				usd: `${usd} / ${price.unit}`,
			};
		case 'from':
			return { credits: `from ${n}`, usd: `from ${usd}` };
		case 'upTo':
			return { credits: `up to ${n}`, usd: `up to ${usd}` };
	}
}
