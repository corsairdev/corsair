import { logEventFromContext } from 'corsair/core';
import { SentryAPIError } from './client';
import {
	sentryGeneratedEndpointsNested as api,
	sentryGeneratedEndpointMeta,
	sentryGeneratedEndpointSchemas,
} from './endpoints/generated/catalog';
import type { OpenApiSchema, SentryOperation } from './endpoints/manifest';
import {
	definition,
	sentryOperation,
	sentryOperationIds,
} from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import { encodeSentryPathValue } from './endpoints/operations';
import type { SentryContext } from './index';
import { sentry } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => undefined),
}));
const logged = jest.mocked(logEventFromContext);

// A database-free context: the operations only use the key and the event logger.
const ctx = {
	key: 'fixture-token',
	$getAccountId: async () => 'test-account',
} as SentryContext;

type Call = { url: string; init: RequestInit };
let calls: Call[] = [];
let replies: Response[] = [];

function reply(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	const text = body === undefined ? null : JSON.stringify(body);
	replies.push(
		new Response(text, {
			status,
			headers:
				body === undefined
					? headers
					: { 'content-type': 'application/json', ...headers },
		}),
	);
}

const LINK_NEXT =
	'<https://sentry.io/api/0/x/?cursor=0:0:1>; rel="previous"; results="false"; cursor="0:0:1", <https://sentry.io/api/0/x/?cursor=0:100:0>; rel="next"; results="true"; cursor="0:100:0"';
const LINK_LAST =
	'<https://sentry.io/api/0/x/?cursor=0:0:1>; rel="previous"; results="true"; cursor="0:0:1", <https://sentry.io/api/0/x/?cursor=0:200:0>; rel="next"; results="false"; cursor="0:200:0"';

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
		calls.push({ url: String(input), init: init ?? {} });
		const next = replies.shift();
		if (!next) throw new Error('No reply queued');
		return next;
	});
});

afterEach(() => jest.restoreAllMocks());

function header(call: Call | undefined, name: string): string | null {
	return new Headers(call?.init.headers).get(name);
}

describe('generated manifest', () => {
	it('has one entry per generated endpoint, with schemas and meta', () => {
		const nested = Object.entries(api).flatMap(([group, ops]) =>
			Object.keys(ops).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual([...sentryOperationIds].sort());
		expect(Object.keys(sentryGeneratedEndpointSchemas).sort()).toEqual(
			[...sentryOperationIds].sort(),
		);
		expect(Object.keys(sentryGeneratedEndpointMeta).sort()).toEqual(
			[...sentryOperationIds].sort(),
		);
		expect(sentryOperationIds.length).toBe(266);
	});

	it('maps every path segment to a path field, and every field once', () => {
		for (const id of sentryOperationIds) {
			const operation: SentryOperation = sentryOperation(id);
			const segments = [...operation.path.matchAll(/{([^}]+)}/g)].map(
				(m) => m[1],
			);
			const pathFields = operation.fields
				.filter(([, location]) => location === 'path')
				.map(([, , wire]) => wire);
			expect(pathFields.sort()).toEqual(segments.sort());
			const inputs = operation.fields.map(([field]) => field);
			expect(new Set(inputs).size).toBe(inputs.length);
			expect(Object.keys(operation.input.properties ?? {}).sort()).toEqual(
				[...inputs].sort(),
			);
			if (operation.paginated) expect(inputs).toContain('cursor');
		}
	});

	it('builds every input and output schema and resolves every reference', () => {
		for (const id of sentryOperationIds) {
			expect(() => inputSchema(id)).not.toThrow();
			expect(() => outputSchema(id)).not.toThrow();
		}
		expect(() => definition('Team')).not.toThrow();
		expect(() => sentryOperation('nope.nope')).toThrow(
			'Unknown Sentry operation',
		);
		expect(() => definition('Nope')).toThrow('Unknown Sentry schema');
	});

	it('marks deletes destructive, gets read, and lists token scopes', () => {
		const meta = sentryGeneratedEndpointMeta as Record<
			string,
			{ riskLevel: string; irreversible?: boolean; description: string }
		>;
		expect(meta['members.delete']?.riskLevel).toBe('destructive');
		expect(meta['members.delete']?.irreversible).toBe(true);
		expect(meta['replays.createDeletionJob']?.riskLevel).toBe('destructive');
		expect(meta['spikeProtection.disable']?.riskLevel).toBe('write');
		expect(meta['members.list']?.riskLevel).toBe('read');
		expect(meta['dashboards.create']?.riskLevel).toBe('write');
		expect(meta['members.list']?.description).toContain('member:read');
		expect(meta['notebooks.get']?.description).toContain('Experimental');
	});

	it('keeps the hand-written operations next to the generated ones', () => {
		const plugin = sentry({ authType: 'api_key' });
		const endpoints = plugin.endpoints as unknown as Record<
			string,
			Record<string, unknown>
		>;
		// Hand-written, unchanged.
		for (const [group, name] of [
			['issues', 'get'],
			['issues', 'list'],
			['issues', 'update'],
			['issues', 'delete'],
			['events', 'list'],
			['releases', 'create'],
			['deploys', 'list'],
			['alertWorkflows', 'get'],
			['organizations', 'create'],
		] as const) {
			expect(typeof endpoints[group]?.[name]).toBe('function');
			expect(endpoints[group]?.[name]).not.toBe(
				(api as unknown as Record<string, Record<string, unknown>>)[group]?.[
					name
				],
			);
		}
		// Generated, in the same groups.
		expect(endpoints.issues?.listEvents).toBe(api.issues.listEvents);
		expect(endpoints.releases?.listCommits).toBe(api.releases.listCommits);
		expect(endpoints.deploys?.create).toBe(api.deploys.create);
		expect(endpoints.alertWorkflows?.create).toBe(api.alertWorkflows.create);
		expect(endpoints.members?.list).toBe(api.members.list);
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		expect(meta['issues.delete']?.riskLevel).toBe('destructive');
		expect(meta['deploys.create']?.riskLevel).toBe('write');
		const schemas = plugin.endpointSchemas as Record<string, unknown>;
		expect(Object.keys(schemas)).toHaveLength(266 + 29);
	});
});

