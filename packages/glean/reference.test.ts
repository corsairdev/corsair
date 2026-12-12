import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';
import { glean } from './index';

const token = 'glean-jest-bearer';
function useApi() {
	return createCorsair({
		plugins: [glean({ serverUrl: 'https://acme-be.glean.com', key: token })],
	}).glean.api;
}
function json(
	value: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

it('passes the search response next_cursor back to the same search route', async () => {
	const first = {
		results: [],
		has_more: true,
		next_cursor: 'cursor_page_two',
		request_id: 'req_7f8a9b0c1d2e',
		warnings: [],
	};
	const second = {
		results: [],
		has_more: false,
		next_cursor: null,
		request_id: 'req_page_two',
		warnings: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(second));
	const api = useApi();
	const result = await api.documents.search({
		query: 'quarterly planning 2026',
		page_size: 10,
	});
	expect(result).toEqual(first);
	if (!('next_cursor' in result) || typeof result.next_cursor !== 'string')
		throw new Error('Missing next_cursor');
	await expect(
		api.documents.search({
			query: 'quarterly planning 2026',
			page_size: 10,
			cursor: result.next_cursor,
		}),
	).resolves.toEqual(second);
	expect(
		wire.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			JSON.parse(String(init?.body)),
		]),
	).toEqual([
		[
			'https://acme-be.glean.com/api/search',
			'POST',
			{ query: 'quarterly planning 2026', page_size: 10 },
		],
		[
			'https://acme-be.glean.com/api/search',
			'POST',
			{
				query: 'quarterly planning 2026',
				page_size: 10,
				cursor: 'cursor_page_two',
			},
		],
	]);
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe(`Bearer ${token}`);
});

it('uploads a skill manifest as the documented file part for validation', async () => {
	const manifest =
		'---\nname: expense-report\ndescription: Prepare an expense report\n---\nUse the expense policy.\n';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json({
			metadata: {
				display_name: 'expense-report',
				description: 'Prepare an expense report',
			},
			files: [
				{
					path: 'SKILL.md',
					is_manifest: true,
					size_bytes: Buffer.byteLength(manifest),
				},
			],
			warnings: [],
			request_id: 'req_7f8a9b0c1d2e',
		}),
	);
	const result = await useApi().skills.validate({
		file: {
			base64: Buffer.from(manifest).toString('base64'),
			filename: 'SKILL.md',
			contentType: 'text/markdown',
		},
	});
	expect(result).toMatchObject({
		metadata: { display_name: 'expense-report' },
	});
	const [url, args] = wire.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://acme-be.glean.com/api/skills/validation');
	expect(args?.method).toBe('POST');
	expect(args?.body).toBeInstanceOf(FormData);
	const file = (args?.body as FormData).get('file');
	expect(file).toBeInstanceOf(File);
	expect(await (file as File).text()).toBe(manifest);
});

it('deletes the draft by path and reports success on 204', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		useApi().agents.delete({ agent_id: '3e58ccf6251242119d17907d69dfee55' }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(String(wire.mock.calls[0]?.[0])).toBe(
		'https://acme-be.glean.com/api/agents/3e58ccf6251242119d17907d69dfee55',
	);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it.each(['', ' ', '-'])(
	'keeps Glean ProblemDetail text when an empty or punctuation-only value was sent (%j)',
	async (input) => {
		const url = 'https://developers.glean.com/errors/invalid-cursor';
		const detail =
			'The provided cursor has expired. Start a new search to get a fresh cursor.';
		const response = {
			type: url,
			title: 'Invalid Pagination Cursor',
			status: 400,
			detail,
			code: 'INVALID_CURSOR',
			documentation_url: url,
			request_id: 'req_7f8a9b0c1d2e',
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json(response, 400, { 'content-type': 'application/problem+json' }),
			);
		const result = await useApi()
			.documents.search({ query: 'quarterly planning 2026', cursor: input })
			.catch((error: unknown) => error);
		expect(result).toBeInstanceOf(ApiError);
		expect((result as ApiError).message).toContain(detail);
		expect((result as ApiError).message).toContain('INVALID_CURSOR');
		const context = new ApiError(
			{ url: '/api/search', method: 'POST', body: { authorization: input } },
			{
				url: 'https://acme-be.glean.com/api/search',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: response,
			},
			'ProblemDetail',
		);
		expect(
			withoutRequestData(context, token, 'https://acme-be.glean.com').message,
		).toBe((result as ApiError).message);
	},
);

it('sends the documented JSON filter array as a single query parameter', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json({
			limits: [],
			has_more: false,
			next_cursor: null,
			request_id: 'req_7f8a9b0c1d2e',
		}),
	);
	await useApi().adminUsageLimits.list({
		filters: [
			{ field: 'client_id', values: ['glean'] },
			{
				field: 'target_type',
				values: ['ORGANIZATION', 'USER'],
				operator: 'EQUALS',
			},
		],
	});
	const [request, init] = wire.mock.calls[0] ?? [];
	const url = new URL(String(request));
	expect(url.origin + url.pathname).toBe(
		'https://acme-be.glean.com/api/admin/usage/limits',
	);
	expect(init?.method).toBe('GET');
	const filters = url.searchParams.getAll('filters');
	expect(filters).toHaveLength(1);
	expect(JSON.parse(filters[0] ?? 'null')).toEqual([
		{ field: 'client_id', values: ['glean'] },
		{
			field: 'target_type',
			values: ['ORGANIZATION', 'USER'],
			operator: 'EQUALS',
		},
	]);
});

it('keeps a successful write status while masking an unexpected body', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			[
				{
					signing_secret: 'mock-webhook-secret',
					url: 'https://example.com/hook?token=mock-webhook-secret',
				},
			],
			201,
		),
	);
	await expect(
		useApi().agents.create({
			name: 'HR Policy Agent',
			instructions: 'Answer employee questions about HR policies and benefits.',
		}),
	).resolves.toEqual({
		success: true,
		status: 201,
		body: [{ url: '[REDACTED]' }],
	});
});

it('does not fetch when the limit target has an unexpected nested key', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const target = {
		type: 'ORGANIZATION' as const,
		client_id: 'glean',
		typoo: true,
	};
	await expect(
		useApi().adminUsageLimits.reset({
			target,
			period: { type: 'RECURRING_CALENDAR_MONTH' },
		}),
	).rejects.toThrow(/target:.*unknown field/);
	expect(wire).not.toHaveBeenCalled();
});

it('returns the retry delay without sleeping through a long rate limit', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				type: 'https://developers.glean.com/errors/rate-limited',
				title: 'Too Many Requests',
				status: 429,
				detail: 'Request rate limit exceeded.',
				code: 'RATE_LIMITED',
				request_id: 'req_7f8a9b0c1d2e',
			},
			429,
			{ 'Retry-After': '180' },
		),
	);
	const start = Date.now();
	await expect(
		useApi().documents.search({ query: 'quarterly planning 2026' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 180_000 });
	expect(wire).toHaveBeenCalledTimes(1);
	expect(Date.now() - start).toBeLessThan(process.env.CI ? 10_000 : 2_000);
});
