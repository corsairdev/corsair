import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentstack } from './index';

const host = 'https://api.contentstack.io';
const stackKey = 'mock-stack';
const key = 'mock-management';
const getApi = () =>
	createCorsair({ plugins: [contentstack({ key, stackKey })] }).contentstack
		.api;

function mockReply(value: unknown, status = 200) {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(value, { status }));
}

function checkWire(method: string, url: string, json?: object) {
	const call = jest.mocked(fetch).mock.lastCall;
	expect(call).toBeDefined();
	const [address, request] = call ?? [];
	expect(String(address)).toBe(host + url);
	expect(request?.method).toBe(method);
	const headers = new Headers(request?.headers);
	expect(headers.get('api_key')).toBe(stackKey);
	expect(headers.get('authorization')).toBe(key);
	if (json === undefined) expect(request?.body).toBeUndefined();
	else expect(JSON.parse(String(request?.body))).toEqual(json);
	return headers;
}

const uid = 'blt8c734851da83deb2';
const article = { content_type_uid: 'article' };
const entry = { ...article, entry_uid: uid };
const asset = { asset_uid: 'blt91af1e5af9c3639f' };
const folder = { folder_uid: 'blt91af1e5af9c3639f' };
const articleSample = {
	title: 'Navigate the Heart of London via the Iconic London Tube',
	uid,
	locale: 'en-us',
	tags: [],
};

it('uses the stored stack token and region in a database-backed client', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'contentstack');
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [contentstack({ key, stackKey })],
		});
		const keys = corsair.contentstack.keys;
		await keys.issue_new_dek();
		await keys.set_api_key('mock-stored-token');
		await keys.set_stack_key('mock-stored-stack');
		await keys.set_region('aws-eu');
		mockReply({ entries: [articleSample] });
		await expect(
			corsair.contentstack.api.entries.list(article),
		).resolves.toMatchObject({ entries: [articleSample] });
		const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url)).toBe(
			'https://eu-api.contentstack.com/v3/content_types/article/entries',
		);
		const headers = new Headers(request?.headers);
		expect(headers.get('api_key')).toBe('mock-stored-stack');
		expect(headers.get('authorization')).toBe('mock-stored-token');
	} finally {
		await database.cleanup();
	}
});

it('pages through the documented entries collection with a branch header', async () => {
	const { entries } = getApi();
	mockReply({ entries: [articleSample], count: 2 });
	const first = await entries.list({
		...article,
		locale: 'en-us',
		limit: 1,
		skip: 0,
		branch: 'development',
	});
	expect(first).toMatchObject({ entries: [articleSample], count: 2 });
	expect(
		checkWire(
			'GET',
			'/v3/content_types/article/entries?locale=en-us&skip=0&limit=1',
		).get('branch'),
	).toBe('development');
	mockReply({
		entries: [{ uid: 'blt111000d1e110b001', title: 'Entry title' }],
		count: 2,
	});
	const second = await entries.list({
		...article,
		locale: 'en-us',
		limit: 1,
		skip: 1,
	});
	expect(second).toMatchObject({
		entries: [{ uid: 'blt111000d1e110b001' }],
		count: 2,
	});
	checkWire(
		'GET',
		'/v3/content_types/article/entries?locale=en-us&skip=1&limit=1',
	);
});

it('creates an entry with the reference field from the CMA example', async () => {
	const content = {
		title: 'Entry title',
		url: 'Entry URL',
		reference_field_uid: [
			{
				uid: 'blt111000d1e110b001',
				_content_type_uid: 'referred_content_type_uid',
			},
		],
	};
	mockReply({ entry: articleSample });
	await expect(
		getApi().entries.create({ ...article, locale: 'en-us', entry: content }),
	).resolves.toMatchObject({ entry: { uid } });
	checkWire('POST', '/v3/content_types/article/entries?locale=en-us', {
		entry: content,
	});
});

it('deletes only the specified localized entries', async () => {
	mockReply({ notice: 'Entry deleted successfully.' });
	await expect(
		getApi().entries.delete({
			...entry,
			entry: { locales: ['hi-in', 'mr-in', 'es'] },
		}),
	).resolves.toEqual({ notice: 'Entry deleted successfully.' });
	checkWire('DELETE', '/v3/content_types/article/entries/blt8c734851da83deb2', {
		entry: { locales: ['hi-in', 'mr-in', 'es'] },
	});
});

it('sends the documented version header and scheduling body for publishing', async () => {
	const body = {
		entry: { environments: ['development'], locales: ['en-us'] },
		locale: 'en-us',
		version: 1,
		scheduled_at: '2019-02-14T18:30:00.000Z',
	};
	mockReply({ notice: 'The requested action has been performed.' });
	await expect(
		getApi().entries.publish({ ...entry, ...body }),
	).resolves.toHaveProperty('notice');
	expect(
		checkWire(
			'POST',
			'/v3/content_types/article/entries/blt8c734851da83deb2/publish',
			body,
		).get('api_version'),
	).toBe('3.2');
});