describe('generated requests', () => {
	it('fills the path, repeats list query values and sends the token', async () => {
		reply(200, [{ id: '1', eventID: 'abc' }], { link: LINK_NEXT });
		const result = await api.issues.listEvents(ctx, {
			organization_id_or_slug: 'acme',
			issue_id: '42',
			environment: ['production', 'staging'],
			full: true,
			per_page: 5,
			cursor: '0:0:0',
		});
		expect(result).toEqual({
			items: [{ id: '1', eventID: 'abc' }],
			nextCursor: '0:100:0',
			hasMore: true,
		});
		const [call] = calls;
		const url = new URL(call?.url ?? '');
		expect(url.origin + url.pathname).toBe(
			'https://sentry.io/api/0/organizations/acme/issues/42/events/',
		);
		expect(url.searchParams.getAll('environment')).toEqual([
			'production',
			'staging',
		]);
		expect(url.searchParams.get('full')).toBe('true');
		expect(url.searchParams.get('per_page')).toBe('5');
		expect(url.searchParams.get('cursor')).toBe('0:0:0');
		expect(call?.init.method).toBe('GET');
		expect(header(call, 'authorization')).toBe('Bearer fixture-token');
		expect(call?.init.body).toBeUndefined();
	});

	it('takes one value for a list query field, and numbers as text', async () => {
		reply(200, [], { link: LINK_LAST });
		const result = await api.issues.listEvents(ctx, {
			organization_id_or_slug: 'acme',
			issue_id: '42',
			environment: 'production',
			per_page: '10',
		});
		expect(result).toEqual({ items: [], nextCursor: null, hasMore: false });
		const url = new URL(calls[0]?.url ?? '');
		expect(url.searchParams.getAll('environment')).toEqual(['production']);
		expect(url.searchParams.get('per_page')).toBe('10');
	});

	it('encodes a release version as one path segment', async () => {
		reply(200, [], {});
		await api.releases.listCommits(ctx, {
			organization_id_or_slug: 'acme',
			version: 'web@1.2.0/build 7',
		});
		expect(calls[0]?.url).toBe(
			'https://sentry.io/api/0/organizations/acme/releases/web%401.2.0%2Fbuild%207/commits/',
		);
	});

	it('adds the next cursor to an object page', async () => {
		reply(200, { data: [{ id: 'r1' }] }, { link: LINK_NEXT });
		const result = await api.replays.list(ctx, {
			organization_id_or_slug: 'acme',
			field: ['id', 'duration'],
			project: [1, 2],
		});
		expect(result).toEqual({
			data: [{ id: 'r1' }],
			nextCursor: '0:100:0',
			hasMore: true,
		});
		const url = new URL(calls[0]?.url ?? '');
		expect(url.searchParams.getAll('field')).toEqual(['id', 'duration']);
		expect(url.searchParams.getAll('project')).toEqual(['1', '2']);
	});

	it('returns a list without a cursor as Sentry sends it', async () => {
		reply(200, [{ id: '1', name: 'production' }]);
		const result = await api.environments.list(ctx, {
			organization_id_or_slug: 'acme',
			visibility: 'visible',
		});
		expect(result).toEqual([{ id: '1', name: 'production' }]);
	});

	it('sends a JSON body with Sentry’s field names', async () => {
		reply(201, {
			id: 'h1',
			url: 'https://example.com/hook',
			events: ['event.alert'],
		});
		const result = await api.serviceHooks.create(ctx, {
			organization_id_or_slug: 'acme',
			project_id_or_slug: 'web',
			url: 'https://example.com/hook',
			events: ['event.alert'],
		});
		expect(result.id).toBe('h1');
		const [call] = calls;
		expect(call?.url).toBe('https://sentry.io/api/0/projects/acme/web/hooks/');
		expect(call?.init.method).toBe('POST');
		expect(header(call, 'content-type')).toBe('application/json');
		expect(JSON.parse(String(call?.init.body))).toEqual({
			url: 'https://example.com/hook',
			events: ['event.alert'],
		});
	});

	it('returns undefined for an empty 204 or 202', async () => {
		reply(204);
		await expect(
			api.serviceHooks.delete(ctx, {
				organization_id_or_slug: 'acme',
				project_id_or_slug: 'web',
				hook_id: 'h1',
			}),
		).resolves.toBeUndefined();
		expect(calls[0]?.init.method).toBe('DELETE');
		reply(202);
		await expect(
			api.monitors.delete(ctx, {
				organization_id_or_slug: 'acme',
				monitor_id_or_slug: 'nightly',
			}),
		).resolves.toBeUndefined();
	});

	it('uploads a release file as multipart form data', async () => {
		reply(201, { id: 'f1', name: '~/app.js', size: 5 });
		await api.releases.uploadFile(ctx, {
			organization_id_or_slug: 'acme',
			version: '1.0.0',
			file: {
				base64: Buffer.from('hello').toString('base64'),
				filename: 'app.js',
				contentType: 'application/javascript',
			},
			name: '~/app.js',
		});
		const body = calls[0]?.init.body;
		expect(body).toBeInstanceOf(FormData);
		const form = body as FormData;
		expect(form.get('name')).toBe('~/app.js');
		const file = form.get('file') as File;
		expect(file.name).toBe('app.js');
		expect(await file.text()).toBe('hello');
		// fetch sets the multipart boundary itself.
		expect(header(calls[0], 'content-type')).toBeNull();
	});

	it('returns a downloaded attachment as a file', async () => {
		replies.push(
			new Response(new Uint8Array([1, 2, 3]), {
				status: 200,
				headers: {
					'content-type': 'application/octet-stream',
					'content-disposition': 'attachment; filename="dump.dmp"',
				},
			}),
		);
		const result = await api.events.getAttachment(ctx, {
			organization_id_or_slug: 'acme',
			project_id_or_slug: 'web',
			event_id: '0123456789abcdef0123456789abcdef',
			attachment_id: 'a1',
			download: '1',
		});
		expect(result).toMatchObject({
			contentType: 'application/octet-stream',
			byteLength: 3,
			filename: 'dump.dmp',
			contentBase64: 'AQID',
		});
	});

	it('returns a downloaded JSON attachment as a file, and metadata as JSON', async () => {
		replies.push(
			new Response('{"a":1}', {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);
		const input = {
			organization_id_or_slug: 'acme',
			project_id_or_slug: 'web',
			event_id: '0123456789abcdef0123456789abcdef',
			attachment_id: 'a1',
		};
		expect(
			await api.events.getAttachment(ctx, { ...input, download: '1' }),
		).toMatchObject({ contentType: 'application/json', byteLength: 7 });
		reply(200, { id: 'a1', name: 'state.json', size: 7 });
		expect(await api.events.getAttachment(ctx, input)).toEqual({
			id: 'a1',
			name: 'state.json',
			size: 7,
		});
	});

	it('calls a route Sentry serves without a token without one', async () => {
		reply(200, { id: '9', title: 'TypeError' });
		await api.issues.getShared(ctx, {
			organization_id_or_slug: 'acme',
			share_id: 'abc123',
		});
		expect(header(calls[0], 'authorization')).toBeNull();
	});
});

describe('generated errors', () => {
	it('carries Sentry’s reason and status', async () => {
		reply(403, {
			detail: 'You do not have permission to perform this action.',
		});
		const error = await api.members
			.list(ctx, { organization_id_or_slug: 'acme' })
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(SentryAPIError);
		expect((error as SentryAPIError).status).toBe(403);
		expect((error as SentryAPIError).message).toBe(
			'Sentry request failed (HTTP 403): You do not have permission to perform this action.',
		);
	});

	it('names the fields Sentry rejected, not the values it quotes', async () => {
		reply(400, {
			url: ['Enter a valid URL.'],
			events: ['alice@example.com is not a valid event'],
		});
		const error = await api.serviceHooks
			.create(ctx, {
				organization_id_or_slug: 'acme',
				project_id_or_slug: 'web',
				url: 'nope',
				events: ['alice@example.com'],
			})
			.catch((e: unknown) => e);
		expect((error as Error).message).toBe(
			'Sentry request failed (HTTP 400): rejected url, events',
		);
	});

	it('cuts emails and the key from Sentry’s detail', async () => {
		reply(400, {
			detail: 'alice@example.com cannot use fixture-token here',
		});
		await expect(
			api.members.list(ctx, { organization_id_or_slug: 'acme' }),
		).rejects.toThrow(
			'Sentry request failed (HTTP 400): [redacted] cannot use [redacted] here',
		);
	});

	it('does not repeat a create when the connection drops, but lets a read be retried', async () => {
		jest
			.mocked(global.fetch)
			.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await api.serviceHooks
			.create(ctx, {
				organization_id_or_slug: 'acme',
				project_id_or_slug: 'web',
				url: 'https://example.com/hook',
				events: ['event.alert'],
			})
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(SentryAPIError);
		expect((error as SentryAPIError).code).toBe('no_answer');
		// The plugin's NETWORK_ERROR handler matches none of these words.
		expect((error as Error).message).not.toMatch(
			/network|connection|fetch failed|econn|etimedout|enotfound/i,
		);
		jest
			.mocked(global.fetch)
			.mockRejectedValueOnce(new TypeError('fetch failed'));
		await expect(
			api.members.list(ctx, { organization_id_or_slug: 'acme' }),
		).rejects.toThrow('fetch failed');
	});

	it('waits out a 429 and retries', async () => {
		reply(429, { detail: 'slow down' }, { 'retry-after': '0' });
		reply(200, [], {});
		await expect(
			api.members.list(ctx, { organization_id_or_slug: 'acme' }),
		).resolves.toEqual({ items: [], nextCursor: null, hasMore: false });
		expect(calls).toHaveLength(2);
	});

	it('refuses unknown fields and missing path values before calling Sentry', async () => {
		await expect(
			api.members.list(ctx, {
				organization_id_or_slug: 'acme',
				nope: 1,
			} as never),
		).rejects.toThrow(
			'Invalid Sentry request for members.list: 1 unknown field; members.list takes organization_id_or_slug, query, cursor',
		);
		await expect(api.members.get(ctx, {} as never)).rejects.toThrow(
			/Invalid Sentry request for members\.get: organization_id_or_slug: /,
		);
		expect(calls).toHaveLength(0);
	});

	it('refuses a path value that would leave its route', () => {
		expect(() => encodeSentryPathValue('version', '..')).toThrow(
			'Invalid Sentry path value: version',
		);
		expect(() => encodeSentryPathValue('version', '')).toThrow(
			'Empty Sentry path value: version',
		);
		expect(encodeSentryPathValue('version', '../x')).toBe('..%2Fx');
	});

	it('returns a response that drifted from the schema as Sentry sent it, with a warning', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		reply(200, { id: 5 });
		// The declared types follow Sentry's schema. A response that doesn't
		// match it (here a numeric id) comes back unchanged, and the warning
		// names what differed.
		const result: unknown = await api.serviceHooks.get(ctx, {
			organization_id_or_slug: 'acme',
			project_id_or_slug: 'web',
			hook_id: 'h1',
		});
		expect(result).toEqual({ id: 5 });
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining(
				'Unexpected Sentry response for serviceHooks.get: id: Invalid input',
			),
		);
	});
});

