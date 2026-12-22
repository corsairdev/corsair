import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { ResendContext } from '../index';
import { resend } from '../index';
import {
	resendGeneratedEndpointMeta,
	resendGeneratedEndpointsNested,
} from './generated/catalog';
import type { OpenApiSchema, ResendOperation } from './manifest';
import { definition, resendOperation, resendOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import { encodeResendPathValue, issueLocation } from './operations';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const logEvent = jest.fn();
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: (...args: unknown[]) => logEvent(...args),
}));
const transport = jest.mocked(request);
const plugin = resend({ authType: 'api_key' });
// Each operation has its own input and output types; the table-driven cases call them all through one loose signature.
type Call = (ctx: ResendContext, input: unknown) => Promise<unknown>;
const api = plugin.endpoints as unknown as Record<string, Record<string, Call>>;
// A context with only what the generated operations read: the key. They keep no local rows.
const ctx = {
	key: 're_test_key',
	endpoints: {},
	options: {},
	$getAccountId: async () => 'test-account',
	db: {},
} as unknown as ResendContext;
const call = (id: string, input: unknown) => {
	const [group, name] = id.split('.') as [string, string];
	return api[group]![name]!(ctx, input);
};

const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
beforeEach(() => {
	transport.mockReset();
	transport.mockResolvedValue({});
	warn.mockClear();
	logEvent.mockClear();
});

function lastRequest(): { config: OpenAPIConfig; options: ApiRequestOptions } {
	const [config, options] = transport.mock.calls.at(-1)!;
	return { config, options };
}

/** A value that fits a schema, built from what it requires. */
function sample(schema: OpenApiSchema, key = 'value'): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), key);
	if (schema.enum?.length) return schema.enum[0];
	if (schema.const !== undefined) return schema.const;
	const choice = schema.oneOf ?? schema.anyOf;
	if (choice && !schema.properties) return sample(choice[0]!, key);
	if (schema.allOf && !schema.properties)
		return Object.assign(
			{},
			...schema.allOf.map((part) => sample(part, key) as object),
		);
	if (schema.type === 'integer' || schema.type === 'number')
		return schema.minimum ?? 1;
	if (schema.type === 'boolean') return true;
	if (schema.type === 'array') {
		const count = Math.max(1, schema.minItems ?? 1);
		return Array.from({ length: count }, (_, i) =>
			sample(schema.items ?? {}, `${key}${i}`),
		);
	}
	if (schema.type === 'object' || schema.properties) {
		const required = new Set(schema.required ?? []);
		// A schema that needs one of several fields (anyOf of required lists) gets the first.
		for (const option of schema.anyOf ?? []) {
			for (const field of option.required ?? []) required.add(field);
			break;
		}
		return Object.fromEntries(
			[...required].map((field) => [
				field,
				sample(schema.properties?.[field] ?? { type: 'string' }, field),
			]),
		);
	}
	if (key.includes('email') || key === 'from' || key === 'to')
		return 'person@example.com';
	if (key.endsWith('_at') || key.includes('date'))
		return '2026-12-16T00:00:00.000Z';
	if (key.includes('url') || key === 'endpoint')
		return 'https://example.com/hook';
	return `${key}-1`;
}

const MULTIPART = ['contacts.createImport'];
const generatedIds = Object.keys(resendGeneratedEndpointMeta).sort();

