import type { Unchecked } from './client';
import type { routes } from './endpoints/routes';

/** The value at a path such as transfer.id. */
export const at = (value: Unchecked, path: string): Unchecked =>
	path
		.split('.')
		.reduce<Unchecked>(
			(node, name) =>
				node && typeof node === 'object' ? Reflect.get(node, name) : undefined,
			value,
		);

type Id = keyof typeof routes;
type Fields = Record<string, Unchecked>;
/** What a caller gets to read, and the status that goes with it. */
type Problem = { status: number; text: string };

// The keys in our examples all start like this. Two payments that are copied with the
// same key within half an hour would be one payment.
export const isExampleKey = (key: Unchecked) =>
	/^example-/i.test(String(key ?? ''));

const DAYS = [
	'body.transfer.scheduled_date',
	'body.recurring_transfer.first_execution_date',
	'body.request_transfer.scheduled_date',
	'body.request_multi_transfer.scheduled_date',
	'body.direct_debit_subscription.initial_collection_date',
];
/** Why a request must not go out at all. */
export function reasonToStop(args: Fields): string | undefined {
	if (isExampleKey(args.idempotency_key))
		return 'the idempotency_key is the one of an example. Make a new one for each request, such as a UUID';
	// Yesterday in UTC can still be today where the company is.
	const oldest = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
	const past = DAYS.find((path) => {
		const day = at(args, path);
		return typeof day === 'string' && day.slice(0, 10) < oldest;
	});
	return (
		past &&
		past.replace('body.', '') +
			' is in the past. Qonto does not say what it does then'
	);
}

/** A payee that is named by its ID, and the name the caller says it has. */
export type Payee = { id: string; name: string };
const GROUPS: Partial<Record<Id, string>> = {
	'sepaTransfers.create': 'body.transfer',
	'recurringTransfers.create': 'body.recurring_transfer',
	'international.createTransfer': 'body',
};
export const checksPayees = (id: Id) =>
	id === 'bulkTransfers.create' || GROUPS[id] !== undefined;
export function payeesOf(id: Id, args: Fields): Payee[] {
	const group = GROUPS[id];
	const rows: [Unchecked, Unchecked][] = [];
	if (group) rows.push([at(args, group + '.beneficiary_id'), args.payee_name]);
	if (id === 'bulkTransfers.create') {
		const list = at(args, 'body.bulk_transfers');
		for (const row of Array.isArray(list) ? list : [])
			rows.push([at(row, 'beneficiary_id'), at(row, 'payee_name')]);
	}
	return rows.flatMap(([payee, name]) =>
		payee === undefined ? [] : [{ id: String(payee), name: String(name) }],
	);
}
/** The new payee of a transfer has a name of its own, which has to be the same. */
export function newPayeesOf(
	id: Id,
	args: Fields,
): [given: string, said: string][] {
	const group = GROUPS[id];
	const list = at(args, 'body.bulk_transfers');
	const rows: [Unchecked, Unchecked][] = group
		? [[at(args, group + '.beneficiary.name'), args.payee_name]]
		: (id === 'bulkTransfers.create' && Array.isArray(list) ? list : []).map(
				(row): [Unchecked, Unchecked] => [
					at(row, 'beneficiary.name'),
					at(row, 'payee_name'),
				],
			);
	return rows.flatMap(([given, said]) =>
		given === undefined
			? []
			: [[String(given), String(said)] as [string, string]],
	);
}
const plain = (text: string) =>
	text.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
export const sameName = (one: string, other: string) =>
	plain(one) === plain(other);
/** Qonto gets the body without the names, which are for the person who approves. */
export function bodyFor(id: Id, args: Fields): Fields {
	const list =
		id === 'bulkTransfers.create' ? at(args, 'body.bulk_transfers') : undefined;
	if (!Array.isArray(list)) return args;
	return {
		...args,
		body: {
			// The schema checked that it is an object with this list in it.
			...(args.body as object),
			bulk_transfers: list.map((row) => {
				const { payee_name: _, match_result: __, ...rest } = Object(row);
				return rest;
			}),
		},
	};
}