/** A value that fits a schema, for calling every operation. */
function sample(schema: OpenApiSchema, depth = 0): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), depth);
	if (schema.enum) return schema.enum.find((value) => value !== null);
	if (schema.const !== undefined) return schema.const;
	const choice = schema.anyOf?.[0] ?? schema.oneOf?.[0];
	if (choice) return sample(choice, depth);
	if (schema.allOf)
		return Object.assign(
			{},
			...schema.allOf.map((part) => sample(part, depth) as object),
		);
	if (schema.format === 'binary') return { base64: 'aGk=', filename: 'a.txt' };
	if (schema.type === 'integer' || schema.type === 'number')
		return schema.minimum ?? 1;
	if (schema.type === 'boolean') return true;
	if (schema.type === 'string') {
		const length = Math.max(schema.minLength ?? 1, 1);
		const candidates = [
			'x'.repeat(length),
			'7',
			'a'.repeat(32),
			'a'.repeat(40),
			'/x',
			'https://example.com/x',
			'xyz',
			'1d',
		];
		const pattern = schema.pattern ? new RegExp(schema.pattern) : undefined;
		return (
			candidates.find(
				(value) => value.length >= length && (!pattern || pattern.test(value)),
			) ?? candidates[0]
		);
	}
	if (schema.type === 'array')
		return Array.from({ length: Math.max(schema.minItems ?? 0, 1) }, () =>
			sample(schema.items ?? {}, depth + 1),
		);
	if (schema.type === 'object' || schema.properties) {
		const result: Record<string, unknown> = {};
		for (const field of schema.required ?? [])
			result[field] =
				depth > 6 ? {} : sample(schema.properties?.[field] ?? {}, depth + 1);
		return result;
	}
	return 'x';
}

