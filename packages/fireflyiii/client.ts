import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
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
	const rules = async (page: number) =>
		record(
			await run(
				id,
				routes['rules.list'],
				target,
				{ page, limit: 100 },
				problem,
			),
		);
	return { call, before, stop, rules };
}

export async function send(resolved: string, id: Id, args: Loose) {
	const address = server(JSON.parse(resolved).baseUrl);
	const route: Route = routes[id];
	const reply = await inTurn(address, id, route, args, () =>
		perform(id, args, connect(resolved, id)),
	);
	return route.empty ? reply : shape(id, reply);
}

/** The reply as the server sent it. Only the webhook setup needs it: it holds the signing secret. */
export const unshaped = (resolved: string, id: Id, args: Loose) =>
	connect(resolved, id).call(args);

type Tools = {
	// The replies are checked by the output schema after `send`.
	call: (sent: Loose, route?: Partial<Route>) => Promise<unknown>;
	before: (from: Id, sent: Loose) => Promise<Loose>;
	stop: (why: string) => never;
	rules: (page: number) => Promise<Loose>;
};

/** The server skips "not this category" or "not this tag" once that name is gone, so the rule would match far more. */
async function leftOut(
	kind: 'category' | 'tag',
	name: unknown,
	{ rules, stop }: Tools,
) {
	const same = (value: unknown) =>
		String(value).toLowerCase() === String(name).toLowerCase();
	for (let page = 1, pages = 1; page <= pages; page++) {
		const { data, meta } = await rules(page);
		pages = Number(record(record(meta).pagination).total_pages);
		if (
			typeof name !== 'string' ||
			!Array.isArray(data) ||
			!Number.isInteger(pages)
		)
			stop('the rules could not be read');
		for (const one of list(data)) {
			const { active, title, triggers } = record(one.attributes);
			if (
				active !== false &&
				list(triggers).some(
					({ type, value, prohibited, active: on }) =>
						on !== false &&
						same(value) &&
						(type === `${kind}_is`
							? prohibited === true
							: type === `${kind}_is_not` && prohibited !== true),
				)
			)
				stop(
					`the rule ${one.id} (${title}) leaves out what has this ${kind}, and would then take it in. Change that rule with rules.setTriggers or switch it off first`,
				);
		}
	}
}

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
/** Moved to an account in another currency, a split would keep its number and its old currency. */
async function sameCurrency(
	split: Loose,
	change: Loose,
	{ before, stop }: Tools,
) {
	for (const side of OWN[String(split.type)] ?? ['source', 'destination']) {
		if (change[`${side}_name`] !== undefined)
			stop(`${side} is your own account here. Give ${side}_id`);
		const accountId = change[`${side}_id`];
		if (
			accountId === undefined ||
			String(accountId) === String(split[`${side}_id`])
		)
			continue;
		const { currency_code } = await before('accounts.get', { accountId });
		const now =
			split.type === 'transfer' && side === 'destination'
				? (split.foreign_currency_code ?? split.currency_code)
				: split.currency_code;
		if (currency_code !== now)
			stop(
				`the new account is in ${currency_code} and split ${split.transaction_journal_id} in ${now}. Record it again for that account, and delete this one`,
			);
	}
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
	for (const split of splits) {
		const change = wanted.get(String(split.transaction_journal_id));
		if (change) await sameCurrency(split, change, tools);
	}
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
	return tools.call({
		transactionId,
		...options,
		group_title: group_title ?? title,
		transactions: [
			...splits.map(named),
			{ ...given(record(split)), type: splits[0]!.type },
		],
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
	const moved =
		changes.source_id !== undefined || changes.destination_id !== undefined;
	const change = given({
		...changes,
		currency_code: moved
			? await currencyOf(old.type, { ...split, ...given(changes) }, tools)
			: undefined,
	});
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
			const currency_code = await currencyOf(args.type, one, tools);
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
				await leftOut('tag', tag, tools);
			return call(args);
		}
		case 'categories.update':
		case 'categories.delete': {
			if (id === 'categories.update' && args.name === undefined)
				return call(args);
			const { name } = await before('categories.get', {
				categoryId: args.categoryId,
			});
			if (args.name !== name) await leftOut('category', name, tools);
			return call(args);
		}
		case 'rules.trigger':
			// The server says done for a rule that is switched off, and does nothing.
			if ((await before('rules.get', { ruleId: args.ruleId })).active !== true)
				stop('this rule is switched off. Switch it on with rules.update first');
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