const cents = (value: Unchecked) => Math.round(Number(value) * 100);
const same = {
	text: (sent: Unchecked, got: Unchecked) =>
		sameName(String(sent), String(got)),
	amount: (sent: Unchecked, got: Unchecked) => cents(sent) === cents(got),
	cents: (sent: Unchecked, got: Unchecked) => cents(sent) === Number(got),
	iban: (sent: Unchecked, got: Unchecked) => {
		const digits = (v: Unchecked) => String(v).replace(/\s/g, '').toUpperCase();
		return digits(sent) === digits(got);
	},
};
type Pair = [sent: string, got: string, how?: keyof typeof same];
const transfer = (group: string, name = group): Pair[] => [
	['body.' + group + '.amount', name + '.amount_cents', 'cents'],
	['body.' + group + '.bank_account_id', name + '.bank_account_id'],
	['body.' + group + '.beneficiary_id', name + '.beneficiary_id'],
	['body.' + group + '.reference', name + '.reference'],
];
const card = (field: string): Pair => ['body.card.' + field, 'card.' + field];
// Where a reply has to repeat the request. With a key that was used before, Qonto
// answers with the first reply, whatever is asked now.
const PAIRS: Partial<Record<Id, Pair[]>> = {
	'sepaTransfers.create': transfer('transfer'),
	'recurringTransfers.create': transfer('recurring_transfer'),
	'internalTransfers.create': [
		[
			'body.internal_transfer.amount',
			'internal_transfer.amount_cents',
			'cents',
		],
		['body.internal_transfer.reference', 'internal_transfer.reference'],
	],
	// Not the target amount: a quote that ran out is replaced by a new one.
	'international.createTransfer': [
		['body.source_amount.value', 'transfer.source_amount.value', 'amount'],
		['body.beneficiary_id', 'transfer.beneficiary_id'],
	],
	'terminals.createPayment': [
		['body.amount.value', 'terminal_payment.amount.value', 'amount'],
		['id', 'terminal_payment.terminal_id'],
	],
	'beneficiaries.create': [
		['body.beneficiary.iban', 'beneficiary.iban', 'iban'],
		['body.beneficiary.name', 'beneficiary.name'],
	],
	'requests.createTransfer': [
		['body.request_transfer.amount', 'request_transfer.amount', 'amount'],
		[
			'body.request_transfer.credit_account_name',
			'request_transfer.creditor_name',
		],
		['body.request_transfer.reference', 'request_transfer.reference'],
	],
	'bankAccounts.create': [['body.bank_account.name', 'bank_account.name']],
	'cards.create': [
		'holder_id',
		'bank_account_id',
		'card_level',
		'payment_monthly_limit',
	].map(card),
};
const LOOK: Partial<Record<Id, string>> = {
	'sepaTransfers.create': 'sepaTransfers.list',
	'recurringTransfers.create': 'recurringTransfers.list',
	'bulkTransfers.create': 'bulkTransfers.list',
	'internalTransfers.create': 'transactions.list',
	'international.createTransfer': 'international.listTransfers',
	'terminals.createPayment': 'the terminal',
	'beneficiaries.create': 'beneficiaries.list',
	'bankAccounts.create': 'bankAccounts.list',
	'cards.create': 'cards.list',
};
/** What differs between the request and its reply. */
function difference(
	id: Id,
	args: Fields,
	reply: Unchecked,
): string | undefined {
	for (const [sent, got, how = 'text'] of PAIRS[id] ?? []) {
		const asked = at(args, sent);
		if (asked === undefined || asked === null) continue;
		const answered = at(reply, got);
		const missing = answered === undefined || answered === null;
		// Without the amount nobody can tell whose reply it is.
		if (missing ? how !== 'text' : !same[how](asked, answered)) return got;
	}
	const rows = at(args, 'body.bulk_transfers');
	if (id === 'bulkTransfers.create' && Array.isArray(rows)) {
		const asked = new Set(
			rows.map((row) => String(at(row, 'client_transfer_id'))),
		);
		const results = at(reply, 'bulk_transfer.results');
		const count = at(reply, 'bulk_transfer.total_count');
		if (typeof count === 'number' && count !== rows.length)
			return 'bulk_transfer.total_count';
		if (
			Array.isArray(results) &&
			results.some((row) => !asked.has(String(at(row, 'client_transfer_id'))))
		)
			return 'bulk_transfer.results';
	}
	const list = at(args, 'body.request_multi_transfer.transfers');
	if (id === 'requests.createTransfers' && Array.isArray(list)) {
		const total = list.reduce<number>(
			(sum, row) => sum + cents(at(row, 'amount')),
			0,
		);
		const got = 'request_multi_transfer.total_transfers_amount';
		if (total !== cents(at(reply, got))) return got;
	}
	// A request comes back under the name of its kind.
	if (id === 'requests.decline' && reply && typeof reply === 'object')
		return Object.values(reply).some((row) => at(row, 'id') === args.id)
			? undefined
			: 'id';
	return;
}
const PAYMENTS: Partial<Record<Id, string>> = {
	'sepaTransfers.create': 'transfer',
	'recurringTransfers.create': 'recurring_transfer',
	'internalTransfers.create': 'internal_transfer',
	'international.createTransfer': 'transfer',
	'requests.createTransfer': 'request_transfer',
	'requests.createTransfers': 'request_multi_transfer',
};
/** A fixed word of the vendor, such as debit_account_insufficient_funds. */
const word = (value: Unchecked) =>
	typeof value === 'string' && /^\w{1,80}$/.test(value) ? value : undefined;
