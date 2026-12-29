import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reloadlyEndpointMeta } from './endpoints/catalog';
import { reloadly } from './index';

const auth = 'https://auth.reloadly.com/oauth/token';
const balance = {
	balance: 12.5,
	currencyCode: 'USD',
	currencyName: 'US Dollar',
};
const token = (name: string) => ({
	access_token: `mock-${name}-access-token`,
	expires_in: 86_400,
	token_type: 'Bearer',
});
function reply(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
afterEach(() => jest.restoreAllMocks());

it('mints and caches separate audience-scoped bearer tokens and sends each vendor media type', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(token('airtime')))
		.mockResolvedValueOnce(reply(balance))
		.mockResolvedValueOnce(reply(token('gift')))
		.mockResolvedValueOnce(reply(balance))
		.mockResolvedValueOnce(reply(token('utility')))
		.mockResolvedValueOnce(reply(balance))
		.mockResolvedValueOnce(reply(balance));
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({ clientId: 'mock-audience-id', key: 'mock-audience-secret' }),
		],
	});
	await expect(c.api.airtime.getBalance({})).resolves.toEqual(balance);
	await c.api.giftCards.getBalance({});
	await c.api.utilities.getBalance({});
	await c.api.airtime.getBalance({});
	const calls = fetch.mock.calls;
	for (const [i, service, name] of [
		[0, 'topups', 'airtime'],
		[2, 'giftcards', 'gift'],
		[4, 'utilities', 'utility'],
	] as const) {
		const audience = `https://${service}-sandbox.reloadly.com`;
		expect(String(calls[i]?.[0])).toBe(auth);
		expect(JSON.parse(String(calls[i]?.[1]?.body))).toEqual({
			client_id: 'mock-audience-id',
			client_secret: 'mock-audience-secret',
			grant_type: 'client_credentials',
			audience,
		});
		expect(String(calls[i + 1]?.[0])).toBe(`${audience}/accounts/balance`);
		const headers = new Headers(calls[i + 1]?.[1]?.headers);
		expect(headers.get('Authorization')).toBe(
			`Bearer ${token(name).access_token}`,
		);
		expect(headers.get('Accept')).toBe(
			`application/com.reloadly.${service}-v1+json`,
		);
	}
	expect(String(calls[6]?.[0])).toBe(
		'https://topups-sandbox.reloadly.com/accounts/balance',
	);
});

it('prefers every stored credential or connection field and falls back individually for the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'reloadly');
		const { reloadly: c } = createCorsair({
			plugins: [
				reloadly({
					clientId: 'mock-option-id',
					key: 'mock-option-secret',
					environment: 'sandbox',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await c.keys.issue_new_dek();
		expect(await c.keys.get_client_id()).toBeNull();
		expect(await c.keys.get_api_key()).toBeNull();
		expect(await c.keys.get_environment()).toBeNull();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) =>
				reply(String(url) === auth ? token('test') : balance),
			);
		await c.api.airtime.getBalance({});
		await c.keys.set_client_id('mock-stored-id');
		await c.keys.set_environment('production');
		await c.api.airtime.getBalance({});
		await c.keys.set_api_key('mock-stored-secret');
		await c.api.airtime.getBalance({});
		expect(
			fetch.mock.calls
				.filter(([url]) => String(url) === auth)
				.map(([, init]) => JSON.parse(String(init?.body))),
		).toEqual([
			{
				grant_type: 'client_credentials',
				client_id: 'mock-option-id',
				client_secret: 'mock-option-secret',
				audience: 'https://topups-sandbox.reloadly.com',
			},
			{
				grant_type: 'client_credentials',
				client_id: 'mock-stored-id',
				client_secret: 'mock-option-secret',
				audience: 'https://topups.reloadly.com',
			},
			{
				grant_type: 'client_credentials',
				client_id: 'mock-stored-id',
				client_secret: 'mock-stored-secret',
				audience: 'https://topups.reloadly.com',
			},
		]);
	} finally {
		db.cleanup();
	}
});

it('uses a single token request for concurrent calls sharing the same credentials and audience', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url) =>
			reply(String(url) === auth ? token('shared') : balance),
		);
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({ clientId: 'mock-shared-id', key: 'mock-shared-secret' }),
		],
	});
	await Promise.all([
		c.api.airtime.getBalance({}),
		c.api.airtime.getBalance({}),
	]);
	expect(fetch.mock.calls.filter(([url]) => String(url) === auth)).toHaveLength(
		1,
	);
});

