import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Names } from './names';
import { namesExist, namesStay } from './names';
import type { Loose } from './shapes';
import { list, record, shape } from './shapes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(
				/\/(api|login|home|profile|accounts|transactions|budgets|categories|tags|bills|subscriptions|piggy-banks|rules|recurring|reports|preferences|currencies|webhooks|settings)(\/.*)?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

export type Id = keyof typeof routes;

// The server answers in the language of the user, so only words of its own code can be recognised.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/Duplicate of transaction/i,
		'the very same transaction was recorded before',
	],
	[/No rules in this rule group/i, 'this group has no active rules'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { message, errors } = record(body);
	const texts = [message, ...Object.values(record(errors)).flat()].filter(
		(value) => typeof value === 'string',
	);
	return {
		text:
			SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1] ??
			(status === 401 && /^webhooks\.(?!list$|create$)/.test(id)
				? // The server answers the same for a webhook that is not there.
					'there is no such webhook, or the credentials were refused. See webhooks.list'
				: status === 401
					? 'the credentials were refused. Check the personal access token'
					: status === 409 && id.startsWith('currencies.')
						? 'the currency is in use, or it is the last one'
						: status === 422 && id === 'currencies.delete'
							? 'the currency is in use, or it is the one the server falls back on'
							: status === 404 && id.startsWith('webhooks.')
								? 'there is no such webhook, or webhooks are switched off in this server (ALLOW_WEBHOOKS)'
								: undefined),
		fields: Object.keys(record(errors)),
	};
}

const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
const attributes = (reply: unknown) =>
	record(record(record(reply).data).attributes);

function connect(resolved: string, id: Id): Tools {
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (sent: Loose, change: Partial<Route> = {}) => {
		const route = { ...routes[id], ...change };
		// The server refuses a POST without a content type, also when it takes no body.
		const headers =
			route.method === 'POST' && !route.body
				? { ...target.headers, 'Content-Type': 'application/json' }
				: target.headers;
		return run(id, route, { ...target, headers }, sent, problem);
	};
	const stop = (why: string): never => {
		throw new Error(`Firefly III ${id}: ${why}. Nothing was changed.`);
	};
	/** Reads a record that a change depends on, and makes sure that it is the right one. */
	const before = async (from: Id, sent: Loose) => {
		const reply = await run(id, routes[from], target, sent, problem);
		const want = Object.values(sent)[0];
		if (String(record(record(reply).data).id) !== String(want))
			stop(`the current ${from.split('.')[0]} record could not be read`);
		return attributes(reply);
	};
	const get = (route: Pick<Route, 'path'> & Partial<Route>, sent: Loose) =>
		run(id, { ...routes['rules.list'], ...route }, target, sent, problem);
	const rules = async (ruleGroupId?: unknown) => {
		const from =
			routes[ruleGroupId === undefined ? 'rules.list' : 'ruleGroups.listRules'];
		const all: Loose[] = [];
		for (let page = 1, pages = 1; page <= pages; page++) {
			const { data, meta } = record(
				await get(from, { ruleGroupId, page, limit: 100 }),
			);
			pages = Number(record(record(meta).pagination).total_pages);
			if (!Array.isArray(data) || !Number.isInteger(pages))
				stop('the rules could not be read');
			all.push(
				...list(data).map((one) => ({ id: one.id, ...record(one.attributes) })),
			);
		}
		return all;
	};
	const find: Names['find'] = async (kind, text) => {
		// These two lists for the fields of a form are the only ones that search by name.
		const reply =
			kind === 'account'
				? record(
						await get(
							{ path: '/search/accounts', query: ['query', 'field'] },
							{ query: text, field: 'name' },
						),
					).data
				: await get(
						{
							path:
								kind === 'tag'
									? '/autocomplete/tags'
									: '/autocomplete/categories',
							query: ['query', 'limit'],
						},
						{ query: text, limit: 100_000 },
					);
		if (!Array.isArray(reply))
			stop(`the names of each ${kind} could not be read`);
		return list(reply).map((one) => ({ ...one, ...record(one.attributes) }));
	};
	return { call, before, stop, rules, find };
}

export async function send(resolved: string, id: Id, args: Loose) {
	const address = server(JSON.parse(resolved).baseUrl);
	const route: Route = routes[id];
	const tools = connect(resolved, id);
	// A split goes in the turn of its transaction: a change of that would make it again.
	const turn: Parameters<typeof inTurn>[3] =
		id === 'transactions.deleteSplit'
			? { splitId: await parentOf(args, tools) }
			: args;
	const reply = await inTurn(address, id, route, turn, () =>
		perform(id, args, tools),
	);
	return route.empty ? reply : shape(id, reply);
}

