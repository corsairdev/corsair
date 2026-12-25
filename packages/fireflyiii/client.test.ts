import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	fireflyiiiEndpointInputSchemas as inputs,
	fireflyiiiEndpointOutputSchemas as outputs,
} from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://firefly.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<Raw>): Promise<Error> =>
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
		let read: Raw = body;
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
	source_name: 'Checking',
	source_type: 'Asset account',
	destination_id: '9',
	destination_name: 'Shop',
	destination_type: 'Expense account',
	reconciled: false,
	...more,
});
test('a split is deleted in the turn of its transaction', async () => {
	replies = [json({ data: { id: '7', attributes: {} } }), done()];
	expect(await run('transactions.deleteSplit', { splitId: '42' })).toBeNull();
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'DELETE']);
	const order: string[] = [];
	const group = (...ids: string[]) =>
		json({
			data: {
				id: '7',
				attributes: {
					group_title: 'T',
					transactions: ids.map((id) => split(id)),
				},
			},
		});
	let there = ['41', '42'];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { method } = init ?? {};
		order.push(`${method} ${String(url).split('/api/v1')[1]}`);
		if (method === 'DELETE') {
			there = ['41'];
			return done();
		}
		return group(...there);
	});
	await Promise.all([
		run('transactions.update', { transactionId: '7', group_title: 'A' }),
		run('transactions.deleteSplit', { splitId: '42' }),
		run('transactions.update', { transactionId: '7', group_title: 'B' }),
	]);
	expect(
		order.filter((one) => !one.includes('GET /transaction-journals')),
	).toHaveLength(5);
	// Each change of the transaction is read and sent without the deletion in between.
	const at = order.indexOf('DELETE /transaction-journals/42');
	expect(
		order.slice(0, at).filter((one) => one.startsWith('GET /transactions/'))
			.length,
	).toBe(order.slice(0, at).filter((one) => one.startsWith('PUT')).length);
	jest.restoreAllMocks();
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(json({ data: {} }));
	expect(
		(await failure(run('transactions.deleteSplit', { splitId: '42' }))).message,
	).toContain('Nothing was changed');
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
			split: { amount: '3', description: 'Soap', source_name: 'Checking' },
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
		replies = [
			group(split('41')),
			record('2', { type: 'asset', currency_code: 'USD' }),
		];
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

