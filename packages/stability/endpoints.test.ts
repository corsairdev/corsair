// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { stability } from './index';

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
const plugin = stability({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).stability.api;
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
		mock.mockResolvedValueOnce(
			c.id.startsWith('audio2.') || c.id === 'audio.getResult'
				? new Response('test', {
						headers: {
							'Content-Type': 'audio/wav',
							seed: '7',
							'finish-reason': 'SUCCESS',
						},
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.stability.ai' + c.path);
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
		if (c.path.startsWith('/v2beta/audio/stable-audio')) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart form');
			const fields: Record<string, string> = {};
			for (const [k, v] of form.entries())
				fields[k] =
					typeof v === 'string'
						? v
						: Buffer.from(await v.arrayBuffer()).toString('base64');
			expect(fields).toEqual(c.args.body);
		} else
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
	const resolve = (s: object, keys?: object, op = 'user.getBalance') =>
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
	mock.mockResolvedValueOnce(Response.json({ credits: 1 }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'stability');
		const { stability: account } = createCorsair({
			plugins: [stability()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.user.getBalance({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('preserves the pending audio receipt', async () => {
	mock.mockResolvedValueOnce(reply({ id: 'job', status: 'in-progress' }, 202));
	expect(await api.audio.getResult({ id: 'job' })).toEqual({
		id: 'job',
		status: 'in-progress',
	});
});
it('accepts a healthy model before profiling or training', async () => {
	const c = cases.find((c) => c.id === 'models.get')!;
	const wire = {
		...(c.response as object),
		error: null,
		profile: null,
		training_run: null,
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({
		error: null,
		profile: null,
		training_run: null,
	});
});
it('accepts supported audio lengths and full Signature Model strength', () => {
	const audio = Buffer.alloc(18100000).toString('base64');
	expect(
		endpointSchemas['audio2.transform'].input.safeParse({
			body: { prompt: 'Birds', audio },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['audio.generate'].input.safeParse({
			body: { prompt: 'Birds', fine_tunes: [{ id: 'model', strength: 2 }] },
		}).success,
	).toBe(true);
});

it('requires exactly three bounded sample prompts for creation', () => {
	const c = cases.find((x) => x.id === 'models.create')!;
	for (const sample_prompts of [
		['only one'],
		['a', 'b', 'c', 'd'],
		['a', 'b', 'c'.repeat(1001)],
	])
		expect(
			endpointSchemas['models.create'].input.safeParse({
				body: { ...(c.args.body as object), sample_prompts },
			}).success,
		).toBe(false);
});
it('holds binary audio as a file, retains generation metadata and sends the original MP3 last', async () => {
	mock.mockResolvedValueOnce(
		new Response('audio bytes', {
			headers: {
				'content-type': 'audio/mpeg',
				seed: '7',
				'finish-reason': 'SUCCESS',
			},
		}),
	);
	const result = await api.audio2.transform({
		body: {
			prompt: 'Rain',
			audio: {
				base64: 'dGVzdA==',
				filename: 'source.mp3',
				contentType: 'audio/mpeg',
			},
		},
	});
	expect(result).toMatchObject({
		byteLength: 11,
		contentType: 'audio/mpeg',
		seed: '7',
		finishReason: 'SUCCESS',
	});
	const init = mock.mock.calls[0]![1]!;
	expect(new Headers(init.headers).get('accept')).toBe('audio/*');
	const form = init.body as FormData;
	expect(Array.from(form.keys()).pop()).toBe('audio');
	expect(form.get('audio')).toMatchObject({
		type: 'audio/mpeg',
		name: 'source.mp3',
	});
});
it('returns a full-length WAV above 25 MiB', async () => {
	const size = 33516044;
	mock.mockResolvedValueOnce(
		new Response(new Uint8Array(size), {
			headers: { 'content-type': 'audio/wav' },
		}),
	);
	const value = await api.audio.getResult({ id: 'job' });
	expect(value).toMatchObject({ byteLength: size, contentType: 'audio/wav' });
});
it('uploads a training track with the granted length and no API credentials', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			uploads: [
				{
					filename: 'x.wav',
					method: 'PUT',
					url: 'https://example.s3.amazonaws.com/track',
					headers: { 'content-length': '4' },
					url_expires_at: '2026-12-22T00:00:00Z',
				},
			],
		}),
	);
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await api.models.requestUploadUrls({
		id: 'model',
		body: { files: [{ filename: 'x.wav', size_bytes: 4 }] },
		source: { base64: 'dGVzdA==', filename: 'x.wav' },
	});
	const init = mock.mock.calls[1]![1]!;
	expect(init.method).toBe('PUT');
	expect(new Headers(init.headers).has('authorization')).toBe(false);
});

it('normalizes a numeric pending job identifier to text', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await api.audio.getResult({ id: 123 })).toEqual({
		id: '123',
		status: 'in-progress',
	});
});
it('includes multipart overhead in the preflight size limit', async () => {
	const bytes = Buffer.alloc(49999998).toString('base64');
	await expect(
		api.audio2.transform({
			body: {
				prompt: 'Sky',
				audio: {
					base64: bytes,
					filename: 'song.wav',
					contentType: 'audio/wav',
				},
			},
		}),
	).rejects.toThrow('Multipart request');
	expect(mock).not.toHaveBeenCalled();
});
it('retains storage throttling details without exposing the upload URL', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			uploads: [
				{
					filename: 'x.wav',
					method: 'PUT',
					url: 'https://example.s3.amazonaws.com/track?signature=' + key,
					headers: { 'content-length': '4' },
					url_expires_at: '2026-12-22T00:00:00Z',
				},
			],
		}),
	);
	mock.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '3' } }),
	);
	const failure = await api.models
		.requestUploadUrls({
			id: 'model',
			body: { files: [{ filename: 'x.wav', size_bytes: 4 }] },
			source: { base64: 'dGVzdA==', filename: 'x.wav' },
		})
		.catch((e: unknown) => e);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({ status: 429, retryAfter: 3000 });
	expect(String(failure)).not.toContain(key);
});
// Successful list shapes follow https://docs.stability.ai/api-reference
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of ['models.list'] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['audio2.generate', 'user.getBalance'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'audio2.generate',
		);
	}
});
it('includes a Stability error name without exposing its details', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ id: 'x', name: 'invalid_state', errors: [key] },
			{ status: 400 },
		),
	);
	const failure = await api.user.getBalance({}).catch((e: unknown) => e);
	expect(String(failure)).toContain('invalid_state');
	expect(String(failure)).not.toContain(key);
});
it.each(['123', '!!!'])(
	'keeps %s credentials out of errors',
	async (secret) => {
		const client = createCorsair({
			plugins: [stability({ key: secret })],
		}).stability;
		mock.mockResolvedValueOnce(new Response(secret, { status: 403 }));
		const e = await client.api.user
			.getBalance({})
			.catch((failure: unknown) => failure);
		expect(e).toBeInstanceOf(ApiError);
		expect(String(e)).not.toContain(secret);
	},
);

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'models.remove')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [stability({ key: invalid })],
	}).stability;
	const error = await client.api.user.getBalance({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'user.getBalance')!;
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
	const c = cases.find((v) => v.id === 'user.getBalance')!;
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
	const c = cases.find((c) => c.id === 'audio.getResult')!;
	const error = await call(c.id, {
		...c.args,
		['id']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('id');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