/** The id of the transaction that a split belongs to. */
async function parentOf({ splitId }: Loose, { call, stop }: Tools) {
	const { id } = record(
		record(await call({ splitId }, { method: 'GET', empty: false })).data,
	);
	return typeof id === 'string' && id
		? id
		: stop('the transaction of this split could not be read');
}

/** The reply as the server sent it. Only the webhook setup needs it: it holds the signing secret. */
export const unshaped = (resolved: string, id: Id, args: Loose) =>
	connect(resolved, id).call(args);

type Tools = {
	// The replies are checked by the output schema after `send`.
	call: (sent: Loose, route?: Partial<Route>) => Promise<unknown>;
	before: (from: Id, sent: Loose) => Promise<Loose>;
} & Names;

/** Reads the splits of a transaction. The server deletes every split that an update does not name. */
async function splitsOf({ transactionId }: Loose, { before, stop }: Tools) {
	const old = await before('transactions.get', { transactionId });
	const splits = list(old.transactions);
	if (!splits.length || splits.some((one) => !one.transaction_journal_id))
		stop('the splits of the transaction could not be read');
	return { title: old.group_title, splits };
}
const named = (split: Loose) => ({
	transaction_journal_id: String(split.transaction_journal_id),
});

const OWN: Record<string, readonly string[]> = {
	withdrawal: ['source'],
	deposit: ['destination'],
	transfer: ['source', 'destination'],
};
const sidesOf = (type: unknown) =>
	OWN[String(type)] ?? ['source', 'destination'];

const OURS = /^(Asset account|Default account|Loan|Debt|Mortgage)$/;
/** Between two accounts of your own, each side has its amount in the currency of that account. */
const between = (split: Loose) =>
	OURS.test(String(split.source_type)) &&
	OURS.test(String(split.destination_type));
const LOAN = /^liabilit/;

/** The account on one side, by id or by name. Undefined when none is named, or a name is new. */
async function accountOf(one: Loose, side: string, { before, find }: Tools) {
	const accountId = one[`${side}_id`];
	const name = one[`${side}_name`];
	if (accountId !== undefined) return before('accounts.get', { accountId });
	if (typeof name !== 'string' || !name) return undefined;
	const same = (await find('account', name)).filter(
		(found) => String(found.name).toLowerCase() === name.toLowerCase(),
	);
	return (
		same.find(({ type }) => LOAN.test(String(type))) ??
		same.find(({ type }) => type === 'asset')
	);
}

/** An account of your own keeps an amount in its own currency; in another one, the money would not arrive. */
async function sameCurrency(
	split: Loose,
	change: Loose,
	name: string,
	tools: Tools,
) {
	const own = sidesOf(split.type);
	for (const side of ['source', 'destination']) {
		if (
			String(change[`${side}_id`] ?? split[`${side}_id`]) ===
				String(split[`${side}_id`]) &&
			change[`${side}_name`] === undefined
		)
			continue;
		const found = await accountOf(change, side, tools);
		// Where you spend and what you earn from has no currency of its own.
		const ours =
			own.includes(side) || /^(asset|liabilit)/.test(String(found?.type));
		if (
			ours !== (own.includes(side) || between(split)) &&
			(split.foreign_currency_code || Number(change.foreign_amount))
		)
			tools.stop(
				`${name} has a foreign_amount, and would go from or to a loan now. Record it again, and delete this one`,
			);
		if (!ours) continue;
		const now =
			side === 'destination' && between(split)
				? (split.foreign_currency_code ?? split.currency_code)
				: split.currency_code;
		if (found?.currency_code !== now)
			tools.stop(
				`the new account is in ${found?.currency_code} and ${name} in ${now}. Record it again for that account, and delete this one`,
			);
	}
}

/** With only one of the two amounts, the server writes the same number on both sides. */
function bothAmounts(
	from: unknown,
	to: unknown,
	change: Loose,
	name: string,
	stop: Tools['stop'],
) {
	const { amount, foreign_amount, foreign_currency_code } = change;
	if (amount === undefined && foreign_amount === undefined) return;
	if (from === to) {
		if (foreign_amount !== undefined)
			stop(
				`both accounts of ${name} are in ${from}, so it takes no foreign_amount`,
			);
	} else if (
		amount === undefined ||
		!Number(foreign_amount) ||
		String(foreign_currency_code).toUpperCase() !== to
	)
		stop(
			`${name} goes from an account in ${from} to one in ${to}. Give amount in ${from} and foreign_amount in ${to} together, each above 0, with foreign_currency_code ${to}`,
		);
}

