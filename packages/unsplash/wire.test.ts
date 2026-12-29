import { setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unsplash } from './index';

const testKey = 'mock-unsplash';
const api = () =>
	createCorsair({ plugins: [unsplash({ key: testKey })] }).unsplash.api;
const host = 'https://api.unsplash.com';

// Status reports run in the background and can arrive during the next test.
// Keep them out of the queue for provider requests and token exchanges.
const wire = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
beforeEach(() => {
	wire.mockReset().mockRejectedValue(new Error('Unexpected request'));
	jest
		.mocked(fetch)
		.mockImplementation(async (url, init) =>
			String(url) === 'https://hub.test/connections/report'
				? Response.json({ ok: true })
				: wire(url, init),
		);
});

function queue(body: unknown, headers?: Record<string, string>, status = 200) {
	wire.mockResolvedValueOnce(Response.json(body, { headers, status }));
}
function assertWire(
	method: string,
	url: string,
	authorization = `Client-ID ${testKey}`,
) {
	const [address, request] = wire.mock.lastCall ?? [];
	expect(String(address)).toBe(host + url);
	expect(request?.method).toBe(method);
	const headers = new Headers(request?.headers);
	expect(headers.get('Authorization')).toBe(authorization);
	expect(headers.get('Accept-Version')).toBe('v1');
	return request;
}

it('continues the editorial list from the provider Link header', async () => {
	const body = [
		{
			id: 'LBI7cgq3pbM',
			width: 5245,
			height: 3497,
			description: 'A man drinking a coffee.',
		},
	];
	queue(body, {
		Link: '<https://api.unsplash.com/photos?page=346>; rel="last", <https://api.unsplash.com/photos?page=3>; rel="next"',
		'X-Total': '3460',
		'X-Per-Page': '10',
		'X-Ratelimit-Limit': '50',
		'X-Ratelimit-Remaining': '49',
	});
	const out = await api().photos.list({ page: 2 });
	expect(out).toMatchObject({
		data: body,
		pagination: { nextPage: 3, lastPage: 346, total: 3460, perPage: 10 },
		rateLimit: { limit: 50, remaining: 49 },
	});
	assertWire('GET', '/photos?page=2');
	queue([{ id: 'LBI7cgq3pbM' }]);
	const next = 'pagination' in out ? out.pagination?.nextPage : undefined;
	expect(next).toBe(3);
	await expect(api().photos.list({ page: next })).resolves.toHaveProperty(
		'data.0.id',
		'LBI7cgq3pbM',
	);
	assertWire('GET', '/photos?page=3');
});

it('serializes multiple collections as one CSV query value', async () => {
	queue({ total: 0, total_pages: 0, results: [] });
	await expect(
		api().photos.search({
			query: 'office',
			collections: ['206', '296'],
			orientation: 'landscape',
		}),
	).resolves.toHaveProperty('data.results', []);
	assertWire(
		'GET',
		'/search/photos?query=office&orientation=landscape&collections=206%2C296',
	);
});

it('sends the exact download tracking path and ixid', async () => {
	queue({
		url: 'https://images.unsplash.com/photo-1611327874895-af173dfe0e54',
	});
	await expect(
		api().photos.trackDownload({
			downloadLocation: `${host}/photos/LBI7cgq3pbM/download?ixid=MnwxMTc4ODl8MHwxfA`,
		}),
	).resolves.toHaveProperty(
		'data.url',
		'https://images.unsplash.com/photo-1611327874895-af173dfe0e54',
	);
	assertWire('GET', '/photos/LBI7cgq3pbM/download?ixid=MnwxMTc4ODl8MHwxfA');
});

it('rejects an unrelated tracking URL before fetching', async () => {
	await expect(
		api().photos.trackDownload({
			downloadLocation:
				'https://api.unsplash.com.example.org/photos/LBI7cgq3pbM/download',
		}),
	).rejects.toThrow('api.unsplash.com photo download_location');
	expect(wire).not.toHaveBeenCalled();
});

it.each(['', ' ', '-'])(
	'preserves the provider error for search query %j',
	async (query) => {
		queue({ errors: ['The search query cannot be empty'] }, undefined, 400);
		await expect(api().photos.search({ query })).rejects.toMatchObject({
			status: 400,
			message: 'Unsplash HTTP 400: The search query cannot be empty',
		});
	},
);

