// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { leonardo } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = leonardo({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).leonardo.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://cloud.leonardo.ai/api/rest' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));
			if (id.startsWith('blueprint') && Array.isArray(data)) {
				await expect(call(c.id, c.args)).rejects.toThrow();
				continue;
			}
			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'models.listAvailable') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ productionApiAvailableModels: [] }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'leonardo');
		const { leonardo: account } = createCorsair({
			plugins: [leonardo()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.models.listAvailable({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('rejects a blueprint error returned with HTTP 200', async () => {
	mock.mockResolvedValueOnce(Response.json([{ message: key }]));
	await expect(
		api.blueprints.get({ id: 'f22fb456-a0ff-4d67-9d31-eb35bfd2beb5' }),
	).rejects.toThrow('Invalid or empty');
});
it('unwraps a synchronous receipt and checks both image guidance arrays', async () => {
	const c = cases.find((c) => c.id === 'generations.sync')!;
	mock.mockResolvedValueOnce(Response.json({ generateSync: c.response }));
	expect(await call(c.id, c.args)).toEqual(c.response);
	for (const key of ['image_reference', 'background_image_reference']) {
		const guidances = {
			image_reference: [{ image: { type: 'UPLOADED', id: 'example' } }],
			[key]: [{ image: true }],
		};
		await expect(
			call(c.id, { body: { model: 'remove-bg', parameters: { guidances } } }),
		).rejects.toThrow('Invalid');
	}
	expect(mock).toHaveBeenCalledTimes(1);
});

it('never sends the API key or follows redirects during storage transfers', async () => {
	const url = 'https://example.s3.amazonaws.com/';
	mock
		.mockResolvedValueOnce(
			Response.json({
				metadata: {},
				uploadInitImage: { id: 'slot', url, fields: '{"key":"upload"}' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.uploads.prepareInitImage({
		body: { extension: 'png' },
		file: {
			fileName: 'image.png',
			contentType: 'image/png',
			contentBase64: 'dGVzdA==',
		},
	});
	expect(mock.mock.calls[1]?.[0]).toBe(url);
	expect(mock.mock.calls[1]?.[1]?.body).toBeInstanceOf(FormData);
	mock
		.mockResolvedValueOnce(
			Response.json({
				generations_by_pk: {
					generated_images: [{ url: 'https://cdn.leonardo.ai/test.png' }],
				},
			}),
		)
		.mockResolvedValueOnce(new Response('test'));
	const result = await api.generations.get({ id: 'job', downloadIndex: 0 });
	expect(result.download?.contentBase64).toBe('dGVzdA==');
	for (const index of [1, 3]) {
		const init = mock.mock.calls[index]![1];
		expect(init?.redirect).toBe('manual');
		expect(new Headers(init?.headers).has('authorization')).toBe(false);
	}
});

it('validates media types and requires source images for transformations', () => {
	const file = {
		contentBase64: 'dGVzdA==',
		fileName: 'movie.mp4',
		contentType: 'video/mp4',
	};
	const media = endpointSchemas['uploads.prepareMedia'].input;
	expect(media.safeParse({ body: { extension: 'mp4' }, file }).success).toBe(
		true,
	);
	expect(
		media.safeParse({
			body: { extension: 'mp3', originalFilename: 'track.mp3' },
			file: { ...file, contentType: 'audio/mpeg' },
		}).success,
	).toBe(true);
	expect(
		media.safeParse({
			body: { extension: 'png' },
			file: { ...file, contentType: 'image/png' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['variations.unzoom'].input.safeParse({ body: {} }).success,
	).toBe(false);
	expect(
		endpointSchemas['variations.upscaleUniversal'].input.safeParse({ body: {} })
			.success,
	).toBe(false);
});

it('delivers inline images from paid operations as files', async () => {
	const result = {
		contentType: 'image/png',
		contentBase64: 'dGVzdA==',
		byteLength: 4,
	};
	mock.mockResolvedValueOnce(
		Response.json({
			generateSync: {
				id: 'job',
				results: [{ contentType: 'image/png', dataB64: 'dGVzdA==' }],
			},
		}),
	);
	const c = cases.find((c) => c.id === 'generations.sync')!;
	expect(await call(c.id, c.args)).toEqual({
		id: 'job',
		results: [{ contentType: 'image/png', file: result }],
	});
	for (const id of [
		'variations.refine',
		'variations.generateLcm',
		'variations.upscaleAlchemy',
	] as const) {
		mock.mockResolvedValueOnce(
			Response.json({
				lcmGenerationJob: { imageDataUrl: ['data:image/png;base64,dGVzdA=='] },
			}),
		);
		expect(
			await call(id, {
				body: {
					prompt: 'Sky',
					imageDataUrl: { base64: 'dGVzdA==', contentType: 'image/png' },
				},
			}),
		).toEqual({ lcmGenerationJob: { files: [result] } });
	}
});
it('reports the completed step if storage fails', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				uploadInitImage: {
					id: 'slot',
					url: 'https://example.s3.amazonaws.com/',
					fields: '{}',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		api.uploads.prepareInitImage({
			body: { extension: 'png' },
			file: { base64: 'dGVzdA==', contentType: 'image/png' },
		}),
	).rejects.toThrow('created the upload slot');
	mock
		.mockResolvedValueOnce(
			Response.json({
				generations_by_pk: {
					generated_images: [{ url: 'https://cdn.leonardo.ai/test.png' }],
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		api.generations.get({ id: 'job', downloadIndex: 0 }),
	).rejects.toThrow('CDN download failed');
});
it('uploads video using the dedicated media slot', async () => {
	const c = cases.find((c) => c.id === 'uploads.prepareMedia')!;
	mock
		.mockResolvedValueOnce(
			Response.json({
				uploadMedia: {
					id: 'slot',
					url: 'https://example.s3.amazonaws.com/',
					fields: '{}',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await call(c.id, {
		...c.args,
		file: {
			filename: 'track.mp4',
			contentType: 'video/mp4',
			base64: 'dGVzdA==',
		},
	});
	const form = mock.mock.calls[1]?.[1]?.body as FormData;
	expect(form.get('file')).toMatchObject({
		name: 'track.mp4',
		type: 'video/mp4',
	});
});
it('checks common generation options and required parameters for each selected model', () => {
	const schema = endpointSchemas['generations.submit'].input;
	const valid = {
		model: 'flux-dev',
		parameters: { width: 1024, height: 1024, prompt: 'Blue sky' },
	};
	expect(schema.safeParse({ body: valid }).success).toBe(true);
	expect(
		schema.safeParse({ body: { ...valid, parameters: { width: 1024 } } })
			.success,
	).toBe(false);
	expect(
		schema.safeParse({
			body: { ...valid, parameters: { prompt: 'Blue sky', width: false } },
		}).success,
	).toBe(false);
});
// Successful list shapes follow https://docs.leonardo.ai/docs/getting-started
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'models.listAvailable',
		'blueprints.listVersions',
		'blueprintExecutions.listGenerations',
		'elements.list',
		'models.listPlatform',
		'blueprints.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['generations.submit', 'models.listAvailable'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'generations.submit',
		);
	}
});
// https://docs.leonardo.ai/reference/creategeneration
it('accepts both documented async job receipts and newly released models', async () => {
	const receipt = {
		generationId: '1f1f8e30-061c-6c70-ab67-ea7ed46f6710',
		cost: { amount: '0.7071', unit: 'DOLLARS' },
		apiCreditCost: null,
	};
	for (const data of [{ generate: receipt }, receipt]) {
		mock.mockResolvedValueOnce(Response.json(data));
		expect(
			await api.generations.submit({
				body: {
					model: 'pixverse/pixverse-v7',
					parameters: { prompt: 'Blue sky' },
				},
			}),
		).toEqual(receipt);
	}
});
it.each(['generations.submit', 'generations.sync'] as const)(
	'reports HTTP 200 refusals without suggesting a retry for %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json([
				{
					message: 'An error occurred.',
					extensions: {
						code: 'BadRequestException',
						statusCode: 400,
						details: {
							code: 'VALIDATION_ERROR',
							message: 'parameters.prompt is required',
							errors: [
								{
									code: 'VALIDATION_ERROR',
									message: 'parameters.prompt is required',
								},
							],
						},
					},
					locations: [],
					path: [],
				},
			]),
		);
		const failure = await call(id, c.args).catch((err: unknown) => err);
		expect(failure).toMatchObject({ status: 400 });
		expect(String(failure)).toContain('VALIDATION_ERROR');
		expect(String(failure)).not.toContain('retrying');
	},
);
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'models.listAvailable')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each(['123', '!!!'])(
	'keeps %s credentials out of errors',
	async (secret) => {
		const client = createCorsair({
			plugins: [leonardo({ key: secret })],
		}).leonardo;
		mock.mockResolvedValueOnce(new Response(secret, { status: 403 }));
		const e = await client.api.models
			.listAvailable({})
			.catch((failure: unknown) => failure);
		expect(e).toBeInstanceOf(ApiError);
		expect(String(e)).not.toContain(secret);
	},
);

it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [leonardo({ key: invalid })],
	}).leonardo;
	const error = await client.api.models
		.listAvailable({})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'models.listAvailable')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_key: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'models.listAvailable')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'generations.submit')!;
	const error = await call(c.id, {
		...c.args,
		['body']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('body');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
