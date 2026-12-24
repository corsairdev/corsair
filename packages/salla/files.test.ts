import type { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';
import { events } from './events';
import { subscribe, unsubscribe } from './subscribe';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('bytes').toString('base64'),
	filename: 'cup.jpg',
	contentType: 'image/jpeg',
};
const accepted = { status: 200, success: true, data: { code: 200 } };

it.each([
	['customers', 'importFile', {}, '/customers/import', { file: 'bytes' }],
	[
		'products',
		'importFile',
		{ type: 'prices' },
		'/products/import',
		{ file: 'bytes', type: 'prices' },
	],
	[
		'orders',
		'setStatusesFromFile',
		{},
		'/orders/statuses/bulk',
		{ file: 'bytes' },
	],
	['customUrls', 'importFile', {}, '/custom-urls/import', { file: 'bytes' }],
	[
		'productMedia',
		'addImage',
		{ product: 7, alt: 'Cup', main: true },
		'/products/7/images',
		{ photo: 'bytes', alt: 'Cup', main: '1' },
	],
	[
		'productMedia',
		'addImageBySku',
		{ sku: 'CUP 1' },
		'/products/sku/CUP%201/images',
		{ photo: 'bytes' },
	],
	[
		'productMedia',
		'updateImage',
		{ image: 9, default: false },
		'/products/images/9',
		{ photo: 'bytes', default: '0' },
	],
	[
		'digital',
		'addFile',
		{ product: 7, file_name: 'Book' },
		'/products/7/digital-files',
		{ file: 'bytes', file_name: 'Book' },
	],
] as const)('%s.%s sends a form', async (group, action, args, path, form) => {
	const spy = mock().mockResolvedValueOnce(Response.json(accepted));
	// The table picks the operation, so its input type is only known at run time.
	const run = (
		endpoints[group] as unknown as Record<
			string,
			(ctx: never, args: object) => Promise<object | null>
		>
	)[action]!;
	expect(await run(ctx, { ...args, file })).toEqual(accepted);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.salla.dev/admin/v2' + path);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
	const sent: Record<string, string> = {};
	for (const [key, value] of (init?.body as FormData).entries())
		sent[key] = typeof value === 'string' ? value : await value.text();
	expect(sent).toEqual(form);
});
it('returns the web address export as a file', async () => {
	const xlsx = Buffer.from('504b0304ff00', 'hex');
	const spy = mock().mockResolvedValueOnce(new Response(xlsx));
	const out = await endpoints.customUrls.exportFile(ctx, {});
	expect(out).toMatchObject({
		filename: 'custom-urls.xlsx',
		byteLength: 6,
		contentBase64: xlsx.toString('base64'),
	});
	expect(spy.mock.calls[0]![1]?.method).toBe('POST');
	mock().mockResolvedValueOnce(Response.json({ success: true }));
	await expect(endpoints.customUrls.exportFile(ctx, {})).rejects.toThrow(
		'Invalid or empty',
	);
});
it('keeps price, stock and visibility out of the ordinary product edit', async () => {
	const spy = mock();
	for (const body of [
		{ price: 1 },
		{ status: 'sale' },
		{ quantity: 0 },
		{ categories: [] },
	])
		await expect(
			// The compiler refuses these too. This checks the schema an agent's call meets.
			endpoints.products.update(ctx, { product: 1, body } as never),
		).rejects.toThrow('Invalid Salla products.update input');
	await expect(
		endpoints.products.create(ctx, {
			body: { name: 'Cup', price: 1, product_type: 'product', status: 'sale' },
		} as never),
	).rejects.toThrow('body.status');
	await expect(
		endpoints.seo.update(ctx, {
			body: { friendly_urls_status: false },
		} as never),
	).rejects.toThrow('Invalid Salla seo.update input');
	expect(spy).not.toHaveBeenCalled();
});
it('names a missing scope and does not renew the token for it', async () => {
	// Salla's documented "Not allowed Scopes" reply.
	const spy = mock().mockImplementation(async () =>
		Response.json(
			{
				status: 401,
				success: false,
				error: {
					code: 'Unauthorized',
					message:
						'The access token should have access to one of those scopes: products.read_write',
				},
			},
			{ status: 401 },
		),
	);
	const refresh = jest.fn(async () => 'fresh');
	const error: ApiError = await endpoints.products
		.setStatus(
			{ key: 'mock-access', _refreshAuth: refresh } as never,
			{ product: 1, body: { status: 'hidden' } } as never,
		)
		.catch((e) => e);
	expect(error.status).toBe(403);
	expect(error.message).toContain('products.read_write');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
});
it('returns customer text and custom fields as Salla sent them', async () => {
	const product = {
		id: 1,
		description:
			'https://example.com/reset-password/{{token}}?token=abc your code is 123456',
		secret: 'kept',
		webhook_url: 'https://example.org',
	};
	mock().mockResolvedValueOnce(Response.json({ ...accepted, data: product }));
	expect((await endpoints.products.get(ctx, { product: 1 })).data).toEqual(
		product,
	);
});

