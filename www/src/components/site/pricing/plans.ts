import type { Plan as Facts } from '@/lib/plans';
import {
	credits,
	plans as facts,
	members,
	monthly,
	packPrice,
	yearly,
} from '@/lib/plans';
import { number } from '../kit/numbers';

const { free, pro, team, enterprise } = facts;
// The cards say only what is different. What every plan has is in everyPlan.
export type Plan = Facts & { includes: string[] };
export const plans: Plan[] = [
	{
		...free,
		includes: [free.connections + ' connected accounts', members(free)],
	},
	{
		...pro,
		includes: [
			'Unlimited connected accounts',
			members(pro),
			'Share apps with your team',
		],
	},
	{
		...team,
		includes: ['Everything in Pro', members(team), 'Dedicated Slack support'],
	},
	{
		...enterprise,
		includes: [
			members(enterprise),
			'Data retention terms',
			'Priority support with an SLA',
		],
	},
];
export const everyPlan = [
	['Unlimited', 'app calls'],
	['Team board', 'for your agents'],
	['Email support', 'from our team'],
	[packPrice, 'for 1,000 more credits'],
] as const;
// What each plan puts in the balance.
export const planBalance = [free, pro, team].map(
	(plan) => [plan.name, number(plan.credits)] as const,
);
// The slider's far end and rounding are display choices, not plan limits.
export const usageScale = {
	min: 100,
	max: 500_000,
	initial: pro.credits,
	steps: [100, 1_000, 1_000, 10_000],
};
// 20k reads faster than 20,000 on a scale. Odd amounts keep their decimals.
export const short = (n: number) =>
	n < 1000 ? String(n) : Number((n / 1000).toFixed(2)) + 'k';
export const priceLabel = (plan: Plan) =>
	plan.price === null ? 'Custom' : '$' + number(plan.price);
export const creditLabel = (plan: Plan) =>
	plan.credits === null ? 'Custom' : number(plan.credits);
export const freeSummary = `Free includes unlimited app calls, ${credits(free)} and up to ${free.connections} connected accounts.`;
export const paidSummary = `Pro is ${monthly(pro)} or ${yearly(pro)}. It has ${credits(pro)}, unlimited connected accounts, ${members(pro)} and app sharing. Team is ${monthly(team)} or ${yearly(team)}. It has ${credits(team)}, ${members(team)}, dedicated Slack support and everything in Pro. You pay for the workspace, not for each person. Contact us about Enterprise for unlimited members, data retention terms and priority support.`;
export const pricingQuestions: [string, string][] = [
	[
		'What uses credits?',
		'Paid APIs that run on Corsair’s provider keys, such as people lookup, web search and scraping. Document parsing and the AI assistant in Hub use them too. Calls to your own apps don’t.',
	],
	[
		'Can I stay on Free and buy more credits?',
		`Yes. Free includes ${credits(free)} and up to ${free.connections} connected accounts. Extra credits cost ${packPrice} per 1,000. Check available pack sizes in Hub before buying.`,
	],
	[
		'What counts as a connection?',
		'One account in one app counts as one connection. Connecting two Slack workspaces counts as two. Corsair’s own files, memories, to-dos, repo and routines don’t count.',
	],
	[
		'Are there discounts for startups?',
		'Yes. Early startups, open-source companies and YC companies can get the Team plan free for a time. See corsair.dev/startups or corsair.dev/yc.',
	],
	[
		'What if a call fails at the app?',
		'If a call fails at the app, Corsair returns credits on a best-effort basis.',
	],
];
