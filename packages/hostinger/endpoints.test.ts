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
			if (
				Array.isArray(value) &&
				[
					'hosting.listRestores.types',
					'hosting.listBackupSnapshots.types',
					'hosting.listFiles.file_types',
					'hosting.listGitDeployments.states',
					'hosting.getNodeRuntimeLogs.levels',
					'hosting.listNotices.order_ids',
					'hosting.listNotices.types',
					'hosting.listNotices.website_domains',
					'hosting.listWebsites.website_types',
				].includes(c.id + '.' + name)
			) {
				expected.set(name, value.join(','));
				continue;
			}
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
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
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
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'vps.list')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	const custom = {
		secret: 'red',
		token: 'label',
		authorization: 'approved',
		webhook_url: 'https://example.org/receiver',
	};
	if (!item || typeof item !== 'object')
		throw new Error('Expected a resource fixture');
	Object.assign(item, {
		custom,
		hostname: 'box.example.org',
		root_password: key,
		vnc_password: key,
	});
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = await call(c.id, c.args);
	expect(Array.isArray(result) ? result[0] : result).toMatchObject({
		custom,
		hostname: 'box.example.org',
	});
	expect(JSON.stringify(result)).not.toContain(key);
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
	expect(
		await call(other.id, { ...other.args, body: { superuser_password: null } }),
	).toMatchObject({ superuser_password: key });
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
		const download = jest
			.spyOn(transfers, 'download')
			.mockResolvedValue(
				transfers.output(Buffer.from('Hi'), 'image/webp', 'example.webp'),
			);
		try {
			mock.mockResolvedValueOnce(reply(example.response, c.status));
			const value = await call(c.id, c.args);
			expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
			if (
				c.id === 'hosting.generateWebsiteImages' ||
				c.id === 'wordpress.generateImages'
			) {
				expect(download).toHaveBeenCalled();
				expect(value).toMatchObject({
					result: { images: [{ file: { byteLength: 2 } }] },
				});
			}
		} finally {
			download.mockRestore();
		}
	},
);
it.each([
	'hosting.getWebsiteImages',
	'wordpress.getGenerationResult',
	'hosting.generateWebsiteImages',
	'wordpress.generateImages',
] as const)(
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
			if (
				id === 'hosting.generateWebsiteImages' ||
				id === 'wordpress.generateImages'
			) {
				await expect(call(id, c.args)).resolves.toMatchObject({
					status: 'completed',
					generation_id: result.generation_id,
					result: {
						images: [],
						failed: [
							{ index: 0, code: 'IMAGE_DOWNLOAD_FAILED' },
							{ index: 1, code: 'IMAGE_DOWNLOAD_FAILED' },
						],
					},
				});
			} else await expect(call(id, c.args)).rejects.toThrow('32 MiB');
		} finally {
			files.mockRestore();
		}
	},
);

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'ecommerce.listDiscounts',
	'ecommerce.listOrderInvoices',
	'ecommerce.listOrders',
	'ecommerce.listPaymentProviders',
	'ecommerce.listPrintfulSuggestions',
	'ecommerce.listProducts',
	'ecommerce.listSalesChannels',
	'ecommerce.listShippingProviders',
	'ecommerce.listShippingZones',
	'ecommerce.listStores',
	'ecommerce.listTaxRegionCountries',
	'ecommerce.listTaxRegions',
	'ecommerce.listVariants',
	'ecommerce.listWebhooks',
	'ecommerce.listWebhookSamples',
	'hosting.listDatabases',
	'hosting.listFiles',
	'hosting.listGitDeployments',
	'hosting.listNodeBuilds',
	'hosting.listOrders',
	'hosting.listRedirects',
	'hosting.listNotices',
	'hosting.listWebsites',
	'managedApps.listActions',
	'vps.listFirewalls',
	'vps.listActions',
	'vps.listBackups',
] as const)('rejects a missing collection envelope for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
});

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'dns.listRecords')!;
	const save = cases.find((x) => x.id === 'dns.addRecord')!;
	mock
		.mockResolvedValueOnce(
			reply(
				[
					{
						name: '@',
						type: 'TXT',
						ttl: 600,
						records: [{ content, is_disabled: false }],
					},
				],
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as Array<{
		records: Array<{ content: string }>;
	}>;
	const value = result[0]!.records![0]!.content!;
	expect(value).toBe(content);
	await call(save.id, {
		...save.args,
		body: { name: '@', type: 'TXT', content: value },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).content).toBe(
		content,
	);
});

