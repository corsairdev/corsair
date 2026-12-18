// Proposed monthly terms from the 2026-12-17 call. Dev's chart may change
// these figures. This lab preview is independent of checkout and enforcement.
export const plans = [
	{
		name: 'Free',
		price: 0,
		calls: 10_000,
		credits: 200,
		line: 'For trying an agent with your apps.',
	},
	{
		name: 'Starter',
		price: 15,
		calls: 50_000,
		credits: 2_000,
		line: 'For everyday work across apps.',
	},
	{
		name: 'Pro',
		price: 80,
		calls: 500_000,
		credits: 20_000,
		line: 'For agents working as a team.',
		members: 3,
	},
	{
		name: 'Growth',
		price: null,
		calls: 1_000_000,
		credits: null,
		line: 'For high-volume workloads.',
	},
] as const;
export const growthExample = 50_000;
export type Plan = (typeof plans)[number];
export const format = (n: number) => n.toLocaleString('en-US');
export const callsLabel = (plan: Plan) =>
	format(plan.calls) + (plan.name === 'Growth' ? '+' : '');
export const priceLabel = (plan: Plan) =>
	plan.price === null ? 'Custom' : '$' + plan.price;
export const freeSummary = `Free includes ${format(plans[0].calls)} tool calls and ${format(plans[0].credits)} credits each month. Connect as many apps as you want.`;
export const paidSummary = plans
	.slice(1)
	.map((p) =>
		p.price === null
			? 'Growth has custom pricing.'
			: p.name +
				' costs ' +
				priceLabel(p) +
				' a month for ' +
				format(p.calls) +
				' tool calls and ' +
				format(p.credits) +
				' credits.',
	)
	.join(' ');
export const pricingQuestions: [string, string][] = [
	[
		'What counts as a tool call?',
		'A request your agent makes through Corsair counts as a tool call, such as listing charges in your Stripe account.',
	],
	[
		'What uses credits?',
		'A paid API call uses credits as well as a tool call. Corsair supplies the provider key. Document parsing and the AI assistant in Hub also use credits.',
	],
	[
		'Do unused credits roll over?',
		'Monthly credits reset each month. One-time bonus credits do not expire.',
	],
	[
		'How can I change plans?',
		'Open Billing in Corsair Hub to manage your subscription. Contact the team for a Growth plan.',
	],
	[
		'How many people can use the board?',
		`Pro includes up to ${plans[2].members} team members on the board. Talk to us about a larger team.`,
	],
];
