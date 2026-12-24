import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { send, sendAuthorized } from './client';
import { endpointSchemas, endpoints } from './endpoints';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import examples from './examples.json';
import { sumup } from './index';
import cases from './wire.json';

type Id = keyof typeof routes;
// A fixture may represent any of the routes and the test only provides its bound key.
type Handler = (ctx: { key: string }, args: unknown) => Promise<unknown>;
afterEach(() => jest.restoreAllMocks());
it.each(cases)('$id sends the documented request', async (row) => {
	const [group, verb] = row.id.split('.');
	// The fixture selects the group and operation dynamically.
	const op = (endpoints as unknown as Record<string, Record<string, Handler>>)[
		group!
	]![verb!]!;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			row.response === null
				? new Response(null, { status: 204 })
				: Response.json(row.response),
		);
	const call = op({ key: 'bound' }, row.args);
	if (row.response === null && routes[row.id as Id].riskLevel === 'read')
		await expect(call).rejects.toThrow('response');
	else await expect(call).resolves.toEqual(row.response);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toEqual(row.url);
	expect(init?.method).toEqual(row.method);
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe('Bearer bound');
	expect(headers.get('accept')).toBe('application/json');
	if (row.method !== 'GET')
		expect(headers.get('content-type')).toBe('application/json');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		row.id === 'transactions.refund'
			? { amount: 2442 }
			: 'body' in row.args
				? row.args.body
				: undefined,
	);
});
it.each(examples)(
	'validates the documented $id response %#',
	({ id, value }) => {
		const result = endpointSchemas[id as Id].output.safeParse(value);
		if (!result.success)
			throw new Error(JSON.stringify(result.error.issues.slice(0, 3)));
		expect(result.success).toBe(true);
	},
);
const read = 'memberships.list' as const;
const write = 'transactions.refund' as const;
it('refuses control bytes before touching the network', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(send('bad\nkey', read, {})).rejects.toThrow('auth-missing');
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	[429, '1', 3],
	[429, '75', 0],
	[503, '0', 0],
] as const)(
	'keeps status and delay for %s with %s seconds',
	async (status, delay, retries) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ error_code: 'UPSTREAM_ERROR', message: 'private' },
					{ status, headers: { 'Retry-After': delay } },
				),
			);
		for (const id of [read, write]) {
			const err = await send('bound', id, {}).catch((e) => e);
			expect(err).toBeInstanceOf(ApiError);
			if (!(err instanceof ApiError)) throw err;
			expect(err.status).toBe(status);
			expect(err.message).toContain('UPSTREAM_ERROR');
			expect(err.message).not.toContain('private');
			expect((await errorHandlers.RATE_LIMIT.handler(err)).maxRetries).toEqual(
				id === read ? retries : 0,
			);
			if (status === 503 && id === write)
				expect(err.message).toContain('before retrying');
		}
	},
);
it('retries a rejected write once and never an uncertain outcome', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}, { status: 401 }));
	const refresh = jest.fn(async () => 'new');
	await expect(
		sendAuthorized({ key: 'old', _refreshAuth: refresh }, write, {}),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledTimes(2);
	fetch.mockRejectedValueOnce(new Error('private'));
	await expect(
		sendAuthorized({ key: 'old', _refreshAuth: refresh }, write, {}),
	).rejects.toThrow('before retrying');
	expect(fetch).toHaveBeenCalledTimes(3);
});
it.each(['oauth_2', 'managed'] as const)(
	'uses only a stored Hub token on %s reads',
	async (authType) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'sumup', 'default');
			const app = createCorsair({
				plugins: [sumup({ authType, ...{ key: 'ignored' } })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				hub: {
					apiUrl: 'https://hub.test',
					projectApiKey: 'mock-project',
					signingSecret: 'mock-secret',
				},
			});
			const account = app.sumup;
			await app.keys.sumup.issue_new_dek();
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('stored');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () =>
					Response.json({ items: [], total_count: 0 }),
				);
			await account.api.memberships.list({});
			expect(
				new Headers(mock.mock.calls[0]![1]?.headers).get('authorization'),
			).toBe('Bearer stored');
		} finally {
			db.cleanup();
		}
	},
);
it('keeps payment and refund approvals separate from reversible edits', () => {
	for (const id of [
		'checkouts.process',
		'transactions.refundFull',
		'transactions.refund',
		'readers.startCheckout',
		'readers.startGoCheckout',
		'readers.updateSettings',
	] as const)
		expect(routes[id].riskLevel).toBe('destructive');
	const ids = { merchant_code: 'M123', transaction_id: 'id' };
	for (const body of [undefined, {}, { amount_minor: 0 }, { amount: 5 }])
		expect(
			endpointSchemas['transactions.refund'].input.safeParse({ ...ids, body })
				.success,
		).toBe(false);
	expect(
		endpointSchemas['transactions.refundFull'].input.safeParse({
			...ids,
			body: { amount: 1 },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['checkouts.process'].input.safeParse({
			checkout_id: 'id',
			body: { payment_type: 'card', card: {} },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['checkouts.prepare'].input.safeParse({
			body: {
				checkout_reference: 'order',
				merchant_code: 'M1',
				currency: 'EUR',
				amount: 20,
				return_url: 'https://example.org',
			},
		}).success,
	).toBe(false);
});
it('preserves a 202 challenge and a documented empty refund', async () => {
	const schema = endpointSchemas['checkouts.process'].output;
	expect(schema.safeParse({ next_step: { url: 123 } }).success).toBe(false);
	const challenge = { next_step: { url: null, extra: 'kept' }, pending: true };
	expect(schema.parse(challenge)).toEqual(challenge);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ next_step: { method: 'POST', url: 'https://example.org' } },
				{ status: 202 },
			),
		)
		.mockResolvedValueOnce(Response.json({}, { status: 201 }));
	await expect(send('key', 'checkouts.process', {})).resolves.toMatchObject({
		next_step: { method: 'POST' },
	});
	await expect(send('key', 'transactions.refundFull', {})).resolves.toEqual({});
	expect(mock.mock.calls[1]?.[1]?.body).toBeUndefined();
});
it('keeps data in metadata, redacts device passcodes and masks only callback credentials', async () => {
	const note =
		'https://example.com/reset-password/{{token}}?token=abc and your verification code is 123456';
	const metadata = { password: note, token: 'mine' };
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ metadata }))
		.mockResolvedValueOnce(Response.json({ metadata }))
		.mockResolvedValueOnce(
			Response.json({
				data: { menu_lock: { passcode: 'private', enabled: true } },
			}),
		)
		.mockResolvedValueOnce(
			Response.json([
				{
					return_url: 'https://name:pass@example.org/status?token=abc',
					description: note,
				},
			]),
		);
	const result = await send('key', 'readers.get', {});
	await send('key', 'readers.update', { body: result });
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		metadata,
	});
	await expect(send('key', 'readers.getSettings', {})).resolves.toEqual({
		data: { menu_lock: { enabled: true } },
	});
	await expect(send('key', 'checkouts.list', {})).resolves.toEqual([
		{
			return_url: 'https://name:***@example.org/status?token=***',
			description: note,
		},
	]);
});
it('selects a file output for CSV and refuses an error page', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('amount,currency\n5,EUR\n', {
				headers: { 'Content-Type': 'text/csv' },
			}),
		)
		.mockResolvedValueOnce(new Response('<html>'));
	await expect(
		send('key', 'payouts.list', { format: 'csv' }),
	).resolves.toMatchObject({ filename: 'payouts-list.csv' });
	expect(new Headers(mock.mock.calls[0]?.[1]?.headers).get('Accept')).toBe(
		'text/csv',
	);
	await expect(send('key', 'payouts.list', { format: 'csv' })).rejects.toThrow(
		'CSV',
	);
});
it('rejects a missing list and ambiguous transaction selectors', () => {
	for (const id of [
		'sales.list',
		'memberships.list',
		'readers.list',
		'transactions.history',
	] as const)
		expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
	for (const args of [{}, { id: 'x', transaction_code: 'y' }])
		expect(
			endpointSchemas['transactions.get'].input.safeParse({
				merchant_code: 'M1',
				...args,
			}).success,
		).toBe(false);
});
it.each([429, 503])(
	'does not replay a refund through the binder on %s',
	async (status) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ error_code: 'DENIED' },
					{ status, headers: { 'retry-after': '0' } },
				),
			);
		const account = createCorsair({ plugins: [sumup({ key: 'bound' })] }).sumup;
		await expect(
			account.api.transactions.refund({
				merchant_code: 'M1',
				transaction_id: 'tx',
				body: { amount_minor: 300 },
			}),
		).rejects.toThrow(String(status));
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
