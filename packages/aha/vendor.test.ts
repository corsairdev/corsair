import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { AhaContext, AhaKeyBuilderContext } from './index';
import { aha, createAhaOperation } from './index';

const ctx = {
	key: 'fixture-key',
	options: { domain: 'company' },
	$getAccountId: async () => 'fixture-account',
} as AhaContext;
afterEach(() => jest.restoreAllMocks());

it('follows next_cursor on the next v3 feature request', async () => {
	const first = {
		records: [
			{ id: 123, reference_num: 'APP-1', name: 'Add buttons everywhere' },
		],
		pagination: { has_more: true, next_cursor: 'next:opaque' },
	};
	const second = {
		records: [{ id: 124, reference_num: 'APP-2', name: 'Second feature' }],
		pagination: { has_more: false, next_cursor: null },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const list = createAhaOperation('features.list');
	const page = await list(ctx, { per_page: 1 });
	expect(page).toEqual(first);
	const after = page?.pagination?.next_cursor;
	if (!after) throw new Error('Aha! did not preserve the next cursor');
	await expect(list(ctx, { per_page: 1, after })).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://company.aha.io/api/v3/features?per_page=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://company.aha.io/api/v3/features?per_page=1&after=next%3Aopaque',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('preserves the v3 field selection error and maps the 400', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				errors: [
					{ code: 'fields.unknown', message: 'Unknown field: invalid_field' },
				],
			},
			{ status: 400 },
		),
	);
	const result = await createAhaOperation('features.get')(ctx, {
		id: 'APP-1',
		fields: 'invalid_field',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://company.aha.io/api/v3/features/APP-1?fields=invalid_field',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 400,
		message: expect.stringContaining('Unknown field'),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(result as Error)).toBe(true);
});

it('sends the v1 release feature body with the documented wrapper', async () => {
	const result = { feature: { name: 'New name', reference_num: 'PRJ1-1' } };
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(result, {
			headers: { 'content-type': 'application/json; charset=utf-8' },
		}),
	);
	await expect(
		createAhaOperation('releases.features.create')(ctx, {
			release_id: 'PRJ1-R-1',
			feature: { name: 'New name', workflow_kind: 'new' },
		}),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://company.aha.io/api/v1/releases/PRJ1-R-1/features',
		expect.objectContaining({
			method: 'POST',
			body: '{"feature":{"name":"New name","workflow_kind":"new"}}',
		}),
	);
});

it('deletes a v3 feature with no request or response body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createAhaOperation('features.delete')(ctx, { id: 'PRJ1-1' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://company.aha.io/api/v3/features/PRJ1-1',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the account-resolved Bearer token to the configured Aha! hostname', async () => {
	const record = {
		id: 123,
		reference_num: 'APP-1',
		name: 'Add buttons everywhere',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ record }));
	await expect(
		createAhaOperation('features.get')(ctx, { id: 'APP-1' }),
	).resolves.toEqual({ record });
	expect(fetch).toHaveBeenCalledWith(
		'https://company.aha.io/api/v3/features/APP-1',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer fixture-key');
	expect(headers.get('user-agent')).toBe('Corsair SDK (https://corsair.dev)');
});

it('dispatches to the company paired with the stored key even if storage changes', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ feature: { id: 'APP-1' } }));
	const stored = { domain: 'company', key: 'first-key' };
	const keys = {
		get_api_key: jest.fn(async () => stored.key),
		get_domain: jest.fn(async () => stored.domain),
	};
	const request = {
		...ctx,
		authType: 'api_key',
		options: {},
		keys,
		tenantId: 'fixture-tenant',
	} as unknown as AhaKeyBuilderContext;
	const builder = aha().keyBuilder;
	if (!builder) throw new Error('Missing Aha! key builder');
	const key = await builder(request, 'endpoint');

	stored.domain = 'other-company';
	stored.key = 'other-key';
	await createAhaOperation('features.get')(
		{ ...ctx, ...request, key } as AhaContext,
		{
			id: 'APP-1',
		},
	);

	expect(keys.get_domain).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledWith(
		'https://company.aha.io/api/v3/features/APP-1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer first-key');
});

it('keeps an allowlisted Aha! reason and drops provider customer details', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				status: 400,
				code: 'fields.nested_collection',
				message: 'A nested record is owned by person@example.test',
				customer: { name: 'Private Project' },
			},
			{ status: 400 },
		),
	);
	const error = await createAhaOperation('features.get')(ctx, {
		id: 'APP-1',
	}).catch((failure: unknown) => failure);

	expect(error).toMatchObject({
		status: 400,
		body: {
			status: 400,
			errors: [
				{
					code: 'fields.nested_collection',
					message:
						'Nested collections may only be selected on the top-level resource',
				},
			],
		},
		message: expect.stringContaining('Nested collections may only be selected'),
	});
	expect(JSON.stringify(error)).not.toMatch(
		/person@example\.test|Private Project/,
	);
});