describe('webhook setup', () => {
	const target = 'https://api.example.org/wh/salla/1';
	const all = Object.values(events);
	const rows = (list: string[], url = target) =>
		list.map((event) => ({ id: event, event, url }));
	// Salla lists an event once it is made, unless `keeps` says it forgets some.
	function store(
		pages: object[][],
		offered: string[] = all,
		keeps = Number.MAX_VALUE,
	) {
		const made: { event: string; secret: string }[] = [];
		const removed: string[] = [];
		const changed: [string, object][] = [];
		mock().mockImplementation(async (input, init) => {
			const url = new URL(String(input));
			if (url.pathname.endsWith('/webhooks/events'))
				return Response.json({ ...accepted, data: rows(offered) });
			if (init?.method === 'GET')
				return Response.json({
					...accepted,
					data: [
						...(pages[Number(url.searchParams.get('page')) - 1] ?? []),
						...rows(made.map((m) => m.event)).slice(-keeps),
					],
					pagination: { totalPages: pages.length },
				});
			if (init?.method === 'DELETE') {
				removed.push(url.searchParams.get('url') ?? '');
				return Response.json(accepted, { status: 202 });
			}
			const sent = JSON.parse(String(init?.body));
			if (init?.method === 'PUT') changed.push([url.pathname, sent]);
			else made.push(sent);
			return Response.json({ ...accepted, data: { id: 1 } });
		});
		return { made, removed, changed };
	}
	const request = { target, secret: 's3cret', resource: '' };

	it('makes one signed webhook for each event', async () => {
		const { made, removed } = store([
			rows(['order.created'], 'https://a.example'),
		]);
		expect(await subscribe(ctx, request)).toEqual({ vendorId: target });
		expect(made.map((m) => m.event).sort()).toEqual([...all].sort());
		expect(made[0]).toMatchObject({
			url: target,
			version: 2,
			security_strategy: 'signature',
			secret: 's3cret',
		});
		expect(removed).toEqual([]);
	});
	it('keeps what works, gives it the new secret and adds what is missing', async () => {
		const { made, removed, changed } = store([
			[
				...rows(['order.created'], 'https://a.example'),
				...rows(all.slice(0, 30)),
			],
			rows(all.slice(30, -1)),
		]);
		await subscribe(ctx, {
			...request,
			secret: 'changed',
			current: { vendorId: target },
		});
		expect(removed).toEqual([]);
		expect(changed).toHaveLength(all.length - 1);
		// One change for each of our own webhooks, none for the other address.
		expect(changed.map(([path]) => path).sort()).toEqual(
			all
				.slice(0, -1)
				.map((event) => '/admin/v2/webhooks/' + event)
				.sort(),
		);
		for (const [, body] of changed)
			expect(body).toEqual({
				url: target,
				security_strategy: 'signature',
				secret: 'changed',
			});
		expect(made.map((m) => m.event)).toEqual(all.slice(-1));
	});
	it('asks only for the events the store offers', async () => {
		const { made } = store([[]], ['order.created', 'app.installed']);
		await subscribe(ctx, request);
		expect(made.map((m) => m.event)).toEqual(['order.created']);
	});
	it('fails when Salla keeps one webhook for the address', async () => {
		store([[]], all, 1);
		await expect(subscribe(ctx, request)).rejects.toThrow('did not keep');
	});
	it('says which scope is missing', async () => {
		mock().mockResolvedValueOnce(Response.json({}, { status: 403 }));
		await expect(subscribe(ctx, request)).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks.read_write',
		});
	});
	it('counts webhooks that are already gone as removed', async () => {
		mock().mockResolvedValueOnce(Response.json({}, { status: 404 }));
		await expect(unsubscribe(ctx, { vendorId: target })).resolves.toBe(
			undefined,
		);
	});
});

it('takes files over https only', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const file = 'http://files.invalid/x.png';
	for (const upload of [
		() => endpoints.customers.importFile(ctx, { file }),
		() => endpoints.productMedia.addImage(ctx, { product: 1, file }),
		() => endpoints.digital.addFile(ctx, { product: 1, file }),
	])
		await expect(upload()).rejects.toThrow('must stay on https');
	expect(spy).not.toHaveBeenCalled();
});
it('checks the input of the web address export', async () => {
	const spy = mock();
	for (const bad of [null, { nope: 1 }])
		await expect(
			// The types refuse these, but a plain JavaScript caller can send them.
			endpoints.customUrls.exportFile(ctx, bad as never),
		).rejects.toThrow('Invalid Salla customUrls.exportFile input');
	expect(spy).not.toHaveBeenCalled();
});
