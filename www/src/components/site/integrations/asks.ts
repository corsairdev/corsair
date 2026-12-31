/** Something to ask an app, with the calls that answer it. */
export type AskDraft = { ask: string; calls: string[] };

export const HAND_ASKS: Record<string, AskDraft[]> = {
	gmail: [
		{
			ask: 'Which unread threads need an answer from me today?',
			calls: ['messages.list', 'threads.get'],
		},
		{
			ask: 'Draft a reply in the thread about the revised proposal. Leave it in drafts.',
			calls: ['threads.get', 'drafts.create'],
		},
		{
			ask: 'Find my travel receipts and label them for expenses.',
			calls: ['messages.list', 'labels.list', 'messages.modify'],
		},
	],
	slack: [
		{
			ask: 'Sum up what #launch decided this week and list the open questions, with who was asked.',
			calls: ['channels.getHistory', 'channels.getReplies'],
		},
		{
			ask: 'Find messages where customers mention the export bug and group them by account.',
			calls: ['messages.search'],
		},
		{
			ask: 'Post my release note in #announcements and pin it.',
			calls: ['messages.post', 'pins.add'],
		},
		{
			ask: 'Delete the message I posted in #general by mistake, then post it in #random.',
			calls: ['messages.search', 'messages.delete', 'messages.post'],
		},
	],
	stripe: [
		{
			ask: 'Pull last month’s charges and today’s balance, and show failed payments by day.',
			calls: ['charges.list', 'balance.get'],
		},
		{
			ask: 'Find the customer behind ana@northwind.studio and show their open invoices.',
			calls: ['customers.search', 'invoices.list'],
		},
		{
			ask: 'Make a payment link for the Studio annual price.',
			calls: ['prices.list', 'paymentLinks.create'],
		},
		{
			ask: 'Refund the duplicate $49 charge from Maple Row Cafe.',
			calls: ['charges.search', 'refunds.create'],
		},
	],
	github: [
		{
			ask: 'Which open pull requests in acme/web have waited more than three days? Show the author and files changed.',
			calls: ['pullRequests.list', 'pullRequests.listFiles'],
		},
		{
			ask: 'Search our issues for reports of the login timeout and group them by theme.',
			calls: ['search.issues'],
		},
		{
			ask: 'File an issue for the flaky checkout test and label it ci.',
			calls: ['issues.create', 'issues.addLabels'],
		},
		{
			ask: 'Merge #412 once its checks pass.',
			calls: ['pullRequests.get', 'checks.listForRef', 'pullRequests.merge'],
		},
	],
};
