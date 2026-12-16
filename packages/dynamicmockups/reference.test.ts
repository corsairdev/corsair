import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dynamicmockups, dynamicmockupsEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-mockup-credential';
const api = () =>
	createCorsair({ plugins: [dynamicmockups({ key })] }).dynamicmockups.api;
const host = 'https://app.dynamicmockups.com/api/v1';
const mockup = '754a46c5-7693-43a1-9cd4-aedabd273f57';
const smartObject = '0ff99239-c91a-47f8-86e6-61229ff93626';
const collection = '0663101b-f01c-4e85-89af-f90b4e9f983b';
const catalog = 'a1b2c3d4-e5f6-4a5b-9c8d-1e2f3a4b5c6d';
const product = '8429f141-5289-4d3b-9a83-7417130adc3a';
const task = '65c10d09-6724-4026-89a4-2cbf00f8670f';
const psd = '38607fc2-fa2d-4113-ba70-8bded3f44c23';
const image =
	'https://app-dynamicmockups-production.s3.eu-central-1.amazonaws.com/static/api_sandbox_icon.png';
const exportUrl =
	'https://app-dynamicmockups-psd-engine-production.s3.eu-central-1.amazonaws.com/variation-exports/render.png';
const render = {
	mockup_uuid: mockup,
	smart_objects: [{ uuid: smartObject, asset: { url: image } }],
};

function wire(method: string, path: string, body?: unknown, expectedKey = key) {
	const call = jest.mocked(fetch).mock.lastCall;
	expect(call).toBeDefined();
	expect(String(call?.[0])).toBe(host + path);
	expect(call?.[1]?.method).toBe(method);
	expect(call?.[1]?.redirect).toBe('manual');
	const headers = new Headers(call?.[1]?.headers);
	expect(headers.get('x-api-key')).toBe(expectedKey);
	expect(headers.get('accept')).toBe('application/json');
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else {
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
	}
}

const catalogRow = { uuid: catalog, name: 'Summer photoshoot session' };
const collectionRow = { uuid: collection, name: 'Winter photoshoot session' };
const mockupRow = {
	uuid: mockup,
	name: 'My Coffee Mug',
	smart_objects: [{ uuid: smartObject, name: 'T-shirt' }],
};
const productRow = { uuid: product, name: 'Gildan 5000 t-shirt' };
const styleRow = {
	id: 'editorial_flash',
	description: 'Editorial flash',
	available_with: ['nano_banana_2'],
};

const reads = [
	[
		'catalogs.list',
		'/catalogs',
		() => api().catalogs.list({}),
		{ data: [catalogRow], success: true },
	],
	[
		'collections.list',
		`/collections?catalog_uuid=${catalog}&include_all_catalogs=false`,
		() =>
			api().collections.list({
				catalog_uuid: catalog,
				include_all_catalogs: false,
			}),
		{ data: [collectionRow], success: true },
	],
	[
		'mockups.list',
		'/mockups?include_all_catalogs=false&name=My+Coffee+Mug',
		() =>
			api().mockups.list({
				include_all_catalogs: false,
				name: 'My Coffee Mug',
			}),
		{ data: [mockupRow], success: true },
	],
	[
		'mockups.get',
		`/mockup/${mockup}`,
		() => api().mockups.get({ uuid: mockup }),
		{ data: mockupRow, success: true },
	],
	[
		'aiMockups.getStatus',
		`/mock-anything/status/${task}`,
		() => api().aiMockups.getStatus({ taskId: task }),
		{ state: 'PROGRESS', image_url: null, mockup: null },
	],
	[
		'products.search',
		'/mock-anything/products?query=gildan',
		() => api().products.search({ query: 'gildan' }),
		{ data: [productRow], success: true },
	],
	[
		'products.get',
		`/mock-anything/products/${product}`,
		() => api().products.get({ uuid: product }),
		{
			data: {
				...productRow,
				decorations: [
					{
						location: 'front_full_chest',
						name: 'Full Chest',
						surface: 'front',
					},
				],
			},
			success: true,
		},
	],
	[
		'styles.list',
		'/mock-anything/styles?model=nano_banana_2',
		() => api().styles.list({ model: 'nano_banana_2' }),
		{ data: [styleRow], success: true },
	],
	[
		'motionMockups.getStatus',
		'/motion-mockups/status/kling%2Fjob%3F42',
		() => api().motionMockups.getStatus({ requestId: 'kling/job?42' }),
		{
			data: { request_id: 'kling/job?42', status: 'PROCESSING', video: null },
			success: true,
		},
	],
	[
		'motionMockups.listModels',
		'/motion-mockups/models',
		() => api().motionMockups.listModels({}),
		{ data: { models: [], default_model: 'kling_v2.6' }, success: true },
	],
] as const;

