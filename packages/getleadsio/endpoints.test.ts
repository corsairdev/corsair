import assert from 'node:assert/strict';
import { ApiError, downloadPublicFile } from 'corsair/http';
import {
	GETLEADSIO_API_BASE,
	getleadsioErrorMessage,
	withoutRequestData,
} from './client';
import { getleadsioEndpointsNested } from './endpoints/catalog';
import {
	getleadsioDefinitions,
	getleadsioOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { GetleadsioContext } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			calls.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			const payload =
				body instanceof Uint8Array
					? body
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'mock-getleadsio-key';

function ctx(options: Record<string, string> = {}): GetleadsioContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GetleadsioContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: GetleadsioContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = getleadsioEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = getleadsioDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(getleadsioOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, 'email,status\nsam@example.com,VALID\n', 'text/csv');
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(GETLEADSIO_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of getleadsioOperations) {
			if (o.method !== 'GET') continue;
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = getleadsioOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = getleadsioOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
		);
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = getleadsioOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('GetLeads.io 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(getleadsioErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'GetLeads.io 404: gone',
		);
		expect(getleadsioErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'GetLeads.io 400: nope',
		);
		expect(
			getleadsioErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('GetLeads.io 400: nested');
		expect(
			getleadsioErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('GetLeads.io 422: name: field required');
		expect(getleadsioErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'GetLeads.io 502: Bad Gateway',
		);
	});
});

const exportId = '6a4082d5-5de3-4a26-bf30-5dac8cba42cd';

it('sends nested contact filters and uses the returned pagination offset', async () => {
	const input = {
		filters: { domains: ['hubspot.com'], job_titles: ['Head of Sales'] },
		limit: 10,
	};
	reply(200, {
		success: true,
		data: [],
		next_offset: 10,
		has_more: true,
		query_credits_used: 0,
	});
	const first = await getleadsioEndpointsNested.contacts.search(ctx(), input);
	expect(first.next_offset).toBe(10);
	reply(200, { success: true, data: [], next_offset: null, has_more: false });
	await expect(
		getleadsioEndpointsNested.contacts.search(ctx(), {
			...input,
			offset: first.next_offset ?? undefined,
		}),
	).resolves.toMatchObject({ has_more: false });
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: 'https://app.getleads.io/api/v1/contacts/search',
		headers: { authorization: `Bearer ${KEY}` },
	});
	expect(JSON.parse(String(calls[1]?.body))).toEqual({ ...input, offset: 10 });
});

it('starts an export and fetches the signed URL internally when the CSV is requested', async () => {
	const download = jest.mocked(downloadPublicFile);
	const signed =
		'https://files.getleads.io/exports/contacts.csv?token=mock-signed-url';
	const csv =
		'company_url,company_name\nhttps://example.org/?token=campaign,Example Inc\n';
	download.mockResolvedValueOnce({
		url: signed,
		bytes: Buffer.from(csv),
		contentType: 'text/csv',
	});
	reply(202, { success: true, export_id: exportId, job_status: 'queued' });
	await expect(
		getleadsioEndpointsNested.contacts.startExport(ctx(), {
			domains: ['hubspot.com'],
			max_rows: 25,
		}),
	).resolves.toMatchObject({ export_id: exportId, job_status: 'queued' });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://app.getleads.io/api/v1/contacts/search/export',
		body: '{"domains":["hubspot.com"],"max_rows":25}',
	});
	reply(200, {
		success: true,
		export_id: exportId,
		job_status: 'completed',
		export_url: signed,
		rows_exported: 1,
	});
	const done = await getleadsioEndpointsNested.contacts.getExport(ctx(), {
		exportId,
		includeCsv: true,
	});
	expect(done).toMatchObject({
		job_status: 'completed',
		csv: { contentType: 'text/csv', text: csv },
	});
	expect(done).not.toHaveProperty('export_url');
	expect(download).toHaveBeenCalledWith(signed, {
		maxBytes: 25 * 1024 * 1024,
		timeoutMs: 60_000,
	});
	expect(calls[1]).toMatchObject({
		method: 'GET',
		url: `https://app.getleads.io/api/v1/contacts/search/export/${exportId}`,
	});
});