/** The change was answered, and did not happen. */
function notDone(id: Id, reply: Unchecked): string | undefined {
	const group = PAYMENTS[id];
	const status = String(at(reply, (group ?? 'card') + '.status') ?? '');
	if (group && /declin|cancel|return|reject|fail/i.test(status)) {
		const why = word(at(reply, group + '.declined_reason'));
		return (
			'it is ' +
			(word(status) ?? 'declined') +
			(why ? ' (' + why + ')' : '') +
			'. Nothing was paid. Its ID is ' +
			(word(String(at(reply, group + '.id')).replaceAll('-', '_'))?.replaceAll(
				'_',
				'-',
			) ?? 'in the list')
		);
	}
	const total = at(reply, 'bulk_transfer.total_count');
	if (
		id === 'bulkTransfers.create' &&
		total &&
		total === at(reply, 'bulk_transfer.failed_count')
	)
		return 'every transfer in it failed. Nothing was paid. bulkTransfers.get has the error of each';
	if (
		status === 'live' &&
		/^cards\.(lock|discard|reportLost|reportStolen)$/.test(id)
	)
		return 'the card still works. Look at it with cards.list and tell the user';
	if (id === 'cards.unlock' && status === 'paused')
		return 'the card is still locked. Look at it with cards.list';
	const people = at(reply, 'beneficiaries');
	if (
		id === 'beneficiaries.untrust' &&
		Array.isArray(people) &&
		people.some((row) => at(row, 'trusted') === true)
	)
		return 'someone is still trusted. Look at beneficiaries.list';
	if (id === 'requests.decline' && reply && typeof reply === 'object') {
		const states = Object.values(reply).map((row) => at(row, 'status'));
		if (
			states.some(
				(state) => typeof state === 'string' && !/declin/i.test(state),
			)
		)
			return 'the request is not declined yet. Look at it with requests.list';
	}
	return;
}
/** What is wrong with a reply that looks like a success. */
export function problemWith(
	id: Id,
	args: Fields,
	reply: Unchecked,
): Problem | undefined {
	const differs = difference(id, args, reply);
	if (differs)
		return {
			status: 409,
			text:
				'the reply does not belong to this request: ' +
				differs +
				' differs. It looks like the answer to an earlier one with the same idempotency_key, which Qonto keeps for 30 minutes. Look at ' +
				(LOOK[id] ?? 'requests.list') +
				' to see what was really made, and do not send this again before that',
		};
	const text = notDone(id, reply);
	return text ? { status: 422, text } : undefined;
}
