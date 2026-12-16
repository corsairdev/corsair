// "Try asking": four requests per app and the calls each would make. The three
// demo apps are written and checked by hand against their catalog files
// (every shortPath exists, risk levels as the catalog has them on 12-16). Any
// other app gets four generated from its own operations, plainer but true.

export type AskDraft = { ask: string; calls: string[] };

export const HAND_ASKS: Record<string, AskDraft[]> = {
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

type OpLite = { path: string; risk: 'read' | 'write' | 'destructive' };

/**
 * Four asks from an app's own operations: a list, a search, a create and one
 * that can't be undone, each on the app's biggest resource that has one.
 */
export function generatedAsks(
	appName: string,
	ops: OpLite[],
	resourceOrder: string[],
): AskDraft[] {
	const has = new Set(ops.map((o) => o.path));
	const find = (verbs: string[], risk?: OpLite['risk']) => {
		for (const r of resourceOrder) {
			for (const v of verbs) {
				const p = `${r}.${v}`;
				if (
					has.has(p) &&
					(!risk || ops.find((o) => o.path === p)?.risk === risk)
				)
					return { r, p };
			}
		}
		return null;
	};
	const words = (r: string) =>
		r.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
	const one = (r: string) => words(r).replace(/ies$/, 'y').replace(/s$/, '');
	const out: AskDraft[] = [];
	const list = find(['list', 'getAll', 'getMany']);
	if (list)
		out.push({
			ask: `Show me the latest ${words(list.r)} in ${appName} as a table.`,
			calls: [list.p],
		});
	const search = find(['search', 'query', 'find']);
	if (search && search.p !== list?.p)
		out.push({
			ask: `Find the ${words(search.r)} that mention the launch.`,
			calls: [search.p],
		});
	const create = find(['create', 'add', 'post', 'send']);
	if (create) {
		const verb = create.p.split('.').at(-1) ?? 'create';
		const noun = one(create.r);
		const article = /^[aeiou]/.test(noun) ? 'an' : 'a';
		out.push({
			ask: `${verb.charAt(0).toUpperCase()}${verb.slice(1)} ${article} ${noun} in ${appName} from my notes above.`,
			calls: [create.p],
		});
	}
	const del = find(['delete', 'remove', 'archive', 'cancel'], 'destructive');
	if (del) {
		const lookup = find(['list', 'search', 'get']);
		out.push({
			ask: `Delete the ${one(del.r)} I made by mistake.`,
			calls: lookup && lookup.r === del.r ? [lookup.p, del.p] : [del.p],
		});
	}
	return out.slice(0, 4);
}