it('retains enum values, strips free text and email, and preserves the vendor address', async () => {
	queue(
		{
			errors: [
				'landscape is an allowed orientation. Request Office Photos from visitor@outside.org was invalid. Write to api@unsplash.com.',
			],
		},
		undefined,
		400,
	);
	await expect(
		api().photos.search({ query: 'Office Photos', orientation: 'landscape' }),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Unsplash HTTP 400: landscape is an allowed orientation. Request [REDACTED] from [REDACTED] was invalid. Write to api@unsplash.com.',
	});
});

it('does not retry an exhausted hourly quota', async () => {
	queue(
		{ errors: ['Rate Limit Exceeded'] },
		{ 'X-Ratelimit-Remaining': '0' },
		429,
	);
	await expect(api().photos.list({})).rejects.toMatchObject({
		status: 429,
		message: 'Unsplash HTTP 429: Rate Limit Exceeded',
	});
	expect(wire).toHaveBeenCalledTimes(1);
});

// The fields that matter here from the photo in https://unsplash.com/documentation#get-a-photo
const image = 'https://images.unsplash.com/photo-1417325384643-aac51acc9e5d';
const photo = {
	id: 'Dwu85P9SOIk',
	width: 2448,
	height: 3264,
	description: 'A man drinking a coffee.',
	urls: {
		raw: `${image}?ixid=M3wxMTc4ODl8MHwxfHNlYXJjaHwxfHxjb2ZmZWV8ZW58MHx8fHwx&ixlib=rb-4.0.3`,
		regular: `${image}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTc4ODl8MHwxfHNlYXJjaHwxfHxjb2ZmZWV8ZW58MHx8fHwx&ixlib=rb-4.0.3&q=80&w=1080&s=a8d9%2Bb`,
		small_s3:
			'https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1417325384643-aac51acc9e5d',
	},
	links: {
		self: `${host}/photos/Dwu85P9SOIk`,
		html: 'https://unsplash.com/photos/Dwu85P9SOIk',
		download: 'https://unsplash.com/photos/Dwu85P9SOIk/download',
		download_location: `${host}/photos/Dwu85P9SOIk/download?ixid=M3wxMTc4ODl8MHwxfHNlYXJjaHwxfHxjb2ZmZWV8ZW58MHx8fHwx`,
	},
	user: {
		id: 'QPxL2MGqfrw',
		username: 'exampleuser',
		name: 'Joe Example',
		links: {
			self: `${host}/users/exampleuser`,
			html: 'https://unsplash.com/@exampleuser',
		},
	},
};
const creditFrom = (app: string) => ({
	photographer: 'Joe Example',
	photographer_url: `https://unsplash.com/@exampleuser?utm_source=${app}&utm_medium=referral`,
	photo_url: `https://unsplash.com/photos/Dwu85P9SOIk?utm_source=${app}&utm_medium=referral`,
	unsplash_url: `https://unsplash.com/?utm_source=${app}&utm_medium=referral`,
});