it('distinguishes a masked signal webhook from a cleared setting', async () => {
	reply(200, {
		ok: true,
		webhook_url: 'https://example.org/secret-webhook-path',
	});
	await expect(
		getleadsioEndpointsNested.signals.getWebhook(ctx(), {}),
	).resolves.toMatchObject({
		webhook_url: '[REDACTED]',
	});
	reply(200, { ok: true, webhook_url: null });
	await expect(
		getleadsioEndpointsNested.signals.getWebhook(ctx(), {}),
	).resolves.toMatchObject({
		webhook_url: null,
	});
});

it('rejects a malformed signal webhook instead of marking it cleared', async () => {
	reply(200, {
		ok: true,
		webhook_url: { url: 'https://example.org/private-path' },
	});
	await expect(
		getleadsioEndpointsNested.signals.getWebhook(ctx(), {}),
	).rejects.toThrow(/^GetLeads.io returned an invalid webhook URL setting$/);
});

it('keeps an opaque follower download URL private and delivers the file on request', async () => {
	const download = jest.mocked(downloadPublicFile).mockClear();
	const signed = 'https://files.getleads.io/followers/mock-opaque-download';
	const orderId = 'example-order';
	const order = { orderId, status: 'completed', csvUrl: signed };
	reply(200, { ok: true, order });
	const status = await getleadsioEndpointsNested.followers.getOrder(ctx(), {
		orderId,
	});
	expect(status.order).toMatchObject({ orderId, status: 'completed' });
	expect(status.order).not.toHaveProperty('csvUrl');
	expect(download).not.toHaveBeenCalled();

	const csv = 'company\nExample Company\n';
	download.mockResolvedValueOnce({
		url: signed,
		bytes: Buffer.from(csv),
		contentType: 'text/csv',
	});
	reply(200, { ok: true, order });
	const result = await getleadsioEndpointsNested.followers.getOrder(ctx(), {
		orderId,
		includeCsv: true,
	});
	expect(result.order).not.toHaveProperty('csvUrl');
	expect(result.csv?.text).toBe(csv);
	expect(download).toHaveBeenCalledTimes(1);
	expect(calls[1]?.url).toBe(
		`https://app.getleads.io/api/v1/followers/orders/${orderId}`,
	);
});

it('keeps signed URLs out of follower download errors', async () => {
	const signed = 'https://files.getleads.io/followers/mock-private-download';
	const orderId = 'example-order';
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			Object.assign(new TypeError('Invalid redirect URL'), { base: signed }),
		);
	reply(200, { ok: true, order: { orderId, csvUrl: signed } });
	const result = getleadsioEndpointsNested.followers.getOrder(ctx(), {
		orderId,
		includeCsv: true,
	});
	await expect(result).rejects.toThrow(
		/^GetLeads.io could not download the requested CSV file$/,
	);
	await expect(result).rejects.not.toHaveProperty('base');
	await expect(result).rejects.not.toHaveProperty('cause');
});