it.each(reads)(
	'sends the documented read %s',
	async (name, path, run, response) => {
		jest.mocked(fetch).mockResolvedValueOnce(Response.json(response));
		expect(await run()).toEqual(response);
		expect(
			dynamicmockupsEndpointSchemas[name].output.safeParse(response).success,
		).toBe(true);
		wire('GET', path);
	},
);

const catalogBody = { name: 'Summer photoshoot session' };
const collectionBody = {
	name: 'Winter photoshoot session',
	catalog_uuid: catalog,
};
const batch = {
	renders: [render],
	export_options: { image_format: 'png' as const },
};
const bulk = {
	collection_uuid: collection,
	artworks: { artwork_main: image },
	colors: { color_main: '#ffffff' },
};
const print = { ...render, export_options: { image_dpi: 300 } };
const embroidery = { image_url: image };
const ai = {
	prompt: 'a person wearing a t-shirt in a sunny park',
	model: 'nano_banana_2' as const,
	product: { uuid: product, decorations: [{ location: 'front_full_chest' }] },
};
const motion = {
	start_image_url: image,
	model: 'kling_v2.6' as const,
	duration: 5,
};
const upload = {
	psd_file_url: 'https://example.com/t-shirt.psd',
	psd_name: 'My custom name',
	mockup_template: { create_after_upload: true, collections: [collection] },
};
const deleteBody = { psd_uuid: psd, delete_related_mockups: false };
const uploadResult = {
	data: {
		uuid: task,
		name: 'My mockup automatically created after PSD upload',
		smart_objects: [
			{ uuid: 'c39de536-7255-40d4-9458-6215355a5e30', name: 'T-shirt' },
		],
		collections: [],
		psd: { uuid: psd, name: 'My custom name' },
	},
	success: true,
	message: '',
};

const writes = [
	[
		'catalogs.create',
		'/catalogs',
		() => api().catalogs.create({ body: catalogBody }),
		catalogBody,
		{ data: catalogRow, success: true },
	],
	[
		'collections.create',
		'/collections',
		() => api().collections.create({ body: collectionBody }),
		collectionBody,
		{ data: collectionRow, success: true },
	],
	[
		'renders.create',
		'/renders',
		() => api().renders.create({ body: render }),
		render,
		{ data: { export_path: exportUrl }, success: true },
	],
	[
		'renders.createBatch',
		'/renders/batch',
		() => api().renders.createBatch({ body: batch }),
		batch,
		{
			data: {
				total_renders: 1,
				successful_renders: 1,
				failed_renders: 0,
				renders: [{ export_path: exportUrl, success: true }],
			},
			success: true,
		},
	],
	[
		'renders.createForCollection',
		'/renders/bulk',
		() => api().renders.createForCollection({ body: bulk }),
		bulk,
		{ data: { exports: [] }, success: true },
	],
	[
		'renders.createPrintFiles',
		'/renders/print-files',
		() => api().renders.createPrintFiles({ body: print }),
		print,
		{ data: { print_files: [] }, success: true },
	],
	[
		'effects.createEmbroidery',
		'/tools/embroidery',
		() => api().effects.createEmbroidery({ body: embroidery }),
		embroidery,
		{ data: { export_path: exportUrl }, success: true },
	],
	[
		'aiMockups.create',
		'/mock-anything/create',
		() => api().aiMockups.create({ body: ai }),
		ai,
		{ data: { task_id: task, status: 'PROGRESS' }, success: true },
	],
	[
		'motionMockups.create',
		'/motion-mockups/submit',
		() => api().motionMockups.create({ body: motion }),
		motion,
		{
			data: { request_id: task, status: 'IN_QUEUE', credits: 40 },
			success: true,
		},
	],
	[
		'psdFiles.upload',
		'/psd/upload',
		() => api().psdFiles.upload({ body: upload }),
		upload,
		uploadResult,
	],
	[
		'psdFiles.delete',
		'/psd/delete',
		() => api().psdFiles.delete({ body: deleteBody }),
		deleteBody,
		{ data: [], success: true },
	],
] as const;

it.each(writes)(
	'sends the documented JSON body for %s',
	async (name, path, run, body, response) => {
		jest.mocked(fetch).mockResolvedValueOnce(Response.json(response));
		expect(await run()).toEqual(response);
		expect(
			dynamicmockupsEndpointSchemas[name].output.safeParse(response).success,
		).toBe(true);
		wire('POST', path, body);
	},
);

