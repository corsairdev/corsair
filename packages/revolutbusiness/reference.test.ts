import { generateKeyPairSync, verify } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { revolutbusiness } from './index';

const apiKey = 'mock-business-credential';
const business = (options: Parameters<typeof revolutbusiness>[0] = {}) =>
	createCorsair({ plugins: [revolutbusiness({ key: apiKey, ...options })] })
		.revolutbusiness.api;

function respond(
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		new Response(body === undefined ? undefined : JSON.stringify(body), {
			status,
			headers,
		}),
	);
	return fetch;
}

it('follows the documented exclusive transaction timestamp and repeats state values', async () => {
	const id = '630f95f7-a3f9-abf2-b4e4-3f65281234dc';
	const created_at = '2020-11-23T08:39:35.811005Z';
	const fetch = respond([
		{ id, created_at, type: 'transfer', state: 'completed' },
	]);
	fetch.mockResolvedValueOnce(new Response('[]', { status: 200 }));
	const api = business();
	const first = await api.transactions.list({
		count: 1,
		state: ['completed', 'pending'],
	});
	expect(first).toEqual([
		{ id, created_at, type: 'transfer', state: 'completed' },
	]);
	await expect(
		api.transactions.list({
			count: 1,
			to: created_at,
			state: ['completed', 'pending'],
		}),
	).resolves.toEqual([]);
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://b2b.revolut.com/api/1.0/transactions?count=1&state=completed&state=pending',
		'https://b2b.revolut.com/api/1.0/transactions?to=2020-11-23T08%3A39%3A35.811005Z&count=1&state=completed&state=pending',
	]);
});

