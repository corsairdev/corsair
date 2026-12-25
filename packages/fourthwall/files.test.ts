import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpoints } from './endpoints';
import { imageSize } from './endpoints/files';
import { fourthwall } from './index';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const png = Buffer.alloc(33);
png.writeUInt32BE(0x89504e47, 0);
png.writeUInt32BE(4500, 16);
png.writeUInt32BE(5400, 20);
const file = {
	base64: png.toString('base64'),
	filename: 'my-design.png',
	contentType: 'image/png',
};
const link =
	'https://storage.googleapis.com/example-bucket/my-design.png?X-Goog-Signature=0a1b2c3d';
const body = (call?: Parameters<typeof fetch>) =>
	JSON.parse(String(call?.[1]?.body));

it('reads the size of PNG and JPEG images', () => {
	expect(imageSize(png)).toEqual({ width: 4500, height: 5400 });
	const jpeg = Buffer.from(
		'ffd8ffe000104a46494600010100000100010000ffc0001108012c019003011100021101031101',
		'hex',
	);
	expect(imageSize(jpeg)).toEqual({ width: 400, height: 300 });
	expect(() => imageSize(Buffer.from('GIF89a'))).toThrow('not a PNG or JPEG');
});
it('uploads artwork in three steps and keeps the token off the storage host', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json(
				{ uploadUrl: link, fileUrl: 'https://storage.googleapis.com/f.png' },
				{ status: 201 },
			),
		)
		.mockResolvedValueOnce(new Response())
		.mockResolvedValueOnce(
			Response.json({ id: 'img_1', uri: 'gs://f.png' }, { status: 201 }),
		);
	expect(await endpoints.media.uploadImage(ctx, { file })).toEqual({
		id: 'img_1',
		uri: 'gs://f.png',
	});
	expect(body(spy.mock.calls[0])).toEqual({
		fileName: 'my-design.png',
		contentType: 'image/png',
		size: 33,
	});
	const [url, init] = spy.mock.calls[1]!;
	expect(String(url)).toBe(link);
	expect(init?.method).toBe('PUT');
	expect(Object.fromEntries(new Headers(init?.headers))).toEqual({
		'content-type': 'image/png',
		'x-goog-content-length-range': '0,33',
	});
	expect(body(spy.mock.calls[2])).toEqual({
		fileUrl: 'https://storage.googleapis.com/f.png',
		width: 4500,
		height: 5400,
	});
});
it('keeps a renewed token for the rest of an upload', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(
			Response.json({ uploadUrl: link, fileUrl: 'gs://f' }),
		)
		.mockResolvedValueOnce(new Response())
		.mockResolvedValueOnce(Response.json({ id: 'p1' }));
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const own = { key: 'mock-access', _refreshAuth: refresh } as never;
	await endpoints.products.addDigitalFile(own, { productId: 'p1', file });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(
		[0, 1, 3].map((i) =>
			new Headers(spy.mock.calls[i]![1]?.headers).get('Authorization'),
		),
	).toEqual(['Bearer mock-access', 'Bearer fresh', 'Bearer fresh']);
});
it('adds a file to a digital product', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({ uploadUrl: link, fileUrl: 'gs://f' }),
		)
		.mockResolvedValueOnce(new Response())
		.mockResolvedValueOnce(Response.json({ id: 'p1' }));
	expect(
		await endpoints.products.addDigitalFile(ctx, { productId: 'p1', file }),
	).toEqual({ fileUrl: 'gs://f', fileName: 'my-design.png' });
	expect(spy.mock.calls.map(([url]) => String(url).split('?')[0])).toEqual([
		'https://api.fourthwall.com/open-api/v1.0/products/p1/digital-files/upload-url',
		'https://storage.googleapis.com/example-bucket/my-design.png',
		'https://api.fourthwall.com/open-api/v1.0/products/p1/digital-files',
	]);
	expect(body(spy.mock.calls[2])).toEqual({
		fileUrl: 'gs://f',
		fileName: 'my-design.png',
	});
});
it('uploads a post image with the headers Fourthwall signed', async () => {
	const headers = {
		'content-MD5': '7vJP+O8buKShZwMbdl7wJQ==',
		'content-Disposition': 'inline',
		'cache-Control': 'public, max-age=2592000',
	};
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({
				uploadData: { url: link, signedId: 'signed', headers },
				resourceId: 77,
			}),
		)
		.mockResolvedValueOnce(new Response())
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await endpoints.posts.uploadImage(ctx, { file })).toEqual({ id: 77 });
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('content-md5')).toBe(
		headers['content-MD5'],
	);
	expect(String(spy.mock.calls[2]![0])).toBe(
		'https://api.fourthwall.com/open-api/v1.1/memberships/images/77/confirm',
	);
	expect(body(spy.mock.calls[2])).toEqual({ signedId: 'signed' });
});
it('refuses another upload host and stops when storage refuses the file', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({ uploadUrl: 'https://example.org/x', fileUrl: 'gs://f' }),
		)
		.mockResolvedValueOnce(
			Response.json({ uploadUrl: link, fileUrl: 'gs://f' }),
		)
		.mockResolvedValueOnce(new Response('private', { status: 403 }));
	for (let i = 0; i < 2; i++)
		await expect(endpoints.media.uploadImage(ctx, { file })).rejects.toThrow(
			'did not reach Fourthwall storage',
		);
	expect(spy).toHaveBeenCalledTimes(3);
});
it('sends a thank-you as a form with one file', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({
			id: 'ty_1',
			mediaUrl: 'https://fourthwall.com/thankyou/ty_1',
		}),
	);
	await endpoints.thankYous.send(ctx, { contributionId: 'con_1', file });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api.fourthwall.com/open-api/v1.0/thank-you-contributions/con_1',
	);
	expect([...(init?.body as FormData).keys()]).toEqual(['file']);
	expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
});
it('keeps drafts private and sends anything public to its own operation', async () => {
	const spy = mock();
	const post = {
		attributes: { core: { title: 'Hello', draft: true as const } },
		access: { type: 'Public' as const },
	};
	for (const bad of [
		{ ...post, notifications: { enabled: true } },
		{
			...post,
			attributes: { core: { title: 'Hello' } },
			notifications: { enabled: false },
		},
	])
		await expect(
			// The compiler refuses these too. This checks the schema an agent's call meets.
			endpoints.posts.draftText(ctx, { body: bad } as never),
		).rejects.toThrow('Invalid Fourthwall posts.draftText input');
	const product = {
		type: 'digital' as const,
		name: 'Book',
		description: 'A book',
		price: 5,
	};
	for (const publishOnCreate of [true, undefined])
		await expect(
			endpoints.products.create(ctx, {
				body: { ...product, publishOnCreate },
			} as never),
		).rejects.toThrow('Invalid Fourthwall products.create input');
	await expect(
		endpoints.collections.update(ctx, {
			collectionId: 'c1',
			body: { name: 'Summer', offerIds: [] },
		} as never),
	).rejects.toThrow('Invalid Fourthwall collections.update input');
	expect(spy).not.toHaveBeenCalled();
});

