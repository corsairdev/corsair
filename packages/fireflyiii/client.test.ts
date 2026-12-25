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
		'amount_more:50)(x',
		'amount_more:(50)',
		'amount_more:50:2',
		'(food (amount_more:x))',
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
	[
		'rules.setTriggers',
		{ ruleId: '1', triggers: [{ type: 'tag_is', value: 'x', active: false }] },
	],
	['rules.setActions', { ruleId: '1', actions: [{ type: 'set_category' }] }],
	[
		'recurrences.create',
		{
			type: 'withdrawal',
			title: 'Rent',
			first_date: '2027-02-01',
			nr_of_repetitions: 12,
			repetition: { type: 'monthly', moment: '1' },
			transaction: {
				description: 'Rent',
				amount: '950.00',
				source_id: '1',
				destination_id: '7',
			},
		},
	],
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
		'((amount_more:50) food)',
		'food (amount_more:50) (amount_less:90)',
		'tag_is:"a"amount_more:50',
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

describe('rules that leave a category or tag out', () => {
	const trigger = (type: string, value: string, more: object = {}) => ({
		type,
		value,
		prohibited: false,
		active: true,
		...more,
	});
	const page = (triggers: object[], more: object = {}, total_pages = 1) =>
		json({
			data: [
				{
					id: '6',
					attributes: {
						title: 'Not food',
						active: true,
						triggers,
						actions: [],
						...more,
					},
				},
			],
			meta: { pagination: { total_pages } },
		});
	const category = record('3', { name: 'Food' });
	const tag = record('9', { tag: 'Food' });
	const changes: [Id, object, Response, string, object][] = [
		[
			'categories.delete',
			{ categoryId: '3' },
			category,
			'categories/3',
			trigger('category_is', 'food', { prohibited: true }),
		],
		[
			'categories.update',
			{ categoryId: '3', name: 'Meals' },
			category,
			'categories/3',
			trigger('category_is', 'Food', { prohibited: true }),
		],
		[
			'tags.delete',
			{ tagId: '9' },
			tag,
			'tags/9',
			trigger('tag_is', 'Food', { prohibited: true }),
		],
		[
			'tags.update',
			{ tagId: '9', tag: 'meals' },
			tag,
			'tags/9',
			trigger('tag_is_not', 'Food'),
		],
	];

	it.each(changes)('stop %s', async (id, args, now, path, out) => {
		const other = trigger('description_contains', 'Food', { prohibited: true });
		replies = [now.clone(), page([other], {}, 2), page([other, out], {}, 2)];
		const error = await failure(run(id, args));
		expect(error.message).toContain('the rule 6 (Not food) leaves out');
		expect(error.message).toContain('Nothing was changed');
		expect(sent()).toEqual([
			`GET /${path}`,
			'GET /rules?page=1&limit=100',
			'GET /rules?page=2&limit=100',
		]);
	});

	it.each(changes)(
		'do not stop %s when they are off, take it in or name another',
		async (id, args, now, path, out) => {
			for (const rules of [
				page([out], { active: false }),
				page([{ ...out, active: false }]),
				page([
					{ ...out, prohibited: !(out as { prohibited: boolean }).prohibited },
				]),
				page([{ ...out, value: 'Foods' }]),
			]) {
				calls = [];
				replies = [
					now.clone(),
					rules,
					id.endsWith('delete') ? done() : now.clone(),
				];
				await run(id, args);
				expect(sent().at(-1)).toBe(
					`${id.endsWith('delete') ? 'DELETE' : 'PUT'} /${path}`,
				);
			}
		},
	);

	it('are not read when the name stays', async () => {
		replies = [category.clone(), category.clone(), category.clone()];
		await run('categories.update', { categoryId: '3', notes: 'Eat' });
		await run('categories.update', { categoryId: '3', name: 'Food' });
		expect(sent()).toEqual([
			'PUT /categories/3',
			'GET /categories/3',
			'PUT /categories/3',
		]);
	});

	it('stop everything when they cannot be read', async () => {
		for (const body of [
			{},
			{ data: [] },
			{ data: null, meta: { pagination: { total_pages: 1 } } },
		]) {
			calls = [];
			replies = [category.clone(), json(body)];
			expect(
				(await failure(run('categories.delete', { categoryId: '3' }))).message,
			).toContain('Nothing was changed');
			expect(calls).toHaveLength(2);
		}
	});
});

it('runs only a rule that is switched on', async () => {
	const args = { ruleId: '6', start: '2027-01-01', end: '2027-01-31' };
	replies = [record('6', { active: true }), done()];
	expect(await run('rules.trigger', args)).toBeNull();
	expect(sent()).toEqual([
		'GET /rules/6',
		'POST /rules/6/trigger?start=2027-01-01&end=2027-01-31',
	]);
	for (const attributes of [{ active: false }, {}]) {
		calls = [];
		replies = [record('6', attributes), done()];
		expect((await failure(run('rules.trigger', args))).message).toContain(
			'switched off',
		);
		expect(calls).toHaveLength(1);
	}
});