it('reads verification redirects without inheriting credentials on the signed URL', async () => {
	const location =
		'https://files.getleads.io/jobs/verified.csv?token=mock-verification-link';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: location },
		}),
	);
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url: location,
		bytes: Buffer.from('email,status\nsam@example.com,VALID\n'),
		contentType: 'text/csv',
	});
	await expect(
		getleadsioEndpointsNested.emailValidation.download(ctx(), {
			jobId: exportId,
		}),
	).resolves.toMatchObject({ contentType: 'text/csv' });
	expect(fetch.mock.calls[0]).toEqual([
		`https://app.getleads.io/api/v1/email/validate/bulk/${exportId}/download`,
		expect.objectContaining({
			method: 'GET',
			redirect: 'manual',
			headers: { authorization: `Bearer ${KEY}`, accept: 'text/csv' },
		}),
	]);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('deletes a signal using its path id and no body', async () => {
	reply(200, { success: true });
	await expect(
		getleadsioEndpointsNested.signals.delete(ctx(), {
			id: 'kw_0123456789abcdef',
		}),
	).resolves.toMatchObject({ success: true });
	expect(calls[0]).toMatchObject({
		method: 'DELETE',
		url: 'https://app.getleads.io/api/v1/signals/kw_0123456789abcdef',
	});
});

it.each(['25', '?!-'])(
	'keeps the documented account error and masks its credential',
	async (key) => {
		reply(402, {
			success: false,
			code: 'credits_exhausted',
			message: `Key ${key} has no credits.`,
		});
		await expect(
			getleadsioEndpointsNested.usage.getFairUse({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 402,
			message:
				'GetLeads.io 402: Key [REDACTED] has no credits. (credits_exhausted)',
		});
	},
);

it('preserves the numeric free balance and throws for a blank 200', async () => {
	reply(200, { success: true, applies: false, credits_remaining: 25 });
	await expect(
		getleadsioEndpointsNested.usage.getFairUse({ ...ctx(), key: '25' }, {}),
	).resolves.toMatchObject({ credits_remaining: 25 });
	reply(200, undefined);
	await expect(
		getleadsioEndpointsNested.usage.getFairUse(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/);
});

it('does not replace empty normal and credential strings in diagnostic text', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/api/v1/contacts/search',
			body: { company_name: '' },
			headers: { Authorization: '' },
		},
		{
			url: 'https://app.getleads.io/api/v1/contacts/search',
			ok: false,
			status: 400,
			statusText: '',
			body: { message: 'Check the filter.' },
		},
		'HTTP 400',
	);
	expect(withoutRequestData(error).message).toBe(
		'GetLeads.io 400: Check the filter.',
	);
});

it('sends the documented multipart mapping and exposes CSV credit headers', async () => {
	const csv = 'LinkedIn URL\nhttps://www.linkedin.com/in/sam-example/\n';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(csv, {
			status: 200,
			headers: {
				'Content-Type': 'text/csv',
				'X-Enrich-Total': '1',
				'X-Enrich-Succeeded': '1',
				'X-Credits-Remaining': '107',
			},
		}),
	);
	const file = {
		base64: Buffer.from(csv).toString('base64'),
		filename: 'contacts.csv',
		contentType: 'text/csv',
	};
	await expect(
		getleadsioEndpointsNested.contacts.enrichCsv(ctx(), {
			file,
			mode: 'linkedin',
			mapping: '{"profileUrl":"LinkedIn URL"}',
		}),
	).resolves.toMatchObject({
		contentType: 'text/csv',
		stats: { total: 1, succeeded: 1, creditsRemaining: 107 },
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://app.getleads.io/api/v1/enrich/csv',
	);
	const body = fetch.mock.calls[0]?.[1]?.body;
	expect(body).toBeInstanceOf(FormData);
	expect((body as FormData).get('mode')).toBe('linkedin');
	expect((body as FormData).get('mapping')).toBe(
		'{"profileUrl":"LinkedIn URL"}',
	);
	expect((body as FormData).get('maxRows')).toBe('100');
});

