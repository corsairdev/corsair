import { inspect } from 'node:util';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { HYDRADB_BASE_URL, makeHydraDbRequest, segment } from './client';
import { errorHandlers } from './error-handlers';
import { HydraDbApiError, HydraDbTransportError } from './errors';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

const KEY = 'sk-test-abc123';

function lastCall(): [OpenAPIConfig, ApiRequestOptions] {
	const call = mockRequest.mock.calls.at(-1);
	if (!call) throw new Error('request() was never called');
	return call as unknown as [OpenAPIConfig, ApiRequestOptions]; // unknown: test-side cast; mock.calls' tuple is looser than the runtime args.
}

// The request half carries the key in the Authorization header, exactly as
// corsair/http sends it; the client must not copy it onto the thrown error.
function apiErrorWithKey(options: {
	status: number;
	// unknown: each test passes a different provider body shape.
	body: unknown;
	retryAfterMs?: number;
	url?: string;
}): ApiError {
	const request: ApiRequestOptions = {
		method: 'GET',
		url: 'databases',
		headers: { Authorization: `Bearer ${KEY}` },
	};
	return new ApiError(
		request,
		{
			url: options.url ?? `${HYDRADB_BASE_URL}/databases`,
			ok: false,
			status: options.status,
			statusText: 'Error',
			body: options.body,
		},
		'HydraDB request failed',
		{ retryAfter: options.retryAfterMs },
	);
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('makeHydraDbRequest', () => {
	it('authenticates via TOKEN (sent as Authorization: Bearer) and the API-Version header', async () => {
		mockRequest.mockResolvedValue({ success: true, data: {} });

		await makeHydraDbRequest(KEY, { method: 'GET', path: '/databases' });

		const [config, options] = lastCall();
		expect(options).toMatchObject({ includeServerRetryAfter: true });
		// corsair/http renders config.TOKEN as the Authorization: Bearer
		// header (async-core/request.ts getHeaders).
		expect(config.TOKEN).toBe(KEY);
		expect(config.BASE).toBe(HYDRADB_BASE_URL);
		expect(config.TIMEOUT).toBe(60_000);
		expect(config.HEADERS).toMatchObject({
			Accept: 'application/json',
			'API-Version': '2',
		});
	});

	it('passes the query object through unchanged on GET', async () => {
		mockRequest.mockResolvedValue({ success: true, data: {} });
		const query = { database: 'acme_corp', collection: undefined };

		await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: '/databases/stats',
			query,
		});

		const [, options] = lastCall();
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases/stats');
		expect(options.query).toStrictEqual({
			database: 'acme_corp',
			collection: undefined,
		});
	});

	it('passes the query object through unchanged on DELETE too', async () => {
		mockRequest.mockResolvedValue({ success: true, data: {} });

		await makeHydraDbRequest(KEY, {
			method: 'DELETE',
			path: '/databases',
			query: { database: 'acme_corp' },
		});

		const [, options] = lastCall();
		expect(options.method).toBe('DELETE');
		expect(options.query).toStrictEqual({ database: 'acme_corp' });
		expect(options.body).toBeUndefined();
		expect(options.mediaType).toBeUndefined();
	});

	it('sends the multipart form for context.ingest and leaves mediaType unset for the boundary', async () => {
		mockRequest.mockResolvedValue({
			success: true,
			data: { success_count: 1, results: [] },
		});
		const file = new Blob([new Uint8Array([1, 2, 3])], {
			type: 'application/pdf',
		});

		await makeHydraDbRequest(KEY, {
			method: 'POST',
			path: '/context/ingest',
			formData: {
				database: 'acme_corp',
				enrich: 'true',
				upsert: 'false',
				context: JSON.stringify([{ text: 'hello' }]),
				documents: [file],
			},
		});

		const [, options] = lastCall();
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/context/ingest');
		expect(options.formData).toMatchObject({
			database: 'acme_corp',
			enrich: 'true',
			upsert: 'false',
			context: JSON.stringify([{ text: 'hello' }]),
		});
		const documents = options.formData?.documents as Blob[];
		expect(documents).toHaveLength(1);
		const blob = documents[0];
		expect(blob).toBeInstanceOf(Blob);
		expect(blob?.type).toBe('application/pdf');
		// undefined, so fetch sets the multipart boundary itself.
		expect(options.mediaType).toBeUndefined();
		expect(options.body).toBeUndefined();
	});

	it('marks a JSON body as application/json', async () => {
		mockRequest.mockResolvedValue({ success: true, data: {} });

		await makeHydraDbRequest(KEY, {
			method: 'POST',
			path: '/query',
			body: { query: 'roadmap', database: 'acme_corp' },
		});

		const [, options] = lastCall();
		expect(options.body).toEqual({
			query: 'roadmap',
			database: 'acme_corp',
		});
		expect(options.mediaType).toBe('application/json');
	});
});