/** Paid to a loan or taken from one: the server records a foreign amount that does not fit, and one account never sees it. Gives the currency of the amount. */
async function loanAmounts(
	type: unknown,
	one: Loose,
	name: string,
	tools: Tools,
) {
	if (type === 'transfer') return;
	const loan = await accountOf(
		one,
		type === 'deposit' ? 'source' : 'destination',
		tools,
	);
	if (!LOAN.test(String(loan?.type))) return;
	const own = await accountOf(
		one,
		type === 'deposit' ? 'destination' : 'source',
		tools,
	);
	const [from, to] = [
		type === 'deposit' ? loan : own,
		type === 'deposit' ? own : loan,
	].map((found) => found?.currency_code);
	if (!from || !to)
		tools.stop(
			'the currency of the accounts could not be read. Name them by id',
		);
	bothAmounts(from, to, one, name, tools.stop);
	return from;
}

async function updateSplits(args: Loose, tools: Tools) {
	const { transactionId, splits: changes, group_title, ...options } = args;
	const { title, splits } = await splitsOf(args, tools);
	const wanted = new Map(
		list(changes).map(({ transaction_journal_id, ...rest }) => [
			String(transaction_journal_id),
			given(rest),
		]),
	);
	for (const split of splits) {
		const change = wanted.get(String(split.transaction_journal_id));
		// The server would let the change through and leave the split marked as checked.
		if (
			change &&
			split.reconciled === true &&
			change.reconciled !== false &&
			/amount|currency|source|destination/.test(Object.keys(change).join(' '))
		)
			tools.stop(
				`split ${split.transaction_journal_id} is reconciled. To change its amount or accounts, send reconciled false with it`,
			);
	}
	const known = splits.map((one) => String(one.transaction_journal_id));
	// The server makes a new split of an id it does not know.
	for (const one of wanted.keys())
		if (!known.includes(one))
			tools.stop(`the transaction has no split with the id ${one}`);
	const changed = splits.map((split) => ({
		split,
		change: wanted.get(String(split.transaction_journal_id)) ?? {},
		name: `split ${split.transaction_journal_id}`,
	}));
	for (const side of sidesOf(splits[0]!.type)) {
		if (changed.some(({ change }) => change[`${side}_name`] !== undefined))
			tools.stop(`${side} is your own account here. Give ${side}_id`);
		const all = changed.map(({ split, change }) =>
			String(change[`${side}_id`] ?? split[`${side}_id`]),
		);
		// After the save, the server gives all splits the account of one of them.
		if (new Set(all).size > 1)
			tools.stop(
				`all splits of a transaction have the same ${side} account. Give every split the same ${side}_id: ${known.join(', ')}`,
			);
	}
	for (const { split, change, name } of changed)
		if (between(split))
			bothAmounts(
				split.currency_code,
				split.foreign_currency_code ?? split.currency_code,
				change,
				name,
				tools.stop,
			);
	for (const { split, change, name } of changed)
		await sameCurrency(split, change, name, tools);
	return tools.call({
		transactionId,
		...options,
		group_title: group_title ?? title ?? undefined,
		transactions: splits.map((split) => ({
			...named(split),
			...wanted.get(String(split.transaction_journal_id)),
		})),
	});
}

async function addSplit(args: Loose, tools: Tools) {
	const { transactionId, split, group_title, ...options } = args;
	const { title, splits } = await splitsOf(args, tools);
	if (!group_title && !title)
		tools.stop('the transaction has no title yet. Give a group_title');
	const first = splits[0]!;
	const added = given(record(split));
	// The new split would win, and take all the others with it to its account.
	for (const side of sidesOf(first.type)) {
		const { [`${side}_id`]: accountId, [`${side}_name`]: name } = added;
		if (
			name === undefined
				? String(accountId) !== String(first[`${side}_id`])
				: name !== first[`${side}_name`]
		)
			tools.stop(
				`all splits of a transaction have the same ${side} account. Give ${side}_id ${first[`${side}_id`]}, or record another transaction`,
			);
		delete added[`${side}_name`];
		added[`${side}_id`] = String(first[`${side}_id`]);
	}
	// The server checks the amounts of a new transaction, but not those of a new split.
	if (first.type === 'transfer')
		bothAmounts(
			first.currency_code,
			first.foreign_currency_code ?? first.currency_code,
			added,
			'the transaction',
			tools.stop,
		);
	else await loanAmounts(first.type, added, 'the new split', tools);
	return tools.call({
		transactionId,
		...options,
		group_title: group_title ?? title,
		transactions: [...splits.map(named), { ...added, type: first.type }],
	});
}

