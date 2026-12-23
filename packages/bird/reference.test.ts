import { ApiError } from 'corsair/http';
import { createBirdOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { BirdContext } from './index';

const workspace = 'ws_01krdgeqcxet5s7t44vh8rt9mg';
const webhook = 'whk_01krdgeqcxet5s7t44vh8rt9mg';
const ctx = {
	key: 'bk_us1_fixture-key',
	options: { key: 'unused-key' },
	$getAccountId: async () => 'fixture',
} as BirdContext;
const sample = {
	id: webhook,
	url: 'https://example.com/bird',
	events: ['email.delivered'],
	status: 'active',
};

function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'Content-Type': 'application/json' },
	});
}
function check(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
	key = ctx.key,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		`Bearer ${key}`,
	);
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}
afterEach(() => jest.restoreAllMocks());

it('uses the last webhook ID to request the next documented cursor page', async () => {
	const first = { data: [sample], has_more: true };
	const last = { data: [], has_more: false };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createBirdOperation('webhooks.list');
	const page = await list(ctx, { limit: 1 });
	expect(page).toMatchObject(first);
	await expect(
		list(ctx, { limit: 1, starting_after: page.data?.[0]?.id ?? webhook }),
	).resolves.toMatchObject(last);
	check(fetch, 0, 'GET', 'https://us1.platform.bird.com/v1/webhooks?limit=1');
	check(
		fetch,
		1,
		'GET',
		'https://us1.platform.bird.com/v1/webhooks?limit=1&starting_after=whk_01krdgeqcxet5s7t44vh8rt9mg',
	);
});

it('creates the documented event subscription payload', async () => {
	const body = { url: 'https://example.com/bird', events: ['email.delivered'] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, sample));
	await expect(
		createBirdOperation('webhooks.create')(ctx, body),
	).resolves.toMatchObject(sample);
	check(fetch, 0, 'POST', 'https://us1.platform.bird.com/v1/webhooks', body);
});

it('deletes a webhook with the documented 204 acknowledgement', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(204));
	await expect(
		createBirdOperation('webhooks.delete')(ctx, { webhook_id: webhook }),
	).resolves.toEqual({ success: true });
	check(
		fetch,
		0,
		'DELETE',
		'https://us1.platform.bird.com/v1/webhooks/whk_01krdgeqcxet5s7t44vh8rt9mg',
	);
});

it('uses the region from a bound EU key', async () => {
	const key = 'bk_eu1_fixture-key';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(200, { id: workspace, name: 'Bird workspace' }),
		);
	await expect(
		createBirdOperation('workspaces.getCurrent')({ ...ctx, key }, {}),
	).resolves.toMatchObject({ id: workspace });
	check(
		fetch,
		0,
		'GET',
		'https://eu1.platform.bird.com/v1/workspace',
		undefined,
		key,
	);
});

it('maps Bird’s auth error envelope and preserves the provider’s reason', async () => {
	const errorBody = {
		error: {
			type: 'auth_error',
			code: 'E01001',
			name: 'Unauthorized',
			message: 'Invalid API key',
			doc_url: 'https://bird.com/docs/api/errors',
			request_id: 'req_fixture',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(401, errorBody));
	const error = await createBirdOperation('workspaces.getCurrent')(
		ctx,
		{},
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 401,
		message: 'Bird 401 [E01001]: Invalid API key',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	check(fetch, 0, 'GET', 'https://us1.platform.bird.com/v1/workspace');
});

it('returns the contents of a large file to a local client', async () => {
	const body = new TextEncoder().encode('region,rate\n'.repeat(100_000));
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	const result = await createBirdOperation('billing.getAmbRatesExport')(
		ctx,
		{},
	);
	expect(result.byteLength).toBe(body.byteLength);
	expect(result.contentOmitted).toBeUndefined();
	expect(result.text).toContain('region,rate');
	check(
		fetch,
		0,
		'GET',
		'https://us1.platform.bird.com/v1/billing/rates/amb/export',
	);
});
