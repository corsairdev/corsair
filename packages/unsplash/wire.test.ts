import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unsplash } from './index';

const testKey = 'mock-unsplash';
const api = () =>
	createCorsair({ plugins: [unsplash({ key: testKey })] }).unsplash.api;
const host = 'https://api.unsplash.com';

function queue(body: unknown, headers?: Record<string, string>, status = 200) {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(body, { headers, status }));
}
function assertWire(
	method: string,
	url: string,
	authorization = `Client-ID ${testKey}`,
) {
	const [address, request] = jest.mocked(fetch).mock.lastCall ?? [];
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
	expect(fetch).not.toHaveBeenCalled();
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
	expect(fetch).toHaveBeenCalledTimes(1);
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
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			oauthApi.collections.delete({ collectionId: 206 }),
		).resolves.toEqual({ ok: true, status: 204 });
		assertWire('DELETE', '/collections/206', 'Bearer mock-creator');
	} finally {
		await db.cleanup();
	}
});