describe('API user', () => {
	const basic =
		'Basic ' + Buffer.from('shop-user:shop-password').toString('base64');
	const calls = () =>
		mock().mockImplementation(async (url) =>
			Response.json(
				String(url).startsWith('https://api.fourthwall.com')
					? { id: 'sh_1', name: 'Shop' }
					: {},
			),
		);
	const sent = (spy: ReturnType<typeof calls>) =>
		spy.mock.calls
			.filter(([url]) => String(url).startsWith('https://api.fourthwall.com'))
			.map(([, init]) => new Headers(init?.headers).get('Authorization'));

	it('sends the name and password from the options', async () => {
		const spy = calls();
		const app = createCorsair({
			plugins: [
				// no authType: an API user is the default
				fourthwall({
					username: 'shop-user',
					key: 'shop-password',
				}),
			],
		});
		await app.fourthwall.api.shop.get({});
		expect(sent(spy)).toEqual([basic]);
	});
	it('fills a missing saved name from the options and prefers saved values', async () => {
		const db = createTestDatabase();
		const spy = calls();
		try {
			await createIntegrationAndAccount(db.db, 'fourthwall', 'default');
			const app = createCorsair({
				plugins: [
					fourthwall({
						authType: 'api_key',
						username: 'shop-user',
						key: 'other',
					}),
				],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			const { keys, api } = app.fourthwall;
			await keys.issue_new_dek();
			await keys.set_api_key('shop-password');
			await api.shop.get({});
			await keys.set_username('second-user');
			await api.shop.get({});
			expect(sent(spy)).toEqual([
				basic,
				'Basic ' + Buffer.from('second-user:shop-password').toString('base64'),
			]);
		} finally {
			db.cleanup();
		}
	});
	it('asks for the part that is missing', async () => {
		const spy = calls();
		for (const options of [{ username: 'u' }, { key: 'k' }, {}])
			await expect(
				createCorsair({
					plugins: [fourthwall({ authType: 'api_key', ...options })],
				}).fourthwall.api.shop.get({}),
			).rejects.toThrow('auth-missing');
		expect(sent(spy)).toEqual([]);
	});
});

it('asks for the client ID when a sign-in needs it', () => {
	const signIn = (options: Parameters<typeof fourthwall>[0]) =>
		fourthwall(options).oauthConfig?.authUrl;
	expect(() => signIn({ authType: 'oauth_2' })).toThrow('oauthClientId');
	expect(signIn({ authType: 'oauth_2', oauthClientId: 'app_1' })).toBe(
		'https://my-shop.fourthwall.com/admin/platform-apps/app_1/connect',
	);
	// An API user needs no app.
	expect(signIn({})).toContain('/platform-apps/');
});

it('takes files over https only', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const file = 'http://files.invalid/x.png';
	for (const upload of [
		() => endpoints.products.addDigitalFile(ctx, { productId: 'p1', file }),
		() => endpoints.media.uploadImage(ctx, { file }),
		() => endpoints.posts.uploadImage(ctx, { file }),
		() => endpoints.thankYous.send(ctx, { contributionId: 'c1', file }),
	])
		await expect(upload()).rejects.toThrow('must stay on https');
	expect(spy).not.toHaveBeenCalled();
});