it('sends one comma-separated backup filter and repeated Node build filters', async () => {
	const snapshots = cases.find((x) => x.id === 'hosting.listBackupSnapshots')!;
	const builds = cases.find((x) => x.id === 'hosting.listNodeBuilds')!;
	mock
		.mockResolvedValueOnce(Response.json(snapshots.response))
		.mockResolvedValueOnce(Response.json(builds.response));
	await call(snapshots.id, {
		...snapshots.args,
		types: ['files', 'databases'],
	});
	await call(builds.id, { ...builds.args, states: ['pending', 'running'] });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('types'),
	).toEqual(['files,databases']);
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.getAll('states'),
	).toEqual(['pending', 'running']);
});
it('keeps a pending domain purchase even before an order id is assigned', async () => {
	const buy = cases.find((x) => x.id === 'domains.purchase')!;
	mock.mockResolvedValueOnce(
		Response.json({ status: 'pending' }, { status: 202 }),
	);
	await expect(call(buy.id, buy.args)).resolves.toEqual({ status: 'pending' });
});

it('keeps the notification destination outside ordinary store updates', async () => {
	const change = cases.find(
		(x) => x.id === 'ecommerce.setOrderNotificationEmail',
	)!;
	expect(endpointMeta[change.id].riskLevel).toBe('destructive');
	await expect(
		call('ecommerce.updateStoreSettings', change.args),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('hides the password on a webhook address', async () => {
	const c = cases.find((x) => x.id === 'ecommerce.getWebhook')!;
	mock.mockResolvedValueOnce(
		Response.json({
			endpoint: { url: 'https://user:example@example.org/hook' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		endpoint: { url: 'https://user:***@example.org/hook' },
	});
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [];
	for (const c of cases) {
		if (acknowledgements.includes(c.id)) continue;
		if (endpointSchemas[c.id].output.safeParse({}).success)
			throw new Error(c.id + ' accepted an empty object');
	}
});
it('warns about an uncertain write after a connection reset', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockRejectedValueOnce(new Error('ECONNRESET'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['ecommerce.listDiscounts', 'data'],
	['ecommerce.listOrderInvoices', 'data'],
	['ecommerce.listOrders', 'data'],
	['ecommerce.listPrintfulSuggestions', 'products'],
	['ecommerce.listProducts', 'data'],
	['ecommerce.listSalesChannels', 'sales_channels'],
	['ecommerce.listShippingProviders', 'data'],
	['ecommerce.listShippingZones', 'data'],
	['ecommerce.listStores', 'data'],
	['ecommerce.listTaxRegionCountries', 'data'],
	['ecommerce.listTaxRegions', 'data'],
	['ecommerce.listVariants', 'data'],
	['ecommerce.listWebhooks', 'endpoints'],
	['ecommerce.listWebhookSamples', 'samples'],
	['hosting.listDatabases', 'data'],
	['hosting.listFiles', 'items'],
	['hosting.listGitDeployments', 'data'],
	['hosting.listNodeBuilds', 'data'],
	['hosting.listOrders', 'data'],
	['hosting.listRedirects', 'data'],
	['hosting.listNotices', 'data'],
	['hosting.listWebsites', 'data'],
	['managedApps.listActions', 'data'],
	['vps.listFirewalls', 'data'],
	['vps.listActions', 'data'],
	['vps.listBackups', 'data'],
] as const)(
	'requires the collection in %s but accepts an empty array',
	(id, field) => {
		const c = cases.find((x) => x.id === id)!;
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ meta: {} }).success).toBe(false);
		expect(
			schema.safeParse({ ...(c.response as object), [field]: [] }).success,
		).toBe(true);
	},
);

it.each([
	[
		'hosting.getPhpDetails',
		'hosting.updatePhpOptions',
		'',
		'options',
		'options',
	],
] as const)(
	'round-trips customer keys from %s through %s',
	async (read, edit, resource, field, argument) => {
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		const customer = {
			secret: 'one',
			token: 'two',
			authorization: 'three',
			webhook_url: 'four',
		};
		const payload: unknown =
			String(field) === 'tags'
				? Object.keys(customer)
				: String(field) === 'custom_labels'
					? JSON.stringify(customer)
					: customer;
		const data = structuredClone(load.response) as Record<
			string,
			Record<string, unknown>
		>;
		const target = resource ? data[resource]! : data;
		Object.assign(target, { [field]: payload });
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(reply(save.response, save.status));
		const result = (await call(read, load.args)) as Record<
			string,
			Record<string, unknown>
		>;
		const value = (resource ? result[resource]! : result)[field];
		expect(value).toEqual(payload);
		await call(edit, {
			...save.args,
			body: { ...(save.args.body as object), [argument]: value },
		});
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))[argument]).toEqual(
			payload,
		);
	},
);