/** The list of accounts replaces the old one, with what is saved from each. */
async function piggyAccounts(
	id: Id,
	args: Loose,
	{ before, call, stop }: Tools,
) {
	const { piggyBankId, accountId, current_amount } = args;
	const old = await before('piggyBanks.get', { piggyBankId });
	const accounts = list(old.accounts);
	if (!accounts.length || accounts.some((one) => !one.account_id))
		stop('the accounts of the piggy bank could not be read');
	const others = accounts
		.filter((one) => String(one.account_id) !== String(accountId))
		.map((one) => ({
			account_id: String(one.account_id),
			current_amount: String(one.current_amount),
		}));
	if (id === 'piggyBanks.removeAccount') {
		if (others.length === accounts.length)
			stop('the piggy bank is not linked to this account');
		if (!others.length)
			stop(
				'this is its only account. Link another one first, or delete the piggy bank',
			);
	}
	return call({
		piggyBankId,
		accounts: [
			...others,
			...(id === 'piggyBanks.setSaved'
				? [{ account_id: String(accountId), current_amount }]
				: []),
		],
	});
}

/** An amount is always in the currency of one's own account; the server ignores or mislabels any other. */
async function currencyOf(type: unknown, one: Loose, { before, stop }: Tools) {
	const accountId = type === 'deposit' ? one.destination_id : one.source_id;
	const { currency_code } = await before('accounts.get', { accountId });
	if (typeof currency_code !== 'string')
		stop('the currency of the account could not be read');
	return currency_code;
}

async function recurring(id: Id, args: Loose, tools: Tools) {
	const { before, call, stop } = tools;
	const { recurrenceId, transaction_id, ...changes } = args;
	const old = await before('recurrences.get', { recurrenceId });
	const saved = list(old.transactions);
	const ids = saved.map((one) => String(one.id));
	if (!ids.length || saved.some((one) => !one.id))
		stop('its transactions could not be read');
	// The server deletes a transaction that is left out, and refuses a change without any.
	if (id === 'recurrences.update')
		return call({ ...args, transactions: ids.map((one) => ({ id: one })) });
	if (id === 'recurrences.setSchedule')
		return call({
			recurrenceId,
			repetitions: [schedule(changes)],
			transactions: ids.map((one) => ({ id: one })),
		});
	if (transaction_id === undefined && ids.length > 1)
		stop(
			`it has several transactions. Give a transaction_id: ${ids.join(', ')}`,
		);
	const chosen = String(transaction_id ?? ids[0]);
	const split = saved.find((one) => String(one.id) === chosen);
	if (!split) return stop(`it has no transaction with the id ${chosen}`);
	const change = given(changes);
	const now: Loose = { ...split, type: old.type };
	await sameCurrency(now, change, 'this transaction', tools);
	if (change.foreign_amount !== undefined) {
		const next = { ...now, ...change };
		await loanAmounts(
			old.type,
			{
				source_id: next.source_id,
				destination_id: next.destination_id,
				amount: next.amount,
				foreign_amount: next.foreign_amount,
				foreign_currency_code: next.foreign_currency_code,
			},
			'this transaction',
			tools,
		);
	}
	return call({
		recurrenceId,
		transactions: ids.map((one) => ({
			id: one,
			...(one === chosen && change),
		})),
	});
}