it('posts async airtime and returns a completed status for a changed success payload', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(token('topup')))
		.mockResolvedValueOnce(reply(['queued', { cardPin: 'mock-hidden' }], 202));
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({ clientId: 'mock-topup-id', key: 'mock-topup-secret' }),
		],
	});
	const body = {
		operatorId: '5',
		amount: '10',
		recipientPhone: { countryCode: 'US', number: '2025550100' },
		customIdentifier: 'example-order',
	};
	await expect(c.api.airtime.sendTopupAsync(body)).resolves.toEqual({
		success: true,
		status: 202,
		body: ['queued', {}],
	});
	const [url, init] = fetch.mock.calls[1] ?? [];
	expect(String(url)).toBe('https://topups-sandbox.reloadly.com/topups-async');
	expect(JSON.parse(String(init?.body))).toEqual(body);
	expect(reloadlyEndpointMeta['airtime.sendTopupAsync'].riskLevel).toBe(
		'destructive',
	);
	expect(reloadlyEndpointMeta['giftCards.createOrder'].riskLevel).toBe(
		'destructive',
	);
	expect(reloadlyEndpointMeta['utilities.payBill'].riskLevel).toBe(
		'destructive',
	);
});

it('preserves a provider error when contact and reference fields are empty or punctuation-only', async () => {
	const message = 'Check the subscriber details and try again.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(token('errors')))
		.mockResolvedValueOnce(reply({ message }, 400))
		.mockResolvedValueOnce(reply({ message }, 400));
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({ clientId: 'mock-errors-id', key: 'mock-errors-secret' }),
		],
	});
	const body = { billerId: 19, amount: 10 };
	await expect(
		c.api.utilities.payBill({
			...body,
			subscriberAccountNumber: '',
			referenceId: '',
		}),
	).rejects.toThrow(message);
	await expect(
		c.api.utilities.payBill({
			...body,
			subscriberAccountNumber: ' ',
			referenceId: '-',
		}),
	).rejects.toThrow(message);
});

it('invalidates a rejected token for the next call without replaying the request', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(token('expired')))
		.mockResolvedValueOnce(reply(undefined, 401))
		.mockResolvedValueOnce(reply(token('replacement')))
		.mockResolvedValueOnce(reply(balance));
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({ clientId: 'mock-expired-id', key: 'mock-expired-secret' }),
		],
	});
	await expect(c.api.airtime.getBalance({})).rejects.toMatchObject({
		status: 401,
	});
	expect(fetch).toHaveBeenCalledTimes(2);
	await expect(c.api.airtime.getBalance({})).resolves.toEqual(balance);
	expect(String(fetch.mock.calls[2]?.[0])).toBe(auth);
	expect(
		new Headers(fetch.mock.calls[3]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer mock-replacement-access-token');
});

it('returns typed transaction pages while removing the PIN details', async () => {
	const row = { transactionId: 42, recipientPhone: 2025550100 };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(token('transaction-page')))
		.mockResolvedValueOnce(
			reply({ content: [{ ...row, pinDetail: { serial: 123, code: 456 } }] }),
		)
		.mockResolvedValueOnce(reply({ content: [] }));
	const { reloadly: c } = createCorsair({
		plugins: [reloadly({ clientId: 'mock-page-id', key: 'mock-page-secret' })],
	});
	await expect(c.api.airtime.listTransactions({})).resolves.toEqual({
		content: [row],
	});
	await expect(c.api.airtime.listTransactions({})).resolves.toEqual({
		content: [],
	});
});

it('keeps OAuth retry hints without exposing the token request body', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		new Response(JSON.stringify({ error_description: 'mock-sensitive-text' }), {
			status: 429,
			headers: { 'Retry-After': '120' },
		}),
	);
	const { reloadly: c } = createCorsair({
		plugins: [reloadly({ clientId: 'mock-rate-id', key: 'mock-rate-secret' })],
	});
	const error = await c.api.airtime
		.getBalance({})
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({ status: 429, retryAfter: 120_000 });
	expect(JSON.stringify(error)).not.toContain('mock-sensitive-text');
	expect(JSON.stringify(error)).not.toContain('mock-rate-secret');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('masks opaque locations in provider validation errors', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(reply(token('validation')));
	fetch.mockResolvedValueOnce(
		reply(
			{
				detail: [
					{
						loc: ['body', 'recipientPhone', 'opaque-private-reference'],
						msg: 'Invalid recipient',
					},
				],
			},
			400,
		),
	);
	const { reloadly: c } = createCorsair({
		plugins: [
			reloadly({
				clientId: 'mock-validation-id',
				key: 'mock-validation-secret',
			}),
		],
	});
	const error = await c.api.airtime
		.sendTopup({
			operatorId: '5',
			amount: '10',
			recipientPhone: { countryCode: 'US', number: '2025550100' },
		})
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		body: { detail: [{ msg: 'Invalid recipient' }] },
	});
	expect(JSON.stringify(error)).not.toContain('opaque-private-reference');
});
