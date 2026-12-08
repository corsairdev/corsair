import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { makePlaidRequest } from './client';
import { createPlaidOperation, getPlaidOutputSchema } from './endpoints';
import type { PlaidContext } from './index';
import { matchPlaidTenant, plaidWebhooks } from './webhooks';

const ctx = {
	key: 'fixture-client:fixture-secret',
	options: { environment: 'sandbox' },
	$getAccountId: async () => 'fixture-account',
} as PlaidContext;
const fetchMock = jest.spyOn(globalThis, 'fetch');
const json = (value: unknown, status = 200) =>
	new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
const body = (call: number) =>
	JSON.parse(String(fetchMock.mock.calls[call]?.[1]?.body)) as unknown;
const item = 'access-sandbox-fixture';
afterEach(() => fetchMock.mockReset());

it('passes the next Transactions Sync cursor in the following POST', async () => {
	const first = {
		added: [],
		modified: [],
		removed: [],
		next_cursor: 'fixture-next-cursor',
		has_more: true,
		request_id: '7eH3WnF8Gvvk5JJ',
	};
	const last = {
		...first,
		next_cursor: 'fixture-final-cursor',
		has_more: false,
	};
	fetchMock
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(last));
	const sync = createPlaidOperation('transactions.sync');
	const result = await sync(ctx, { access_token: item, count: 100 });
	expect(result).toEqual(first);
	expect(
		await sync(ctx, {
			access_token: item,
			cursor: result.next_cursor ?? undefined,
			count: 100,
		}),
	).toEqual(last);
	expect(fetchMock).toHaveBeenNthCalledWith(
		1,
		'https://sandbox.plaid.com/transactions/sync',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(fetchMock).toHaveBeenNthCalledWith(
		2,
		'https://sandbox.plaid.com/transactions/sync',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(body(0)).toEqual({ access_token: item, count: 100 });
	expect(body(1)).toEqual({
		access_token: item,
		cursor: 'fixture-next-cursor',
		count: 100,
	});
});

it('preserves the Plaid invalid access token error and drops the token', async () => {
	fetchMock.mockResolvedValueOnce(
		json(
			{
				error_type: 'INVALID_INPUT',
				error_code: 'INVALID_ACCESS_TOKEN',
				error_message: 'provided access token is not valid',
				display_message: null,
				request_id: '7eH3WnF8Gvvk5JJ',
			},
			400,
		),
	);
	const error: unknown = await createPlaidOperation('item.get')(ctx, {
		access_token: item,
	}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: expect.stringContaining('provided access token is not valid'),
	});
	expect(JSON.stringify(error)).not.toContain(item);
	expect(JSON.stringify(error)).not.toContain('fixture-secret');
});

it('creates a Sandbox public token with an institution and initial products', async () => {
	const response = {
		public_token: 'public-sandbox-fixture',
		request_id: '7eH3WnF8Gvvk5JJ',
	};
	fetchMock.mockResolvedValueOnce(json(response));
	expect(
		await createPlaidOperation('sandbox.publicToken.create')(ctx, {
			institution_id: 'ins_109508',
			initial_products: ['transactions'],
		}),
	).toEqual(response);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://sandbox.plaid.com/sandbox/public_token/create',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(body(0)).toEqual({
		institution_id: 'ins_109508',
		initial_products: ['transactions'],
	});
});

it('removes an Item with the documented POST body', async () => {
	const response = { removed: true, request_id: '7eH3WnF8Gvvk5JJ' };
	fetchMock.mockResolvedValueOnce(json(response));
	expect(
		await createPlaidOperation('item.remove')(ctx, { access_token: item }),
	).toEqual(response);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://sandbox.plaid.com/item/remove',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(body(0)).toEqual({ access_token: item });
});

it('uses the bound environment and the two Plaid credential headers', async () => {
	fetchMock.mockResolvedValueOnce(
		json({ institutions: [], total: 0, request_id: '7eH3WnF8Gvvk5JJ' }),
	);
	await createPlaidOperation('institutions.list')(
		{ ...ctx, options: { environment: 'production' } },
		{ count: 10, offset: 0, country_codes: ['US'] },
	);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://production.plaid.com/institutions/get',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(body(0)).toEqual({ count: 10, offset: 0, country_codes: ['US'] });
	const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
	expect(headers.get('plaid-client-id')).toBe('fixture-client');
	expect(headers.get('plaid-secret')).toBe('fixture-secret');
	expect(headers.get('plaid-version')).toBe('2020-09-14');
});

