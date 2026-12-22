import { createHmac } from 'node:crypto';
import type { CorsairWebhook } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createPlanetScaleOperation } from './endpoints';
import type { PlanetScaleContext } from './index';
import {
	matchPlanetScaleTenant,
	planetscaleWebhookSchemas,
	planetscaleWebhooks,
} from './webhooks';

const ctx = {
	key: 'fixture-id:fixture-token',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as PlanetScaleContext;
const fetchMock = jest.spyOn(globalThis, 'fetch');
const json = (value: unknown, status = 200) =>
	new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
const database = { organization: 'myorg', database: 'example_database' };
const branch = { name: 'main', type: 'Branch', ready: true, production: true };
afterEach(() => fetchMock.mockReset());

it('requests the next page from the documented list envelope', async () => {
	const first = {
		type: 'list',
		current_page: 1,
		per_page: 1,
		next_page: 2,
		data: [branch],
	};
	const last = {
		type: 'list',
		current_page: 2,
		per_page: 1,
		next_page: null,
		data: [{ ...branch, name: 'work' }],
	};
	fetchMock
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(last));
	const list = createPlanetScaleOperation('branches.list');
	const result = await list(ctx, { ...database, page: 1, per_page: 1 });
	expect(result).toEqual(first);
	expect(
		await list(ctx, {
			...database,
			page: result.next_page ?? undefined,
			per_page: 1,
		}),
	).toEqual(last);
	expect(fetchMock).toHaveBeenNthCalledWith(
		1,
		'https://api.planetscale.com/v1/organizations/myorg/databases/example_database/branches?page=1&per_page=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetchMock).toHaveBeenNthCalledWith(
		2,
		'https://api.planetscale.com/v1/organizations/myorg/databases/example_database/branches?page=2&per_page=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('retains the documented service token expiration error reason', async () => {
	fetchMock.mockResolvedValueOnce(
		json(
			{
				message: 'Expiration date is required. Set ttl to a number of seconds.',
			},
			422,
		),
	);
	const error: unknown = await createPlanetScaleOperation(
		'serviceTokens.create',
	)(ctx, {
		organization: 'myorg',
		name: 'My Token',
		ttl: 0,
	}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 422,
		message: expect.stringContaining(
			'Expiration date is required. Set ttl to a number of seconds.',
		),
	});
	expect(JSON.stringify(error)).not.toContain('fixture-token');
});

it('creates a branch using the documented shape and path', async () => {
	const created = { ...branch, name: 'work', ready: false, production: false };
	fetchMock.mockResolvedValueOnce(json(created, 201));
	expect(
		await createPlanetScaleOperation('branches.create')(ctx, {
			...database,
			name: 'work',
			parent_branch: 'main',
		}),
	).toEqual(created);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://api.planetscale.com/v1/organizations/myorg/databases/example_database/branches',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'work',
		parent_branch: 'main',
	});
});

it('deletes the named branch and accepts the documented 204 response', async () => {
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createPlanetScaleOperation('branches.delete')(ctx, {
			...database,
			branch: 'work',
		}),
	).toEqual({ success: true });
	expect(fetchMock).toHaveBeenCalledWith(
		'https://api.planetscale.com/v1/organizations/myorg/databases/example_database/branches/work',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the bound ID and token without an authentication scheme', async () => {
	fetchMock.mockResolvedValueOnce(json({ name: 'myorg' }));
	await createPlanetScaleOperation('organizations.get')(ctx, {
		organization: 'myorg',
	});
	expect(fetchMock).toHaveBeenCalledWith(
		'https://api.planetscale.com/v1/organizations/myorg',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('fixture-id:fixture-token');
});

it('keeps the full verified webhook event and routes it to its database', async () => {
	const payload = {
		timestamp: 1697738828,
		event: 'webhook.test',
		...database,
		resource: {
			id: '34rbgzmvgb9m',
			type: 'Database',
			name: 'example_database',
			state: 'ready',
		},
	};
	const rawBody = JSON.stringify(payload, null, 2);
	const signature = createHmac('sha256', 'fixture-hook-key')
		.update(rawBody)
		.digest('hex');
	const headers = { 'X-PlanetScale-Signature': signature };
	const handler = planetscaleWebhooks.webhook.test.handler;
	const tenant = { ...ctx, key: 'fixture-hook-key' };
	expect(matchPlanetScaleTenant({ headers, body: rawBody })).toEqual({
		linkType: 'database_slug',
		externalId: 'myorg/example_database',
	});
	expect(await handler(tenant, { headers, payload, rawBody })).toEqual({
		success: true,
		data: payload,
		statusCode: 204,
	});
	expect(
		await handler(tenant, {
			headers,
			payload,
			rawBody: JSON.stringify(payload),
		}),
	).toMatchObject({ success: false, statusCode: 401 });
	expect(
		await handler(
			{ ...tenant, key: 'another-fixture-key' },
			{ headers, payload, rawBody },
		),
	).toMatchObject({ success: false, statusCode: 401 });
});

it.each(Object.entries(planetscaleWebhookSchemas))(
	'verifies the %s event and refuses a changed body',
	async (path, schema) => {
		const [group, name] = path.split('.');
		const handlers = planetscaleWebhooks as Record<
			string,
			Record<string, CorsairWebhook<PlanetScaleContext, unknown, unknown>>
		>;
		const handler = handlers[group ?? '']?.[name ?? ''];
		if (!handler) throw new Error(`Missing PlanetScale handler for ${path}`);
		const event = schema.payload.shape.event.value;
		const payload = {
			timestamp: 1697738828,
			event,
			...database,
			resource: { type: 'Resource' },
		};
		const rawBody = JSON.stringify(payload);
		const key = 'fixture-event-key';
		const signature = createHmac('sha256', key).update(rawBody).digest('hex');
		const headers = { 'X-PlanetScale-Signature': signature };
		expect(handler.match({ headers, body: rawBody })).toBe(true);
		expect(
			await handler.handler({ ...ctx, key }, { headers, rawBody, payload }),
		).toEqual({ success: true, data: payload, statusCode: 204 });
		expect(
			await handler.handler(
				{ ...ctx, key },
				{ headers, rawBody: rawBody + ' ', payload },
			),
		).toMatchObject({ success: false, statusCode: 401 });
	},
);

it('returns the JSON from the documented Postgres versions redirect', async () => {
	const versions = [
		{
			id: '16',
			version: '16.9',
			major_version: '16',
			minor_version: '9',
			default: true,
			preview: false,
		},
	];
	fetchMock.mockResolvedValueOnce(json(versions));
	expect(
		await createPlanetScaleOperation('postgresVersions.list')(ctx, {
			engine: 'neki',
		}),
	).toEqual(versions);
	expect(fetchMock).toHaveBeenCalledWith(
		'https://api.planetscale.com/v1/postgres-versions?engine=neki',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('accepts the Hub-verified PlanetScale payload without a local signing key', async () => {
	const payload = {
		event: 'webhook.test',
		...database,
		timestamp: 1697738828,
		resource: {},
	};
	expect(
		await planetscaleWebhooks.webhook.test.handler(
			{ ...ctx, key: '' },
			{ headers: {}, payload, hubVerified: true },
		),
	).toEqual({ success: true, statusCode: 200, data: payload });
});