/** An attachment is made first, and filled after that. */
async function upload(args: Loose, { call }: Tools) {
	const { file: input, filename, ...rest } = args;
	// The input schema for this field is FileInputSchema.
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: 25 * 1024 * 1024,
		httpsOnly: true,
	});
	if (!file.bytes.length)
		throw new Error(
			'Firefly III attachments.upload: the file is empty. Nothing was changed.',
		);
	const made = await call(
		{ ...rest, filename: filename ?? file.file.name },
		{ body: 'json', files: undefined },
	);
	const attachmentId = record(record(made).data).id;
	const at = { attachmentId };
	try {
		await call(
			{
				...at,
				body: {
					base64: Buffer.from(file.bytes).toString('base64'),
					filename: 'file',
					contentType: 'application/octet-stream',
				},
			},
			{
				path: '/attachments/{attachmentId}/upload',
				body: 'raw',
				whole: true,
				empty: true,
			},
		);
	} catch (error) {
		// Nothing but the empty record that this call has just made.
		const left = await call(at, {
			method: 'DELETE',
			path: '/attachments/{attachmentId}',
			body: undefined,
			empty: true,
		}).then(
			() => '',
			() =>
				` An empty record of it is left: delete attachment ${attachmentId}.`,
		);
		// Only the text changes: the status and the waiting time stay with the error.
		if (error instanceof ApiError && error.status === 422)
			error.message = `Firefly III attachments.upload: the server does not take this kind of file, or it is too large.${left}`;
		else if (left && error instanceof Error)
			error.message = `Firefly III attachments.upload: the file could not be sent.${left}`;
		throw error;
	}
	return call(at, {
		method: 'GET',
		path: '/attachments/{attachmentId}',
		body: undefined,
	});
}

const pairs = (value: unknown, key: string) =>
	Object.fromEntries(list(value).map((one) => [String(one[key]), one.rate]));

