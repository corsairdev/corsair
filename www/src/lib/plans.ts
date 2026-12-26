import { count, number } from '@/components/site/kit/numbers';

/**
 * The four plans of an MCP URL, and the only place that holds their numbers:
 * every page, table and answer builds its text from here. They match the
 * products in Stripe.
 */
export type Plan = {
	name: string;
	/** Dollars a month, or null when the price is agreed. */
	price: number | null;
	/** Dollars for a year, paid at once. */
	yearly?: number;
	credits: number | null;
	/** Null means no limit. */
	connections: number | null;
	members: number | null;
};

const free = {
	name: 'Free',
	price: 0,
	credits: 1_000,
	connections: 30,
	members: 3,
};
const pro = {
	name: 'Pro',
	price: 20,
	yearly: 192,
	credits: 20_000,
	connections: null,
	members: 5,
};
const team = {
	name: 'Team',
	price: 99,
	yearly: 950,
	credits: 100_000,
	connections: null,
	members: 20,
};
const enterprise = {
	name: 'Enterprise',
	price: null,
	credits: null,
	connections: null,
	members: null,
};
export const plans = { free, pro, team, enterprise } satisfies Record<
	string,
	Plan
>;

/** What 1,000 more credits cost, on every plan. */
export const packUsdPerThousand = 1.5;
export const packPrice = '$' + packUsdPerThousand.toFixed(2);

export const credits = (plan: { credits: number }) =>
	number(plan.credits) + ' credits a month';
export const monthly = (plan: { price: number }) => `$${plan.price} a month`;
export const yearly = (plan: { yearly: number }) => `$${plan.yearly} a year`;
export const members = (plan: Plan) =>
	plan.members === null ? 'Unlimited members' : count(plan.members, 'member');