it('stops reading a CSV stream as soon as it passes the file limit', async () => {
	let cancelled = false;
	const chunk = new Uint8Array(1024 * 1024);
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			new ReadableStream({
				pull(controller) {
					controller.enqueue(chunk);
				},
				cancel() {
					cancelled = true;
				},
			}),
			{ headers: { 'Content-Type': 'text/csv' } },
		),
	);
	await expect(
		getleadsioEndpointsNested.emailValidation.download(ctx(), {
			jobId: exportId,
		}),
	).rejects.toThrow('larger than 25 MiB');
	expect(cancelled).toBe(true);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps metering diagnostics and scrubs names that are shorter than three letters', async () => {
	reply(400, { message: 'No match for Jo Li.' });
	await expect(
		getleadsioEndpointsNested.contacts.enrichByName(ctx(), {
			items: [
				{ first_name: 'Jo', last_name: 'Li', email_domain: 'example.org' },
			],
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('No match for [REDACTED] [REDACTED].'),
	});
});

it('rejects invalid API key header characters before constructing request headers', async () => {
	const operation = getleadsioOperations[0]!;
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: 'bad\nkey' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toThrow(/^API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = getleadsioOperations[0]!;
	reply(400, { message: 'Key fixture-key was rejected.' });
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: '  fixture-key  ' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Key [REDACTED] was rejected.'),
	});
	expect(calls).toHaveLength(1);
});

it('uses the same trimmed credential for CSV authorization and error scrubbing', async () => {
	reply(400, { detail: `Check the filter. Key ${KEY}.` });
	await expect(
		getleadsioEndpointsNested.emailValidation.download(
			{ ...ctx(), key: ` ${KEY} \t` },
			{ jobId: exportId },
		),
	).rejects.toMatchObject({
		message: 'GetLeads.io 400: Check the filter. Key [REDACTED].',
		body: expect.objectContaining({
			message: 'Check the filter. Key [REDACTED].',
		}),
	});
	expect(calls[0]?.headers.authorization).toBe(`Bearer ${KEY}`);
});

it('rejects invalid CSV credentials before fetching', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		getleadsioEndpointsNested.emailValidation.download(
			{ ...ctx(), key: 'bad\nkey' },
			{ jobId: exportId },
		),
	).rejects.toThrow('invalid header characters');
	expect(fetcher).not.toHaveBeenCalled();
});

it.each([null, ''])('rejects missing and empty CSV data (%p)', async (body) => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			status: body === null ? 204 : 200,
			headers: { 'Content-Type': 'text/csv' },
		}),
	);
	await expect(
		getleadsioEndpointsNested.emailValidation.download(ctx(), {
			jobId: exportId,
		}),
	).rejects.toThrow('empty CSV');
});

it('resolves a relative CSV location beside the verification request and accepts a header row', async () => {
	const url = `https://app.getleads.io/api/v1/email/validate/bulk/${exportId}/verified.csv`;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: 'verified.csv' },
		}),
	);
	const download = jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: Buffer.from('email,status\n'),
		contentType: 'text/csv',
	});
	await expect(
		getleadsioEndpointsNested.emailValidation.download(ctx(), {
			jobId: exportId,
		}),
	).resolves.toMatchObject({ text: 'email,status\n' });
	expect(download).toHaveBeenLastCalledWith(url, {
		maxBytes: 25 * 1024 * 1024,
		timeoutMs: 60_000,
	});
});

it('removes the full callback before preserving vendor contacts in diagnostics', async () => {
	const webhook_url = 'https://example.org/getleads.io/private-path';
	reply(400, {
		message: `Invalid ${webhook_url}. Contact support@getleads.io`,
	});
	await expect(
		getleadsioEndpointsNested.signals.setWebhook(ctx(), { webhook_url }),
	).rejects.toMatchObject({
		message: 'GetLeads.io 400: Invalid [REDACTED]. Contact support@getleads.io',
	});
});

it.each([
	'not a URL',
	'http://example.org/private',
	'https://user:pass@example.org/private',
])(
	'rejects a malformed webhook setting without echoing it',
	async (webhook_url) => {
		reply(200, { ok: true, webhook_url });
		await expect(
			getleadsioEndpointsNested.signals.getWebhook(ctx(), {}),
		).rejects.toThrow(/^GetLeads.io returned an invalid webhook URL setting$/);
	},
);
