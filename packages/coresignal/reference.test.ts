import { randomBytes } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { coresignal } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-coresignal-key';
const plugin = coresignal({ key });
const { api } = createCorsair({ plugins: [plugin] }).coresignal;

afterEach(() => jest.restoreAllMocks());

function mockWire(
	method: string,
	url: string,
	response: Response,
	body?: Record<string, unknown>,
) {
	return async (input: string | URL | Request, init?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('apikey')).toBe(key);
		if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
		else expect(init?.body).toBeUndefined();
		return response;
	};
}

it('collects the requested company fields with the tenant key', async () => {
	const data = { id: 3771705, company_name: 'Thermo Fisher Scientific' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/enrich?website=thermofisher.com&fields=id&fields=company_name',
				Response.json(data),
			),
		);
	await expect(
		api.companies.enrich({
			website: 'thermofisher.com',
			fields: ['id', 'company_name'],
		}),
	).resolves.toEqual(data);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses the response cursor to fetch another page of company IDs', async () => {
	const query = {
		query_string: { query: '3D printing', default_field: 'description' },
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl?items_per_page=1',
				Response.json([3771705], {
					headers: {
						'x-next-page-after': '"2025-03-03",3771705',
						'x-total-pages': '2',
						'x-total-results': '2',
					},
				}),
				{ query },
			),
		)
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl?items_per_page=1&after=%222025-03-03%22%2C3771705',
				Response.json([6428995], {
					headers: { 'x-total-pages': '2', 'x-total-results': '2' },
				}),
				{ query },
			),
		);
	const page = await api.companies.search({ query, items_per_page: 1 });
	expect(page).toEqual({
		items: [3771705],
		nextCursor: '"2025-03-03",3771705',
		totalPages: 2,
		totalResults: 2,
	});
	await expect(
		api.companies.search({ query, items_per_page: 1, after: page.nextCursor }),
	).resolves.toEqual({
		items: [6428995],
		nextCursor: null,
		totalPages: 2,
		totalResults: 2,
	});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('submits a bounded export and preserves its request ID', async () => {
	const body = {
		es_dsl_query: {
			query: { query_string: { query: 'New York', default_field: 'location' } },
		},
		limit: 3,
	};
	const data = { request_id: '433869ec-0a98-4dcd-9b13-db4df58260f5' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/data_requests/job_multi_source/es_dsl',
				Response.json(data, { status: 201 }),
				body,
			),
		);
	await expect(api.jobs.startByQuery(body)).resolves.toEqual(data);
	await expect(api.jobs.startByQuery({ ...body, limit: 101 })).rejects.toThrow(
		'limit',
	);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('deletes a subscription without sending a JSON body', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'DELETE',
				'https://api.coresignal.com/cdapi/v2/subscriptions/c8e295c0-2f85-473d-8bef-350526e6b30a',
				new Response(null, { status: 204 }),
			),
		);
	await expect(
		api.subscriptions.delete({
			subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
		}),
	).resolves.toEqual({ success: true });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('maps Coresignal’s insufficient-credit response without retrying', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/collect/3771705',
				Response.json({ detail: 'Insufficient credits' }, { status: 402 }),
			),
		);
	const error = await api.companies
		.get({ company_id: 3771705 })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 402,
		message: expect.stringContaining('Insufficient credits'),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('does not retry a rate limit that asks the client to wait an hour', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/collect/3771705',
				Response.json(
					{ message: 'Too many requests', request_id: 'request-rate-limit' },
					{ status: 429, headers: { 'Retry-After': '3600' } },
				),
			),
		);
	await expect(
		api.companies.get({ company_id: 3771705 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 3600000 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses a named tenant’s stored key ahead of the default tenant’s factory key', async () => {
	const ctx = {
		tenantId: 'research',
		keys: { get_api_key: async () => 'mock-research-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'mock-research-key',
	);
});

it.each([
	[
		'company',
		'https://api.coresignal.com/cdapi/v2/data_requests/company_multi_source/ids',
		api.companies.startByIds,
	],
	[
		'employee',
		'https://api.coresignal.com/cdapi/v2/data_requests/employee_multi_source/ids',
		api.employees.startByIds,
	],
	[
		'job',
		'https://api.coresignal.com/cdapi/v2/data_requests/job_multi_source/ids',
		api.jobs.startByIds,
	],
] as const)(
	'uses the official SDK JSON body for a %s ID-list export',
	async (_, url, start) => {
		const requestId = '433869ec-0a98-4dcd-9b13-db4df58260f5';
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(
				mockWire(
					'POST',
					url,
					Response.json(
						{ request_id: requestId },
						{ status: 201, headers: { 'x-credits-remaining': '9973' } },
					),
					{ ids: [1, 222, 3456] },
				),
			);
		await expect(start({ ids: [1, 222, 3456] })).resolves.toEqual({
			request_id: requestId,
			creditsRemaining: 9973,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('returns an empty file list from a pending export', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/data_requests/433869ec-0a98-4dcd-9b13-db4df58260f5/files',
				new Response(null, { status: 202 }),
			),
		);
	await expect(
		api.bulkRequests.listFiles({
			data_request_id: '433869ec-0a98-4dcd-9b13-db4df58260f5',
		}),
	).resolves.toEqual({ data_request_files: [] });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('passes the preview snapshot token through to the next page', async () => {
	const body = {
		query: { match_phrase: { company_name: 'Thermo Fisher Scientific' } },
	};
	const first =
		'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl/preview?page=1&snapshot=true';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				first,
				Response.json([{ id: 3771705 }], {
					headers: {
						'x-snapshot-token': 'k4jWm1A',
						'x-credits-remaining': '9973',
					},
				}),
				body,
			),
		)
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl/preview?page=2&snapshot_token=k4jWm1A',
				Response.json([{ id: 6428995 }]),
				body,
			),
		);
	const page = await api.companies.preview({
		...body,
		page: 1,
		snapshot: true,
	});
	expect(page.snapshotToken).toBe('k4jWm1A');
	expect(page.creditsRemaining).toBe(9973);
	await expect(
		api.companies.preview({
			...body,
			page: 2,
			snapshot_token: page.snapshotToken,
		}),
	).resolves.toMatchObject({ items: [{ id: 6428995 }] });
	expect(mock).toHaveBeenCalledTimes(2);
});

it('preserves the FastAPI validation reason without echoing inputs', async () => {
	const query = {
		query_string: { query: '3D printing', default_field: 'description' },
	};
	const detail = [
		{
			loc: ['body', 'query', 'query_string'],
			msg: 'Invalid expression in query: 3D printing',
			type: 'value_error',
			input: query,
			ctx: { value: '3D printing' },
		},
	];
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl?items_per_page=1',
				Response.json({ detail }, { status: 422 }),
				{ query },
			),
		);
	await expect(
		api.companies.search({ query, items_per_page: 1 }),
	).rejects.toMatchObject({
		status: 422,
		body: {
			detail: [
				{
					loc: ['body', 'query', 'query_string'],
					msg: 'Invalid expression in query: [REDACTED]',
					type: 'value_error',
				},
			],
		},
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it(
	'does not retry over the reasoning endpoint’s hourly quota',
	async () => {
		const body = {
			prompt: 'Find software engineers in New York with Kubernetes experience.',
			return_data: true,
			session_id: '2bf83608-98f4-400b-8724-ec96c5b4141b',
		};
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(
				mockWire(
					'POST',
					'https://api.coresignal.com/asapi/v1/reasoning',
					Response.json(
						{ message: 'Too many requests', request_id: 'request-rate-limit' },
						{ status: 429 },
					),
					body,
				),
			);
		await expect(
			api.agenticSearch.searchWithClarification(body),
		).rejects.toMatchObject({ status: 429 });
		expect(mock).toHaveBeenCalledTimes(1);
	},
	process.env.CI ? 10_000 : 1000,
);

it('retains the documented json/ file prefix in export downloads', async () => {
	const file =
		'json/part-00000-2c3d41c2-99c2-43ff-a39c-7ad7h63h7cd9-h000.json.gz';
	const bytes = gzipSync(Buffer.from('[]'));
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		mockWire(
			'GET',
			'https://api.coresignal.com/cdapi/v2/data_requests/433869ec-0a98-4dcd-9b13-db4df58260f5/files/json/part-00000-2c3d41c2-99c2-43ff-a39c-7ad7h63h7cd9-h000.json.gz',
			new Response(new Uint8Array(bytes), {
				headers: { 'Content-Type': 'application/gzip' },
			}),
		),
	);
	await expect(
		api.bulkRequests.download({
			data_request_id: '433869ec-0a98-4dcd-9b13-db4df58260f5',
			file_name: file,
		}),
	).resolves.toMatchObject({
		contentType: 'application/gzip',
		contentBase64: bytes.toString('base64'),
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('decodes the documented semantic results and metadata alongside the cursor', async () => {
	const data = {
		metadata: {
			threshold: 0.9,
			synonyms_injected: [
				{
					field: 'active_experience_title',
					original: 'Software Engineer',
					synonym: 'Senior Software Engineer',
					score: 0.97,
					boosted: true,
				},
				{
					field: 'active_experience_title',
					original: 'Software Engineer',
					synonym: 'Software Developer',
					score: 0.96,
					boosted: false,
				},
			],
		},
		results: [10000, 10001, 10002],
	};
	const query = {
		match_phrase: { active_experience_title: 'Software Engineer' },
	};
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		mockWire(
			'POST',
			'https://api.coresignal.com/cdapi/v2/employee_multi_source/semantic_search/es_dsl?items_per_page=1000&threshold=0.9&boost=0.1',
			Response.json(data, {
				headers: { 'x-next-page-after': '2025-06-01,10002' },
			}),
			{ query },
		),
	);
	await expect(
		api.employees.searchSemantically({ query, threshold: 0.9 }),
	).resolves.toMatchObject({
		items: data.results,
		metadata: data.metadata,
		nextCursor: '2025-06-01,10002',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('returns a landed bulk start with an invalid request ID as its raw answer', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/data_requests/company_multi_source/ids',
				Response.json({ request_id: 'not-a-uuid' }, { status: 201 }),
				{ ids: [1] },
			),
		);
	// Credits are already deducted: a throw would invite a second billed job (Y90).
	await expect(api.companies.startByIds({ ids: [1] })).resolves.toEqual({
		status: 201,
		raw: { request_id: 'not-a-uuid' },
	});
});

it.each([
	['an HTML page', '<html><body>Accepted</body></html>'],
	['an empty body', ''],
])(
	'returns a landed bulk start that answered with %s',
	async (_label, body) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(body, { status: 201 }));
		await expect(
			api.employees.startByIds({ ids: [1] } as never),
		).resolves.toEqual({
			status: 201,
			raw: body,
		});
	},
);

it('masks the destination in a landed subscription answer of another shape', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				id: 42,
				webhook_url: 'https://hooks.example.com/private?token=abc',
			},
			{ status: 201 },
		),
	);
	const result = await api.subscriptions.renew({
		subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
	} as never);
	expect(JSON.stringify(result)).not.toContain('hooks.example.com');
	expect(result).toMatchObject({ status: 201 });
});

