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

// The keys in our examples all start like this. Two payments that are copied with the
// same key within half an hour would be one payment.
export const isExampleKey = (key: Unchecked) =>
	/^example-/i.test(String(key ?? ''));

// Where to look when there is no list. A lost upload has no ID, so there is nothing to read.
const PLACES: Partial<Record<string, string>> = {
	'terminals.createPayment': 'the terminal',
	'transactions.uploadAttachment': 'its attachments',
	'attachments.upload': '',
};
const placeOf = (id: string) => PLACES[id] ?? 'the list';
/**
 * The advice after an answer that was lost or can't be read. What shows an error can cut
 * it after 200 characters, and can take the word behind "key:" for a secret.
 */
export const unsure = (id: string, headers: object = {}) => {
	if (!('X-Qonto-Idempotency-Key' in headers))
		return ' Check the outcome before retrying.';
	const place = placeOf(id);
	return (
		' It may be done' +
		(place && ', so look at ' + place + ' first') +
		'. Repeat it only with the same idempotency_key, within 30 minutes.'
	);
};
/** What to do next, where that matters more than the reason of the failure. */
export const nextStep = (
	status: number,
	id: string,
	headers: object = {},
	args: Fields,
) => {
	if (status >= 500 || status === 408)
		return 'X-Qonto-Idempotency-Key' in headers ? unsure(id, headers) : '';
	// Qonto does not say if it looks at the token or at the key first. So this can also be
	// the repeat of a payment that went through.
	return status === 412 && args.sca_session_token !== undefined
		? ' This call did nothing, but an earlier one with this token may have. Look at ' +
				placeOf(id) +
				' first, then start again without the token' +
				(args.idempotency_key === undefined ? '.' : ', with the same key.')
		: '';
};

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
		return 'the idempotency_key is the one of an example. Make one for each new request, such as a UUID, and keep it to repeat that request';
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
const DAY = 86_400_000;
// Banks change letters with accents and signs, so only letters, digits and the gaps
// between them count: "Invoice 1-2" is not "Invoice 12".
const fold = (value: Unchecked) =>
	String(value)
		.normalize('NFKD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();
const solid = (value: Unchecked) =>
	String(value).replace(/\s/g, '').toUpperCase();
const listed = (value: Unchecked) =>
	(Array.isArray(value) ? value : [value]).map(String).sort().join('\n');
const same = {
	text: (sent: Unchecked, got: Unchecked) => fold(sent) === fold(got),
	/** An ID, a switch, a number or a fixed word. */
	word: (sent: Unchecked, got: Unchecked) => solid(sent) === solid(got),
	amount: (sent: Unchecked, got: Unchecked) => cents(sent) === cents(got),
	cents: (sent: Unchecked, got: Unchecked) => cents(sent) === Number(got),
	/** The main office of a bank can have XXX at the end or nothing. */
	bic: (sent: Unchecked, got: Unchecked) =>
		solid(sent).padEnd(11, 'X') === solid(got).padEnd(11, 'X'),
	day: (sent: Unchecked, got: Unchecked) => {
		const [asked, planned] = [sent, got].map((v) =>
			Date.parse(String(v).slice(0, 10)),
		);
		// Qonto takes the next day that banks work when a day is not one.
		const weekend = [6, 0].indexOf(new Date(asked!).getUTCDay());
		return (
			planned === asked ||
			(weekend >= 0 && planned === asked! + (2 - weekend) * DAY)
		);
	},
	/** The end of a card, which can come back as the last hour of the day. */
	moment: (sent: Unchecked, got: Unchecked) =>
		Math.abs(Date.parse(String(sent)) - Date.parse(String(got))) <= 1.5 * DAY,
	list: (sent: Unchecked, got: Unchecked) => listed(sent) === listed(got),
	/** Qonto adds fields of its own. */
	fields: (sent: Unchecked, got: Unchecked) =>
		Object.entries(Object(sent)).every(
			([name, value]) =>
				JSON.stringify(value) === JSON.stringify(Object(got)[name]),
		),
};
/**
 * Where a reply repeats the request. With a key that was used before, Qonto answers with
 * the first reply, whatever is asked now. The last part says what a field means that was
 * not sent: none, or a day soon.
 */
type Pair = readonly [
	sent: string,
	got: string,
	how: keyof typeof same,
	unsent?: 'none' | 'soon',
];
const PAIRS: Partial<Record<Id, readonly Pair[]>> = {
	'bankAccounts.create': [
		['body.bank_account.name', 'bank_account.name', 'text'],
	],
	'sepaTransfers.create': [
		['body.transfer.amount', 'transfer.amount_cents', 'cents'],
		['body.transfer.bank_account_id', 'transfer.bank_account_id', 'word'],
		['body.transfer.beneficiary_id', 'transfer.beneficiary_id', 'word'],
		['body.transfer.reference', 'transfer.reference', 'text'],
		['body.transfer.note', 'transfer.note', 'text'],
		['body.transfer.scheduled_date', 'transfer.scheduled_date', 'day', 'soon'],
	],
	'recurringTransfers.create': [
		[
			'body.recurring_transfer.amount',
			'recurring_transfer.amount_cents',
			'cents',
		],
		[
			'body.recurring_transfer.bank_account_id',
			'recurring_transfer.bank_account_id',
			'word',
		],
		[
			'body.recurring_transfer.beneficiary_id',
			'recurring_transfer.beneficiary_id',
			'word',
		],
		[
			'body.recurring_transfer.reference',
			'recurring_transfer.reference',
			'text',
		],
		['body.recurring_transfer.note', 'recurring_transfer.note', 'text'],
		[
			'body.recurring_transfer.frequency',
			'recurring_transfer.frequency',
			'word',
		],
		[
			'body.recurring_transfer.first_execution_date',
			'recurring_transfer.first_execution_date',
			'day',
		],
		[
			'body.recurring_transfer.last_execution_date',
			'recurring_transfer.last_execution_date',
			'day',
			'none',
		],
	],
	'internalTransfers.create': [
		[
			'body.internal_transfer.amount',
			'internal_transfer.amount_cents',
			'cents',
		],
		['body.internal_transfer.currency', 'internal_transfer.currency', 'word'],
		['body.internal_transfer.reference', 'internal_transfer.reference', 'text'],
	],
	'beneficiaries.create': [
		['body.beneficiary.iban', 'beneficiary.iban', 'word'],
		['body.beneficiary.name', 'beneficiary.name', 'text'],
		['body.beneficiary.bic', 'beneficiary.bic', 'bic'],
		['body.beneficiary.email', 'beneficiary.email', 'word'],
		['body.beneficiary.activity_tag', 'beneficiary.activity_tag', 'word'],
	],
	'international.createTransfer': [
		['body.beneficiary_id', 'transfer.beneficiary_id', 'word'],
		['body.bank_account_id', 'transfer.bank_account_id', 'word'],
		['body.source_amount.currency', 'transfer.source_amount.currency', 'word'],
		['body.target_amount.currency', 'transfer.target_amount.currency', 'word'],
	],
	'requests.createTransfer': [
		['body.request_transfer.amount', 'request_transfer.amount', 'amount'],
		['body.request_transfer.currency', 'request_transfer.currency', 'word'],
		[
			'body.request_transfer.credit_account_name',
			'request_transfer.creditor_name',
			'text',
		],
		['body.request_transfer.reference', 'request_transfer.reference', 'text'],
		['body.request_transfer.note', 'request_transfer.note', 'text'],
		[
			'body.request_transfer.scheduled_date',
			'request_transfer.scheduled_date',
			'day',
			'soon',
		],
		[
			'body.request_transfer.recurrence',
			'request_transfer.recurrence',
			'word',
			'none',
		],
		[
			'body.request_transfer.last_recurrence_date',
			'request_transfer.last_recurrence_date',
			'day',
			'none',
		],
		[
			'body.request_transfer.attachment_ids',
			'request_transfer.attachment_ids',
			'list',
		],
	],
	'requests.createTransfers': [
		['body.request_multi_transfer.note', 'request_multi_transfer.note', 'text'],
		[
			'body.request_multi_transfer.scheduled_date',
			'request_multi_transfer.scheduled_date',
			'day',
			'soon',
		],
	],
	'cards.create': [
		['body.card.ship_to_business', 'card.ship_to_business', 'word'],
		['body.card.atm_option', 'card.atm_option', 'word'],
		['body.card.nfc_option', 'card.nfc_option', 'word'],
		['body.card.foreign_option', 'card.foreign_option', 'word'],
		['body.card.online_option', 'card.online_option', 'word'],
		['body.card.atm_monthly_limit', 'card.atm_monthly_limit', 'word'],
		['body.card.atm_daily_limit_option', 'card.atm_daily_limit_option', 'word'],
		['body.card.atm_daily_limit', 'card.atm_daily_limit', 'word'],
		['body.card.payment_monthly_limit', 'card.payment_monthly_limit', 'word'],
		[
			'body.card.payment_daily_limit_option',
			'card.payment_daily_limit_option',
			'word',
		],
		['body.card.payment_daily_limit', 'card.payment_daily_limit', 'word'],
		[
			'body.card.payment_transaction_limit_option',
			'card.payment_transaction_limit_option',
			'word',
		],
		[
			'body.card.payment_transaction_limit',
			'card.payment_transaction_limit',
			'word',
		],
		['body.card.payment_lifespan_limit', 'card.payment_lifespan_limit', 'word'],
		['body.card.holder_id', 'card.holder_id', 'word'],
		['body.card.initiator_id', 'card.initiator_id', 'word'],
		['body.card.organization_id', 'card.organization_id', 'word'],
		['body.card.bank_account_id', 'card.bank_account_id', 'word'],
		['body.card.card_level', 'card.card_level', 'word'],
		['body.card.card_design', 'card.card_design', 'word'],
		['body.card.type_of_print', 'card.type_of_print', 'word'],
		['body.card.active_days', 'card.active_days', 'list'],
		['body.card.categories', 'card.categories', 'list'],
		['body.card.pre_expires_at', 'card.pre_expires_at', 'moment'],
	],
	'terminals.createPayment': [
		['body.amount.value', 'terminal_payment.amount.value', 'amount'],
		['body.amount.currency', 'terminal_payment.amount.currency', 'word'],
		['id', 'terminal_payment.terminal_id', 'word'],
		['body.metadata', 'terminal_payment.metadata', 'fields'],
	],
};
export const LOOK: Partial<Record<Id, string>> = {
	'sepaTransfers.create': 'sepaTransfers.list',
	'recurringTransfers.create': 'recurringTransfers.list',
	'bulkTransfers.create': 'bulkTransfers.list',
	'internalTransfers.create': 'transactions.list',
	'international.createTransfer': 'international.listTransfers',
	'terminals.createPayment': 'the terminal',
	'beneficiaries.create': 'beneficiaries.list',
	'bankAccounts.create': 'bankAccounts.list',
	'cards.create': 'cards.list',
	'requests.decline': 'requests.list',
};
/** One transfer of a request for several, as one text that can be compared. */
const row = (value: Unchecked) =>
	[
		fold(at(value, 'credit_account_name')),
		cents(at(value, 'amount')),
		at(value, 'currency'),
		fold(at(value, 'reference')),
	].join('|');
/** What differs between the request and its reply. */
function difference(
	id: Id,
	args: Fields,
	reply: Unchecked,
): string | undefined {
	for (const [sent, got, how, unsent] of PAIRS[id] ?? []) {
		const asked = at(args, sent);
		const answered = at(reply, got);
		if (asked === undefined || asked === null) {
			const none = answered === undefined || answered === null;
			// Sent now without an end, a repeat or a day, and answered with one.
			if (unsent === 'none' && !none) return got;
			if (
				unsent === 'soon' &&
				!none &&
				Date.parse(String(answered)) > Date.now() + 7 * DAY
			)
				return got;
			continue;
		}
		// A field that is not there says nothing. Without the amount nobody can tell whose
		// reply it is.
		if (answered === undefined && how !== 'amount' && how !== 'cents') continue;
		if (
			answered === undefined ||
			answered === null ||
			!same[how](asked, answered)
		)
			return got;
	}
	// A quote that ran out is replaced by a new one, so one of the two amounts can change.
	if (id === 'international.createTransfer') {
		const differs = (side: string) =>
			!same.amount(
				at(args, 'body.' + side + '.value'),
				at(reply, 'transfer.' + side + '.value'),
			);
		if (differs('source_amount') && differs('target_amount'))
			return 'transfer.source_amount.value';
	}
	const rows = at(args, 'body.bulk_transfers');
	if (id === 'bulkTransfers.create' && Array.isArray(rows)) {
		const asked = new Set(
			rows.map((one) => String(at(one, 'client_transfer_id'))),
		);
		const results = at(reply, 'bulk_transfer.results');
		const count = at(reply, 'bulk_transfer.total_count');
		if (typeof count === 'number' && count !== rows.length)
			return 'bulk_transfer.total_count';
		if (
			Array.isArray(results) &&
			results.some((one) => !asked.has(String(at(one, 'client_transfer_id'))))
		)
			return 'bulk_transfer.results';
	}
	const list = at(args, 'body.request_multi_transfer.transfers');
	if (id === 'requests.createTransfers' && Array.isArray(list)) {
		const group = 'request_multi_transfer.';
		const total = list.reduce<number>(
			(sum, one) => sum + cents(at(one, 'amount')),
			0,
		);
		if (total !== cents(at(reply, group + 'total_transfers_amount')))
			return group + 'total_transfers_amount';
		const count = at(reply, group + 'total_transfers_count');
		if (count !== undefined && count !== list.length)
			return group + 'total_transfers_count';
		const made = at(reply, group + 'transfers');
		if (Array.isArray(made) && listed(made.map(row)) !== listed(list.map(row)))
			return group + 'transfers';
	}
	// A request comes back under the name of its kind.
	if (id === 'requests.decline' && reply && typeof reply === 'object') {
		const found = Object.values(reply).find((one) => at(one, 'id') === args.id);
		if (!found) return 'id';
		const [note, shown] = [
			at(args, 'body.declined_note'),
			at(found, 'declined_note'),
		];
		if (
			note !== undefined &&
			shown !== undefined &&
			!same.text(note, shown ?? '')
		)
			return 'declined_note';
	}
	return;
}
/** A new payee of one transfer: the reply has only the ID it was saved under. */
export function newPayee(id: Id, args: Fields, reply: Unchecked) {
	const group =
		id === 'sepaTransfers.create' || id === 'recurringTransfers.create'
			? GROUPS[id]
			: undefined;
	const iban = group && at(args, group + '.beneficiary.iban');
	const saved =
		group && at(reply, group.replace('body.', '') + '.beneficiary_id');
	if (typeof iban !== 'string') return;
	// Without an ID nobody can read the payee, and the caller has to hear that.
	const known =
		typeof saved === 'number' || (typeof saved === 'string' && saved !== '');
	return { iban, saved: known ? String(saved) : undefined };
}
export const sameIban = (one: Unchecked, other: Unchecked) =>
	solid(one) === solid(other);
/** The names of files in a reply that nobody sent. One without a name says nothing. */
export const unsentNames = (sent: string[], got: Unchecked[]) => {
	const names = new Set(sent.map(fold));
	return got.filter(
		(name) => name !== undefined && name !== null && !names.has(fold(name)),
	);
};
/** Where to look comes first and the rest is short, for the same reason as above. */
export const usedKey = (differs: string, look: string) =>
	'look at ' +
	look +
	' before you repeat this. The reply fits an earlier request with this idempotency_key, ' +
	differs +
	' differs';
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
	const cards = at(reply, 'cards');
	if (
		id === 'cards.createMany' &&
		Array.isArray(cards) &&
		!cards.some((one) => Object.keys(Object(at(one, 'card'))).length)
	) {
		// The rows are not handed on, so their codes say why.
		const codes = cards
			.flatMap((one) => at(one, 'errors') ?? [])
			.map((one) => word(at(one, 'code')));
		const why = [...new Set(codes)].filter(Boolean).slice(0, 3).join(', ');
		return (
			'the reply shows no card that was ordered' +
			(why ? ' (' + why + ')' : '') +
			'. Look at cards.list before you order again'
		);
	}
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
): string | undefined {
	const differs = difference(id, args, reply);
	if (differs) return usedKey(differs, LOOK[id] ?? 'requests.list');
	return notDone(id, reply);
}