it('verifies a Plaid JWT over the original webhook body and rejects expired or altered events', async () => {
	const payload = {
		webhook_type: 'TRANSACTIONS',
		webhook_code: 'SYNC_UPDATES_AVAILABLE',
		item_id: 'wz666MBjYWTp2PDzzGGjC3n34y9d2AH',
		environment: 'sandbox',
		initial_update_complete: true,
		historical_update_complete: false,
	};
	const rawBody = JSON.stringify(payload, null, 2);
	const keys = generateKeyPairSync('ec', { namedCurve: 'P-256' });
	const kid = 'fixture-kid';
	const jwk = keys.publicKey.export({ format: 'jwk' });
	fetchMock.mockResolvedValueOnce(
		json({
			key: { ...jwk, alg: 'ES256', kid, expired_at: null },
			request_id: '7eH3WnF8Gvvk5JJ',
		}),
	);
	const encode = (part: object) =>
		Buffer.from(JSON.stringify(part)).toString('base64url');
	const token = (iat: number) => {
		const header = encode({ alg: 'ES256', kid });
		const claims = encode({
			iat,
			request_body_sha256: createHash('sha256').update(rawBody).digest('hex'),
		});
		const unsigned = `${header}.${claims}`;
		const signature = sign('sha256', Buffer.from(unsigned), {
			key: keys.privateKey,
			dsaEncoding: 'ieee-p1363',
		});
		return `${unsigned}.${signature.toString('base64url')}`;
	};
	const now = Math.floor(Date.now() / 1000);
	const headers = { 'Plaid-Verification': token(now) };
	const handler = plaidWebhooks.events.delivery.handler;
	expect(matchPlaidTenant({ headers, body: rawBody })).toEqual({
		linkType: 'item_id',
		externalId: payload.item_id,
	});
	expect(await handler(ctx, { headers, payload, rawBody })).toEqual({
		success: true,
		statusCode: 200,
		data: payload,
	});
	expect(fetchMock).toHaveBeenCalledWith(
		'https://sandbox.plaid.com/webhook_verification_key/get',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(body(0)).toEqual({ key_id: kid });
	expect(
		await handler(ctx, { headers, payload, rawBody: rawBody + ' ' }),
	).toMatchObject({ success: false, statusCode: 401 });
	expect(
		await handler(ctx, {
			headers: { 'Plaid-Verification': token(now - 301) },
			payload,
			rawBody,
		}),
	).toMatchObject({ success: false, statusCode: 401 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('routes an Item delivery through its configured callback when one is present', () => {
	const callback = 'DVob9duAAIT4wqxB0RDnJp3GG3n6WYSxy';
	expect(
		matchPlaidTenant({
			headers: { 'Plaid-Verification': 'signed-header' },
			body: {
				webhook_type: 'TRANSACTIONS',
				webhook_code: 'SYNC_UPDATES_AVAILABLE',
				item_id: item,
			},
			query: { plaidCallback: callback },
		}),
	).toEqual({ linkType: 'plaid_callback_id', externalId: callback });
});

it('returns Hub-verified Cash Flow and Income events without retrieving a public key', async () => {
	for (const [webhook_type, webhook_code] of [
		['CASH_FLOW_UPDATES', 'CASH_FLOW_INSIGHTS_UPDATED'],
		['INCOME', 'USER_INCOME_VERIFICATION_RISK_SIGNALS'],
	]) {
		const payload = {
			webhook_type,
			webhook_code,
			user_id: 'usr_7eH3WnF8Gvvk5JJ',
		};
		await expect(
			plaidWebhooks.events.delivery.handler(
				{ ...ctx, key: '' },
				{
					headers: {},
					payload,
					hubVerified: true,
				},
			),
		).resolves.toEqual({ success: true, statusCode: 200, data: payload });
	}
	expect(fetchMock).not.toHaveBeenCalled();
});

it('uses the named account environment instead of the default factory environment', async () => {
	fetchMock.mockResolvedValueOnce(
		json({ institutions: [], total: 0, request_id: '7eH3WnF8Gvvk5JJ' }),
	);
	await createPlaidOperation('institutions.list')(
		{
			...ctx,
			tenantId: 'west',
			options: { environment: 'production' },
			keys: { get_environment: async () => 'sandbox' } as PlaidContext['keys'],
		},
		{ count: 10, offset: 0, country_codes: ['US'] },
	);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://sandbox.plaid.com/institutions/get',
		expect.objectContaining({ method: 'POST' }),
	);
});

it('checks a known CRA product with its own schema and accepts new product identifiers', () => {
	const schema = getPlaidOutputSchema('cra.report.get');
	expect(
		schema.safeParse({
			report: { products: [{ product: 'cra_base_report', items: 'invalid' }] },
		}).success,
	).toBe(false);
	expect(
		schema.safeParse({
			report: {
				products: [
					{ product: 'cra_future_report', items: { status: 'ready' } },
				],
			},
		}).success,
	).toBe(true);
});

it('redacts quoted and numeric financial inputs while keeping the Plaid error code', async () => {
	fetchMock.mockResolvedValueOnce(
		json(
			{
				error_code: 'INVALID_FIELD',
				error_message: 'Amount 12.34 failed validation',
				amount: 12.34,
			},
			400,
		),
	);
	const result = await makePlaidRequest(ctx, {
		method: 'POST',
		path: '/transfer/create',
		body: { amount: '12.34' },
	}).catch((error: unknown) => error);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 400,
		message: 'Plaid 400: INVALID_FIELD Amount [REDACTED] failed validation',
		body: { error_code: 'INVALID_FIELD', amount: '[REDACTED]' },
	});
});