async function perform(id: Id, args: Loose, tools: Tools): Promise<unknown> {
	const { call, before, stop } = tools;
	switch (id) {
		case 'transactions.create':
			for (const [at, one] of list(args.transactions).entries())
				if (one.foreign_amount !== undefined)
					await loanAmounts(one.type, one, `split ${at + 1}`, tools);
			return call(args);
		case 'transactions.update':
			return updateSplits(args, tools);
		case 'transactions.addSplit':
			return addSplit(args, tools);
		case 'piggyBanks.setSaved':
		case 'piggyBanks.removeAccount':
			return piggyAccounts(id, args, tools);
		case 'piggyBanks.create': {
			const { currency_code, ...rest } = args;
			return call({
				...rest,
				transaction_currency_code: currency_code ?? (await primary(tools)),
			});
		}
		case 'budgets.create':
		case 'budgets.update': {
			if (args.auto_budget_type !== 'none') return call(args);
			const {
				auto_budget_amount,
				auto_budget_period,
				auto_budget_currency_code,
				...rest
			} = args;
			// Switching it off counts as a change that needs an amount, which the server then drops.
			return call({ ...rest, auto_budget_amount: '1' });
		}
		case 'recurrences.create': {
			const { repetition, transaction, ...rest } = args;
			const one = record(transaction);
			// Money from a loan has its amount in the currency of the loan.
			const loan =
				one.foreign_amount === undefined
					? undefined
					: await loanAmounts(args.type, one, 'this transaction', tools);
			const currency_code = loan ?? (await currencyOf(args.type, one, tools));
			return call({
				...rest,
				repetitions: [schedule(record(repetition))],
				transactions: [{ ...one, currency_code }],
			});
		}
		case 'recurrences.update':
		case 'recurrences.setSchedule':
		case 'recurrences.updateTransaction':
			return recurring(id, args, tools);
		case 'bills.create':
			// Left out, the server would add the bill switched off.
			return call({ active: true, ...given(args) });
		case 'currencies.update': {
			const { code, newCode, ...rest } = args;
			const reply = await call(
				{ ...rest, old: code, ...(newCode !== undefined && { code: newCode }) },
				{ path: '/currencies/{old}' },
			);
			const now = attributes(reply);
			// The server drops these changes without a word when the user is not its owner.
			if (
				Object.entries(given({ ...rest, code: newCode })).some(
					([name, value]) => now[name] !== value,
				)
			)
				throw new Error(
					'Firefly III currencies.update: the server kept the old values. Only the owner of the server can change a currency.',
				);
			return reply;
		}
		case 'rules.create':
		case 'rules.setTriggers':
		case 'rules.setActions': {
			// The server breaks on a part without a value, also where none is needed.
			if (args.triggers !== undefined)
				await namesExist({ triggers: args.triggers }, tools);
			const valued = (parts: unknown, value: string | null) =>
				list(parts).map((one) => ({ value, ...given(one) }));
			return call({
				// Left out, the server would let one matching trigger be enough.
				...(id === 'rules.create' && { strict: true }),
				...given(args),
				...(args.triggers !== undefined && {
					triggers: valued(args.triggers, 'true'),
				}),
				...(args.actions !== undefined && {
					actions: valued(args.actions, null),
				}),
			});
		}
		case 'exchangeRates.setForPair': {
			const { from, to, rates } = args;
			return call({ from, to, body: pairs(rates, 'date') }, { whole: true });
		}
		case 'exchangeRates.setForDate':
			return call({ ...args, rates: pairs(args.rates, 'to') });
		case 'attachments.upload':
			return upload(args, tools);
		case 'webhooks.create': {
			const { response, ...rest } = args;
			return call({ ...rest, responses: [response], deliveries: ['JSON'] });
		}
		case 'webhooks.update': {
			const { webhookId, response, ...rest } = args;
			const old = await before('webhooks.get', { webhookId });
			if (
				![old.triggers, old.responses, old.deliveries].every(
					(one) => Array.isArray(one) && one.length,
				)
			)
				stop('the current settings could not be read');
			// The server replaces these three as a whole.
			return call({
				webhookId,
				triggers: old.triggers,
				responses: response === undefined ? old.responses : [response],
				deliveries: old.deliveries,
				...given(rest),
			});
		}
		case 'tags.get':
		case 'tags.update':
		case 'tags.delete':
		case 'tags.listTransactions': {
			// The server looks for a tag with this name first, so a tag called 9 hides the tag with the id 9.
			const { tag } = await before('tags.get', { tagId: args.tagId });
			if (
				id === 'tags.delete' ||
				(id === 'tags.update' && args.tag !== undefined && args.tag !== tag)
			)
				await namesStay('tag', tag, args.tag as string | undefined, tools);
			return call(args);
		}
		case 'categories.update':
		case 'categories.delete': {
			if (id === 'categories.update' && args.name === undefined)
				return call(args);
			const { name } = await before('categories.get', {
				categoryId: args.categoryId,
			});
			if (args.name !== name)
				await namesStay(
					'category',
					name,
					args.name as string | undefined,
					tools,
				);
			return call(args);
		}
		case 'accounts.update': {
			const { accountId, name, opening_balance } = args;
			if (name === undefined && opening_balance === undefined)
				return call(args);
			const old = await before('accounts.get', { accountId });
			if (name !== undefined && name !== old.name)
				await namesStay('account', old.name, String(name), tools);
			if (opening_balance === undefined || !/^liabilit/.test(String(old.type)))
				return call(args);
			// The server breaks halfway without the direction of a loan.
			const { liability_direction } = old;
			if (liability_direction !== 'credit' && liability_direction !== 'debit')
				stop('it could not be read whether you owe this loan or are owed it');
			return call({ ...args, liability_direction });
		}
		case 'rules.trigger': {
			const { ruleId } = args;
			const rule = await before('rules.get', { ruleId });
			// The server says done for a rule that is switched off, and does nothing.
			if (rule.active !== true)
				stop('this rule is switched off. Switch it on with rules.update first');
			await namesExist({ id: ruleId, ...rule }, tools);
			return call(args);
		}
		case 'rules.update': {
			const { ruleId, active, rule_group_id } = args;
			if (active === true || rule_group_id !== undefined) {
				const rule = await before('rules.get', { ruleId });
				if ((active ?? rule.active) !== false)
					await namesExist({ id: ruleId, ...rule }, tools);
			}
			return call(args);
		}
		case 'ruleGroups.update':
		case 'ruleGroups.trigger':
			if (id === 'ruleGroups.trigger' || args.active === true)
				for (const rule of await tools.rules(args.ruleGroupId))
					if (rule.active !== false) await namesExist(rule, tools);
			return call(args);
		case 'webhooks.submit': {
			// Empty when no message was waiting.
			const reply = await call(args, { empty: true });
			if (
				reply !== null &&
				(typeof reply !== 'object' || Object.keys(reply).length)
			)
				throw new Error(
					'Firefly III webhooks.submit: the server gave an answer that is not known. Check webhooks.listMessages before retrying.',
				);
			return { sending: reply !== null };
		}
		default:
			return call(args);
	}
}

const schedule = ({ type, moment, skip, weekend }: Loose) => ({
	type,
	moment: moment ?? '',
	skip: skip ?? 0,
	weekend: weekend ?? 1,
});

const primary = async ({ call }: Tools) =>
	attributes(
		await call(
			{},
			{ method: 'GET', path: '/currencies/primary', body: undefined },
		),
	).code;