it.each(['upload', 'replace'] as const)(
	'sends the asset file as a bracketed multipart part for %s',
	async (action) => {
		mockReply({
			asset: {
				uid: asset.asset_uid,
				title: 'image.png',
				content_type: 'image/png',
			},
		});
		const input = {
			asset: {
				file: {
					base64: 'aW1hZ2U=',
					filename: 'image.png',
					contentType: 'image/png',
				},
				title: 'image.png',
			},
		};
		const api = getApi().assets;
		const result =
			action === 'upload'
				? await api.upload(input)
				: await api.replace({ ...asset, ...input });
		expect(result).toHaveProperty('asset.uid', asset.asset_uid);
		const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url)).toBe(
			action === 'upload'
				? 'https://api.contentstack.io/v3/assets'
				: 'https://api.contentstack.io/v3/assets/blt91af1e5af9c3639f',
		);
		expect(request?.method).toBe(action === 'upload' ? 'POST' : 'PUT');
		expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
		expect(new Headers(request?.headers).get('authorization')).toBe(key);
		expect(request?.body).toBeInstanceOf(FormData);
		const form = request?.body as FormData;
		const file = form.get('asset[upload]');
		expect(file).toBeInstanceOf(File);
		expect((file as File).name).toBe('image.png');
		expect((file as File).type).toBe('image/png');
		await expect((file as File).text()).resolves.toBe('image');
		expect(form.get('asset[title]')).toBe('image.png');
	},
);

it.each(['', ' ', '-'])(
	'retains the documented error when sent text is %j',
	async (value) => {
		mockReply({ error_message: 'UID is not valid', errors: {} }, 422);
		await expect(
			getApi().entries.update({
				...entry,
				entry: { title: value, api_key: value },
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Contentstack HTTP 422: UID is not valid',
		});
	},
);

it('keeps the reason, constraints, and vendor support address while removing echoes', async () => {
	mockReply(
		{
			error_message:
				'Title Private Collection is invalid. Contact support@contentstack.com.',
			error_code: 141,
			errors: { title: ['Invalid value for bob@sample.org.'] },
		},
		422,
	);
	await expect(
		getApi().entries.update({
			...entry,
			entry: { title: 'Private Collection' },
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Contentstack HTTP 422 (141): Title [REDACTED] is invalid. Contact support@contentstack.com.',
	});
});

it('refuses unknown nested publish fields before fetching', async () => {
	await expect(
		getApi().entries.publish({
			...entry,
			entry: { locales: ['en-us'], environments: ['development'], typo: true },
		} as never),
	).rejects.toThrow('Unknown input fields');
	expect(fetch).not.toHaveBeenCalled();
});

it('returns an empty read and an empty write as successful', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(getApi().assets.get(asset)).resolves.toEqual({
		ok: true,
		status: 200,
	});
	await expect(getApi().assets.delete(asset)).resolves.toEqual({
		ok: true,
		status: 204,
	});
});

it('masks credentials before falling back to an unexpected successful write body', async () => {
	mockReply([
		{
			api_key: key,
			url: `https://api.contentstack.io/resource?access_token=${key}`,
		},
	]);
	await expect(
		getApi().folders.update({ ...folder, asset: { name: 'Demo' } }),
	).resolves.toEqual({
		ok: true,
		status: 200,
		body: [
			{ url: 'https://api.contentstack.io/resource?access_token=[REDACTED]' },
		],
	});
});

it('returns a long 429 directly instead of waiting beyond the retry budget', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ error_message: 'Rate Limit Exceeded' },
				{ status: 429, headers: { 'Retry-After': '300' } },
			),
		);
	await expect(getApi().entries.list(article)).rejects.toMatchObject({
		status: 429,
		message: 'Contentstack HTTP 429: Rate Limit Exceeded',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('sends nested groups and modular blocks in a content type schema', async () => {
	const field = {
		display_name: 'Headline',
		uid: 'headline',
		data_type: 'text' as const,
		format: '',
		error_messages: { format: '' },
	};
	const content_type = {
		uid: 'article',
		title: 'Article',
		schema: [
			{
				uid: 'sections',
				display_name: 'Sections',
				data_type: 'group' as const,
				schema: [field],
				multiple: true,
				max_instance: 2,
			},
			{
				uid: 'widgets',
				display_name: 'Widgets',
				data_type: 'blocks' as const,
				blocks: [{ uid: 'hero', title: 'Hero', schema: [field] }],
			},
		],
	};
	mockReply({ content_type: { uid: 'article' } }, 201);
	await expect(
		getApi().contentTypes.create({ content_type }),
	).resolves.toHaveProperty('content_type.uid', 'article');
	checkWire('POST', '/v3/content_types', { content_type });
});

it('uses dotted environment names for publish targets and path reads', async () => {
	const publishDetails = { environments: ['preview.v2'], locales: ['en-us'] };
	mockReply({ notice: 'Published' });
	await getApi().entries.publish({ ...entry, entry: publishDetails });
	checkWire('POST', `/v3/content_types/article/entries/${uid}/publish`, {
		entry: publishDetails,
	});
	mockReply({ environment: { name: 'preview.v2' } });
	await expect(
		getApi().environments.get({ environment_name: 'preview.v2' }),
	).resolves.toHaveProperty('environment.name', 'preview.v2');
	checkWire('GET', '/v3/environments/preview.v2');
});

it('retains the public asset path segment and masks credential echoes elsewhere', async () => {
	const publicUrl = `https://assets.contentstack.io/v3/assets/${stackKey}/asset/file/example.png`;
	const spoofed = `https://assets.contentstack.io.example.test/v3/assets/${stackKey}/asset/file/example.png`;
	mockReply({
		asset: {
			uid: asset.asset_uid,
			url: publicUrl,
			source: spoofed,
			api_key: stackKey,
			authorization: key,
		},
	});
	await expect(getApi().assets.get(asset)).resolves.toEqual({
		asset: {
			uid: asset.asset_uid,
			url: publicUrl,
			source: spoofed.replace(stackKey, '[REDACTED]'),
		},
	});
});

it('uses the factory credential when the default database account has no stored key', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'contentstack');
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [contentstack({ key, stackKey })],
		});
		const { keys, api } = corsair.contentstack;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		mockReply({ entries: [articleSample] });
		await api.entries.list(article);
		checkWire('GET', '/v3/content_types/article/entries');
	} finally {
		await database.cleanup();
	}
});