describe('two accounts of your own', () => {
	const group = (...splits: object[]) =>
		record('5', { group_title: 'Shop', transactions: splits });
	const account = (id: string, currency_code: string, type = 'asset') =>
		record(id, { type, currency_code });
	const abroad = {
		source_type: 'Asset account',
		destination_type: 'Asset account',
		type: 'transfer',
		destination_id: '2',
		foreign_currency_code: 'USD',
		foreign_amount: '11',
	};
	const loan = { ...abroad, type: 'withdrawal', destination_type: 'Loan' };
	const change = (more: object) =>
		run('transactions.update', {
			transactionId: '5',
			splits: [{ transaction_journal_id: '41', ...more }],
		});
	const pair = (foreign_amount: string, foreign_currency_code = 'USD') => ({
		foreign_amount,
		foreign_currency_code,
	});

	it.each([
		['one amount', abroad, { amount: '120' }],
		['one amount of a loan', loan, { amount: '120' }],
		['the other amount', abroad, pair('130')],
		['a foreign amount of 0', abroad, { amount: '120', ...pair('0.00') }],
		['a third currency', abroad, { amount: '120', ...pair('130', 'GBP') }],
	])('take no change of %s between two currencies', async (_, more, wanted) => {
		replies = [group(split('41', more))];
		const error = await failure(change(wanted));
		expect(error.message).toContain(
			'goes from an account in EUR to one in USD',
		);
		expect(calls).toHaveLength(1);
	});

	it('take both amounts together, and any other change', async () => {
		for (const wanted of [
			{ amount: '120', ...pair('132') },
			{ notes: 'Holiday' },
		]) {
			calls = [];
			replies = [group(split('41', abroad)), group(split('41', abroad))];
			await change(wanted);
			expect(calls[1]!.body).toEqual({
				group_title: 'Shop',
				transactions: [{ transaction_journal_id: '41', ...wanted }],
			});
		}
	});

	it('take no foreign amount in one currency', async () => {
		replies = [
			group(
				split('41', {
					...abroad,
					foreign_currency_code: null,
					foreign_amount: null,
				}),
			),
		];
		expect(
			(await failure(change({ amount: '5', ...pair('6') }))).message,
		).toContain('are in EUR, so it takes no foreign_amount');
	});

	it('leave a payment abroad as free as before', async () => {
		const shop = split('41', {
			foreign_currency_code: 'USD',
			foreign_amount: '11',
		});
		replies = [group(shop), group(shop), group(shop), group(shop)];
		await change({ amount: '12' });
		await change({ ...pair('0') });
		expect(calls.map(({ method }) => method)).toEqual([
			'GET',
			'PUT',
			'GET',
			'PUT',
		]);
	});

	it('are never a loan in another currency by a change', async () => {
		for (const [now, wanted, words] of [
			[
				{},
				{ destination_id: '2' },
				'the new account is in USD and split 41 in EUR',
			],
			[pair('11'), { destination_id: '2' }, 'has a foreign_amount'],
			[loan, { destination_id: '7' }, 'has a foreign_amount'],
		] as const) {
			replies = [
				group(split('41', now)),
				'destination_type' in now
					? account('7', 'EUR', 'expense')
					: account('2', 'USD', 'liabilities'),
			];
			expect((await failure(change(wanted))).message).toContain(words);
			expect(replies).toHaveLength(0);
		}
		// By its name too, and with the capitals of the server.
		replies = [
			group(split('41')),
			json({
				data: [
					{
						id: '8',
						attributes: {
							name: 'Car loan 2',
							type: 'liabilities',
							currency_code: 'EUR',
						},
					},
					{
						id: '2',
						attributes: {
							name: 'Car Loan',
							type: 'liabilities',
							currency_code: 'USD',
						},
					},
				],
			}),
		];
		expect(
			(await failure(change({ destination_name: 'car loan' }))).message,
		).toContain('is in USD');
		expect(sent().at(-1)).toBe(
			'GET /search/accounts?query=car+loan&field=name',
		);
	});

	it.each([
		[
			'withdrawal',
			{ source_id: '1', destination_id: '2' },
			['EUR', 'EUR'],
			'are in EUR, so it takes no foreign_amount',
		],
		[
			'withdrawal',
			{ source_id: '1', destination_id: '2' },
			['EUR', 'GBP'],
			'from an account in EUR to one in GBP',
		],
		[
			'deposit',
			{ source_id: '2', destination_id: '1' },
			['GBP', 'EUR'],
			'from an account in GBP to one in EUR',
		],
	])(
		'record a %s with a loan only in its currencies',
		async (type, sides, [own, other], words) => {
			const one = {
				type,
				date: '2027-01-08',
				amount: '10',
				description: 'Loan',
				...sides,
				...pair('11'),
			};
			replies =
				type === 'deposit'
					? [account('2', own!, 'liabilities'), account('1', other!)]
					: [account('2', other!, 'liabilities'), account('1', own!)];
			expect(
				(await failure(run('transactions.create', { transactions: [one] })))
					.message,
			).toContain(words);
			expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET']);
		},
	);

	it.each([
		['deposit', { source_id: '2', destination_id: '1' }, 'EUR', 'GBP'],
		['withdrawal', { source_id: '1', destination_id: '2' }, 'GBP', 'EUR'],
	])(
		'say in which currency a recurring %s with a loan is',
		async (type, sides, arrives, currency_code) => {
			const transaction = {
				description: 'Loan',
				amount: '10',
				foreign_amount: '11',
				foreign_currency_code: arrives,
				...sides,
			};
			const args = {
				type,
				title: 'Loan',
				first_date: '2027-02-01',
				repetition: { type: 'monthly', moment: '1' },
			};
			const accounts = () => [
				account('2', 'GBP', 'liabilities'),
				account('1', 'EUR'),
			];
			replies = [...accounts(), json({ data: { id: '5', attributes: {} } })];
			await run('recurrences.create', { ...args, transaction });
			expect(calls.at(-1)!.body).toMatchObject({
				transactions: [{ ...transaction, currency_code }],
			});
			calls = [];
			replies = accounts();
			await failure(
				run('recurrences.create', {
					...args,
					transaction: { ...transaction, foreign_currency_code: currency_code },
				}),
			);
			expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET']);
		},
	);

	it('record a payment to a loan and one to a shop', async () => {
		const one = {
			type: 'withdrawal',
			amount: '10',
			source_id: '1',
			destination_id: '2',
			...pair('11'),
		};
		replies = [
			account('2', 'USD', 'liabilities'),
			account('1', 'EUR'),
			group(split('41')),
		];
		await run('transactions.create', { transactions: [one] });
		expect(sent().at(-1)).toBe('POST /transactions');
		replies = [json({ data: [] }), group(split('41'))];
		await run('transactions.create', {
			transactions: [
				{ ...one, destination_id: undefined, destination_name: 'New shop' },
			],
		});
		expect(sent().at(-1)).toBe('POST /transactions');
	});

	it('stay the same for every split', async () => {
		const both = () => group(split('41'), split('42'));
		replies = [both()];
		expect((await failure(change({ source_id: '2' }))).message).toContain(
			'Give every split the same source_id: 41, 42',
		);
		expect(calls).toHaveLength(1);
		replies = [both(), account('2', 'EUR'), account('2', 'EUR'), both()];
		await run('transactions.update', {
			transactionId: '5',
			splits: ['41', '42'].map((transaction_journal_id) => ({
				transaction_journal_id,
				source_id: '2',
			})),
		});
		expect(calls.at(-1)!.method).toBe('PUT');
		replies = [group(split('41'), split('42', { reconciled: true }))];
		expect(
			(
				await failure(
					run('transactions.update', {
						transactionId: '5',
						splits: ['41', '42'].map((transaction_journal_id) => ({
							transaction_journal_id,
							source_id: '2',
						})),
					}),
				)
			).message,
		).toContain('split 42 is reconciled');
	});

	it.each([
		[
			{},
			{ source_id: '2', destination_id: '9' },
			[],
			'the same source account. Give source_id 1',
		],
		[
			{},
			{ source_name: 'Savings', destination_id: '9' },
			[],
			'the same source account',
		],
		[
			{ type: 'deposit' },
			{ source_name: 'Boss', destination_id: '3' },
			[],
			'the same destination account. Give destination_id 9',
		],
		[
			abroad,
			{ source_id: '1', destination_id: '2' },
			[],
			'from an account in EUR to one in USD',
		],
		[
			{},
			{ source_id: '1', destination_id: '2' },
			[account('2', 'USD', 'liabilities'), account('1', 'EUR')],
			'from an account in EUR to one in USD',
		],
	])('are kept by a new split: %j with %j', async (now, sides, more, words) => {
		replies = [group(split('41', now)), ...more];
		expect(
			(
				await failure(
					run('transactions.addSplit', {
						transactionId: '5',
						split: {
							date: '2027-01-08',
							amount: '5',
							description: 'x',
							...sides,
						},
					}),
				)
			).message,
		).toContain(words);
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	});
});

