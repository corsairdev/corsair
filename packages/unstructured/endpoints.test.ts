// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operations } from './endpoints';
import { unstructured, unstructuredEndpointSchemas } from './index';

const key = 'fixture-key';
const plugin = unstructured({ key });
const {
	unstructured: { api },
} = createCorsair({ plugins: [plugin] });
const base = 'https://transform.unstructured.io/api/v2/';
const wire = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected request');
	});
afterEach(() => jest.restoreAllMocks());
type Case = {
	id: keyof typeof operations;
	call: () => Promise<unknown>;
	path: string;
	method: string;
	response: unknown;
	expected?: unknown;
	risk: string;
	body?: object;
	status?: number;
	binary?: boolean;
	form?: boolean;
};
// Includes published response examples from the provider reference.
const cases: Case[] = [
	{
		id: 'jobs.list',
		call: () =>
			api.jobs.list({
				limit: 3,
				cursor: 'page+/=',
				operation: 'parse',
				status: 'completed',
			}),
		response: {
			jobs: [
				{
					id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
					operation: 'parse',
					status: 'completed',
					created_at: '2026-09-02T18:34:26Z',
					updated_at: '2026-09-02T18:36:10Z',
					completed_at: '2026-09-02T18:36:10Z',
					result_state: 'available',
					result_expires_at: null,
					page_count: 12,
					user_id: null,
					file_id: 'invoice-9eb6c914.pdf',
					source: {
						file_id: 'invoice-9eb6c914.pdf',
						filename: 'invoice.pdf',
						mimetype: 'application/pdf',
						expires_at: '2026-09-18T18:34:26Z',
					},
					request_source: 'transform-api',
				},
				{
					id: '1af09d62-7c28-4d16-b254-7efaa17f3f41',
					operation: 'extract',
					status: 'processing',
					created_at: '2026-09-02T18:30:00Z',
					updated_at: '2026-09-02T18:31:12Z',
					completed_at: null,
					result_state: 'not_ready',
					result_expires_at: null,
					parse_id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
					page_count: 12,
					user_id: null,
					file_id: 'invoice-1af09d62.pdf',
					source: {
						file_id: 'invoice-1af09d62.pdf',
						filename: 'invoice.pdf',
						mimetype: 'application/pdf',
						expires_at: '2026-09-18T18:34:26Z',
					},
					request_source: null,
				},
			],
			next_cursor:
				'eyJ2IjoxLCJjIjpbIjIwMjYtMDktMDJUMTg6MzA6MDAuMDAwMDAwKzAwOjAwIiwiMWFmMDlkNjItN2MyOC00ZDE2LWIyNTQtN2VmYWExN2YzZjQxIl19.dGVzdA',
			total_count: 2,
		},
		path: 'jobs?cursor=page%2B%2F%3D&limit=3&status=completed&operation=parse',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'jobs.get',
		call: () =>
			api.jobs.get({
				jobId: '9eb6c914-02a5-4c5d-8490-a06476946a38',
				output: 'elements',
				include: ['coordinates', 'table_html'],
			}),
		response: {
			id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
			status: 'completed',
			error: null,
			result: {
				id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
				status: 'completed',
				profile: 'balanced',
				warnings: [],
				markdown: null,
				format_version: '2.0',
				metadata: { page_count: 1 },
				extracted_data: [],
				elements: [
					{
						element_id: 'el-1',
						type: 'NarrativeText',
						text: 'Invoice number: INV-1001',
						metadata: { page_number: 1, coordinates: null, text_as_html: null },
					},
				],
				source: {
					file_id: 'invoice-9eb6c914.pdf',
					filename: 'invoice.pdf',
					mimetype: 'application/pdf',
					expires_at: '2026-09-18T18:34:26Z',
				},
			},
			file_id: 'invoice-9eb6c914.pdf',
			source: {
				file_id: 'invoice-9eb6c914.pdf',
				filename: 'invoice.pdf',
				mimetype: 'application/pdf',
				expires_at: '2026-09-18T18:34:26Z',
			},
			request_source: 'transform-api',
		},
		path: 'jobs/9eb6c914-02a5-4c5d-8490-a06476946a38?output=elements&include=coordinates&include=table_html',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'jobs.cancel',
		call: () =>
			api.jobs.cancel({ jobId: '9eb6c914-02a5-4c5d-8490-a06476946a38' }),
		response: {
			id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
			status: 'processing',
			file_id: 'invoice-9eb6c914.pdf',
			cancellation_requested: true,
			request_source: 'transform-api',
		},
		path: 'jobs/9eb6c914-02a5-4c5d-8490-a06476946a38/cancel',
		method: 'POST',
		risk: 'destructive',
	},
	{
		id: 'jobs.delete',
		call: () =>
			api.jobs.delete({ jobId: '9eb6c914-02a5-4c5d-8490-a06476946a38' }),
		response: { status: 202 },
		path: 'jobs/9eb6c914-02a5-4c5d-8490-a06476946a38',
		method: 'DELETE',
		risk: 'destructive',
		status: 202,
	},
	{
		id: 'files.upload',
		call: () =>
			api.files.upload({ filename: 'invoice.txt', base64: 'SW52b2ljZQ==' }),
		response: {
			file_id: 'file_01HZX6J9Q4F3T4HY6F9W8D9K2R',
			mimetype: 'application/pdf',
			expires_at: '2026-09-01T18:25:43Z',
		},
		path: 'upload',
		method: 'POST',
		risk: 'write',
		form: true,
	},
	{
		id: 'files.get',
		call: () => api.files.get({ fileId: 'invoice-9eb6c914.pdf' }),
		response: { base64: 'SW52b2ljZQ==', contentType: 'application/pdf' },
		path: 'upload/invoice-9eb6c914.pdf',
		method: 'GET',
		risk: 'read',
		binary: true,
	},
	{
		id: 'files.delete',
		call: () => api.files.delete({ fileId: 'invoice-9eb6c914.pdf' }),
		response: { status: 204 },
		path: 'upload/invoice-9eb6c914.pdf',
		method: 'DELETE',
		risk: 'destructive',
		status: 204,
	},
	{
		id: 'documents.parse',
		call: () =>
			api.documents.parse({
				file_id: 'invoice-9eb6c914.pdf',
				output: 'elements',
				include: ['table_html'],
				profile: 'balanced',
			}),
		response: {
			id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
			status: 'queued',
			poll_url:
				'https://transform.unstructured.io/api/v2/jobs/9eb6c914-02a5-4c5d-8490-a06476946a38',
			profile: 'balanced',
			prompt: null,
			source: {
				file_id: 'invoice-9eb6c914.pdf',
				filename: 'invoice.pdf',
				mimetype: 'application/pdf',
				expires_at: '2026-09-18T18:34:26Z',
			},
		},
		path: 'parse?include=table_html',
		method: 'POST',
		risk: 'destructive',
		body: {
			file_id: 'invoice-9eb6c914.pdf',
			output: 'elements',
			profile: 'balanced',
		},
		form: true,
		status: 202,
	},
	{
		id: 'documents.extract',
		call: () =>
			api.documents.extract({
				file_id: 'invoice-9eb6c914.pdf',
				schema: {
					type: 'object',
					properties: { invoice_number: { type: 'string' } },
				},
			}),
		response: {
			id: '7e3f0f72-4f99-4d6f-b42b-00cdaf7d54e6',
			status: 'completed',
			profile: 'balanced',
			warnings: [],
			markdown: null,
			format_version: '2.0',
			metadata: { page_count: 1 },
			extracted_data: [{ data: { invoice_number: 'INV-1001' } }],
			elements: [],
			source: {
				file_id: 'invoice-9eb6c914.pdf',
				filename: 'invoice.pdf',
				mimetype: 'application/pdf',
				expires_at: '2026-09-18T18:34:26Z',
			},
		},
		path: 'extract',
		method: 'POST',
		risk: 'destructive',
		body: {
			file_id: 'invoice-9eb6c914.pdf',
			schema: {
				type: 'object',
				properties: { invoice_number: { type: 'string' } },
			},
		},
		form: true,
	},
	{
		id: 'extractions.fromParse',
		call: () =>
			api.extractions.fromParse({
				parse_id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
				schema: {
					type: 'object',
					properties: { invoice_number: { type: 'string' } },
				},
			}),
		response: {
			id: '7e3f0f72-4f99-4d6f-b42b-00cdaf7d54e6',
			status: 'completed',
			profile: 'balanced',
			warnings: [],
			markdown: null,
			format_version: '2.0',
			metadata: { page_count: 1 },
			extracted_data: [{ data: { invoice_number: 'INV-1001' } }],
			elements: [],
			source: {
				file_id: 'invoice-9eb6c914.pdf',
				filename: 'invoice.pdf',
				mimetype: 'application/pdf',
				expires_at: '2026-09-18T18:34:26Z',
			},
		},
		path: 'extract',
		method: 'POST',
		risk: 'destructive',
		body: {
			parse_id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
			schema: {
				type: 'object',
				properties: { invoice_number: { type: 'string' } },
			},
		},
	},
];
it.each(cases)(
	'$id sends authenticated requests and validates results',
	async (c) => {
		const mock = wire().mockResolvedValueOnce(
			c.binary
				? new Response('Invoice', {
						headers: { 'Content-Type': 'application/pdf' },
					})
				: c.method === 'DELETE'
					? new Response(null, { status: c.status })
					: Response.json(c.response, { status: c.status ?? 200 }),
		);
		const value = await c.call();
		expect(value).toEqual(c.expected ?? c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [address, init] = mock.mock.calls[0]!;
		expect(String(address)).toBe(base + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('unstructured-api-key')).toBe(key);
		if (c.path.startsWith('parse') || c.path === 'extract')
			expect(headers.get('Prefer')).toBe('wait=0');
		if (c.form) {
			expect(init?.body).toBeInstanceOf(FormData);
			const form = init?.body as FormData;
			if (c.path === 'upload') {
				const file = form.get('file') as File;
				expect(file.name).toBe('invoice.txt');
				expect(await file.text()).toBe('Invoice');
			} else
				for (const [k, v] of Object.entries(c.body ?? {}))
					expect(form.get(k)).toBe(
						typeof v === 'string' ? v : JSON.stringify(v),
					);
		} else if (c.body) expect(JSON.parse(String(init?.body))).toEqual(c.body);
		else expect(init?.body).toBeUndefined();
		expect(operations[c.id].riskLevel).toBe(c.risk);
	},
);
it('covers the complete endpoint map', () => {
	expect([...cases.map((c) => c.id), ...[]].sort()).toEqual(
		Object.keys(unstructuredEndpointSchemas).sort(),
	);
});
it.each([307, 401, 403, 404, 429, 500])(
	'preserves HTTP %i and retry delay without leaks or replay',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const failure: unknown = await cases[2]!.call().catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed successes without echoing the payload', async () => {
	wire()
		.mockResolvedValueOnce(Response.json({ error: key }))
		.mockResolvedValueOnce(new Response(key));
	await expect(api.jobs.list({})).rejects.toThrow('Unexpected');
	await expect(api.jobs.list({})).rejects.toThrow('Expected JSON');
});
it('rejects invalid arguments before sending', async () => {
	const mock = wire();
	await expect(api.files.get({ fileId: '..' })).rejects.toThrow();
	await expect(api.jobs.list({ limit: 101 })).rejects.toThrow();
	await expect(
		api.jobs.get({ jobId: 'abc', include: ['coordinates'] }),
	).rejects.toThrow();
	await expect(
		api.files.upload({ filename: 'report', base64: '??' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	// The builder only reads these getters. Other key-manager methods require
	// a configured database and would make this isolation test depend on storage.
	return build(
		{
			authType: 'api_key',
			options: plugin.options,
			tenantId,
			hasExplicitAccount,
			keys: { get_api_key: async () => saved },
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('isolates account and tenant credentials and uses per-field defaults', async () => {
	await expect(resolveKey('default', false)).resolves.toBe(key);
	await expect(resolveKey('default', false, 'stored')).resolves.toBe('stored');
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
});
it('accepts the documented synchronous Parse response', async () => {
	const result = {
		id: '9eb6c914-02a5-4c5d-8490-a06476946a38',
		status: 'completed',
		profile: 'balanced',
		warnings: [],
		markdown: 'Invoice number: INV-1001',
		format_version: '2.0',
		metadata: { page_count: 1 },
		extracted_data: [],
		elements: [],
		source: {
			file_id: 'invoice-9eb6c914.pdf',
			filename: 'invoice.pdf',
			mimetype: 'application/pdf',
			expires_at: '2026-09-18T18:34:26Z',
		},
	};
	const mock = wire().mockResolvedValueOnce(Response.json(result));
	await expect(
		api.documents.parse({ file_id: 'invoice.pdf', waitSeconds: 5 }),
	).resolves.toEqual(result);
	expect(new Headers(mock.mock.calls[0]![1]?.headers).get('Prefer')).toBe(
		'wait=5',
	);
});
it('does not replay a submission after a transport failure', async () => {
	const mock = wire().mockRejectedValueOnce(new Error(key));
	await expect(api.documents.parse({ file_id: 'invoice.pdf' })).rejects.toThrow(
		'Check the current state',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('honors the wait window and accepts nullable source metadata and element text', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const result = {
		id: 'document',
		status: 'completed',
		profile: null,
		markdown: null,
		format_version: '2.0',
		metadata: { page_count: null },
		extracted_data: [],
		elements: [
			{
				element_id: 'el-1',
				type: 'Image',
				text: null,
				metadata: { page_number: 1 },
			},
		],
		source: { file_id: null, filename: null, mimetype: null, expires_at: null },
	};
	wire().mockResolvedValueOnce(Response.json(result));
	await expect(
		api.documents.parse({
			file_id: 'invoice.pdf',
			output: 'elements',
			waitSeconds: 90,
		}),
	).resolves.toEqual(result);
	expect(timeout).toHaveBeenCalledWith(120000);
});