it('returns no text of a landed subscription answer that is not JSON', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"webhook_url":"https:\\/\\/hooks.example\\/private?token=abc"',
				{ status: 201 },
			),
		);
	await expect(
		api.subscriptions.renew({
			subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
		} as never),
	).resolves.toEqual({ status: 201, raw: '[REDACTED]' });
});

it('does not send an empty second company selector', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'));
	await expect(
		api.companies.enrich({ website: 'thermofisher.com', social_url: '' }),
	).rejects.toThrow('social_url');
	expect(mock).not.toHaveBeenCalled();
});

it('returns a larger gzip inline to a standalone client', async () => {
	const bytes = gzipSync(randomBytes(710_000));
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/data_requests/433869ec-0a98-4dcd-9b13-db4df58260f5/files/json/123.json.gz',
				new Response(new Uint8Array(bytes)),
			),
		);
	await expect(
		api.bulkRequests.download({
			data_request_id: '433869ec-0a98-4dcd-9b13-db4df58260f5',
			file_name: 'json/123.json.gz',
		}),
	).resolves.toMatchObject({
		byteLength: bytes.length,
		contentBase64: bytes.toString('base64'),
	});
});

it.each([{}, { results: null }])(
	'refuses a malformed semantic search answer: a search is a read (%j)',
	async (body) => {
		const query = {
			match_phrase: { active_experience_title: 'Software Engineer' },
		};
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('Unexpected fetch in a build-only test'))
			.mockResolvedValueOnce(Response.json(body));
		await expect(
			api.employees.searchSemantically({ query, threshold: 0.9 }),
		).rejects.toThrow(
			'Invalid Coresignal semantic search response: expected results array',
		);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('returns attempt details without the private destination URL', async () => {
	const row = {
		id: 'attempt-1',
		webhook_id: 'webhook-42',
		subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
		attempt: 2,
		company_id: 42,
		change_type: 'update',
		changed_fields: ['name'],
		sent_at: '2026-12-09T20:00:00Z',
		result: 'timeout',
		http_status: 504,
		successful: false,
		duration_ms: 8000,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'))
		.mockResolvedValueOnce(
			Response.json({
				data: [{ ...row, url: 'https://hooks.example.test/private' }],
				next_cursor: null,
				has_more: false,
			}),
		);
	await expect(
		api.subscriptions.listAttempts({ successful: false }),
	).resolves.toEqual({ data: [row], next_cursor: null, has_more: false });
});

it('surfaces the Coresignal gateway message and request ID', async () => {
	const body = { message: 'Unauthorized', request_id: 'request-auth' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 401 }));
	await expect(api.subscriptions.list({})).rejects.toMatchObject({
		status: 401,
		message: 'Coresignal HTTP 401: Unauthorized',
		body,
	});
});

