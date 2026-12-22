// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { hostinger } from './index';
import * as transfers from './transfer';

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
const plugin = hostinger({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).hostinger.api;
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
		if (c.id === 'hosting.uploadFile')
			mock
				.mockResolvedValueOnce(new Response(null, { status: 201 }))
				.mockResolvedValueOnce(
					new Response(null, {
						status: 204,
						headers: { 'Upload-Offset': '2' },
					}),
				);
		if (c.id === 'ecommerce.uploadProductImage')
			mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const exporter =
			c.id === 'ecommerce.exportProducts'
				? jest
						.spyOn(transfers, 'download')
						.mockResolvedValue(
							transfers.output(Buffer.from('sku'), 'text/csv', 'products.csv'),
						)
				: undefined;
		const result = await call(c.id, c.args);
		exporter?.mockRestore();
		if (c.id === 'hosting.uploadFile') {
			expect(result).toEqual({ path: 'pages/file.txt', byteLength: 2 });
			const [url, init] = mock.mock.calls[2]!;
			expect(String(url)).toBe(
				'https://srv12345-files.hstgr.io/pages/file.txt?override=true',
			);
			expect(init?.method).toBe('PATCH');
			expect(init?.body).toEqual(new Uint8Array([72, 105]));
			expect(new Headers(init?.headers).has('authorization')).toBe(false);
		}
		if (c.id === 'ecommerce.uploadProductImage') {
			expect(result).toEqual({ object_name: 'example.png' });
			expect(mock.mock.calls[1]?.[1]?.body).toBeInstanceOf(FormData);
		}

		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://developers.hostinger.com' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (
				(c.id === 'hosting.uploadFile' && name === 'path') ||
				name === 'file' ||
				name === 'body' ||
				value == null ||
				pathNames.has(name)
			)
				continue;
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
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'vps.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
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
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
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
const examples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
it.each(examples)('accepts the published $id response', (c) => {
	expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and removes nested credentials', async () => {
	const c = cases.find((item) => item.id === 'vps.list')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	if (item && typeof item === 'object')
		Object.assign(item, {
			labels: { env: 'prod', token: 'label' },
			root_password: key,
			api_key: key,
			nested: { private_key: key },
		});
	mock.mockResolvedValueOnce(reply(data, c.status));
	const received = JSON.stringify(await call(c.id, c.args));
	expect(received).not.toContain(key);
	if (item && typeof item === 'object')
		expect(received).toContain('"env":"prod"');
});
it('returns a new PocketBase password only when generated', async () => {
	const c = cases.find((x) => x.id === 'hosting.createPocketBase')!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), superuser_password: key }),
	);
	expect(await call(c.id, c.args)).toMatchObject({ superuser_password: key });
	const other = cases.find((x) => x.id === 'hosting.setPocketBaseSuperuser')!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(other.response as object), superuser_password: key }),
	);
	expect(await call(other.id, other.args)).toMatchObject({
		superuser_password: key,
	});
	mock.mockResolvedValueOnce(
		Response.json({ ...(other.response as object), superuser_password: key }),
	);
	expect(
		JSON.stringify(
			await call(other.id, {
				...other.args,
				body: { superuser_password: key },
			}),
		),
	).not.toContain(key);
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts encoded punctuation in identifiers and rejects traversal', async () => {
	for (const c of cases) {
		const id = routes[c.id].path.match(/\{([\w-]+)\}/)?.[1];
		if (!id || typeof c.args[id] !== 'string') continue;
		const args = { ...c.args, [id]: 'ref%?#' };
		if (!endpointSchemas[c.id].input.safeParse(args).success) continue;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(c.id, args);
		expect(String(mock.mock.calls[0]![0])).toContain('ref%25%3F%23');
		for (const bad of ['.', '..', 'a\\b', 'a\nb'])
			await expect(call(c.id, { ...args, [id]: bad })).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
		return;
	}
	throw new Error('Expected an operation with a string identifier');
});

