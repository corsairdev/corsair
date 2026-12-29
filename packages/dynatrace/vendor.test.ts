import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type {
	DynatraceContext,
	DynatraceKeyBuilderContext,
	DynatracePluginOptions,
} from './index';
import { createDynatraceOperation, dynatrace } from './index';

const ctx = {
	key: 'dynatrace-test-token',
	options: { instanceUrl: 'https://ab12345.live.dynatrace.com' },
	$getAccountId: async () => 'test-account',
} as DynatraceContext;

afterEach(() => jest.restoreAllMocks());

// Dynatrace Environment API v2 problems list reference.
it('follows the documented nextPageKey without sending first-page filters again', async () => {
	const first = {
		nextPageKey: 'AQAAABQBAAAABQ==',
		pageSize: 1,
		problems: [
			{ problemId: '8300055566410775116_1693057854000V2', status: 'CLOSED' },
		],
		totalCount: 1,
	};
	const last = { nextPageKey: null, pageSize: 1, problems: [], totalCount: 1 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createDynatraceOperation('problems.list');
	const page = await list(ctx, { pageSize: 1, from: 'now-2h' });
	expect(page).toEqual(first);
	await expect(
		list(ctx, { nextPageKey: page?.nextPageKey ?? undefined }),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://ab12345.live.dynatrace.com/api/v2/problems?pageSize=1&from=now-2h',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://ab12345.live.dynatrace.com/api/v2/problems?nextPageKey=AQAAABQBAAAABQ%3D%3D',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the reason from a Dynatrace ErrorEnvelope and classifies the status', async () => {
	const body = {
		error: {
			code: 400,
			constraintViolations: [
				{
					parameterLocation: 'QUERY',
					path: 'from',
					message: 'Invalid time range',
				},
			],
			message: 'Invalid time range',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 400 }));
	const result = await createDynatraceOperation('problems.list')(ctx, {
		from: 'invalid',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/problems?from=invalid',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 400,
		message: 'Dynatrace 400: Invalid time range',
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(result as Error)).toBe(true);
});

// The comment reference documents a JSON message and context and a bodyless 201.
it('posts the comment message and context', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 201 }));
	await expect(
		createDynatraceOperation('problems.comments.create')(ctx, {
			problemId: '8300055566410775116_1693057854000V2',
			message: 'Investigating elevated response times.',
			context: 'Incident triage',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/problems/8300055566410775116_1693057854000V2/comments',
		expect.objectContaining({
			method: 'POST',
			body: '{"context":"Incident triage","message":"Investigating elevated response times."}',
		}),
	);
});

it('deletes one comment and accepts the documented HTTP 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createDynatraceOperation('problems.comments.delete')(ctx, {
			problemId: '8300055566410775116_1693057854000V2',
			commentId: 'c-123',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/problems/8300055566410775116_1693057854000V2/comments/c-123',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('combines a stored ActiveGate environment and scoped token on the wire', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			nextPageKey: null,
			pageSize: 1,
			problems: [],
			totalCount: 0,
		}),
	);
	const keys = {
		get_api_key: async () => 'bound-test-token',
		get_instance_url: jest
			.fn()
			.mockResolvedValueOnce('https://activegate.example.com:9999/e/ab12345')
			.mockResolvedValue('https://other.example.com/e/ab12345'),
	};
	const keyBuilder = dynatrace<DynatracePluginOptions>().keyBuilder!;
	const keyContext = {
		keys,
		tenantId: 'test',
	} as unknown as DynatraceKeyBuilderContext;
	const key = await keyBuilder(keyContext, 'endpoint');
	await createDynatraceOperation('problems.list')(
		{ ...ctx, ...keyContext, key, options: {} } as DynatraceContext,
		{ pageSize: 1 },
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://activegate.example.com:9999/e/ab12345/api/v2/problems?pageSize=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Api-Token bound-test-token');
	expect(keys.get_instance_url).toHaveBeenCalledTimes(1);
});

it('requires a fixed destination for the operator’s option key', async () => {
	const plugin = dynatrace<DynatracePluginOptions>({
		key: 'operator-fixture-token',
	});
	await expect(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				keys: {
					get_instance_url: async () => 'https://tenant.example.com/e/ab12345',
				},
			} as DynatraceKeyBuilderContext,
			'endpoint',
		),
	).rejects.toMatchObject({
		message: expect.stringContaining('Set instanceUrl'),
	});
});

it('preserves empty sample values and rolled-up dimensions in a metric series', async () => {
	const payload = {
		totalCount: 1,
		result: [
			{
				metricId: 'builtin:host.cpu.usage',
				data: [
					{
						dimensions: ['HOST-FIXTURE', null],
						timestamps: [1700000000000, 1700000060000],
						values: [4.5, null],
					},
				],
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(payload));
	await expect(
		createDynatraceOperation('metrics.query')(ctx, {
			metricSelector: 'builtin:host.cpu.usage',
		}),
	).resolves.toEqual(payload);
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/metrics/query?metricSelector=builtin%3Ahost.cpu.usage',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('sends a documented message-style log record as JSON', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createDynatraceOperation('logs.ingest')(ctx, {
			body: [{ message: 'Checkout worker started', service: 'checkout' }],
		}),
	).resolves.toMatchObject({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/logs/ingest',
		expect.objectContaining({
			method: 'POST',
			body: '[{"message":"Checkout worker started","service":"checkout"}]',
		}),
	);
});

it('preserves explicit null in tag creation', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ matchedEntitiesCount: 1 }));
	await createDynatraceOperation('tags.create')(ctx, {
		entitySelector: 'type(HOST)',
		tags: [{ key: 'production', value: null }],
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://ab12345.live.dynatrace.com/api/v2/tags?entitySelector=type(HOST)',
		expect.objectContaining({
			method: 'POST',
			body: '{"tags":[{"key":"production","value":null}]}',
		}),
	);
});

it('rejects a JSON payload on a bodyless comment deletion', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ error: 'Deletion failed' }));
	await expect(
		createDynatraceOperation('problems.comments.delete')(ctx, {
			problemId: '8300055566410775116_1693057854000V2',
			commentId: 'c-123',
		}),
	).rejects.toThrow(/unexpected response body/);
});