it('requires one source for AI generation and rejects unknown nested fields', async () => {
	await expect(
		api().aiMockups.create({
			body: { prompt: 'A sunny park', image_url: image },
		}),
	).rejects.toThrow('Provide exactly one');
	const asset = { url: image, typo: true };
	await expect(
		api().renders.create({
			body: {
				mockup_uuid: mockup,
				smart_objects: [{ uuid: smartObject, asset }],
			},
		}),
	).rejects.toThrow(/unknown|unrecognized/i);
	expect(fetch).not.toHaveBeenCalled();
});

it.each(['', '-'])(
	'preserves the exact provider reason with blank or punctuation-only text (%p)',
	async (export_label) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					success: false,
					message: 'Bad request due to invalid input parameters.',
				},
				{ status: 400 },
			),
		);
		await expect(
			api().renders.create({ body: { ...render, export_label } }),
		).rejects.toMatchObject({
			status: 400,
			message:
				'Dynamic Mockups HTTP 400: Bad request due to invalid input parameters.',
		});
	},
);

it('does not replay a write on 5xx and keeps the long 429 advisory', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Could not complete generation.' },
				{ status: 503 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too Many Requests' },
				{ status: 429, headers: { 'Retry-After': '90' } },
			),
		);
	await expect(
		api().motionMockups.create({ body: motion }),
	).rejects.toMatchObject({ status: 503 });
	await expect(
		api().motionMockups.create({ body: motion }),
	).rejects.toMatchObject({ status: 429, retryAfter: 90_000 });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('redacts a punctuation-only credential and third-party contacts without erasing the support link', async () => {
	const app = createCorsair({ plugins: [dynamicmockups({ key: '!!!' })] });
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				message:
					'Invalid key !!!. Contact support@dynamicmockups.com, not client@private.test.',
			},
			{ status: 401 },
		),
	);
	await expect(app.dynamicmockups.api.catalogs.list({})).rejects.toMatchObject({
		status: 401,
		message:
			'Dynamic Mockups HTTP 401: Invalid key [REDACTED]. Contact support@dynamicmockups.com, not [REDACTED].',
	});
});

it('drops token fields even when a completed write has an unexpected response', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			success: 'yes',
			token: 'unit-returned-token',
			data: { export_path: exportUrl },
		}),
	);
	expect(await api().renders.create({ body: render })).toEqual({
		ok: true,
		status: 200,
		body: { success: 'yes', data: { export_path: exportUrl } },
	});
});

it('uses a default option with empty database keys, then prefers the stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dynamicmockups', 'default');
		const corsair = createCorsair({
			plugins: [dynamicmockups({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await corsair.keys.dynamicmockups.issue_new_dek();
		await corsair.dynamicmockups.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		expect(await corsair.dynamicmockups.api.catalogs.list({})).toEqual({
			ok: true,
			status: 200,
		});
		wire('GET', '/catalogs');
		await corsair.dynamicmockups.keys.set_api_key('unit-stored-mockup');
		await corsair.dynamicmockups.api.catalogs.list({});
		wire('GET', '/catalogs', undefined, 'unit-stored-mockup');
	} finally {
		db.cleanup();
	}
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('does not expose the prefix of a credential crossing the diagnostic limit', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'x'.repeat(4094) + key }, { status: 422 }),
		);
	await expect(api().catalogs.list({})).rejects.toMatchObject({
		message: expect.not.stringContaining(key.slice(0, 2)),
	});
});

it('reports interrupted reads and warns on an accepted write without replaying it', async () => {
	const interrupted = () =>
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('interrupted'));
				},
			}),
		);
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(interrupted())
		.mockResolvedValueOnce(interrupted());
	await expect(api().catalogs.list({})).rejects.toThrow(
		'response body could not be read',
	);
	await expect(
		api().renders.createForCollection({ body: bulk }),
	).resolves.toMatchObject({
		ok: true,
		status: 200,
		body: { warning: expect.stringContaining('accepted') },
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('redacts the complete submitted text before rewriting URLs', () => {
	const value =
		'Appointment request for Test Person https://example.com/?token=opaque';
	const scrub = errorRedactor([], { content: value });
	expect(scrub('Invalid text: ' + value)).toBe('Invalid text: [REDACTED]');
	expect(scrub('See https://example.com/?token=opaque')).toBe(
		'See https://example.com/?token=[REDACTED]',
	);
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});