describe('photo credits', () => {
	const own = (appName?: string) =>
		createCorsair({ plugins: [unsplash({ key: testKey, appName })] }).unsplash
			.api;
	const credited = own('acme-slides');

	it('adds the credit and leaves every field Unsplash sent byte for byte', async () => {
		queue({ total: 1, total_pages: 1, results: [photo] });
		const out = await credited.photos.search({ query: 'coffee' });
		const [found] = ('data' in out && out.data.results) || [];
		const { credit, ...sent } = found ?? {};
		expect(credit).toEqual(creditFrom('acme-slides'));
		expect(sent).toEqual(photo);
		expect(JSON.stringify(sent.urls)).toBe(JSON.stringify(photo.urls));
		expect(sent.links?.download_location).toBe(photo.links.download_location);
	});

	it('tracks a returned photo at its own download_location, ixid included', async () => {
		queue(photo);
		const out = await credited.photos.get({ assetSlug: photo.id });
		const downloadLocation =
			('data' in out && out.data.links?.download_location) || '';
		queue({ url: photo.urls.raw });
		await credited.photos.trackDownload({ downloadLocation });
		expect(String(wire.mock.lastCall?.[0])).toBe(photo.links.download_location);
	});

	it('encodes the app name in the links', async () => {
		queue(photo);
		await expect(
			own('Acme & Sons').photos.get({ assetSlug: photo.id }),
		).resolves.toHaveProperty('data.credit', creditFrom('Acme+%26+Sons'));
	});

	it('leaves the links untagged for an own app with no appName', async () => {
		queue(photo);
		await expect(
			own().photos.get({ assetSlug: photo.id }),
		).resolves.toHaveProperty('data.credit', {
			photographer: 'Joe Example',
			photographer_url: 'https://unsplash.com/@exampleuser',
			photo_url: 'https://unsplash.com/photos/Dwu85P9SOIk',
			unsplash_url: 'https://unsplash.com/',
		});
	});

	it.each([
		['no links', undefined],
		['no links.html', { self: `${host}/users/jos` }],
		['a links.html that is not a URL', { html: '/@jos' }],
	])('builds the profile link from the username with %s', async (_, links) => {
		queue({ ...photo, user: { username: 'josé/ñ?', name: null, links } });
		await expect(
			credited.photos.get({ assetSlug: photo.id }),
		).resolves.toMatchObject({
			data: {
				credit: {
					photographer: 'josé/ñ?',
					photographer_url:
						'https://unsplash.com/@jos%C3%A9%2F%C3%B1%3F?utm_source=acme-slides&utm_medium=referral',
				},
			},
		});
	});

	it('credits each photo in a random array to its own photographer', async () => {
		const second = {
			...photo,
			user: {
				username: 'anniespratt',
				name: 'Annie Spratt',
				links: { html: 'https://unsplash.com/@anniespratt' },
			},
		};
		queue([photo, second]);
		await expect(
			credited.photos.getRandom({ count: 2 }),
		).resolves.toMatchObject({
			data: [
				{ credit: creditFrom('acme-slides') },
				{
					credit: {
						photographer: 'Annie Spratt',
						photographer_url:
							'https://unsplash.com/@anniespratt?utm_source=acme-slides&utm_medium=referral',
					},
				},
			],
		});
	});

	it('credits a collection cover to its photographer, never to the curator', async () => {
		const curator = { username: 'curator', name: 'The Curator' };
		const preview = { id: 'preview', urls: photo.urls };
		const sent = {
			id: 206,
			title: 'Makers',
			user: curator,
			preview_photos: [preview],
		};
		queue({ total: 1, results: [{ ...sent, cover_photo: photo }] });
		await expect(
			credited.collections.search({ query: 'makers' }),
		).resolves.toHaveProperty('data.results', [
			{
				...sent,
				cover_photo: { ...photo, credit: creditFrom('acme-slides') },
			},
		]);
	});

	it.each([
		'photos.search',
		'photos.list',
		'photos.getRandom',
		'photos.get',
		'collections.listPhotos',
		'topics.listPhotos',
		'users.listPhotos',
	] as const)('tells the agent the photo rules in %s', (operation) => {
		const text = unsplash().endpointMeta?.[operation]?.description;
		expect(text).toContain('credit the photographer and Unsplash');
		expect(text).toContain('links.download_location to photos.trackDownload');
	});
});