describe('envelope handling', () => {
	it('returns raw.data when success is true', async () => {
		const data = { databases: ['acme_corp'] };
		mockRequest.mockResolvedValue({ success: true, data });

		await expect(
			makeHydraDbRequest(KEY, { method: 'GET', path: '/databases' }),
		).resolves.toEqual(data);
	});

	it('passes a body without a boolean success through bare', async () => {
		const body = { connectors: [{ connector_id: 'conn_1' }] };
		mockRequest.mockResolvedValue(body);

		await expect(
			makeHydraDbRequest(KEY, { method: 'GET', path: '/connectors' }),
		).resolves.toBe(body);
	});

	it('returns the envelope raw when bare is set, even on success:true', async () => {
		const raw = { success: true, data: { added_fields: ['department'] } };
		mockRequest.mockResolvedValue(raw);

		await expect(
			makeHydraDbRequest(KEY, {
				method: 'PATCH',
				path: '/databases/acme_corp/metadata-schema',
				body: { add_fields: [] },
				bare: true,
			}),
		).resolves.toBe(raw);
	});

	it('throws HydraDbApiError with the envelope code and message when success is false on a 2xx', async () => {
		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 'LIMIT_REACHED', message: `Unexpected credential ${KEY}` },
		});

		const error = await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: '/databases',
			replaySafe: true,
		}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

		expect(error).toBeInstanceOf(HydraDbApiError);
		const hydraError = error as HydraDbApiError;
		expect(hydraError.message).toBe('LIMIT_REACHED');
		expect(hydraError.code).toBe('LIMIT_REACHED');
		// An envelope failure inside a 2xx has no HTTP status; the error is
		// built with 200.
		expect(hydraError.status).toBe(200);
		expect(hydraError.method).toBe('GET');
		expect(hydraError.replaySafe).toBe(true);
		expect(hydraError.body).toEqual({
			success: false,
			error: { code: 'LIMIT_REACHED', message: 'LIMIT_REACHED' },
		});
	});
});