it('denies a second fetch when only one response was queued', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(fetch('https://example.test')).resolves.toHaveProperty(
		'status',
		200,
	);
	await expect(fetch('https://example.test')).rejects.toThrow(
		'Unmocked vendor fetch',
	);
});

it('strips webhook destinations from every subscription response shape', async () => {
	const subscription_id = 'c8e295c0-2f85-473d-8bef-350526e6b30a';
	const body = { id: subscription_id, status: 'active' };
	const vendor = {
		...body,
		webhook_url: 'https://hooks.example.test/private',
		url: 'https://example.test/secret',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(vendor))
		.mockResolvedValueOnce(Response.json([vendor]))
		.mockResolvedValueOnce(Response.json(vendor))
		.mockResolvedValueOnce(Response.json(vendor));
	await expect(api.subscriptions.get({ subscription_id })).resolves.toEqual(
		body,
	);
	await expect(api.subscriptions.list({})).resolves.toEqual({
		items: [body],
		totalSubscriptions: null,
	});
	await expect(api.subscriptions.renew({ subscription_id })).resolves.toEqual(
		body,
	);
	await expect(
		api.subscriptions.update({ subscription_id, add: [123] }),
	).resolves.toEqual(body);
});

it.each([429, 503])(
	'retries HTTP %i with Retry-After on a read',
	async (status) => {
		const body = { id: 3771705 };
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Try again', request_id: 'request-retry' },
					{
						status,
						headers: { 'Retry-After': status === 429 ? '1' : '0' },
					},
				),
			)
			.mockResolvedValueOnce(Response.json(body));
		await expect(api.companies.get({ company_id: 3771705 })).resolves.toEqual(
			body,
		);
		expect(mock).toHaveBeenCalledTimes(2);
	},
	10_000,
);

