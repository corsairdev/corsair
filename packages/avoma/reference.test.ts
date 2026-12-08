import { ApiError } from 'corsair/http';
import {
	createAvomaOperation,
	getAvomaInputSchema,
	getAvomaOutputSchema,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import type {
	AvomaContext,
	AvomaKeyBuilderContext,
	AvomaPluginOptions,
} from './index';
import { avoma } from './index';

const uuid = '8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d';
const ctx = {
	key: 'fixture-client:fixture-secret',
	options: { key: 'wrong-key' },
	$getAccountId: async () => 'fixture',
} as AvomaContext;

function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'content-type': 'application/json' },
	});
}

function expectRequest(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		'Bearer fixture-client:fixture-secret',
	);
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}

afterEach(() => jest.restoreAllMocks());

it('follows the documented page number in Avoma’s next meeting link', async () => {
	const next = 'https://api.avoma.com/v1/meetings/?page=2';
	const first = {
		count: 2,
		next,
		previous: null,
		results: [{ uuid, subject: 'Customer kickoff' }],
	};
	const last = {
		count: 2,
		next: null,
		previous: 'https://api.avoma.com/v1/meetings/?page=1',
		results: [],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createAvomaOperation('meetings.list');
	const input = {
		page_size: 1,
		from_date: '2026-12-01T00:00:00Z',
		to_date: '2026-12-02T00:00:00Z',
	};
	const found = await list(ctx, input);
	expect(found).toEqual(first);
	const page = Number(new URL(found.next ?? '').searchParams.get('page'));
	await expect(list(ctx, { ...input, page })).resolves.toEqual(last);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.avoma.com/v1/meetings/?page_size=1&from_date=2026-12-01T00%3A00%3A00Z&to_date=2026-12-02T00%3A00%3A00Z',
	);
	expectRequest(
		fetch,
		1,
		'GET',
		'https://api.avoma.com/v1/meetings/?page_size=1&from_date=2026-12-01T00%3A00%3A00Z&to_date=2026-12-02T00%3A00%3A00Z&page=2',
	);
});

it('uses the resolved scoped key as a Bearer credential', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, []));
	await expect(
		createAvomaOperation('meetingTypes.list')(ctx, {}),
	).resolves.toEqual([]);
	expectRequest(fetch, 0, 'GET', 'https://api.avoma.com/v1/meeting_type/');
});

it('maps Avoma’s documented not-found error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(404, { detail: 'Not Found' }));
	const error = await createAvomaOperation('meetingTypes.get')(ctx, {
		uuid,
	}).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({ status: 404, message: 'Avoma 404: Not Found' });
	expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.avoma.com/v1/meeting_type/8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d/',
	);
});

it('creates a meeting type with the documented request body', async () => {
	const body = {
		label: 'Customer kickoff',
		description: 'Planning calls with customers',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, { ...body, uuid }));
	await expect(
		createAvomaOperation('meetingTypes.create')(ctx, body),
	).resolves.toEqual({ ...body, uuid });
	expectRequest(
		fetch,
		0,
		'POST',
		'https://api.avoma.com/v1/meeting_type/',
		body,
	);
});

it('deletes a meeting type and accepts the documented 204 response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(204));
	await expect(
		createAvomaOperation('meetingTypes.delete')(ctx, { uuid }),
	).resolves.toEqual({ success: true });
	expectRequest(
		fetch,
		0,
		'DELETE',
		'https://api.avoma.com/v1/meeting_type/8a0f3a52-4b8e-4c8e-9a53-1f7c2a3b4c5d/',
	);
});

it('requires a meeting or both dates for snippets and transcriptions', () => {
	for (const operation of ['snippets.list', 'transcriptions.list'] as const) {
		const schema = getAvomaInputSchema(operation);
		expect(schema.safeParse({}).success).toBe(false);
		expect(
			schema.safeParse({ from_date: '2026-12-01T00:00:00Z' }).success,
		).toBe(false);
		expect(schema.safeParse({ meeting_uuid: uuid }).success).toBe(true);
		expect(
			schema.safeParse({
				from_date: '2026-12-01T00:00:00Z',
				to_date: '2026-12-02T00:00:00Z',
			}).success,
		).toBe(true);
	}
});