describe('generated catalog', () => {
	it('covers every generated operation exactly once, beside the hand-written ones', () => {
		expect(generatedIds).toHaveLength(126);
		expect([...resendOperationIds].sort()).toEqual(generatedIds);
		const nested = Object.entries(resendGeneratedEndpointsNested).flatMap(
			([group, ops]) => Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(nested.sort()).toEqual(generatedIds);
		// The 15 hand-written operations keep their names next to these.
		expect(Object.keys(plugin.endpointMeta ?? {})).toHaveLength(141);
		expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(141);
		expect(plugin.endpoints?.emails.send).toBeDefined();
		expect(plugin.endpoints?.emails.update).toBeDefined();
		expect(plugin.endpoints?.contacts.delete).toBeDefined();
		expect(plugin.endpoints?.contacts.updateTopics).toBeDefined();
		expect(plugin.endpoints?.broadcasts.send).toBeDefined();
	});

	it('marks sends to a segment, deletes and secret changes as destructive', () => {
		const meta = plugin.endpointMeta as Record<
			string,
			{ riskLevel: string; irreversible?: boolean }
		>;
		// Anything that sends a message asks first (PLUGIN_PR_RULES R8): create
		// with send: true emails the segment right away, inbox replies, forwards
		// and drafts go out at once, and an event starts automations that email.
		for (const id of [
			'broadcasts.create',
			'inboxes.replyToThreadEmail',
			'inboxes.forwardThreadEmail',
			'inboxes.sendDraft',
			'events.send',
			'emails.send',
			'emails.batch',
		])
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		expect(meta['broadcasts.send']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(meta['apiKeys.create']?.riskLevel).toBe('destructive');
		expect(meta['webhooks.rotateSigningSecret']?.riskLevel).toBe('destructive');
		expect(meta['suppressions.remove']?.riskLevel).toBe('destructive');
		// DELETE routes that keep the data and can be undone: a trashed thread comes back for 30 days, and the
		// contact and the label stay when one is taken off a segment or a thread.
		const reversible = [
			'inboxes.trashThread',
			'contacts.removeFromSegment',
			'inboxes.removeThreadLabel',
		];
		for (const id of generatedIds) {
			const { method } = resendOperation(id);
			if (method === 'GET') expect(meta[id]?.riskLevel).toBe('read');
			if (method === 'DELETE')
				expect(meta[id]?.riskLevel).toBe(
					reversible.includes(id) ? 'write' : 'destructive',
				);
		}
	});

	it('resolves every schema reference and builds every input and output schema', () => {
		const missing: string[] = [];
		const walk = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(walk);
			if (!value || typeof value !== 'object') return;
			const ref = (value as OpenApiSchema).$ref;
			if (ref) {
				try {
					definition(ref);
				} catch {
					missing.push(ref);
				}
			}
			Object.values(value).forEach(walk);
		};
		for (const id of resendOperationIds) {
			const operation: ResendOperation = resendOperation(id);
			walk(operation.input);
			walk(operation.output);
			expect(['GET', 'POST', 'PATCH', 'PUT', 'DELETE']).toContain(
				operation.method,
			);
			for (const [field, location] of operation.fields) {
				expect(operation.input.properties).toHaveProperty(field);
				if (location === 'path') expect(operation.path).toContain(`{${field}}`);
			}
			expect(inputSchema(id)).toBeDefined();
			expect(outputSchema(id)).toBeDefined();
		}
		expect(missing).toEqual([]);
	});
});

describe('generated requests', () => {
	const jsonIds = generatedIds.filter((id) => !MULTIPART.includes(id));
	it.each(jsonIds)(
		'%s sends its route with each field where Resend reads it',
		async (id) => {
			const operation = resendOperation(id);
			const input = sample(operation.input) as Record<string, unknown>;
			expect(inputSchema(id).safeParse(input).success).toBe(true);
			await call(id, input);
			const { config, options } = lastRequest();
			expect(config.TOKEN).toBe('re_test_key');
			expect(config.BASE).toBe('https://api.resend.com');
			expect(options.method).toBe(operation.method);
			let url = operation.path;
			const query: Record<string, unknown> = {};
			const body: Record<string, unknown> = {};
			const headers: Record<string, string> = {};
			let root: unknown;
			for (const [field, location, wire] of operation.fields) {
				const value = input[field];
				if (value === undefined) continue;
				if (location === 'path')
					url = url.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (location === 'query') query[wire] = value;
				if (location === 'csv')
					query[wire] = Array.isArray(value) ? value.join(',') : value;
				if (location === 'body') body[wire] = value;
				if (location === 'header') headers[wire] = String(value);
				if (location === 'root') root = value;
			}
			expect(options.url).toBe(url);
			expect(options.url).not.toMatch(/[{}]/);
			expect(options.query).toEqual(query);
			expect(options.headers).toEqual(
				Object.keys(headers).length ? headers : undefined,
			);
			if (operation.request === 'json') {
				expect(options.body).toEqual(root ?? body);
				expect(options.mediaType).toBe('application/json');
			} else {
				expect(options.body).toBeUndefined();
			}
			expect(options.formData).toBeUndefined();
		},
	);

	it('sends the Idempotency-Key as a header, not in the body', async () => {
		await call('events.send', {
			event: 'signed_up',
			email: 'person@example.com',
			idempotency_key: 'evt-1',
		});
		const { options } = lastRequest();
		expect(options.url).toBe('/events/send');
		expect(options.headers).toEqual({ 'Idempotency-Key': 'evt-1' });
		expect(options.body).toEqual({
			event: 'signed_up',
			email: 'person@example.com',
		});
	});

	it('sends list filters Resend reads comma-separated as one value, from a list or a string', async () => {
		await call('inboxes.listThreads', {
			inbox_id: 'i1',
			folders: ['inbox', 'sent'],
		});
		expect(lastRequest().options.query).toEqual({ folders: 'inbox,sent' });
		await call('emails.metrics', { metrics: 'sent,delivered' });
		expect(lastRequest().options.query).toEqual({ metrics: 'sent,delivered' });
	});

	it('refuses an unknown field inside an input object the spec closes', async () => {
		const step = (config: Record<string, unknown>) => ({
			name: 'Welcome',
			steps: [
				{
					key: 'update',
					type: 'contact_update',
					config,
				},
			],
		});
		const closed = inputSchema('automations.create');
		expect(
			closed
				.safeParse(step({ first_name: 'Ana' }))
				.error?.issues.some((issue) => issue.code === 'unrecognized_keys') ??
				false,
		).toBe(false);
		expect(
			closed
				.safeParse(step({ first_name: 'Ana', nickname: 'B' }))
				.error?.issues.some((issue) =>
					JSON.stringify(issue).includes('nickname'),
				),
		).toBe(true);
	});

	it('sends attachment content as the base64 string Resend reads in JSON', async () => {
		const reply = {
			inbox_id: 'i1',
			thread_id: 't1',
			email_id: 'e1',
			text: 'See attached',
			attachments: [{ filename: 'a.txt', content: 'SGVsbG8=' }],
		};
		await call('inboxes.replyToThreadEmail', reply);
		expect(lastRequest().options.body).toMatchObject({
			attachments: [{ filename: 'a.txt', content: 'SGVsbG8=' }],
		});
		expect(
			inputSchema('inboxes.replyToThreadEmail').safeParse({
				...reply,
				attachments: [{ filename: 'a.txt', content: { base64: 'SGVsbG8=' } }],
			}).success,
		).toBe(false);
	});

	it('sends contact topics as the bare array Resend takes', async () => {
		const topics = [{ id: 'topic-1', subscription: 'opt_out' }];
		await call('contacts.updateTopics', { contact_id: 'c1', topics });
		const { options } = lastRequest();
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe('/contacts/c1/topics');
		expect(options.body).toEqual(topics);
	});

	it('uploads a contact import as multipart, the JSON options as text', async () => {
		await call('contacts.createImport', {
			file: {
				base64: Buffer.from('email\na@example.com\n').toString('base64'),
				filename: 'contacts.csv',
				contentType: 'text/csv',
			},
			on_conflict: 'upsert',
			column_map: '{"email":"email"}',
		});
		const { options } = lastRequest();
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/contacts/imports');
		expect(options.body).toBeUndefined();
		expect(options.formData?.on_conflict).toBe('upsert');
		expect(options.formData?.column_map).toBe('{"email":"email"}');
		expect(options.formData?.file).toBeInstanceOf(Blob);
		expect(await (options.formData?.file as Blob).text()).toBe(
			'email\na@example.com\n',
		);
	});

	it('encodes an email address as one path value and refuses dot segments', async () => {
		await call('contacts.listTopics', { contact_id: 'a+b@example.com' });
		expect(lastRequest().options.url).toBe(
			'/contacts/a%2Bb%40example.com/topics',
		);
		expect(encodeResendPathValue('id', 'x/../api-keys')).toBe(
			'x%2F..%2Fapi-keys',
		);
		expect(() => encodeResendPathValue('id', '..')).toThrow(
			'Invalid Resend path value: id',
		);
	});
});

describe('generated validation, errors and logs', () => {
	it('rejects unknown, deprecated and missing fields before sending', async () => {
		await expect(call('topics.get', { topicId: 'x' })).rejects.toThrow(/id/);
		// audience_id is deprecated: segments replaced audiences.
		await expect(
			call('broadcasts.create', {
				from: 'a@example.com',
				subject: 'Hi',
				segment_id: 's1',
				audience_id: 'a1',
			}),
		).rejects.toThrow(/1 unknown field; broadcasts\.create takes/);
		expect(transport).not.toHaveBeenCalled();
		expect(issueLocation(['payload', 'Secret Salary'])).toBe('payload');
	});

	it('returns what Resend sent and warns when it differs from the description', async () => {
		transport.mockResolvedValueOnce({ object: 'topic', id: 7 });
		expect(await call('topics.get', { id: 't1' })).toEqual({
			object: 'topic',
			id: 7,
		});
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('Unexpected Resend response for topics.get'),
		);
	});

	it("passes Resend's error through with its status", async () => {
		transport.mockRejectedValueOnce(
			new ApiError(
				{ method: 'GET', url: '/topics/missing' },
				{
					url: 'https://api.resend.com/topics/missing',
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: { name: 'not_found', message: 'Topic not found' },
				},
				'Not Found',
			),
		);
		await expect(call('topics.get', { id: 'missing' })).rejects.toMatchObject({
			status: 404,
			body: { name: 'not_found' },
		});
	});

	it('retries a rate limit but never a spent daily or monthly quota', async () => {
		const tooMany = (name: string) =>
			new ApiError(
				{ method: 'POST', url: '/inboxes/i1/drafts/d1/send' },
				{
					url: 'https://api.resend.com/inboxes/i1/drafts/d1/send',
					ok: false,
					status: 429,
					statusText: 'Too Many Requests',
					body: { name, message: name },
				},
				'Too Many Requests',
				{ retryAfter: 0 },
			);
		transport.mockRejectedValueOnce(tooMany('daily_quota_exceeded'));
		await expect(
			call('inboxes.sendDraft', { inbox_id: 'i1', draft_id: 'd1' }),
		).rejects.toMatchObject({ status: 429 });
		expect(transport).toHaveBeenCalledTimes(1);
		transport.mockReset();
		transport
			.mockRejectedValueOnce(tooMany('rate_limit_exceeded'))
			.mockRejectedValueOnce(tooMany('rate_limit_exceeded'))
			.mockResolvedValueOnce({ object: 'draft', id: 'd1' });
		await call('inboxes.sendDraft', { inbox_id: 'i1', draft_id: 'd1' });
		expect(transport).toHaveBeenCalledTimes(3);
		// A Retry-After longer than a minute goes back to the caller instead of a wait.
		transport.mockReset();
		const later = tooMany('rate_limit_exceeded');
		Object.assign(later, { retryAfter: 300_000 });
		transport.mockRejectedValueOnce(later);
		await expect(
			call('inboxes.sendDraft', { inbox_id: 'i1', draft_id: 'd1' }),
		).rejects.toMatchObject({ status: 429, retryAfter: 300_000 });
		expect(transport).toHaveBeenCalledTimes(1);
		// The hand-written path rewraps the error and keeps the wait for the caller.
		transport.mockReset();
		transport.mockRejectedValueOnce(later);
		await expect(call('domains.get', { id: 'd1' })).rejects.toMatchObject({
			name: 'ResendAPIError',
			status: 429,
			retryAfter: 300_000,
		});
		// Core sends once each time and leaves the retrying to the plugin.
		expect(transport.mock.calls[0]?.[2]).toMatchObject({
			rateLimitConfig: { maxRetries: 0 },
		});
	});

	it('logs route ids only, never an email address or the body', async () => {
		await call('suppressions.get', { suppression: 'person@example.com' });
		await call('inboxes.getThread', { inbox_id: 'i1', thread_id: 't1' });
		expect(logEvent.mock.calls.map((args) => [args[1], args[2]])).toEqual([
			['resend.suppressions.get', {}],
			['resend.inboxes.getThread', { inbox_id: 'i1', thread_id: 't1' }],
		]);
	});
});