it.each(examples)(
	'passes the published $id response through the client',
	async (ex) => {
		const c = cases.find((item) => item.id === ex.id)!;
		mock.mockResolvedValueOnce(reply(ex.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('keeps ordinary messages and removes signed URLs and one-time codes', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'read' &&
			x.response &&
			typeof x.response === 'object' &&
			!Array.isArray(x.response),
	)!;
	const data = {
		...(c.response as object),
		extraNote: 'normal notice',
		guide: 'See https://example.org/docs/auth/guide',
		repeated: 'https://'.repeat(12000),
		privateLink: 'https://example.org/file?X-Amz-Signature=' + key,
		notice: 'Your transfer code is ' + key,
	};
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = JSON.stringify(await call(c.id, c.args));
	expect(result).toContain('normal notice');
	expect(result).toContain('/docs/auth/guide');
	expect(result).toContain('https://'.repeat(12000));
	expect(result).not.toContain(key);
});

it('isolates ecommerce.setProductStatus inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'ecommerce.setProductStatus',
	)!.args;
	expect(
		endpointSchemas['ecommerce.updateProduct'].input.safeParse(args).success,
	).toBe(false);
	expect(endpointMeta['ecommerce.setProductStatus'].riskLevel).toBe(
		'destructive',
	);
});

it('isolates ecommerce.setChannelUrl inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'ecommerce.setChannelUrl',
	)!.args;
	expect(
		endpointSchemas['ecommerce.updateSalesChannel'].input.safeParse(args)
			.success,
	).toBe(false);
	expect(endpointMeta['ecommerce.setChannelUrl'].riskLevel).toBe('destructive');
});

it('isolates ecommerce.replaceVariantPrices inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'ecommerce.replaceVariantPrices',
	)!.args;
	expect(
		endpointSchemas['ecommerce.updateVariants'].input.safeParse(args).success,
	).toBe(false);
	expect(endpointMeta['ecommerce.replaceVariantPrices'].riskLevel).toBe(
		'destructive',
	);
});

it('returns generated images as files and never forwards temporary URLs', async () => {
	const c = cases.find((x) => x.id === 'hosting.getWebsiteImages')!;
	const fetchImage = jest
		.spyOn(transfers, 'download')
		.mockResolvedValue(
			transfers.output(Buffer.from('Hi'), 'image/webp', 'image.webp'),
		);
	try {
		mock.mockResolvedValueOnce(
			Response.json({
				status: 'completed',
				result: {
					images: [
						{
							url:
								'https://storage.googleapis.com/example?X-Goog-Signature=' +
								key,
							width: 100,
							height: 100,
						},
					],
				},
			}),
		);
		const value = await call(c.id, c.args);
		expect(value).toMatchObject({
			result: { images: [{ file: { byteLength: 2 } }] },
		});
		expect(JSON.stringify(value)).not.toContain(key);
	} finally {
		fetchImage.mockRestore();
	}
});

const providerSamples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'provider-samples.json'), 'utf8'),
);
it.each(providerSamples)(
	'accepts a sanitized provider sample for $id',
	async (example) => {
		const c = cases.find((x) => x.id === example.id)!;
		mock.mockResolvedValueOnce(reply(example.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);
it.each(['hosting.getWebsiteImages', 'wordpress.getGenerationResult'] as const)(
	'converts the temporary image response for %s and keeps partial results',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		const image = {
			width: 1600,
			height: 900,
			content_type: 'image/webp',
			url:
				'https://storage.googleapis.com/ai-images/hero-1.webp?X-Goog-Signature=' +
				key,
		};
		const result = {
			generation_id: '9d4f8a1e-2b3c-4d5e-8f6a-7b8c9d0e1f2a',
			type: 'image-generation',
			status: 'completed',
			result: { images: [image, image], expires_at: '2026-05-01T00:00:00Z' },
		};
		const files = jest
			.spyOn(transfers, 'download')
			.mockResolvedValueOnce(
				transfers.output(Buffer.from('Hi'), 'image/webp', 'image.webp'),
			)
			.mockRejectedValue(new Error('Expired'));
		try {
			mock.mockResolvedValueOnce(Response.json(result));
			const value = await call(id, c.args);
			expect(value).toMatchObject({
				result: {
					images: [
						{ index: 0, width: 1600, height: 900, file: { byteLength: 2 } },
					],
					failed: [{ index: 1, code: 'IMAGE_DOWNLOAD_FAILED' }],
				},
			});
			expect(JSON.stringify(value)).not.toContain(key);
			mock.mockResolvedValueOnce(Response.json(result));
			await expect(call(id, c.args)).rejects.toThrow('32 MiB');
		} finally {
			files.mockRestore();
		}
	},
);
