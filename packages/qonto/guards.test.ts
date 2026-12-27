import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

type Case = {
	id: string;
	args: Record<string, unknown>;
	response: Record<string, unknown>;
	before?: { response: unknown }[];
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const find = (id: string) => structuredClone(cases.find((c) => c.id === id)!);
const mock = () => jest.spyOn(globalThis, 'fetch');
function run(id: string, args: object, replies: unknown[]) {
	const spy = mock().mockReset();
	for (const body of replies) spy.mockResolvedValueOnce(Response.json(body));
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpoints as unknown as Record<
		string,
		Record<string, (ctx: object, args: object) => Promise<unknown>>
	>;
	return tree[group]![action]!({ key: 'mock-access' }, args);
}
const failed = (result: Promise<unknown>): Promise<ApiError> =>
	result.then(
		(value) => {
			throw new Error('was not refused: ' + JSON.stringify(value));
		},
		(error: ApiError) => error,
	);
/** Sets one value inside a reply or a request. */
function put(target: object, path: string, value: unknown) {
	const names = path.split('.');
	const last = names.pop()!;
	const parent = names.reduce<object>(
		(node, name) => Reflect.get(node, name),
		target,
	);
	Reflect.set(parent, last, value);
}
const looks = (c: Case) => (c.before ?? []).map((look) => look.response);

it.each([
	['sepaTransfers.create', 'transfer.amount_cents', 98765],
	['sepaTransfers.create', 'transfer.bank_account_id', 'other'],
	['sepaTransfers.create', 'transfer.reference', 'other'],
	['sepaTransfers.create', 'transfer.beneficiary_id', 'other'],
	['recurringTransfers.create', 'recurring_transfer.amount_cents', 1],
	[
		'bulkTransfers.create',
		'bulk_transfer.results.0.client_transfer_id',
		'other',
	],
	['bulkTransfers.create', 'bulk_transfer.total_count', 3],
	['internalTransfers.create', 'internal_transfer.amount_cents', 1233],
	['international.createTransfer', 'transfer.source_amount.value', '99.00'],
	['international.createTransfer', 'transfer.beneficiary_id', 'other'],
	['terminals.createPayment', 'terminal_payment.amount.value', '1.00'],
	['beneficiaries.create', 'beneficiary.iban', 'DE89370400440532013000'],
	['requests.createTransfer', 'request_transfer.amount', '1.00'],
	[
		'requests.createTransfers',
		'request_multi_transfer.total_transfers_amount',
		'1.00',
	],
	['requests.decline', 'request_virtual_card.id', 'other'],
	['bankAccounts.create', 'bank_account.name', 'other'],
	['cards.create', 'card.holder_id', 'other'],
])(
	'%s does not take the reply to an earlier request: %s',
	async (id, path, value) => {
		const c = find(id);
		put(c.response, path, value);
		const error = await failed(run(id, c.args, [...looks(c), c.response]));
		expect(error).toMatchObject({
			status: 409,
			body: { message: error.message },
		});
		expect(error.message).toContain('does not belong to this request');
		expect(error.message).toContain('do not send this again before that');
		expect(error.message).not.toMatch(/new (idempotency_)?key/);
	},
);
it('knows every operation with a key', () => {
	const keyed = cases
		.filter((c) => 'idempotency_key' in c.args)
		.map((c) => c.id);
	expect(keyed.sort()).toEqual([
		'bankAccounts.create',
		'beneficiaries.create',
		'bulkTransfers.create',
		'cards.create',
		'internalTransfers.create',
		'international.createTransfer',
		'recurringTransfers.create',
		'requests.createTransfer',
		'requests.createTransfers',
		'requests.decline',
		'sepaTransfers.create',
		'terminals.createPayment',
	]);
});
it.each([
	['sepaTransfers.create', 'transfer.status', 'declined', 'it is declined'],
	['sepaTransfers.create', 'transfer.status', 'canceled', 'it is canceled'],
	[
		'recurringTransfers.create',
		'recurring_transfer.status',
		'canceled',
		'it is canceled',
	],
	[
		'international.createTransfer',
		'transfer.status',
		'TRANSACTION_STATUS_DECLINED',
		'it is TRANSACTION_STATUS_DECLINED',
	],
	[
		'requests.createTransfer',
		'request_transfer.status',
		'declined',
		'it is declined',
	],
	['cards.lock', 'card.status', 'live', 'the card still works'],
	['cards.discard', 'card.status', 'live', 'the card still works'],
	['cards.unlock', 'card.status', 'paused', 'the card is still locked'],
	[
		'beneficiaries.untrust',
		'beneficiaries.0.trusted',
		true,
		'someone is still trusted',
	],
	[
		'requests.decline',
		'request_virtual_card.status',
		'pending',
		'the request is not declined yet',
	],
])('%s is not done when %s is %s', async (id, path, value, text) => {
	const c = find(id);
	put(c.response, path, value);
	const error = await failed(run(id, c.args, [...looks(c), c.response]));
	expect(error).toMatchObject({
		status: 422,
		body: { message: error.message },
	});
	expect(error.message).toContain('Qonto ' + id + ': ' + text);
});
it('gives the reason of a declined transfer, and only when it is a fixed word', async () => {
	const c = find('sepaTransfers.create');
	put(c.response, 'transfer.status', 'declined');
	for (const [reason, text] of [
		[
			'debit_account_insufficient_funds',
			'it is declined (debit_account_insufficient_funds). Nothing was paid.',
		],
		['Sam has no money', 'it is declined. Nothing was paid.'],
	] as const) {
		put(c.response, 'transfer.declined_reason', reason);
		const { message } = await failed(
			run(c.id, c.args, [...looks(c), c.response]),
		);
		expect(message).toContain(text);
		expect(message).toContain('08c9b6a2-9281-4aa9-93ab-d424d146e66a');
	}
});
it('says when every transfer of a bulk transfer failed', async () => {
	const c = find('bulkTransfers.create');
	put(c.response, 'bulk_transfer.failed_count', 1);
	const { message } = await failed(
		run(c.id, c.args, [...looks(c), c.response]),
	);
	expect(message).toContain('every transfer in it failed. Nothing was paid.');
});
it('takes no transfer without an ID for a payment', async () => {
	const c = find('sepaTransfers.create');
	for (const body of [
		{ transfer: {} },
		{ transfer: { status: 'failed' } },
		{ transfer: { id: '' } },
	])
		expect(
			(await failed(run(c.id, c.args, [...looks(c), body]))).message,
		).toContain('Check the outcome before retrying');
});
it('sends no money to a name that Qonto does not have for the beneficiary', async () => {
	for (const id of [
		'sepaTransfers.create',
		'recurringTransfers.create',
		'international.createTransfer',
	]) {
		const c = find(id);
		const { message } = await failed(
			run(id, { ...c.args, payee_name: 'Someone else' }, looks(c)),
		);
		expect(message).toContain(
			id + ' sent nothing: payee_name is not the name that Qonto has',
		);
		expect(message).not.toMatch(/acme/i);
		expect(mock().mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	}
	const bulk = find('bulkTransfers.create');
	put(bulk.args, 'body.bulk_transfers.0.payee_name', 'Someone else');
	const { message } = await failed(run(bulk.id, bulk.args, looks(bulk)));
	expect(message).toContain('sent nothing: payee_name is not the name');
});
it('sends no money when the name can not be read', async () => {
	const c = find('sepaTransfers.create');
	const { message } = await failed(
		run(c.id, c.args, [{ beneficiary: { id: 'other', name: 'Acme SAS' } }]),
	);
	expect(message).toContain('sent nothing: the name of the beneficiary');
	const bulk = find('bulkTransfers.create');
	const none = { beneficiaries: [], meta: { next_page: null } };
	expect((await failed(run(bulk.id, bulk.args, [none]))).message).toContain(
		'could not be read',
	);
});
it('looks through all pages for the payees of a bulk transfer', async () => {
	const c = find('bulkTransfers.create');
	const [found] = looks(c) as [object];
	const first = {
		beneficiaries: [{ id: 'b2', name: 'Other' }],
		meta: { next_page: 2 },
	};
	await run(c.id, c.args, [first, found, c.response]);
	const urls = mock().mock.calls.map(([url]) => new URL(String(url)).search);
	expect(urls).toEqual(['?page=1&per_page=100', '?page=2&per_page=100', '']);
	// The names are for the person who approves.
	expect(String(mock().mock.calls.at(-1)![1]?.body)).not.toMatch(
		/payee_name|match_result/,
	);
});
it('wants the same name for a payee that is not saved yet', async () => {
	const c = find('sepaTransfers.create');
	const { beneficiary_id: _, ...transfer } = (
		c.args.body as { transfer: Record<string, unknown> }
	).transfer;
	const beneficiary = { name: 'Acme SAS', iban: 'FR7630006000011234567890189' };
	const args = {
		...c.args,
		body: { vop_proof_token: 'p', transfer: { ...transfer, beneficiary } },
	};
	expect(
		(await failed(run(c.id, { ...args, payee_name: 'Other' }, []))).message,
	).toContain('sent nothing');
	expect(mock()).not.toHaveBeenCalled();
	expect(await run(c.id, args, [c.response])).toEqual(c.response);
});
it('sends no key of an example, and no date in the past', async () => {
	for (const c of cases.filter((x) => 'idempotency_key' in x.args)) {
		const args = {
			...c.args,
			idempotency_key: 'example-' + c.id.replace('.', '-') + '-use-a-new-one',
		};
		expect((await failed(run(c.id, args, []))).message).toContain(
			'the idempotency_key is the one of an example',
		);
		expect(mock()).not.toHaveBeenCalled();
	}
	for (const [id, path] of [
		['sepaTransfers.create', 'body.transfer.scheduled_date'],
		[
			'recurringTransfers.create',
			'body.recurring_transfer.first_execution_date',
		],
	] as const) {
		const c = find(id);
		put(c.args, path, '2020-01-01');
		expect((await failed(run(id, c.args, []))).message).toContain(
			' is in the past',
		);
		expect(mock()).not.toHaveBeenCalled();
	}
});
it('gives every example a key of its own', () => {
	const docs = readFileSync(__dirname + '/plugin-docs.yaml', 'utf8');
	const keys = [...docs.matchAll(/idempotency_key: (.+)/g)].map(
		([, key]) => key!,
	);
	expect(keys.length).toBeGreaterThan(12);
	expect(keys.every((key) => key.startsWith('example-'))).toBe(true);
	// The first one of all is shown twice, once as the example of the whole plugin.
	expect(new Set(keys).size).toBeGreaterThanOrEqual(keys.length - 1);
});