it('validates CRM associations as objects', () => {
	const input = { external_id: 'call_3001' };
	const schema = getAvomaInputSchema('calls.update');
	expect(schema.safeParse({ ...input, crm_association: [42] }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({
			...input,
			crm_association: [{ crm_obj_id: '3001', crm_obj_type: 'contact' }],
		}).success,
	).toBe(true);
});

it('accepts numeric engagement metrics and metric objects', () => {
	const schema = getAvomaOutputSchema('engagement.getSummary');
	expect(
		schema.parse({ conversations_listened: 170, snippets_listened: 18 }),
	).toEqual({ conversations_listened: 170, snippets_listened: 18 });
	expect(schema.parse({ conversations_listened: { value: 170 } })).toEqual({
		conversations_listened: { value: 170 },
	});
});

it('rejects a malformed notes page instead of treating it as a detail response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, { results: [42] }));
	await expect(
		createAvomaOperation('notes.list')(ctx, {
			from_date: '2026-12-01T00:00:00Z',
			to_date: '2026-12-02T00:00:00Z',
		}),
	).rejects.toThrow(/did not match its documented schema/);
});

it('preserves the retry delay from an HTTP date', async () => {
	jest.useFakeTimers({ now: new Date('2026-12-08T00:00:00Z') });
	try {
		const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({ detail: 'Too many requests', code: 'throttled' }),
					{
						status: 429,
						headers: {
							'retry-after': new Date(Date.now() + 5000).toUTCString(),
						},
					},
				),
		);
		const check = expect(
			createAvomaOperation('meetingTypes.list')(ctx, {}),
		).rejects.toMatchObject({
			status: 429,
			retryAfter: 5000,
			message: 'Avoma 429 [throttled]: Too many requests',
		});
		await jest.advanceTimersByTimeAsync(4999);
		expect(fetch).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(10001);
		await check;
		expect(fetch).toHaveBeenCalledTimes(4);
	} finally {
		jest.useRealTimers();
	}
});

it('uses the stored signing secret and API key for a named tenant', async () => {
	const plugin = avoma<AvomaPluginOptions>({
		webhookSecret: 'default-signature',
		key: 'default-key',
	});
	const keyBuilder = plugin.keyBuilder;
	expect(keyBuilder).toBeDefined();
	const tenant = {
		tenantId: 'acme',
		options: plugin.options,
		authType: 'api_key',
		keys: {
			get_api_key: async () => 'acme-api-key',
			get_webhook_signature: async () => 'acme-signature',
		},
	} as AvomaKeyBuilderContext;
	await expect(keyBuilder?.(tenant, 'webhook')).resolves.toBe('acme-signature');
	await expect(keyBuilder?.(tenant, 'endpoint')).resolves.toBe('acme-api-key');
	await expect(
		keyBuilder?.({ ...tenant, tenantId: 'default' }, 'webhook'),
	).resolves.toBe('default-signature');
});

it('accepts the documented empty notes response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply(204));
	await expect(
		createAvomaOperation('notes.list')(ctx, {
			from_date: '2026-12-01T00:00:00Z',
			to_date: '2026-12-02T00:00:00Z',
		}),
	).resolves.toEqual({ success: true });
});

it('rejects a snippet window over 180 days and a partial date pair', () => {
	const schema = getAvomaInputSchema('snippets.list');
	expect(
		schema.safeParse({ meeting_uuid: uuid, from_date: '2026-12-01T00:00:00Z' })
			.success,
	).toBe(false);
	expect(
		schema.safeParse({
			from_date: '2026-01-01T00:00:00Z',
			to_date: '2026-12-02T00:00:00Z',
		}).success,
	).toBe(false);
});

it('surfaces a 429 without scheduling an oversized retry', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('{"detail":"Too many requests"}', {
			status: 429,
			headers: { 'retry-after': '2678400' },
		}),
	);
	await expect(
		createAvomaOperation('meetingTypes.list')(ctx, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 2678400000 });
	expect(fetch).toHaveBeenCalledTimes(1);
});