describe('error mapping', () => {
	it('rebuilds an ApiError as a HydraDbApiError with the same status and millisecond retryAfter', async () => {
		mockRequest.mockRejectedValueOnce(
			apiErrorWithKey({
				status: 404,
				retryAfterMs: 5000,
				body: {
					success: false,
					error: {
						code: 'DATABASE_NOT_FOUND',
						message: 'Database does not exist',
					},
				},
			}),
		);

		const error = await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: '/databases',
		}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

		expect(error).toBeInstanceOf(HydraDbApiError);
		expect(error).toBeInstanceOf(ApiError);
		const hydraError = error as HydraDbApiError;
		expect(hydraError.status).toBe(404);
		expect(hydraError.code).toBe('DATABASE_NOT_FOUND');
		expect(hydraError.message).toBe('DATABASE_NOT_FOUND');
		// ApiError keeps Retry-After in milliseconds and so does the rebuild.
		expect(hydraError.retryAfter).toBe(5000);
		expect(hydraError.method).toBe('GET');
		expect(hydraError.replaySafe).toBe(true);
		// The body is only the small envelope error object.
		expect(hydraError.body).toEqual({
			success: false,
			error: { code: 'DATABASE_NOT_FOUND', message: 'DATABASE_NOT_FOUND' },
		});
	});

	it('never leaks the API key through errors: message, inspect, request and body stay clean', async () => {
		const apiError = apiErrorWithKey({
			status: 404,
			body: {
				success: false,
				error: {
					code: 'DATABASE_NOT_FOUND',
					message: `Unexpected credential ${KEY}`,
				},
			},
		});
		// Precondition: the failure the client sees does carry the key.
		expect(apiError.request.headers?.Authorization).toBe(`Bearer ${KEY}`);
		mockRequest.mockRejectedValueOnce(apiError);

		const error = await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: '/databases',
		}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

		expect(error).toBeInstanceOf(HydraDbApiError);
		const hydraError = error as HydraDbApiError;
		// The failed ApiError carried the key in its request headers; the
		// rebuilt error carries nothing but the method and the URL origin.
		expect(hydraError.request).toEqual({
			method: 'GET',
			url: HYDRADB_BASE_URL,
		});
		expect(hydraError.body).toEqual({
			success: false,
			error: { code: 'DATABASE_NOT_FOUND', message: 'DATABASE_NOT_FOUND' },
		});
		expect(hydraError.message).not.toContain(KEY);
		expect(inspect(hydraError)).not.toContain(KEY);
		expect(inspect(hydraError)).toContain('DATABASE_NOT_FOUND');
	});

	it('keeps only the origin of the error URL so caller content stays out', async () => {
		// acl principals are email addresses, and path segments carry context
		// ids; core redacts credential parameter names only, so the plugin
		// keeps nothing but the origin.
		mockRequest.mockRejectedValueOnce(
			apiErrorWithKey({
				status: 400,
				url: `${HYDRADB_BASE_URL}/context/inspect?acl=user%40example.com&database=db`,
				body: {
					success: false,
					error: { code: 'INVALID_INPUT', message: 'Bad request' },
				},
			}),
		);

		const error = await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: '/context/inspect',
		}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

		expect(error).toBeInstanceOf(HydraDbApiError);
		const hydraError = error as HydraDbApiError;
		expect(hydraError.url).toBe(HYDRADB_BASE_URL);
		expect(hydraError.request.url).toBe(HYDRADB_BASE_URL);
		expect(inspect(hydraError)).not.toContain('user@example.com');
		expect(inspect(hydraError)).not.toContain('acl=');
	});

	it('keeps customer ids out of the error URL even when they are path segments', async () => {
		mockRequest.mockRejectedValueOnce(
			apiErrorWithKey({
				status: 404,
				url: `${HYDRADB_BASE_URL}/context/user%40example.com/subgraph`,
				body: {
					success: false,
					error: { code: 'NOT_FOUND', message: `Unexpected credential ${KEY}` },
				},
			}),
		);

		const error = await makeHydraDbRequest(KEY, {
			method: 'GET',
			path: `/context/${segment('user@example.com')}/subgraph`,
		}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

		expect(error).toBeInstanceOf(HydraDbApiError);
		const hydraError = error as HydraDbApiError;
		expect(hydraError.url).toBe(HYDRADB_BASE_URL);
		expect(inspect(hydraError)).not.toContain('user@example.com');
	});

	it.each(['GET', 'POST'] as const)(
		'classifies sanitized transport failures on %s',
		async (method) => {
			const cause = new TypeError('sensitive header value');
			mockRequest.mockRejectedValueOnce(cause);

			const error = await makeHydraDbRequest(KEY, {
				method,
				path: '/databases',
			}).catch((e: unknown) => e); // unknown: the rejection type is untyped at runtime.

			expect(error).toBeInstanceOf(HydraDbTransportError);
			const transportError = error as HydraDbTransportError;
			expect(transportError.message).toBe('HydraDB transport failed');
			expect(transportError.cause).toBeUndefined();
			expect(transportError.method).toBe(method);
			expect(errorHandlers.NETWORK_ERROR.match(transportError)).toBe(
				method === 'GET',
			);
			// Transport failures have no HTTP status at all.
			expect('status' in transportError).toBe(false);
		},
	);
});
