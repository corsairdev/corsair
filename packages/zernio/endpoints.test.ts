import { createCorsair } from 'corsair/core';
import { ZERNIO_API_BASE } from './client';
import { zernioEndpointsNested } from './endpoints/catalog';
import { zernioDefinitions, zernioOperations } from './endpoints/manifest';
import type { ZernioContext } from './index';
import { zernio } from './index';

// Examples have different query types. Mirror the declared wire format when comparing them.
function queryValue(value: unknown, join?: string) {
	return Array.isArray(value) && join ? value.join(join) : value;
}
// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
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
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'test-key';

function ctx(options: Record<string, string> = {}): ZernioContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ZernioContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: ZernioContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = zernioEndpointsNested;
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
		current = zernioDefinitions[current.$ref];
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
	it.each(zernioOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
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
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(ZERNIO_API_BASE);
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
			if (operation.request === 'json') {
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

it('sends a draft and its idempotency key through the SDK', async () => {
	const post = {
		_id: '507f1f77bcf86cd799439011',
		status: 'draft',
		content: 'Release notes',
	};
	reply(201, { post });
	const api = createCorsair({
		plugins: [zernio({ key: KEY, permissions: { mode: 'open' } })],
	}).zernio.api;
	const result = await api.posts.create({
		content: 'Release notes',
		isDraft: true,
		idempotencyKey: 'ce307882-7e23-4559-87d5-21f12b932279',
	});
	expect(result).toMatchObject({ post });
	expect(calls[0]?.url).toBe('https://zernio.com/api/v1/posts');
	expect(calls[0]?.headers['idempotency-key']).toBe(
		'ce307882-7e23-4559-87d5-21f12b932279',
	);
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		content: 'Release notes',
		isDraft: true,
	});
});

it('uploads the supplied CSV bytes and puts dryRun in the query', async () => {
	reply(200, { dryRun: true });
	const csv =
		'post_content,platforms,profiles,is_draft\nRelease notes,linkedin,MyProfile,true\n';
	await endpointFor('posts.bulkUpload')(ctx(), {
		dryRun: true,
		file: {
			base64: Buffer.from(csv).toString('base64'),
			filename: 'posts.csv',
			contentType: 'text/csv',
		},
	});
	const upload = (calls[0]?.body as FormData).get('file') as File;
	expect(upload.name).toBe('posts.csv');
	expect(await upload.text()).toBe(csv);
	expect(upload.type).toBe('text/csv');
	expect(new URL(calls[0]!.url).searchParams.get('dryRun')).toBe('true');
	expect((calls[0]?.body as FormData).has('dryRun')).toBe(false);
});

it('rejects a missing CSV or webhook identifier before sending a request', async () => {
	for (const id of [
		'posts.bulkUpload',
		'webhookEndpoints.update',
		'webhookEndpoints.delete',
	]) {
		await expect(endpointFor(id)(ctx(), {})).rejects.toThrow('Invalid input');
	}
	expect(calls).toHaveLength(0);
});

it('allows time for a Drive copy on post creation', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	reply(201, { post: { status: 'draft' } });
	await endpointFor('posts.create')(ctx(), {
		isDraft: true,
		mediaItems: [{ type: 'image', url: 'https://example.com/photo.jpg' }],
	});
	expect(timeout).toHaveBeenCalledWith(300_000);
});

it('returns only the recognized code for an in-flight post', async () => {
	reply(409, {
		code: 'idempotency_conflict',
		details: { content: 'private draft' },
	});
	const call = endpointFor('posts.create')(ctx(), { isDraft: true });
	await expect(call).rejects.toHaveProperty('status', 409);
	await expect(call).rejects.toHaveProperty('body', {
		code: 'idempotency_conflict',
	});
});

it('attempts a rate-limited YouTube thumbnail upload once', async () => {
	reply(429, { code: 'uploadRateLimitExceeded' });
	await expect(
		endpointFor('posts.updateMetadata')(ctx(), {
			postId: 'post-1',
			platform: 'youtube',
			thumbnailUrl: 'https://example.com/photo.jpg',
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(calls).toHaveLength(1);
});

it('keeps the native ID for external posts and the Zernio ID for authored posts', async () => {
	const api = createCorsair({ plugins: [zernio({ key: KEY })] }).zernio.api;
	reply(200, {
		posts: [{ platform: 'facebook', platformPostId: 'native-123' }],
	});
	const external = await api.posts.list({
		source: 'external',
		accountId: 'account-1',
	});
	expect(external.posts?.[0]?.platformPostId).toBe('native-123');
	reply(200, { posts: [{ _id: 'post-1', content: 'Hello' }] });
	expect((await api.posts.list({})).posts?.[0]?._id).toBe('post-1');
});
