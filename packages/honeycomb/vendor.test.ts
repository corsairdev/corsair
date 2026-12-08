import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type {
	HoneycombContext,
	HoneycombKeyBuilderContext,
	HoneycombPluginOptions,
} from './index';
import { createHoneycombOperation, honeycomb } from './index';

const ctx = {
	key: 'configuration-key-fixture',
	options: {},
	$getAccountId: async () => 'test-account',
} as HoneycombContext;
const marker = {
	created_at: '2016-08-13T05:39:42Z',
	updated_at: '2016-08-13T05:39:42Z',
	start_time: 1471040808,
	message: 'backend deploy #123',
	type: 'deploy',
	id: 'd1c84ec0',
};

afterEach(() => jest.restoreAllMocks());

// The environments reference defines page[after] and a next URL in links.
it('reads the next JSON:API page using the documented page[after] cursor', async () => {
	const first = {
		data: [
			{
				type: 'environments',
				id: 'hcxen_01jbr4k2m7n8p9q0r1s2t3v4wx',
				links: {
					self: '/2/teams/my-team/environments/hcxen_01jbr4k2m7n8p9q0r1s2t3v4wx',
				},
				attributes: {
					name: 'Production',
					description: '',
					color: 'blue',
					slug: 'production',
					restricted: false,
					settings: { delete_protected: true },
				},
			},
		],
		links: {
			next: '/2/teams/my-team/environments?page[after]=3025fa645ad1100d&page[size]=10',
		},
	};
	const last = { data: [], links: { next: null } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createHoneycombOperation('environments.list');
	const page = await list(
		{ ...ctx, key: 'test-management-key' },
		{ teamSlug: 'my-team', pageSize: 10 },
	);
	expect(page).toEqual(first);
	if (!page?.links?.next)
		throw new Error('Expected the next Honeycomb page link');
	const pageAfter =
		new URL(page.links.next, 'https://api.honeycomb.io').searchParams.get(
			'page[after]',
		) ?? undefined;
	await expect(
		list(
			{ ...ctx, key: 'test-management-key' },
			{ teamSlug: 'my-team', pageSize: 10, pageAfter },
		),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.honeycomb.io/2/teams/my-team/environments?page%5Bsize%5D=10',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.honeycomb.io/2/teams/my-team/environments?page%5Bafter%5D=3025fa645ad1100d&page%5Bsize%5D=10',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves and classifies the documented Honeycomb authorization error', async () => {
	const body = { error: 'unknown API key - check your credentials' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 401 }));
	const outcome = await createHoneycombOperation('datasets.list')(
		ctx,
		{},
	).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.honeycomb.io/1/datasets',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 401,
		message: 'Honeycomb 401: unknown API key - check your credentials',
		body,
	});
	expect(errorHandlers.AUTH_ERROR.match(outcome as Error)).toBe(true);
});

it('posts the marker body from the Environment API reference', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(marker, { status: 201 }));
	await expect(
		createHoneycombOperation('markers.create')(ctx, {
			datasetSlug: 'backend',
			start_time: 1471040808,
			message: 'backend deploy #123',
			type: 'deploy',
		}),
	).resolves.toEqual(marker);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.honeycomb.io/1/markers/backend',
		expect.objectContaining({
			method: 'POST',
			body: '{"start_time":1471040808,"message":"backend deploy #123","type":"deploy"}',
		}),
	);
});

it('deletes a marker and returns the removed representation', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(marker));
	await expect(
		createHoneycombOperation('markers.delete')(ctx, {
			datasetSlug: 'backend',
			markerId: 'd1c84ec0',
		}),
	).resolves.toEqual(marker);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.honeycomb.io/1/markers/backend/d1c84ec0',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetch.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('sends the management key to the account region using the v2 bearer header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: [], links: { next: null } }));
	const options = {
		region: 'eu',
		configurationKey: 'bound-config-key',
		managementKey: 'key-id:key-secret',
	} as const;
	const keyBuilder = honeycomb<HoneycombPluginOptions>(options).keyBuilder!;
	const key = await keyBuilder(
		{
			tenantId: 'default',
			meteredOperationId: 'environments.list',
		} as HoneycombKeyBuilderContext,
		'endpoint',
	);
	await createHoneycombOperation('environments.list')(
		{ ...ctx, key, options },
		{ teamSlug: 'my-team' },
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.eu1.honeycomb.io/2/teams/my-team/environments',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('Authorization')).toBe('Bearer key-id:key-secret');
	expect(headers.get('Accept')).toBe('application/vnd.api+json');
});

it('decodes a JSON:API response using Honeycomb’s media type', async () => {
	const body = { data: [], links: { next: null } };
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(body, {
			headers: { 'Content-Type': 'application/vnd.api+json' },
		}),
	);
	await expect(
		createHoneycombOperation('environments.list')(
			{ ...ctx, key: 'management-key' },
			{ teamSlug: 'my-team' },
		),
	).resolves.toEqual(body);
});

it('waits until the HTTP-date Retry-After before retrying a 429', async () => {
	jest.useFakeTimers({ now: new Date('2026-12-08T10:00:00Z') });
	try {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: 'Rate Limited' },
					{
						status: 429,
						headers: { 'Retry-After': 'Tue, 08 Dec 2026 10:00:03 GMT' },
					},
				),
			)
			.mockResolvedValueOnce(Response.json([]));
		const call = createHoneycombOperation('datasets.list')(ctx, {});
		await jest.advanceTimersByTimeAsync(2500);
		expect(fetch).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(500);
		await expect(call).resolves.toEqual([]);
		expect(fetch).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

it('sends the event attributes in the raw Honeycomb event JSON body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createHoneycombOperation('events.create')(ctx, {
		datasetSlug: 'backend',
		body: { duration_ms: 170, service_name: 'checkout' },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.honeycomb.io/1/events/backend',
		expect.objectContaining({
			method: 'POST',
			body: '{"duration_ms":170,"service_name":"checkout"}',
		}),
	);
});