it('does not retry HTTP 503 for a billed job start', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{ message: 'Unavailable', request_id: 'request-capped' },
			{
				status: 503,
				headers: { 'Retry-After': '0' },
			},
		),
	);
	await expect(api.jobs.startByIds({ ids: [123] })).rejects.toMatchObject({
		status: 503,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects an unknown JSON field with the allowed keys and without echoing the caller key', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.subscriptions.update({
			subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
			bogus: true,
		} as never),
	).rejects.toThrow('this operation takes subscription_id, add, remove');
	expect(mock).not.toHaveBeenCalled();
});

it('retains DSL field names and paths in vendor validation errors', async () => {
	const query = {
		query_string: {
			query: 'Synthetic expression',
			default_field: 'description',
		},
		nested: {
			path: 'experience',
			query: { exists: { field: 'experience.title' } },
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message:
					'The default_field [description] is invalid under path [experience].',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.companies.search({ query, items_per_page: 1 }),
	).rejects.toThrow(
		'The default_field [description] is invalid under path [experience].',
	);
});

it('preserves country codes and common words in filter errors without exposing company names', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message:
					'Let us know if US is not in range for The Sample Company. The filter expects an ISO2 code.',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.companies.searchByFilters({
			hq_country_iso2: ['us', 'IN'],
			name: 'The Sample Company',
			items_per_page: 1,
		}),
	).rejects.toThrow(
		'Let us know if US is not in range for [REDACTED]. The filter expects an ISO2 code.',
	);
});

it('keeps country and industry classifications while masking a title in a vendor error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message:
					'location_country United States is unsupported for Sales titles. industry Software Development is invalid.',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.employees.searchByFilters({
			location_country: 'United States',
			active_experience_title: 'Sales',
			active_experience_company_industry: 'Software Development',
		} as never),
	).rejects.toMatchObject({
		message:
			'Coresignal HTTP 400: location_country United States is unsupported for [REDACTED] titles. industry Software Development is invalid.',
	});
});

it('lists accepted fields for a nested bulk query typo', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.companies.startByQuery({
			es_dsl_query: { query: { match_all: {} }, bogus: true },
		} as never),
	).rejects.toThrow(
		'es_dsl_query: 1 unknown field; es_dsl_query takes query, sort',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it.each([
	[
		'an identifier',
		() => api.subscriptions.listAttempts({ webhook_id: ' ' } as never),
	],
	[
		'a person name',
		() => api.employees.searchByFilters({ full_name: ' ' } as never),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Invalid value: "" (empty) - add a value, then retry.' },
					{ status: 400 },
				),
			);
		await expect(call()).rejects.toMatchObject({
			message:
				'Coresignal HTTP 400: Invalid value: "" (empty) - add a value, then retry.',
		});
	},
);