it('creates, updates and deletes collections with tenant OAuth credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'unsplash', 'creator');
		const corsair = createCorsair({
			plugins: [unsplash({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const { api: oauthApi, keys } = corsair.withTenant('creator').unsplash;
		await keys.issue_new_dek();
		await keys.set_access_token('mock-creator');
		const body = { title: 'Makers: Cat and Ben', private: true };
		queue(
			{
				id: 206,
				...body,
				share_key: 'mock-share',
				links: {
					html: 'https://unsplash.com/collections/206?share_key=mock-share',
				},
			},
			undefined,
			201,
		);
		await expect(oauthApi.collections.create(body)).resolves.toMatchObject({
			data: {
				id: 206,
				links: {
					html: 'https://unsplash.com/collections/206?share_key=[REDACTED]',
				},
			},
		});
		expect(
			assertWire('POST', '/collections', 'Bearer mock-creator')?.body,
		).toBe(JSON.stringify(body));
		const exif = { make: 'Canon' };
		queue({ id: 'LBI7cgq3pbM' });
		await expect(
			oauthApi.photos.update({ assetSlug: 'LBI7cgq3pbM', exif }),
		).resolves.toHaveProperty('data.id', 'LBI7cgq3pbM');
		expect(
			assertWire('PUT', '/photos/LBI7cgq3pbM', 'Bearer mock-creator')?.body,
		).toBe(JSON.stringify({ exif }));
		await expect(
			oauthApi.photos.update({
				assetSlug: 'LBI7cgq3pbM',
				exif: { typo: 'Canon' },
			} as never),
		).rejects.toThrow('Unknown input fields');
		wire.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			oauthApi.collections.delete({ collectionId: 206 }),
		).resolves.toEqual({ ok: true, status: 204 });
		assertWire('DELETE', '/collections/206', 'Bearer mock-creator');
	} finally {
		await db.cleanup();
	}
});

it('keeps the managed grant fixed and accepts custom scopes for a customer app', () => {
	const scopes = ['public'];
	const managed = unsplash({ authType: 'managed', scopes }).oauthConfig;
	expect(managed?.pkce).toBe(true);
	expect(managed?.scopes).toEqual([
		'public',
		'read_user',
		'write_user',
		'read_photos',
		'write_photos',
		'read_collections',
		'write_collections',
	]);
	expect(unsplash({ authType: 'oauth_2', scopes }).oauthConfig?.scopes).toEqual(
		scopes,
	);
});

it.each(['managed', 'oauth_2'] as const)(
	'never falls back to a public key without a database for %s',
	async (authType) => {
		const client = createCorsair({
			plugins: [unsplash({ authType, key: testKey })],
		});
		await expect(client.unsplash.api.photos.list({})).rejects.toThrow(
			`auth-missing:unsplash:${authType}`,
		);
		expect(wire).not.toHaveBeenCalled();
	},
);

it('reserves the application key for unscoped default tenant reads', async () => {
	const client = createCorsair({
		plugins: [unsplash({ key: testKey })],
		multiTenancy: true,
	});
	await expect(
		client.withTenant('other').unsplash.api.photos.list({}),
	).rejects.toThrow('auth-missing:unsplash:api_key');
	await expect(
		client
			.withTenant('default', { accounts: { unsplash: 'studio' } })
			.unsplash.api.photos.list({}),
	).rejects.toThrow('auth-missing:unsplash:api_key');
	await expect(api().profile.get({})).rejects.toThrow(
		'auth-missing:unsplash:oauth_2',
	);
	expect(wire).not.toHaveBeenCalled();
});

describe('managed Unsplash connections', () => {
	const database = createTestDatabase();
	const config = {
		database: database.db,
		multiTenancy: true as const,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'ck_prod_test',
			signingSecret: 'mock-signing-secret',
		},
	};
	const client = createCorsair({
		...config,
		plugins: [unsplash({ authType: 'managed', key: testKey })],
	});
	const tenant = (id: string) => client.withTenant(id).unsplash;
	beforeAll(async () => {
		for (const id of ['default', 'creator', 'reader', 'studio']) {
			await setupCorsair(client, { tenantId: id, silent: true });
			if (id !== 'default') {
				const { keys } = tenant(id);
				await keys.set_access_token(`mock-${id}`);
				if (id === 'studio' || id === 'reader')
					await keys.set_refresh_token('original');
			}
		}
	});
	afterAll(async () => database.cleanup());

	it('keeps a customer app on a separate tenant when the managed account reconnects', async () => {
		const customer = createCorsair({
			...config,
			plugins: [unsplash({ authType: 'oauth_2' })],
		});
		await processManagedOAuthDelivery(customer, {
			plugin: 'unsplash',
			tenantId: 'customer-app',
			authType: 'oauth_2',
			accessToken: 'mock-customer',
		});
		const account = tenant('managed-app');
		const connect = (token: string) =>
			processManagedOAuthDelivery(client, {
				plugin: 'unsplash',
				tenantId: 'managed-app',
				accessToken: token,
				refreshToken: token + '-refresh',
			});
		await connect('mock-first');
		await connect('mock-replacement');
		queue({ id: 'same-user' });
		await account.api.profile.get({});
		assertWire('GET', '/me', 'Bearer mock-replacement');
		queue({ id: 'same-user' });
		await customer.withTenant('customer-app').unsplash.api.profile.get({});
		assertWire('GET', '/me', 'Bearer mock-customer');
		expect(wire).toHaveBeenCalledTimes(2);
	});

	it('uses each tenant’s non-expiring bearer token for public and private reads', async () => {
		queue({ id: 'creator', username: 'studio' });
		await expect(tenant('creator').api.profile.get({})).resolves.toHaveProperty(
			'data.username',
			'studio',
		);
		assertWire('GET', '/me', 'Bearer mock-creator');
		queue([]);
		await tenant('reader').api.collections.list({});
		assertWire('GET', '/collections', 'Bearer mock-reader');
		expect(wire).toHaveBeenCalledTimes(2);
	});

	it('credits photos to Corsair’s Unsplash app, even with an appName', async () => {
		const instance = createCorsair({
			...config,
			plugins: [unsplash({ authType: 'managed', appName: 'acme-slides' })],
		});
		queue([photo]);
		await expect(
			instance.withTenant('creator').unsplash.api.photos.list({}),
		).resolves.toHaveProperty('data.0.credit', creditFrom('corsair'));
		assertWire('GET', '/photos', 'Bearer mock-creator');
	});

	it('keeps a non-expiring pair until a 401, then retries the read with the rotated pair', async () => {
		const { api, keys } = tenant('studio');
		queue({ id: 'studio' });
		await api.profile.get({});
		assertWire('GET', '/me', 'Bearer mock-studio');
		expect(wire).toHaveBeenCalledTimes(1);

		queue({ errors: ['Invalid access token'] }, undefined, 401);
		queue({ access_token: 'renewed', refresh_token: 'rotated' });
		queue({ id: 'studio' });
		await api.profile.get({});
		assertWire('GET', '/me', 'Bearer renewed');
		const refresh = wire.mock.calls[2];
		expect(String(refresh?.[0])).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(refresh?.[1]?.body))).toEqual({
			plugin: 'unsplash',
			tenantId: 'studio',
			refresh_token: 'original',
		});
		expect(await keys.get_refresh_token()).toBe('rotated');
		expect(await keys.get_expires_at()).toBeFalsy();

		queue({ id: 'studio' });
		await api.profile.get({});
		assertWire('GET', '/me', 'Bearer renewed');
		expect(wire).toHaveBeenCalledTimes(5);
	});

	const connectSession = {
		connectUrl: 'https://hub.test/connect/mock',
		token: 'mock-session',
		projectId: 'mock-project',
	};

	it.each([
		['managed', 'managed'],
		['oauth_2', 'byo'],
	] as const)(
		'asks the default tenant to connect with the %s app when there is no token',
		async (authType, mode) => {
			const instance = createCorsair({
				...config,
				plugins: [unsplash({ authType, key: testKey })],
			});
			queue(connectSession);
			await expect(
				instance.withTenant('default').unsplash.api.photos.list({}),
			).rejects.toMatchObject({
				authType,
				tenantId: 'default',
				connectUrl: connectSession.connectUrl,
			});
			expect(wire).toHaveBeenCalledTimes(1);
			const [address, request] = wire.mock.lastCall ?? [];
			expect(String(address)).toBe('https://hub.test/connect/sessions');
			expect(JSON.parse(String(request?.body))).toMatchObject({
				tenantId: 'default',
				plugins: [{ plugin: 'unsplash', oauthMode: mode }],
			});
		},
	);

	it('asks for a new grant after a 401 when the account has no refresh token', async () => {
		queue({ errors: ['OAuth token revoked'] }, undefined, 401);
		queue(connectSession);
		await expect(tenant('creator').api.profile.get({})).rejects.toMatchObject({
			authType: 'managed',
			tenantId: 'creator',
			connectUrl: connectSession.connectUrl,
		});
		expect(wire.mock.calls.map(([url]) => String(url))).toEqual([
			host + '/me',
			'https://hub.test/connect/sessions',
		]);
	});

	it('passes through the reconnect link when Unsplash rejects renewal', async () => {
		const reconnect = {
			plugin: 'unsplash',
			tenantId: 'reader',
			reason: 'revoked',
			connectUrl: 'https://hub.test/connect/mock',
		};
		queue({ errors: ['Invalid access token'] }, undefined, 401);
		queue({ errorType: 'reconnect_required', ...reconnect }, undefined, 401);
		await expect(tenant('reader').api.profile.get({})).rejects.toMatchObject(
			reconnect,
		);
		expect(wire.mock.calls.map(([url]) => String(url))).toEqual([
			host + '/me',
			'https://hub.test/oauth/refresh',
		]);
	});

	it('never replays a collection write after an authorization error', async () => {
		queue({ errors: ['OAuth token revoked'] }, undefined, 401);
		await expect(
			tenant('reader').api.collections.create({ title: 'Test', private: true }),
		).rejects.toMatchObject({ status: 401 });
		assertWire('POST', '/collections', 'Bearer mock-reader');
		expect(wire).toHaveBeenCalledTimes(1);
	});
});