describe('accounts', () => {
	const old = (more: object) =>
		record('1', { name: 'Savings', type: 'asset', ...more });
	const opening = {
		opening_balance: '-4000',
		opening_balance_date: '2026-12-01',
	};

	it('keep the direction of a loan', async () => {
		replies = [
			old({ type: 'liabilities', liability_direction: 'credit' }),
			old({}),
		];
		await run('accounts.update', { accountId: '1', ...opening });
		expect(calls[1]!.body).toEqual({
			...opening,
			liability_direction: 'credit',
		});
		replies = [old({ type: 'liabilities', liability_direction: null })];
		expect(
			(await failure(run('accounts.update', { accountId: '1', ...opening })))
				.message,
		).toContain('Nothing was changed');
		replies = [old({}), old({})];
		await run('accounts.update', { accountId: '1', ...opening });
		expect(calls.at(-1)!.body).toEqual(opening);
	});
});

it('says when a currency is in use', async () => {
	replies = [
		json(
			{
				message: '200006: Currency in use.',
				errors: { currency_code: ['200006: Currency in use.'] },
			},
			422,
		),
	];
	expect(
		(await failure(run('currencies.delete', { code: 'USD' }))).message,
	).toContain('the currency is in use');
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
				currency_code: 'EUR',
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

	it('moves only to an account in the same currency', async () => {
		replies = [
			old('7', '8'),
			record('2', { type: 'asset', currency_code: 'USD' }),
		];
		const move = { recurrenceId: '3', transaction_id: '8', source_id: '2' };
		expect(
			(await failure(run('recurrences.updateTransaction', move))).message,
		).toContain('is in USD and this transaction in EUR');
		replies = [
			old('7', '8'),
			record('2', { type: 'asset', currency_code: 'EUR' }),
			old('7', '8'),
		];
		await run('recurrences.updateTransaction', move);
		expect(calls.at(-1)!.body).toEqual({
			transactions: [{ id: '7' }, { id: '8', source_id: '2' }],
		});
	});

	it('takes no foreign amount for a loan in the same currency', async () => {
		replies = [
			old('7'),
			record('9', { type: 'liabilities', currency_code: 'EUR' }),
			record('1', { type: 'asset', currency_code: 'EUR' }),
		];
		expect(
			(
				await failure(
					run('recurrences.updateTransaction', {
						recurrenceId: '3',
						foreign_amount: '5',
						foreign_currency_code: 'USD',
					}),
				)
			).message,
		).toContain('takes no foreign_amount');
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
	[
		'accounts.update',
		{
			accountId: '1',
			opening_balance: '0.00',
			opening_balance_date: '2027-01-01',
		},
	],
	...[
		{ foreign_amount: '5' },
		{ foreign_currency_code: 'USD' },
		{ foreign_amount: '0', foreign_currency_code: 'USD' },
	].flatMap((more): [Id, object][] => {
		const one = {
			date: '2027-01-08',
			amount: '10',
			description: 'a',
			source_id: '1',
			destination_id: '2',
			...more,
		};
		return [
			[
				'transactions.create',
				{ transactions: [{ type: 'withdrawal', ...one }] },
			],
			['transactions.addSplit', { transactionId: '5', split: one }],
			['recurrences.updateTransaction', { recurrenceId: '1', ...more }],
		];
	}),
	[
		'transactions.update',
		{
			transactionId: '5',
			splits: [{ transaction_journal_id: '1', foreign_amount: '5' }],
		},
	],
	[
		'insights.expenses',
		{ by: 'expense account', start: '2027-01-01', end: '2027-01-31' },
	],
	['exports.get', { kind: 'piggy-banks' }],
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

describe('rules that leave something out by its name', () => {
	const trigger = (type: string, value: string, more: object = {}) => ({
		type,
		value,
		prohibited: false,
		active: true,
		...more,
	});
	const not = (type: string, value: string) =>
		trigger(type, value, { prohibited: true });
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
	const now: Record<string, [string, () => Response]> = {
		categories: ['categories/3', () => record('3', { name: 'Food' })],
		tags: ['tags/9', () => record('9', { tag: 'Food' })],
		accounts: [
			'accounts/1',
			() => record('1', { name: 'Food', type: 'asset' }),
		],
	};
	const changes: [Id, object, object][] = [
		['categories.delete', { categoryId: '3' }, not('category_is', 'food')],
		[
			'categories.update',
			{ categoryId: '3', name: 'Meals' },
			not('category_is', 'Food'),
		],
		[
			'categories.update',
			{ categoryId: '3', name: 'food' },
			not('category_is', 'Food'),
		],
		[
			'categories.update',
			{ categoryId: '3', name: 'Meals' },
			not('category', 'foo'),
		],
		[
			'categories.update',
			{ categoryId: '3', name: 'Meals' },
			not('category_starts', 'Foo'),
		],
		['categories.delete', { categoryId: '3' }, not('category_ends', 'ood')],
		['tags.delete', { tagId: '9' }, not('tag_is', 'Food')],
		[
			'tags.update',
			{ tagId: '9', tag: 'meals' },
			trigger('tag_is_not', 'Food'),
		],
		['tags.update', { tagId: '9', tag: 'meals' }, not('tag', 'Food')],
		['tags.update', { tagId: '9', tag: 'meals' }, not('tag_contains', 'oo')],
		[
			'accounts.update',
			{ accountId: '1', name: 'Buffer' },
			not('account_is', 'Food'),
		],
		[
			'accounts.update',
			{ accountId: '1', name: 'Buffer' },
			not('source_account_is', 'food'),
		],
		['accounts.update', { accountId: '1', name: 'Buffer' }, not('from', 'oo')],
		[
			'accounts.update',
			{ accountId: '1', name: 'Buffer' },
			not('destination_account_starts', 'Fo'),
		],
		[
			'accounts.update',
			{ accountId: '1', name: 'Buffer' },
			not('to_account_ends', 'od'),
		],
	];

	it.each(changes)('stop %s %j for %j', async (id, args, out) => {
		const [path, reply] = now[id.split('.')[0]!]!;
		const other = not('description_contains', 'Food');
		replies = [reply(), page([other], {}, 2), page([other, out], {}, 2)];
		const error = await failure(run(id, args));
		expect(error.message).toContain('the active rule 6 leaves out');
		expect(error.message).not.toMatch(/Not food|"/);
		expect(error.message).toContain('switch the rule off with rules.update, ');
		expect(error.message).toContain(
			'with rules.setTriggers, and switch it on again',
		);
		expect(error.message).toContain('Nothing was changed');
		expect(sent()).toEqual([
			`GET /${path}`,
			'GET /rules?page=1&limit=100',
			'GET /rules?page=2&limit=100',
		]);
	});

	it.each(changes)(
		'do not stop %s %j when %j is off, turned or names another',
		async (id, args, out) => {
			const [path, reply] = now[id.split('.')[0]!]!;
			for (const rules of [
				page([out], { active: false }),
				page([{ ...out, active: false }]),
				page([
					{ ...out, prohibited: !(out as { prohibited: boolean }).prohibited },
				]),
				page([{ ...out, value: 'Foods' }]),
				page([
					not('budget_is', 'Food'),
					not('account_nr_is', 'Food'),
					not('category_is_not', 'Food'),
				]),
			]) {
				calls = [];
				replies = [reply(), rules, id.endsWith('delete') ? done() : reply()];
				await run(id, args);
				expect(sent().at(-1)).toBe(
					`${id.endsWith('delete') ? 'DELETE' : 'PUT'} /${path}`,
				);
			}
		},
	);

	it('let a name change that the rule still leaves out', async () => {
		replies = [
			now.accounts![1](),
			page([not('account_contains', 'foo')]),
			now.accounts![1](),
		];
		await run('accounts.update', { accountId: '1', name: 'Food 2' });
		expect(calls.at(-1)!.method).toBe('PUT');
	});

	it('are not read when the name stays', async () => {
		const reply = now.categories![1];
		replies = [reply(), reply(), reply()];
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
			{
				data: [{ id: '6', attributes: { active: true } }],
				meta: { pagination: { total_pages: 1 } },
			},
		]) {
			calls = [];
			replies = [now.categories![1](), json(body)];
			expect(
				(await failure(run('categories.delete', { categoryId: '3' }))).message,
			).toContain('Nothing was changed');
			expect(calls).toHaveLength(2);
		}
	});

	const span = { start: '2027-01-01', end: '2027-01-31' };
	const rule = (out: object, more: object = {}) =>
		record('6', { title: 'Not food', active: true, triggers: [out], ...more });
	const starts: [Id, object, (out: object) => Response[]][] = [
		[
			'rules.create',
			{ title: 'Not food', actions: [{ type: 'delete_transaction' }] },
			() => [],
		],
		['rules.setTriggers', { ruleId: '6' }, () => []],
		[
			'rules.update',
			{ ruleId: '6', active: true },
			(out) => [rule(out, { active: false })],
		],
		['rules.update', { ruleId: '6', rule_group_id: '2' }, (out) => [rule(out)]],
		['rules.trigger', { ruleId: '6', ...span }, (out) => [rule(out)]],
		[
			'ruleGroups.trigger',
			{ ruleGroupId: '1', ...span },
			(out) => [page([out])],
		],
		[
			'ruleGroups.update',
			{ ruleGroupId: '1', active: true },
			(out) => [page([out])],
		],
	];
	const account = (name: string, type: string) => ({
		id: '1',
		attributes: { name, type },
	});
	const cases: [object, Raw, string, string][] = [
		[not('category_is', 'Fod'), [], 'categories', 'category'],
		[
			not('category_is', 'food'),
			[{ id: '3', name: 'Food' }],
			'categories',
			'category',
		],
		[not('tag', 'Fod'), [{ id: '9', name: 'Fodder' }], 'tags', 'tag'],
		[trigger('tag_is_not', 'Fod'), [], 'tags', 'tag'],
		[not('category_contains', 'Fod'), [], 'categories', 'category'],
		[
			not('account_starts', 'ings'),
			{ data: [account('Savings', 'asset')] },
			'accounts',
			'account',
		],
		[
			not('from_account_is', 'Shop'),
			{ data: [account('Shop', 'expense')] },
			'accounts',
			'source account',
		],
		[
			not('destination_account_is', 'Boss'),
			{ data: [account('Boss', 'revenue')] },
			'accounts',
			'destination account',
		],
	];

	it.each(starts)(
		'do not start with a name that is not there: %s',
		async (id, args, before) => {
			for (const [out, found, kind, words] of cases) {
				calls = [];
				replies = [...before(out), json(found)];
				const given =
					id === 'rules.create' || id === 'rules.setTriggers'
						? { ...args, triggers: [out] }
						: args;
				const error = await failure(run(id, given));
				expect(error.message).toContain(
					`trigger 1 (${(out as { type: string }).type}): it leaves out a ${words} by its name, and there is none`,
				);
				expect(error.message).not.toMatch(/Not food|Fod|ings|Boss|Shop/);
				expect(error.message).toContain('Nothing was changed');
				expect(sent().at(-1)).toContain(
					kind === 'accounts' ? '/search/accounts?' : `/autocomplete/${kind}?`,
				);
				expect(calls.every(({ method }) => method === 'GET')).toBe(true);
			}
		},
	);

	it.each(starts)(
		'start when the name is there, or nothing is left out: %s',
		async (id, args, before) => {
			for (const [out, found] of [
				[not('category_is', 'Food'), [{ id: '3', name: 'Food' }]],
				[
					not('source_account_is', 'savings'),
					{ data: [account('Savings', 'liabilities')] },
				],
				[trigger('category_is', 'Fod'), undefined],
				[trigger('tag_is_not', 'Fod', { prohibited: true }), undefined],
				[{ ...not('category_is', 'Fod'), active: false }, undefined],
			] as const) {
				calls = [];
				replies = [
					...before(out),
					...(found === undefined ? [] : [json(found)]),
					id.endsWith('.trigger') ? done() : rule(out),
				];
				const given =
					id === 'rules.create' || id === 'rules.setTriggers'
						? { ...args, triggers: [out] }
						: args;
				await run(id, given);
				expect(calls.at(-1)!.method).toBe(
					id === 'rules.create' || id.endsWith('.trigger') ? 'POST' : 'PUT',
				);
				expect(replies).toHaveLength(0);
			}
		},
	);

	it('do not start when the names cannot be read', async () => {
		replies = [json({ message: 'odd' })];
		expect(
			(
				await failure(
					run('rules.setTriggers', {
						ruleId: '6',
						triggers: [not('category_is', 'Food')],
					}),
				)
			).message,
		).toContain('could not be read');
	});

	it('are switched off and changed otherwise without a look', async () => {
		replies = [rule({}), rule({})];
		await run('rules.update', { ruleId: '6', active: false });
		await run('rules.update', { ruleId: '6', title: 'Meals' });
		expect(sent()).toEqual(['PUT /rules/6', 'PUT /rules/6']);
	});
});

it('runs only a rule that is switched on', async () => {
	const args = { ruleId: '6', start: '2027-01-01', end: '2027-01-31' };
	replies = [record('6', { active: true, triggers: [] }), done()];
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
test.each<[Id, object, Response[], string[], Raw]>([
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
		[euro(), paged(), euro()],
		['GET /accounts/1', 'GET /rules?page=1&limit=100', 'PUT /accounts/1'],
		{ name: 'Checking 2' },
	],
	[
		'rules.update',
		{ ruleId: '6', active: true },
		[
			record('6', {
				title: 'Shop',
				active: false,
				triggers: [
					{
						type: 'category_is',
						value: 'Food',
						prohibited: true,
						active: true,
					},
				],
			}),
			json([{ id: '3', name: 'Food' }]),
			record('6', { title: 'Shop', active: true }),
		],
		[
			'GET /rules/6',
			'GET /autocomplete/categories?query=Food&limit=100000',
			'PUT /rules/6',
		],
		{ active: true },
	],
	[
		'ruleGroups.trigger',
		{ ruleGroupId: '1', start: '2027-01-01', end: '2027-01-31' },
		[
			paged({
				type: 'rules',
				id: '6',
				attributes: { title: 'Shop', active: true, triggers: [] },
			}),
			done(),
		],
		[
			'GET /rule-groups/1/rules?page=1&limit=100',
			'POST /rule-groups/1/trigger?start=2027-01-01&end=2027-01-31',
		],
		undefined,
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
			json({ data: [] }),
			record('5', {
				group_title: 'Shop',
				transactions: [split('41'), split('42')],
			}),
		],
		[
			'GET /transactions/5',
			'GET /search/accounts?query=Shop&field=name',
			'PUT /transactions/5',
		],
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

describe('recorded changes', () => {
	type Recorded = { id: string; method: string; body: Raw; response: Raw };
	const recorded: Recorded[] = JSON.parse(
		readFileSync(join(__dirname, 'wire.json'), 'utf8'),
	);
	/** Every single value in there, with its name. */
	const values = (value: Raw, name = ''): [string, Raw][] =>
		value !== null && typeof value === 'object'
			? Object.entries(value).flatMap(([key, one]) =>
					values(one, Array.isArray(value) ? name : key),
				)
			: [[name, value]];
	const same = (sent: Raw, back: Raw) =>
		String(sent) === String(back) ||
		(String(sent) !== '' && Number(sent) === Number(back)) ||
		(/^\d{4}-\d{2}-\d{2}/.test(String(sent)) &&
			String(back).startsWith(String(sent).slice(0, 10)));
	// The server takes these and does not give them back under the same name.
	const SILENT =
		/^(fire_webhooks|apply_rules|error_if_duplicate_hash|auto_budget_currency_code|transaction_currency_code)$/;

	it.each(
		recorded.filter(
			({ id, method, body, response }) =>
				method !== 'GET' &&
				body &&
				response &&
				!id.startsWith('exchangeRates.'),
		),
	)('the reply of $id has what was sent', ({ body, response }) => {
		const back = values(response);
		for (const [name, sent] of values(body))
			if (sent !== null && !SILENT.test(name))
				expect([
					name,
					sent,
					back.some(([other, value]) => other === name && same(sent, value)),
				]).toEqual([name, sent, true]);
	});
});
