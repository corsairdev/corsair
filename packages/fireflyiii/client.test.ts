import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	fireflyiiiEndpointInputSchemas as inputs,
	fireflyiiiEndpointOutputSchemas as outputs,
} from './index';

const ORIGIN = 'https://firefly.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { body } = init ?? {};
		let read: unknown = body;
		if (typeof body === 'string')
			try {
				read = JSON.parse(body);
			} catch {}
		calls.push({
			method: init?.method,
			url: String(url).replace(ORIGIN, ''),
			body: read,
		});
		return replies.shift() ?? Promise.reject(new Error('offline'));
	});
});
afterEach(() => jest.restoreAllMocks());

const record = (id: string, attributes: object) =>
	json({ data: { type: 'x', id, attributes } });
const split = (id: string, more: object = {}) => ({
	transaction_journal_id: id,
	type: 'withdrawal',
	amount: '10.000000000000',
	currency_code: 'EUR',
	source_id: '1',
	destination_id: '9',
	reconciled: false,
	...more,
});
const sent = () =>
	calls.map(({ method, url }) => `${method} ${url.replace('/api/v1', '')}`);

test.each([
	['https://firefly.example.org', 'https://firefly.example.org'],
	['firefly.example.org/', 'https://firefly.example.org'],
	['https://firefly.example.org/profile', 'https://firefly.example.org'],
	[
		'https://firefly.example.org/transactions/show/12?a=1#b',
		'https://firefly.example.org',
	],
	['https://example.org/firefly/api/v1', 'https://example.org/firefly'],
	['http://localhost:8080', 'http://localhost:8080'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://firefly.example.org',
	'https://user:pass@firefly.example.org',
	'https://firefly.example.org\\@evil.example',
	'ftp://firefly.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

describe('splits', () => {
	const group = (...splits: object[]) =>
		record('5', { group_title: 'Shop', transactions: splits });

	it('names every split in an update, as the server deletes the others', async () => {
		replies = [
			group(split('41'), split('42')),
			group(split('41'), split('42')),
		];
		await run('transactions.update', {
			transactionId: '5',
			splits: [
				{ transaction_journal_id: '42', category_id: null, notes: undefined },
			],
			apply_rules: false,
		});
		expect(sent()).toEqual(['GET /transactions/5', 'PUT /transactions/5']);
		expect(calls[1]!.body).toEqual({
			apply_rules: false,
			group_title: 'Shop',
			transactions: [
				{ transaction_journal_id: '41' },
				{ transaction_journal_id: '42', category_id: null },
			],
		});
	});

	it('adds a split next to all the others', async () => {
		replies = [group(split('41')), group(split('41'), split('42'))];
		await run('transactions.addSplit', {
			transactionId: '5',
			split: { amount: '3', description: 'Soap', source_id: '1' },
		});
		expect(calls[1]!.body).toEqual({
			group_title: 'Shop',
			transactions: [
				{ transaction_journal_id: '41' },
				{
					type: 'withdrawal',
					amount: '3',
					description: 'Soap',
					source_id: '1',
				},
			],
		});
	});

	test.each([
		[
			'an id it does not have',
			{ transaction_journal_id: '77', notes: 'a' },
			'no split with the id 77',
		],
		[
			'the amount of a reconciled split',
			{ transaction_journal_id: '43', amount: '2' },
			'is reconciled',
		],
		[
			'a name for your own account',
			{ transaction_journal_id: '41', source_name: 'Checking' },
			'Give source_id',
		],
	])('refuses %s', async (_, change, message) => {
		replies = [group(split('41'), split('43', { reconciled: true }))];
		const error = await failure(
			run('transactions.update', { transactionId: '5', splits: [change] }),
		);
		expect(error.message).toContain(message);
		expect(error.message).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	});

	it('refuses to move a split to an account in another currency', async () => {
		replies = [group(split('41')), record('2', { currency_code: 'USD' })];
		const error = await failure(
			run('transactions.update', {
				transactionId: '5',
				splits: [{ transaction_journal_id: '41', source_id: '2' }],
			}),
		);
		expect(error.message).toContain('the new account is in USD');
		expect(sent()).toEqual(['GET /transactions/5', 'GET /accounts/2']);
	});

	it.each([
		['another transaction', () => record('6', { transactions: [split('41')] })],
		['no splits', () => record('5', { transactions: [] })],
		[
			'a split without an id',
			() => record('5', { transactions: [{ amount: '1' }] }),
		],
	])('changes nothing after reading %s', async (_, reply) => {
		replies = [reply()];
		const error = await failure(
			run('transactions.update', {
				transactionId: '5',
				splits: [{ transaction_journal_id: '41', notes: 'a' }],
			}),
		);
		expect(error.message).toContain('could not be read');
		expect(calls).toHaveLength(1);
	});
});

describe('piggy banks', () => {
	const piggy = (...ids: string[]) =>
		record('5', {
			accounts: ids.map((account_id) => ({
				account_id,
				current_amount: '20.00',
			})),
		});

	it('keeps what is saved from other accounts', async () => {
		replies = [piggy('1', '2'), piggy('1', '2')];
		await run('piggyBanks.setSaved', {
			piggyBankId: '5',
			accountId: '2',
			current_amount: '30',
		});
		expect(calls[1]!.body).toEqual({
			accounts: [
				{ account_id: '1', current_amount: '20.00' },
				{ account_id: '2', current_amount: '30' },
			],
		});
	});

	test.each([
		[['1', '2'], '3', 'not linked'],
		[['1'], '1', 'only account'],
	])('unlinks nothing wrong from %j', async (there, accountId, message) => {
		replies = [piggy(...there)];
		const error = await failure(
			run('piggyBanks.removeAccount', { piggyBankId: '5', accountId }),
		);
		expect(error.message).toContain(message);
		expect(calls).toHaveLength(1);
	});

	it('takes your main currency when none is given', async () => {
		replies = [record('1', { code: 'EUR' }), piggy('1')];
		await run('piggyBanks.create', {
			name: 'Bike',
			accounts: [{ account_id: '1' }],
		});
		expect(calls[1]!.body).toMatchObject({ transaction_currency_code: 'EUR' });
	});
});

describe('recurring transactions', () => {
	const old = (...ids: string[]) =>
		record('3', {
			type: 'withdrawal',
			transactions: ids.map((id) => ({
				id,
				source_id: '1',
				destination_id: '9',
			})),
		});

	it('names its transactions in every change', async () => {
		replies = [old('7', '8'), old('7', '8')];
		await run('recurrences.update', { recurrenceId: '3', title: 'Rent' });
		expect(calls[1]!.body).toEqual({
			title: 'Rent',
			transactions: [{ id: '7' }, { id: '8' }],
		});
		replies = [old('7'), old('7')];
		await run('recurrences.setSchedule', { recurrenceId: '3', type: 'daily' });
		expect(calls[3]!.body).toEqual({
			repetitions: [{ type: 'daily', moment: '', skip: 0, weekend: 1 }],
			transactions: [{ id: '7' }],
		});
	});

	it('takes the currency of the account it moves to', async () => {
		replies = [
			old('7', '8'),
			record('2', { currency_code: 'USD' }),
			old('7', '8'),
		];
		await run('recurrences.updateTransaction', {
			recurrenceId: '3',
			transaction_id: '8',
			source_id: '2',
		});
		expect(calls[2]!.body).toEqual({
			transactions: [
				{ id: '7' },
				{ id: '8', source_id: '2', currency_code: 'USD' },
			],
		});
	});

	it('asks which transaction is meant', async () => {
		replies = [old('7', '8')];
		const error = await failure(
			run('recurrences.updateTransaction', { recurrenceId: '3', amount: '1' }),
		);
		expect(error.message).toContain('7, 8');
		expect(calls).toHaveLength(1);
	});

	it('sends a content type with a POST that has no body', async () => {
		replies = [json({ data: [] })];
		await run('recurrences.trigger', { recurrenceId: '3', date: '2027-02-01' });
		const [, init] = jest.mocked(fetch).mock.calls[0]!;
		expect(new Headers(init!.headers).get('content-type')).toBe(
			'application/json',
		);
	});
});

describe('defaults of the server that would surprise', () => {
	it('switches a new bill on', async () => {
		replies = [record('1', {})];
		await run('bills.create', { name: 'Rent', active: undefined });
		expect(calls[0]!.body).toEqual({ name: 'Rent', active: true });
	});

	it('lets a rule act only when all triggers match', async () => {
		replies = [record('1', {})];
		await run('rules.create', {
			title: 'A',
			strict: undefined,
			triggers: [{ type: 'has_no_category' }],
			actions: [{ type: 'clear_budget' }],
		});
		expect(calls[0]!.body).toEqual({
			title: 'A',
			strict: true,
			triggers: [{ type: 'has_no_category', value: 'true' }],
			actions: [{ type: 'clear_budget', value: null }],
		});
	});

	it('switches an automatic budget off with an amount', async () => {
		replies = [record('1', {})];
		await run('budgets.update', { budgetId: '1', auto_budget_type: 'none' });
		expect(calls[0]!.body).toEqual({
			auto_budget_type: 'none',
			auto_budget_amount: '1',
		});
	});

	it('says so when a currency was not changed', async () => {
		replies = [record('1', { code: 'EUR', name: 'Euro' })];
		const error = await failure(
			run('currencies.update', { code: 'EUR', name: 'Euros' }),
		);
		expect(error.message).toContain('Only the owner');
	});

	it('never takes a tag by its name for the one with the id', async () => {
		replies = [record('12', { tag: '9' })];
		const error = await failure(run('tags.delete', { tagId: '9' }));
		expect(error.message).toContain('could not be read');
		expect(sent()).toEqual(['GET /tags/9']);
	});
});

describe('files', () => {
	const args = {
		attachable_type: 'Account',
		attachable_id: '1',
		file: { base64: Buffer.from('hi').toString('base64'), filename: 'a.txt' },
	};
	it('makes the record, sends the bytes and reads it back', async () => {
		replies = [record('4', {}), done(), record('4', { size: 2 })];
		await expect(run('attachments.upload', args)).resolves.toEqual({
			id: '4',
			size: 2,
		});
		expect(sent()).toEqual([
			'POST /attachments',
			'POST /attachments/4/upload',
			'GET /attachments/4',
		]);
		expect(calls[0]!.body).toEqual({
			attachable_type: 'Account',
			attachable_id: '1',
			filename: 'a.txt',
		});
	});

	it('removes the empty record of a refused file', async () => {
		replies = [record('4', {}), json({}, 422), done()];
		const error = await failure(run('attachments.upload', args));
		expect(error.message).toContain('does not take this kind of file');
		expect(error).toMatchObject({ status: 422 });
		expect(sent().at(-1)).toBe('DELETE /attachments/4');
	});

	it('says which empty record is left', async () => {
		replies = [record('4', {}), json({}, 422), json({}, 500)];
		const error = await failure(run('attachments.upload', args));
		expect(error.message).toContain('delete attachment 4');
		expect(error).toMatchObject({ status: 422 });
	});
});

describe('replies', () => {
	it('gives a record as an id with short amounts and without empty fields', async () => {
		replies = [
			record('1', {
				name: 'Checking',
				notes: null,
				current_balance: '12.500000000000',
				virtual_balance: '0.12345678',
				currency_code: 'EUR',
				currency_symbol: '€',
				primary_currency_code: 'EUR',
				pc_current_balance: '12.50',
			}),
		];
		await expect(run('accounts.get', { accountId: '1' })).resolves.toEqual({
			id: '1',
			name: 'Checking',
			current_balance: '12.50',
			virtual_balance: '0.12345678',
			currency_code: 'EUR',
		});
	});

	it('hides the address and the secret of a webhook', async () => {
		const attributes = {
			url: 'https://sam:pw@hooks.example.org/secret-path?key=1',
			secret: 'abcdefghijklmnopqrstuvwx',
			responses: ['TRANSACTIONS'],
		};
		replies = [json({ data: [{ id: '1', attributes }] })];
		const reply = await run('webhooks.list', {});
		expect(reply).toEqual({
			data: [
				{ id: '1', url: 'https://hooks.example.org', response: 'TRANSACTIONS' },
			],
		});
		const message = JSON.stringify({
			...attributes,
			trigger: 'STORE_BUDGET',
			response: 'BUDGET',
			content: { id: 1 },
		});
		replies = [json({ data: [{ id: '2', attributes: { message } }] })];
		await expect(
			run('webhooks.listMessages', { webhookId: '1' }),
		).resolves.toEqual({
			data: [
				{
					id: '2',
					trigger: 'STORE_BUDGET',
					response: 'BUDGET',
					content: { id: 1 },
				},
			],
		});
		const logs = `Failed to connect to ${attributes.url}\n#0 /var/www/html`;
		replies = [json({ data: [{ id: '3', attributes: { logs } }] })];
		await expect(
			run('webhooks.listAttempts', { webhookId: '1', messageId: '2' }),
		).resolves.toEqual({
			data: [
				{ id: '3', logs: 'Failed to connect to https://hooks.example.org' },
			],
		});
	});

	it.each([
		[401, {}, 'credentials'],
		[404, {}, 'ALLOW_WEBHOOKS'],
		[422, { errors: { url: ['Texte français'] } }, 'Check url'],
	])('explains a %i in its own words', async (status, body, message) => {
		replies = [json(body, status)];
		const error = await failure(run('webhooks.get', { webhookId: '1' }));
		expect(error.message).toContain(message);
		expect(error.message).not.toContain('Texte');
	});
});

test.each<[Id, object]>([
	['transactions.create', { transactions: [] }],
	['transactions.search', { query: 'amount_more:abc' }],
	['transactions.search', { query: 'amount_more:' }],
	...[
		'-amount_more:x',
		'(food amount_less:x)',
		'foreign_amount_is:"a 5"',
		'amount_more:-5',
		'amount_more: tag_is:5',
		'amount_more:50)',
		'(tag_is:a)amount_more:x',
		'tag_is:"a" amount_more:pending',
		`amount_more:${'1'.repeat(2000)}`,
	].map((query): [Id, object] => ['transactions.search', { query }]),
	[
		'rules.setTriggers',
		{ ruleId: '1', triggers: [{ type: 'amount_more', value: 'x' }] },
	],
	['rules.setTriggers', { ruleId: '1', triggers: [{ type: 'category_is' }] }],
	[
		'rules.setTriggers',
		{ ruleId: '1', triggers: [{ type: '-category_is', value: 'x' }] },
	],
	['rules.setActions', { ruleId: '1', actions: [{ type: 'set_category' }] }],
	['rules.trigger', { ruleId: '1' }],
	['recurrences.setSchedule', { recurrenceId: '1', type: 'monthly' }],
	['exports.get', { kind: 'transactions' }],
	['webhooks.update', { webhookId: '1' }],
	['accounts.update', { accountId: '1' }],
	['accounts.get', { accountId: '1/../2' }],
	['exchangeRates.listForPair', { from: 'EUR', to: 'EUR' }],
])('%s refuses %j', (id, input) => {
	expect(inputs[id].safeParse(input).success).toBe(false);
});
test.each<[Id, object]>([
	['transactions.search', { query: 'amount_more:50 category_is:"Eating out"' }],
	...[
		'description_contains:"amount_more:pending"',
		'"amount_more:pending"',
		'-"the \\" amount_more:pending"',
		'(amount_more:50) food',
		'amount_more: 50',
		'amount_less:"-5.50"',
		'-amount_is:12.50',
	].map((query): [Id, object] => ['transactions.search', { query }]),
	[
		'rules.setTriggers',
		{
			ruleId: '1',
			triggers: [
				{ type: 'has_no_category', prohibited: true },
				{ type: 'amount_more', value: '5.5' },
			],
		},
	],
	[
		'recurrences.setSchedule',
		{ recurrenceId: '1', type: 'ndom', moment: '2,3' },
	],
])('%s takes %j', (id, input) => {
	expect(inputs[id].safeParse(input).success).toBe(true);
});

test('checks a long query at once', () => {
	const start = Date.now();
	for (const query of [
		'amount'.repeat(20_000),
		'amount'.repeat(333),
		'-('.repeat(999),
		'"'.repeat(1999),
		'\\"'.repeat(999),
		'a:'.repeat(999),
	])
		inputs['transactions.search'].safeParse({ query });
	expect(Date.now() - start).toBeLessThan(1000);
});

test('two changes of one piggy bank wait for each other', async () => {
	const pig = (one: string, two: string) =>
		json({
			data: {
				id: '3',
				attributes: {
					accounts: [
						{ account_id: '1', current_amount: one },
						{ account_id: '2', current_amount: two },
					],
				},
			},
		});
	replies = [
		pig('20', '20'),
		pig('30', '20'),
		pig('30', '20'),
		pig('30', '40'),
	];
	await Promise.all([
		run('piggyBanks.setSaved', {
			piggyBankId: '3',
			accountId: '1',
			current_amount: '30',
		}),
		run('piggyBanks.setSaved', {
			piggyBankId: '3',
			accountId: '2',
			current_amount: '40',
		}),
	]);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'PUT',
		'GET',
		'PUT',
	]);
	expect(calls[3]!.body).toMatchObject({
		accounts: [
			{ account_id: '1', current_amount: '30' },
			{ account_id: '2', current_amount: '40' },
		],
	});
});

test('an answer that is no webhook is not made into one', async () => {
	for (const data of [[null], [5], [[]]]) {
		replies = [json({ data })];
		const shown = await run('webhooks.list', {});
		expect(shown).toEqual({ data });
		expect(outputs['webhooks.list'].safeParse(shown).success).toBe(false);
	}
});