it('says whether a webhook had something to send', async () => {
	replies = [json([]), done(), json({ message: 'Not saved' }), json(false)];
	expect(await run('webhooks.submit', { webhookId: '3' })).toEqual({
		sending: true,
	});
	expect(await run('webhooks.submit', { webhookId: '3' })).toEqual({
		sending: false,
	});
	for (let n = 0; n < 2; n++)
		expect(
			(await failure(run('webhooks.submit', { webhookId: '3' }))).message,
		).toContain('retrying');
});

const paged = (...data: object[]) =>
	json({
		data,
		meta: {
			pagination: {
				total: data.length,
				count: data.length,
				per_page: 50,
				current_page: 1,
				total_pages: 1,
			},
		},
	});
const steady = {
	name: 'Bike',
	accounts: [
		{ account_id: '1', current_amount: '20.00' },
		{ account_id: '3', current_amount: '5.00' },
	],
};
const hooked = {
	title: 'Books',
	url: 'https://example.org/hooks/firefly',
	triggers: ['STORE_TRANSACTION'],
	responses: ['TRANSACTIONS'],
	deliveries: ['JSON'],
	active: true,
};
const euro = () =>
	record('1', { name: 'Checking', type: 'asset', currency_code: 'EUR' });
test.each<[Id, object, Response[], string[], unknown]>([
	[
		'accounts.create',
		{
			name: 'Checking',
			type: 'asset',
			account_role: 'defaultAsset',
			currency_code: 'EUR',
		},
		[euro()],
		['POST /accounts'],
		{
			name: 'Checking',
			type: 'asset',
			account_role: 'defaultAsset',
			currency_code: 'EUR',
		},
	],
	[
		'accounts.update',
		{ accountId: '1', name: 'Checking 2' },
		[euro()],
		['PUT /accounts/1'],
		{ name: 'Checking 2' },
	],
	[
		'bills.create',
		{
			name: 'Rent',
			amount_min: '950.00',
			amount_max: '975.00',
			date: '2027-01-01',
			repeat_freq: 'monthly',
			currency_code: 'EUR',
		},
		[record('1', { name: 'Rent', active: true })],
		['POST /bills'],
		{
			active: true,
			name: 'Rent',
			amount_min: '950.00',
			amount_max: '975.00',
			date: '2027-01-01',
			repeat_freq: 'monthly',
			currency_code: 'EUR',
		},
	],
	[
		'budgets.create',
		{
			name: 'Food',
			auto_budget_type: 'reset',
			auto_budget_amount: '400.00',
			auto_budget_period: 'monthly',
		},
		[record('1', { name: 'Food', active: true })],
		['POST /budgets'],
		{
			name: 'Food',
			auto_budget_type: 'reset',
			auto_budget_amount: '400.00',
			auto_budget_period: 'monthly',
		},
	],
	[
		'exchangeRates.setForDate',
		{
			date: '2027-01-10',
			from: 'EUR',
			rates: [
				{ to: 'USD', rate: '1.1' },
				{ to: 'GBP', rate: '0.85' },
			],
		},
		[paged({ type: 'exchange-rates', id: '4', attributes: { rate: '1.1' } })],
		['POST /exchange-rates/by-date/2027-01-10'],
		{ from: 'EUR', rates: { USD: '1.1', GBP: '0.85' } },
	],
	[
		'exchangeRates.setForPair',
		{ from: 'EUR', to: 'USD', rates: [{ date: '2027-01-08', rate: '1.085' }] },
		[paged({ type: 'exchange-rates', id: '4', attributes: { rate: '1.085' } })],
		['POST /exchange-rates/by-currencies/EUR/USD'],
		{ '2027-01-08': '1.085' },
	],
	[
		'piggyBanks.create',
		{
			name: 'Bike',
			target_amount: '900.00',
			start_date: '2027-01-01',
			accounts: [{ account_id: '1' }],
		},
		[record('1', { code: 'EUR' }), record('5', steady)],
		['GET /currencies/primary', 'POST /piggy-banks'],
		{
			name: 'Bike',
			target_amount: '900.00',
			start_date: '2027-01-01',
			accounts: [{ account_id: '1' }],
			transaction_currency_code: 'EUR',
		},
	],
	[
		'piggyBanks.removeAccount',
		{ piggyBankId: '5', accountId: '3' },
		[record('5', steady), record('5', steady)],
		['GET /piggy-banks/5', 'PUT /piggy-banks/5'],
		{ accounts: [{ account_id: '1', current_amount: '20.00' }] },
	],
	[
		'recurrences.create',
		{
			type: 'withdrawal',
			title: 'Rent',
			first_date: '2027-02-01',
			active: true,
			nr_of_repetitions: 12,
			repetition: { type: 'monthly', moment: '1' },
			transaction: {
				description: 'Rent',
				amount: '950.00',
				source_id: '1',
				destination_id: '9',
			},
		},
		[euro(), record('3', { title: 'Rent', active: true })],
		['GET /accounts/1', 'POST /recurrences'],
		{
			type: 'withdrawal',
			title: 'Rent',
			first_date: '2027-02-01',
			active: true,
			nr_of_repetitions: 12,
			repetitions: [{ type: 'monthly', moment: '1', skip: 0, weekend: 1 }],
			transactions: [
				{
					description: 'Rent',
					amount: '950.00',
					source_id: '1',
					destination_id: '9',
					currency_code: 'EUR',
				},
			],
		},
	],
	[
		'rules.create',
		{
			title: 'Shop',
			rule_group_id: '1',
			trigger: 'store-journal',
			active: false,
			triggers: [
				{ type: 'description_contains', value: 'shop' },
				{ type: 'has_no_category', prohibited: true },
			],
			actions: [{ type: 'clear_budget' }],
		},
		[record('6', { title: 'Shop', active: false })],
		['POST /rules'],
		{
			strict: true,
			title: 'Shop',
			rule_group_id: '1',
			trigger: 'store-journal',
			active: false,
			triggers: [
				{ type: 'description_contains', value: 'shop' },
				{ type: 'has_no_category', value: 'true', prohibited: true },
			],
			actions: [{ type: 'clear_budget', value: null }],
		},
	],
	[
		'rules.setTriggers',
		{ ruleId: '6', triggers: [{ type: 'amount_more', value: '5' }] },
		[record('6', { title: 'Shop' })],
		['PUT /rules/6'],
		{ triggers: [{ type: 'amount_more', value: '5' }] },
	],
	[
		'rules.setActions',
		{ ruleId: '6', actions: [{ type: 'set_notes', value: 'By rule' }] },
		[record('6', { title: 'Shop' })],
		['PUT /rules/6'],
		{ actions: [{ type: 'set_notes', value: 'By rule' }] },
	],
	[
		'tags.get',
		{ tagId: '9' },
		[record('9', { tag: 'food' }), record('9', { tag: 'food' })],
		['GET /tags/9', 'GET /tags/9'],
		undefined,
	],
	[
		'tags.listTransactions',
		{ tagId: '9' },
		[record('9', { tag: 'food' }), paged()],
		['GET /tags/9', 'GET /tags/9/transactions'],
		undefined,
	],
	[
		'currencies.update',
		{ code: 'EUR', name: 'Euros' },
		[record('1', { code: 'EUR', name: 'Euros' })],
		['PUT /currencies/EUR'],
		{ name: 'Euros' },
	],
	[
		'transactions.addSplit',
		{
			transactionId: '5',
			split: {
				date: '2027-01-09',
				amount: '2.20',
				description: 'Bread',
				source_id: '1',
				destination_name: 'Shop',
			},
		},
		[
			record('5', { group_title: 'Shop', transactions: [split('41')] }),
			record('5', {
				group_title: 'Shop',
				transactions: [split('41'), split('42')],
			}),
		],
		['GET /transactions/5', 'PUT /transactions/5'],
		{
			group_title: 'Shop',
			transactions: [
				{ transaction_journal_id: '41' },
				{
					type: 'withdrawal',
					date: '2027-01-09',
					amount: '2.20',
					description: 'Bread',
					source_id: '1',
					destination_name: 'Shop',
				},
			],
		},
	],
	[
		'webhooks.create',
		{
			title: 'Books',
			url: hooked.url,
			triggers: hooked.triggers,
			response: 'TRANSACTIONS',
			active: true,
		},
		[record('3', hooked)],
		['POST /webhooks'],
		hooked,
	],
	[
		'webhooks.update',
		{ webhookId: '3', active: false },
		[record('3', hooked), record('3', { ...hooked, active: false })],
		['GET /webhooks/3', 'PUT /webhooks/3'],
		{
			triggers: ['STORE_TRANSACTION'],
			responses: ['TRANSACTIONS'],
			deliveries: ['JSON'],
			active: false,
		},
	],
	[
		'exports.get',
		{ kind: 'accounts' },
		[
			new Response('id,name\n1,Checking\n', {
				headers: {
					'Content-Type': 'text/csv',
					'Content-Disposition': 'attachment; filename=accounts.csv',
				},
			}),
		],
		['GET /data/export/accounts'],
		undefined,
	],
])(
	'%s sends what its schema takes',
	async (id, args, answers, requests, body) => {
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		replies = answers;
		expect(outputs[id].safeParse(await run(id, args)).error).toBeUndefined();
		expect(sent()).toEqual(requests);
		expect(calls.at(-1)!.body).toEqual(body);
	},
);