it('signs the exact transfer JSON and preserves the caller request ID', async () => {
	const { publicKey, privateKey } = generateKeyPairSync('ed25519');
	const fetch = respond({
		id: '630f95f7-a3f9-abf2-b4e4-3f65281234dc',
		state: 'completed',
		created_at: '2020-11-23T08:39:35.811005Z',
	});
	const api = business({
		signingPrivateKey: privateKey
			.export({ format: 'pem', type: 'pkcs8' })
			.toString(),
	});
	await api.transfers.create({
		request_id: '129999',
		source_account_id: '2e6de1bf-97ad-478d-aad1-9d7a3cdf1234',
		target_account_id: 'ae2e1241-81dd-498d-868e-075484785678',
		amount: 10,
		currency: 'GBP',
		reference: "John's transfer",
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://b2b.revolut.com/api/1.0/transfer');
	expect(init?.method).toBe('POST');
	const body =
		'{"request_id":"129999","source_account_id":"2e6de1bf-97ad-478d-aad1-9d7a3cdf1234","target_account_id":"ae2e1241-81dd-498d-868e-075484785678","amount":10,"currency":"GBP","reference":"John\'s transfer"}';
	expect(init?.body).toBe(body);
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe(`Bearer ${apiKey}`);
	const message =
		headers.get('revolut-api-timestamp') + 'POST/api/1.0/transfer' + body;
	expect(
		verify(
			null,
			Buffer.from(message),
			publicKey,
			Buffer.from(headers.get('revolut-api-signature') ?? '', 'base64'),
		),
	).toBe(true);
});

it('keeps the vendor error code and word-for-word reason', async () => {
	respond({ code: 3000, message: "Required 'url' is missing" }, 400);
	await expect(
		business().webhooks.create({ url: 'https://www.example.com' }),
	).rejects.toMatchObject({
		status: 400,
		message: "RevolutBusiness 400: Required 'url' is missing (3000)",
	});
});

it.each(['', ' ', '-'])(
	'preserves the provider reason when sent values have no alphanumeric content (%j)',
	async (value) => {
		respond(
			{ code: 3000, message: 'The request ID is missing: "" (empty).' },
			400,
		);
		await expect(
			business().transactions.list({
				request_id: value,
				from: '2026-01-01',
				to: '2026-01-02',
			}),
		).rejects.toMatchObject({
			status: 400,
			message:
				'RevolutBusiness 400: The request ID is missing: "" (empty). (3000)',
		});
	},
);

it('deletes a tax rate over the documented DELETE route', async () => {
	const fetch = respond(undefined, 204);
	const id = 'f09ad1ad-a1c0-4c09-b8f8-24b439e72690';
	await expect(
		business().taxRates.delete({ tax_rate_id: id }),
	).resolves.toEqual({ success: true });
	expect(fetch.mock.calls[0]).toEqual([
		'https://b2b.revolut.com/api/1.0/tax-rates/f09ad1ad-a1c0-4c09-b8f8-24b439e72690',
		expect.objectContaining({ method: 'DELETE' }),
	]);
});

it('rejects a missing read body and acknowledges the write without replaying it', async () => {
	const fetch = respond(undefined, 200);
	fetch.mockResolvedValueOnce(new Response(undefined, { status: 201 }));
	const api = business();
	await expect(api.accounts.list({})).rejects.toThrow('response did not match');
	await expect(
		api.departments.create({ name: 'Engineering' }),
	).resolves.toEqual({ ok: true, status: 201 });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('masks credentials before returning a write with an unexpected 2xx body', async () => {
	respond(
		[
			{
				signing_secret: 'mock-signing-value',
				url: 'https://www.example.com?token=mock-token',
			},
		],
		201,
	);
	await expect(
		business().webhooks.create({ url: 'https://www.example.com' }),
	).resolves.toEqual({
		ok: true,
		status: 201,
		body: [{}],
	});
});

it('rejects an extra transfer recipient field before fetch', async () => {
	const request = {
		request_id: 'A1pH4num3ric',
		account_id: 'af98333c-ea53-482b-93c2-1fa5e4eae671',
		receiver: {
			counterparty_id: '49c6a48b-6b6b-4e2c-85bc-c9f49b01b181',
			unexpected: 'internal',
		},
		amount: 100,
		currency: 'GBP',
	};
	await expect(business().payments.create(request)).rejects.toThrow(
		/receiver.+unknown field/,
	);
});

it('honors the documented Retry-After seconds without waiting out a long limit', async () => {
	const reason = 'Request rate limit has been reached. Try again later.';
	const fetch = respond({ code: 4000, message: reason }, 429, {
		'Retry-After': '120',
	});
	await expect(business().accounts.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 120000,
		message: expect.stringContaining(reason),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each(['', ' ', '-'])(
	'preserves the provider reason for a punctuation-only card label (%j)',
	async (value) => {
		respond(
			{ code: 3000, message: 'The card label is missing: "" (empty).' },
			400,
		);
		await expect(
			business().cards.update({
				card_id: '123e4567-e89b-12d3-a456-426614174000',
				label: value,
			}),
		).rejects.toMatchObject({
			status: 400,
			message:
				'RevolutBusiness 400: The card label is missing: "" (empty). (3000)',
		});
	},
);

it('sends the documented null card resets and an empty replacement reference list', async () => {
	const card_id = '630f95f7-a3f9-abf2-b4e4-3f65281234dc';
	const fetch = respond({});
	fetch.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = business();
	await api.cards.update({
		card_id,
		spending_limits: null,
		spending_period: { start_date: null },
		categories: null,
	});
	await api.cards.replaceReferences({ card_id, references: [] });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		spending_limits: null,
		spending_period: { start_date: null },
		categories: null,
	});
	expect(fetch.mock.calls[1]?.[1]?.body).toBe('[]');
});

it('rejects non-object account-name input before sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		business().accountNames.validate({ details: 42 } as never),
	).rejects.toThrow('Invalid input');
	expect(fetch).not.toHaveBeenCalled();
});

it('signs requests with the option signing key when only the API key is stored', async () => {
	const db = createTestDatabase();
	const fetch = respond([]);
	try {
		await createIntegrationAndAccount(db.db, 'revolutbusiness');
		const { publicKey, privateKey } = generateKeyPairSync('ed25519');
		const corsair = createCorsair({
			plugins: [
				revolutbusiness({
					signingPrivateKey: privateKey
						.export({ format: 'pem', type: 'pkcs8' })
						.toString(),
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { api, keys } = corsair.revolutbusiness;
		await keys.issue_new_dek();
		await keys.set_api_key(apiKey);
		expect(await keys.get_signing_private_key()).toBeNull();
		await api.accounts.list({});

		const [url, init] = fetch.mock.calls[0] ?? [];
		expect(url).toBe('https://b2b.revolut.com/api/1.0/accounts');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer ' + apiKey);
		const message =
			headers.get('revolut-api-timestamp') + 'GET/api/1.0/accounts';
		expect(
			verify(
				null,
				Buffer.from(message),
				publicKey,
				Buffer.from(headers.get('revolut-api-signature') ?? '', 'base64'),
			),
		).toBe(true);
	} finally {
		db.cleanup();
	}
});
