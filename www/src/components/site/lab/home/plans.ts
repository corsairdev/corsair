// Proposed monthly terms from the 2026-12-17 call. Dev's chart may change
// these figures. This lab preview is independent of checkout and enforcement.
export type Plan = {
	name: string;
	price: number | null;
	calls: number;
	credits: number | null;
	line: string;
	members?: number;
};

// Free calls and both price points came from the meeting. Dev suggested
// either 100 or 200 Free credits and mentioned 2,000 for Starter.
// The 5x and 10x multiples both use Free as their base. The Pro board size
// was discussed, but its credit figure borrows today's Pro allowance.
// Growth above Pro and its example balance are placeholders for the chart.
const freeCalls = 10_000;
const proCalls = freeCalls * 10;
export const plans: Plan[] = [
	{
		name: 'Free',
		price: 0,
		calls: freeCalls,
		credits: 200,
		line: 'Try an agent with your apps.',
	},
	{
		name: 'Starter',
		price: 15,
		calls: freeCalls * 5,
		credits: 2_000,
		line: 'For daily work across apps.',
	},
	{
		name: 'Pro',
		price: 80,
		calls: proCalls,
		credits: 10_000,
		line: 'For teams working with agents.',
		members: 3,
	},
	{
		name: 'Growth',
		price: null,
		calls: proCalls,
		credits: null,
		line: 'Over ' + proCalls.toLocaleString('en-US') + ' calls a month.',
	},
];
export const free = plans.find((p) => p.price === 0) ?? plans[0];
// Slider endpoints and rounding are estimates, independent of the plan limits.
export const usageScale = {
	min: 1_000,
	max: 500_000,
	initial: 25_000,
	freeStep: 500,
	paidStep: 1_000,
	customStep: 10_000,
};
const team = plans.find((p) => p.members);
const custom = plans.find((p) => p.price === null);
export const customExample = 50_000;
export const format = (n: number) => n.toLocaleString('en-US');
export const callsLabel = (plan: Plan, compact = false) =>
	(compact
		? plan.calls.toLocaleString('en-US', { notation: 'compact' })
		: format(plan.calls)) + (plan.price === null ? '+' : '');
export const priceLabel = (plan: Plan) =>
	plan.price === null ? 'Custom' : '$' + format(plan.price);
export const creditLabel = (plan: Plan) =>
	plan.credits === null ? 'Custom' : format(plan.credits);
export const freeSummary = `${free.name} includes ${format(free.calls)} tool calls and ${creditLabel(free)} credits each month. Connect as many apps as you want.`;
const rollover =
	'Monthly credits reset each month. One-time bonus credits never expire.';
export const definitions = [
	[
		'Tool call',
		'One request through Corsair, such as listing charges in your Stripe account.',
	],
	[
		'Credit',
		'A unit you spend on paid APIs, document parsing or the AI assistant in Hub.',
	],
	['Free plan', freeSummary],
	[
		'Paid plans',
		'Pay monthly for more tool calls and credits.' +
			(custom ? ' Contact us for volume pricing on ' + custom.name + '.' : ''),
	],
	[
		'Paid APIs',
		'Corsair Cloud supplies the provider key. Each request counts as a tool call and also uses credits.',
	],
	['Rollover', rollover],
];
export const billingQuestions: [string, string][] = [
	[
		'How can I change plans?',
		'Open Billing in Corsair Hub to manage your subscription.',
	],
	[
		'Where can I get more credits?',
		'Open Billing in Corsair Hub to see the available credit packs.',
	],
];
if (team)
	billingQuestions.push([
		'How many people can use the board?',
		`${team.name} includes up to ${team.members} team members on the board. Talk to us about a larger team.`,
	]);
export const pricingQuestions: [string, string][] = [
	['What counts as a tool call?', definitions[0][1]],
	[
		'What uses credits?',
		'A paid API call uses credits as well as a tool call. Corsair supplies the provider key. Document parsing and the AI assistant in Hub also use credits.',
	],
	['Do unused credits roll over?', rollover],
	...billingQuestions,
];
export const paidSummary = plans
	.filter((p) => p.price !== 0)
	.map((p) =>
		p.price === null
			? p.name + ' has custom pricing.'
			: `${p.name} costs ${priceLabel(p)} a month for ${callsLabel(p)} tool calls and ${creditLabel(p)} credits.`,
	)
	.join(' ');