describe('every generated operation', () => {
	it.each([...sentryOperationIds].sort())(
		'%s sends its method, path and required fields',
		async (id) => {
			const operation = sentryOperation(id);
			const input = sample(operation.input) as Record<string, unknown>;
			expect(inputSchema(id).safeParse(input).success).toBe(true);
			reply(
				operation.response === 'empty' ? 204 : 200,
				operation.response === 'empty' ? undefined : {},
			);
			const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
			const [group, name] = id.split('.') as [string, string];
			const endpoint = (
				api as unknown as Record<
					string,
					Record<string, (c: SentryContext, i: unknown) => Promise<unknown>>
				>
			)[group]?.[name];
			await endpoint?.(ctx, input);
			warn.mockRestore();
			const [call] = calls;
			expect(call?.init.method).toBe(operation.method);
			let path = operation.path;
			for (const [field, location, wire] of operation.fields)
				if (location === 'path')
					path = path.replace(
						`{${wire}}`,
						encodeURIComponent(String(input[field])),
					);
			expect(new URL(call?.url ?? '').pathname).toBe(`/api/0${path}`);
			const body = call?.init.body;
			if (operation.request === 'json') {
				const sent = JSON.parse(String(body)) as Record<string, unknown>;
				for (const [field, location, wire] of operation.fields)
					if (location === 'body' && input[field] !== undefined)
						expect(sent[wire]).toEqual(input[field]);
			} else if (operation.request === 'multipart') {
				expect(body).toBeInstanceOf(FormData);
			} else {
				expect(body).toBeUndefined();
			}
			const query = new URL(call?.url ?? '').searchParams;
			for (const [field, location, wire] of operation.fields)
				if (location === 'query' && input[field] !== undefined)
					expect(query.has(wire)).toBe(true);
		},
	);
});

describe('event log', () => {
	it('logs the route ids, never a share id or a body', async () => {
		logged.mockClear();
		reply(201, { id: 'h1' });
		await api.serviceHooks.create(ctx, {
			organization_id_or_slug: 'acme',
			project_id_or_slug: 'web',
			url: 'https://example.com/secret-hook',
			events: ['event.alert'],
		});
		expect(logged).toHaveBeenLastCalledWith(
			ctx,
			'sentry.serviceHooks.create',
			{
				operationId: 'serviceHooks.create',
				organization_id_or_slug: 'acme',
				project_id_or_slug: 'web',
			},
			'completed',
		);
		reply(200, { id: '9' });
		await api.issues.getShared(ctx, {
			organization_id_or_slug: 'acme',
			share_id: 'grants-read-access',
		});
		expect(logged).toHaveBeenLastCalledWith(
			ctx,
			'sentry.issues.getShared',
			{ operationId: 'issues.getShared', organization_id_or_slug: 'acme' },
			'completed',
		);
	});
});
