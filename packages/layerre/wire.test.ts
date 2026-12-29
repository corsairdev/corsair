import { createCorsair } from 'corsair/core';
import { layerre } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [layerre({ key, permissions: { mode: 'open' } })],
}).layerre.api;

const defaultApi = createCorsair({ plugins: [layerre({ key })] }).layerre.api;

it('blocks variants.create before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.variants.create({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			export_type: 'png',
			page_number: 0,
			overrides: [
				{
					layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					properties: { text: 'Autumn' },
				},
			],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('templates.tags sends the documented GET request', async () => {
	const fixture = [{ name: 'Promo', count: 2 }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.templates.tags({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/templates/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('templates.tags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.templates.tags({})).rejects.toThrow(/response/);
});

it('templates.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: '51029694-bf30-45ae-8654-896007029561',
			name: 'Banner',
			width: 900,
			height: 500,
			background_color: '#ffffff',
			layers: [
				{
					id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					template_id: '51029694-bf30-45ae-8654-896007029561',
					name: 'Title',
					layer_type: 'text',
					properties: { text: 'Summer' },
				},
			],
			created_at: '2026-07-01T00:00:00Z',
			updated_at: '2026-07-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.list({
			skip: 0,
			limit: 20,
			tag: 'Promo',
			q: 'Banner',
			include_layers: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		skip: '0',
		limit: '20',
		tag: 'Promo',
		q: 'Banner',
		include_layers: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.list({
			skip: 0,
			limit: 20,
			tag: 'Promo',
			q: 'Banner',
			include_layers: true,
		}),
	).rejects.toThrow(/response/);
});

it('templates.get sends the documented GET request', async () => {
	const fixture = {
		id: '51029694-bf30-45ae-8654-896007029561',
		name: 'Banner',
		width: 900,
		height: 500,
		background_color: '#ffffff',
		layers: [
			{
				id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				template_id: '51029694-bf30-45ae-8654-896007029561',
				name: 'Title',
				layer_type: 'image',
				properties: {
					img_url: 'https://example.org/summer.png',
					image_fit: 'cover',
					image_position: 'top-left',
				},
			},
		],
		created_at: '2026-07-01T00:00:00Z',
		updated_at: '2026-07-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.get({
			template_id: '51029694-bf30-45ae-8654-896007029561',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/template/51029694-bf30-45ae-8654-896007029561',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('templates.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.get({ template_id: '51029694-bf30-45ae-8654-896007029561' }),
	).rejects.toThrow(/response/);
});

it('layers.get sends the documented GET request', async () => {
	const fixture = {
		id: '34ef8170-9647-4c16-94e7-d4654a62435d',
		template_id: '51029694-bf30-45ae-8654-896007029561',
		name: 'Logo',
		layer_type: 'image',
		properties: {
			img_url: 'https://example.org/logo.png',
			image_fit: 'contain',
			image_position: 'center',
			flip_horizontal: false,
			opacity: 0.8,
		},
		created_at: '2026-07-01T00:00:00Z',
		updated_at: '2026-07-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.layers.get({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/template/51029694-bf30-45ae-8654-896007029561/layer/34ef8170-9647-4c16-94e7-d4654a62435d',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('layers.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.layers.get({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
		}),
	).rejects.toThrow(/response/);
});

it('variants.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
			template_id: '51029694-bf30-45ae-8654-896007029561',
			width: 900,
			height: 500,
			url: 'https://example.org/render.png',
			overrides: [
				{
					layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					x: 0,
					y: -5,
					properties: { text: 'Autumn', font_style: { italic: true } },
				},
			],
			created_at: '2026-07-01T00:00:00Z',
			updated_at: '2026-07-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.variants.list({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			skip: 3,
			limit: 10,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/template/51029694-bf30-45ae-8654-896007029561/variants',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		skip: '3',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('variants.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.variants.list({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			skip: 3,
			limit: 10,
		}),
	).rejects.toThrow(/response/);
});

it('variants.get sends the documented GET request', async () => {
	const fixture = {
		id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
		template_id: '51029694-bf30-45ae-8654-896007029561',
		width: 900,
		height: 500,
		url: 'https://example.org/render.png',
		overrides: [
			{
				layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				x: 0,
				y: -5,
				properties: { text: 'Autumn', font_style: { italic: true } },
			},
		],
		created_at: '2026-07-01T00:00:00Z',
		updated_at: '2026-07-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.variants.get({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			variant_id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/template/51029694-bf30-45ae-8654-896007029561/variant/48a5827e-1e48-416b-b7ad-f5707c5592f6',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('variants.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.variants.get({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			variant_id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
		}),
	).rejects.toThrow(/response/);
});

it('variants.create sends the documented POST request', async () => {
	const fixture = {
		id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
		template_id: '51029694-bf30-45ae-8654-896007029561',
		width: 900,
		height: 500,
		url: 'https://example.org/render.png',
		overrides: [
			{
				layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				x: 0,
				y: -5,
				properties: { text: 'Autumn', font_style: { italic: true } },
			},
		],
		created_at: '2026-07-01T00:00:00Z',
		updated_at: '2026-07-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.variants.create({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			export_type: 'png',
			page_number: 0,
			overrides: [
				{
					layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					properties: { text: 'Autumn' },
				},
			],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.layerre.com/v1/template/51029694-bf30-45ae-8654-896007029561/variant',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		export_type: 'png',
		page_number: 0,
		overrides: [
			{
				layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				properties: { text: 'Autumn' },
			},
		],
	});
});
it('variants.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.variants.create({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			export_type: 'png',
			page_number: 0,
			overrides: [
				{
					layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					properties: { text: 'Autumn' },
				},
			],
		}),
	).rejects.toThrow(/response/);
});

it('does not retry variants.create after an ambiguous error', async () => {
	expect(layerre().endpointMeta?.['variants.create']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.variants.create({
			template_id: '51029694-bf30-45ae-8654-896007029561',
			export_type: 'png',
			page_number: 0,
			overrides: [
				{
					layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
					properties: { text: 'Autumn' },
				},
			],
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it.each([
	'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	'https://drive.google.com/file/d/example/view',
])(
	'passes a supported image source through to the render request (%#)',
	async (img_url) => {
		const template_id = '51029694-bf30-45ae-8654-896007029561';
		const overrides = [
			{
				layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				properties: { img_url },
			},
		];
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				id: '48a5827e-1e48-416b-b7ad-f5707c5592f6',
				template_id,
				overrides,
				width: 900,
				height: 500,
				url: 'https://example.org/render.png',
				created_at: '2026-07-01T00:00:00Z',
				updated_at: '2026-07-01T00:00:00Z',
			}),
		);
		await expect(
			api.variants.create({ template_id, overrides }),
		).resolves.toMatchObject({ overrides });
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual({
			overrides,
		});
	},
);
it('rejects non-image, malformed and oversized sources before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const img_url of [
		'http://example.org/logo.png',
		'data:text/plain;base64,YQ==',
		'data:image/svg+xml;charset=utf-8;base64,PHN2Zz48L3N2Zz4=',
		'data:image/png;base64,',
		'data:image/png;base64,%%%',
		'data:image/png;base64,' + 'A'.repeat(512000),
	]) {
		await expect(
			api.variants.create({
				template_id: '51029694-bf30-45ae-8654-896007029561',
				overrides: [
					{
						layer_id: '34ef8170-9647-4c16-94e7-d4654a62435d',
						properties: { img_url },
					},
				],
			}),
		).rejects.toThrow(/Invalid/);
	}
	expect(wire).not.toHaveBeenCalled();
});
