import assert from 'node:assert/strict';
import { createCorsair } from 'corsair/core';
import { ApiError, downloadPublicFile } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

import { ADOBEFIREFLY_API_BASE, adobefireflyErrorMessage } from './client';
import { adobefireflyEndpointsNested } from './endpoints/catalog';
import {
	adobefireflyDefinitions,
	adobefireflyOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AdobeFireflyContext } from './index';
import { adobefirefly } from './index';

// Every call goes through the real client; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a Blob.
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

const KEY = 'mock-adobefirefly-key';

function ctx(options: Record<string, string> = {}): AdobeFireflyContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: JSON.stringify({ clientId: 'fixture-client', token: KEY }),
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AdobeFireflyContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: AdobeFireflyContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = adobefireflyEndpointsNested;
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
		current = adobefireflyDefinitions[current.$ref];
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
	it.each(adobefireflyOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'empty') {
				reply(204, undefined);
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
			if (operation.response === 'empty') {
				expect(result).toEqual({ ok: true, status: 204 });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(ADOBEFIREFLY_API_BASE);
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
			expect(calls[0]?.headers['x-api-key']).toBe('fixture-client');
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
		for (const o of adobefireflyOperations) {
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
		const operation = adobefireflyOperations.find(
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
		const operation = adobefireflyOperations.find(
			(o) =>
				o.method === 'GET' &&
				o.response === 'json' &&
				resolveSchema(o.output).type === 'object',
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
		const operation = adobefireflyOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('AdobeFirefly 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(
			adobefireflyErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('AdobeFirefly 404: gone');
		expect(adobefireflyErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'AdobeFirefly 400: nope',
		);
		expect(
			adobefireflyErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('AdobeFirefly 400: nested');
		expect(
			adobefireflyErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('AdobeFirefly 422: name: field required');
		expect(adobefireflyErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'AdobeFirefly 502: Bad Gateway',
		);
	});
});

it('uses Adobe IMS client credentials and renews after a write 401', async () => {
	const corsair = createCorsair({
		plugins: [
			adobefirefly({
				clientId: 'test-firefly-client',
				clientSecret: 'test-firefly-secret',
			}),
		],
	});
	reply(200, { access_token: 'first-access', expires_in: 86399 });
	reply(401, { message: 'Expired access' });
	reply(200, { access_token: 'second-access', expires_in: 86399 });
	reply(202, {
		jobId: 'urn:ff:jobs:sample',
		statusUrl: 'https://firefly-api.adobe.io/v3/status/urn:ff:jobs:sample',
	});
	const input = { prompt: 'A fox in the snow' };
	await expect(
		corsair.adobefirefly.api.images.generate(input),
	).rejects.toMatchObject({ status: 401 });
	await expect(
		corsair.adobefirefly.api.images.generate(input),
	).resolves.toMatchObject({ jobId: 'urn:ff:jobs:sample' });
	expect(calls.map(({ url, headers }) => [url, headers.authorization])).toEqual(
		[
			['https://ims-na1.adobelogin.com/ims/token/v3', undefined],
			[
				'https://firefly-api.adobe.io/v3/images/generate-async',
				'Bearer first-access',
			],
			['https://ims-na1.adobelogin.com/ims/token/v3', undefined],
			[
				'https://firefly-api.adobe.io/v3/images/generate-async',
				'Bearer second-access',
			],
		],
	);
	expect(new URLSearchParams(String(calls[0]?.body)).get('grant_type')).toBe(
		'client_credentials',
	);
	expect(new URLSearchParams(String(calls[0]?.body)).get('client_secret')).toBe(
		'test-firefly-secret',
	);
});

it('uploads raw image bytes with the selected MIME type', async () => {
	reply(200, { images: [{ id: 'upload-1' }] });
	await expect(
		endpointFor('storage.uploadImage')(ctx(), {
			content_type: 'image/png',
			file: { base64: 'AAECAw==', filename: 'sample.png' },
		}),
	).resolves.toMatchObject({ images: [{ id: 'upload-1' }] });
	const call = calls[0];
	expect(call).toMatchObject({
		url: 'https://firefly-api.adobe.io/v2/storage/image',
		method: 'POST',
		headers: { 'content-type': 'image/png' },
	});
	expect(new Uint8Array(await (call?.body as Blob).arrayBuffer())).toEqual(
		new Uint8Array([0, 1, 2, 3]),
	);
});

it('keeps job IDs and masks signed result URLs', async () => {
	const result = {
		jobId: 'urn:ff:jobs:sample',
		status: 'succeeded',
		result: {
			outputs: [
				{
					image: {
						url: 'https://cdn.example.test/sample?X-Amz-Signature=access-secret',
					},
					seed: 7,
				},
			],
		},
	};
	reply(200, result);
	await expect(
		endpointFor('jobs.get')(ctx(), { jobId: 'urn:ff:jobs:sample' }),
	).resolves.toMatchObject({
		jobId: 'urn:ff:jobs:sample',
		result: { outputs: [{ image: { url: '[REDACTED]' }, seed: 7 }] },
	});
	expect(calls[0]?.url).toBe(
		'https://firefly-api.adobe.io/v3/status/urn%3Aff%3Ajobs%3Asample',
	);
});

it('masks digit-only API credentials and preserves an ordinary numeric value', async () => {
	const context = {
		...ctx(),
		key: JSON.stringify({ clientId: 'fixture-client', token: '4182' }),
	};
	reply(403, { message: 'Rejected 4182', data: [4182, 250] });
	await expect(
		endpointFor('images.generate')(context, {
			prompt: 'A snow-covered tree',
			negativePrompt: '',
		}),
	).rejects.toMatchObject({
		status: 403,
		message: 'AdobeFirefly 403: Rejected [REDACTED]',
		body: { data: ['[REDACTED]', 250] },
	});
});

it('supplies the required Image5 and video model headers', async () => {
	reply(200, { jobId: 'image-1' });
	await endpointFor('images.generateImage5')(ctx(), {
		prompt: 'A scene',
		aspectRatio: '16:9',
	});
	reply(202, { jobId: 'video-1' });
	await endpointFor('videos.generate')(ctx(), { prompt: 'A moving scene' });
	expect(calls.map((entry) => entry.headers['x-model-version'])).toEqual([
		'image5',
		'video1_standard',
	]);
});

it('rejects reference images with a fixed ratio before contacting Adobe', async () => {
	await expect(
		endpointFor('images.generateImage5')(ctx(), {
			prompt: 'A scene',
			aspectRatio: '16:9',
			referenceBlobs: [{ source: { uploadId: 'upload-1' } }],
		}),
	).rejects.toThrow(/automatic aspect ratio/);
	expect(calls).toHaveLength(0);
});

it('validates composite source locators before contacting Adobe', async () => {
	const background = {
		image: { source: { uploadId: 'background-upload' } },
		fillAreaMask: { source: { uploadId: 'mask-upload' } },
	};
	await expect(
		endpointFor('images.preciseComposite')(ctx(), {
			background,
			object: { image: { source: {} } },
		}),
	).rejects.toThrow(/exactly one URL or upload ID/);
	expect(calls).toHaveLength(0);
});

it('downloads an asset from the published video result shape', async () => {
	const url = 'https://storage.example.test/video.mp4?sig=hidden';
	const result = {
		jobId: 'urn:ff:jobs:example',
		status: 'succeeded',
		result: { outputs: [{ video: { url }, seed: 1 }] },
	};
	reply(200, result);
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: new Uint8Array([1, 2, 3]),
		contentType: 'video/mp4',
		filename: 'sample.mp4',
	} as Awaited<ReturnType<typeof downloadPublicFile>>);
	await expect(
		endpointFor('jobs.get')(ctx(), {
			jobId: 'urn:ff:jobs:example',
			download: true,
		}),
	).resolves.toEqual({
		contentBase64: 'AQID',
		contentType: 'video/mp4',
		filename: 'sample.mp4',
		byteLength: 3,
	});
	expect(jest.mocked(downloadPublicFile).mock.calls[0]?.[0]).toBe(url);
	reply(200, result);
	const summary = await endpointFor('jobs.get')(ctx(), {
		jobId: 'urn:ff:jobs:example',
	});
	expect(JSON.stringify(summary)).not.toContain('sig=hidden');
});

it('returns an explicitly requested video over the default inline limit in the SDK', async () => {
	const url = 'https://storage.example.test/video.mp4?sig=hidden';
	reply(200, {
		jobId: 'urn:ff:jobs:example',
		status: 'succeeded',
		result: { outputs: [{ video: { url } }] },
	});
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: new Uint8Array(1_000_000),
		contentType: 'video/mp4',
		filename: 'sample.mp4',
	} as Awaited<ReturnType<typeof downloadPublicFile>>);
	const output = await endpointFor('jobs.get')(ctx(), {
		jobId: 'urn:ff:jobs:example',
		download: true,
	});
	expect(output).toMatchObject({
		byteLength: 1_000_000,
		contentBase64: expect.any(String),
	});
});

it('masks keys containing an echoed API token from provider errors', async () => {
	reply(403, {
		message: 'Request rejected',
		reason: 'policy',
		nested: { [KEY]: 'echo', safe: 1 },
	});
	const error = await endpointFor('images.generate')(ctx(), {
		prompt: 'A sample scene',
	}).catch((value: unknown) => value);
	expect(JSON.stringify(error)).not.toContain(KEY);
	expect(error).toMatchObject({ body: { nested: { safe: 1 } } });
});