it('allows a missing tracking URL and keeps the null in the replacement list', async () => {
	const ex = cases.find((x) => x.id === 'ecommerce.updateOrderTracking')!;
	const tracking = [{ tracking_number: 'TRACK', url: null }];
	mock.mockResolvedValueOnce(Response.json(ex.response));
	await call(ex.id, { ...ex.args, body: { tracking } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		tracking,
	});
});
it('does not disguise a transfer error as invalid JSON', async () => {
	const ex = cases.find((x) => x.id === 'ecommerce.exportProducts')!;
	const failed = jest
		.spyOn(transfers, 'download')
		.mockRejectedValue(new Error(key));
	try {
		mock.mockResolvedValueOnce(
			Response.json({ download_url: 'https://example.org/a.csv' }),
		);
		await expect(call(ex.id, ex.args)).rejects.toThrow('file transfer failed');
	} finally {
		failed.mockRestore();
	}
});
it('requires approval to send a campaign and allows drafting without sending', () => {
	expect(endpointMeta['campaigns.create'].riskLevel).toBe('write');
	expect(endpointMeta['campaigns.send'].riskLevel).toBe('destructive');
});

it('removes the webhook signing secret without deleting customer fields', async () => {
	const request = cases.find((x) => x.id === 'ecommerce.getWebhook')!;
	mock.mockResolvedValueOnce(
		Response.json({
			endpoint: { id: 17, secret: key, metadata: { secret: 'customer' } },
		}),
	);
	const result = await call(request.id, request.args);
	expect(result).toMatchObject({
		endpoint: { id: 17, metadata: { secret: 'customer' } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});

it('requires explicit targeting when either segment list is supplied', async () => {
	const ex = cases.find((x) => x.id === 'campaigns.update')!;
	for (const field of ['segment_uuids', 'excluded_segment_uuids']) {
		await expect(
			call(ex.id, { ...ex.args, body: { [field]: ['segment'] } }),
		).rejects.toThrow('body.all_contacts');
	}
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json({ ...(ex.response as object), metadata: [] }),
	);
	await expect(call(ex.id, ex.args)).resolves.toMatchObject({ metadata: [] });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).all_contacts).toBe(
		false,
	);
});
it('reads saved template HTML and uses it to create another template', async () => {
	const html = '<p>Hello {{name}}</p>';
	mock
		.mockResolvedValueOnce(
			Response.json({ uuid: 't', template_content: html, title: null }),
		)
		.mockResolvedValueOnce(Response.json({ uuid: 'new' }));
	const result = await api.reach.getTemplate({
		profileUuid: 'p',
		templateUuid: 't',
	});
	await api.reach.createTemplate({
		profileUuid: 'p',
		body: { template_content: result.template_content!, title: result.title },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		template_content: html,
		title: null,
	});
});
it('shows catalog variable requirements without returning generated access credentials', async () => {
	const item = cases.find((x) => x.id === 'managedApps.getCatalogItem')!;
	const variable = {
		name: 'ACCESS_TOKEN',
		type: 'password',
		is_required: true,
	};
	mock.mockResolvedValueOnce(
		Response.json({ id: 1, variables: [{ ...variable, default: key }] }),
	);
	expect(await call(item.id, item.args)).toEqual({
		id: 1,
		variables: [variable],
	});
});
it('distinguishes a verified domain from an unconnected profile', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ pending: [], verified: [{ domain: 'example.org' }] }),
		)
		.mockResolvedValueOnce(
			Response.json({
				domain: null,
				status: null,
				suspended_sender_emails: null,
			}),
		);
	const domains = await api.reach.listDomainVerifications({ profileUuid: 'p' });
	expect(domains.verified[0]?.domain).toBe('example.org');
	await expect(
		api.reach.getSenderDomain({ profileUuid: 'p' }),
	).resolves.toMatchObject({ domain: null, status: null });
});
