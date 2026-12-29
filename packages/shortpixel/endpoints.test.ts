import { createCorsair } from 'corsair';
import { domainsRead } from './endpoints/operations';
import { shortpixel, shortpixelEndpointSchemas } from './index';

const KEY = 'sp_test_key_12345678';
const SAMPLE = 'https://shortpixel.com/img/tests/beautiful-woman.jpg';

function client() {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [shortpixel({ key: KEY, permissions: { mode: 'open' } })],
	}).shortpixel.api;
}

afterEach(() => jest.restoreAllMocks());

/** ShortPixel's CDN routes send JSON as text/html. */
function mockFetch(body: unknown, contentType = 'application/json') {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(typeof body === 'string' ? body : JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': contentType },
		}),
	);
}

function lastCall(fetchMock: jest.SpyInstance) {
	const [url, init] = fetchMock.mock.calls.at(-1) ?? [];
	return { url: String(url), init: init as RequestInit };
}

// Trimmed from a live reducer answer (12-02).
const OPTIMIZED = {
	Status: { Code: '2', Message: 'Success' },
	OriginalURL: SAMPLE,
	LossyURL: 'https://api.shortpixel.com/f/abc-lossy.jpg',
	LosslessURL: 'https://api.shortpixel.com/f/abc-lossless.jpg',
	WebPLossyURL: 'https://api.shortpixel.com/f/abc-lossy.webp',
	WebPLosslessURL: 'NA',
	AVIFLossyURL: 'NA',
	AVIFLosslessURL: 'NA',
	OriginalSize: 2384265,
	LossySize: 13835,
	LoselessSize: 40211,
	WebPLossySize: 13194,
	WebPLoselessSize: 'NA',
	Timestamp: '2026-12-02 01:10:00',
	Key: 1,
	PercentImprovement: '99.42',
};

describe('shortpixel registration', () => {
	it('registers 16 operations', () => {
		expect(Object.keys(shortpixelEndpointSchemas)).toHaveLength(16);
	});
});

describe('Reducer API', () => {
	it('images.optimize posts every setting and returns full results', async () => {
		const fetchMock = mockFetch([OPTIMIZED]);
		const result = await client().images.optimize({
			urls: [SAMPLE],
			lossy: 2,
			wait: 20,
			upscale: 2,
			resize: 4,
			resizeWidth: 400,
			resizeHeight: 300,
			cmyk2rgb: false,
			keepExif: true,
			convertto: '+webp|+avif',
			bgRemove: '#ffffff',
			bgRemoveFormat: 'auto',
			refresh: true,
			paramList: [{ resize: 3, resizeWidth: 100, resizeHeight: 100 }],
			returnData: [{ id: 'a' }],
		});
		expect(result).toEqual([OPTIMIZED]);
		const { url, init } = lastCall(fetchMock);
		expect(url).toBe('https://api.shortpixel.com/v2/reducer.php');
		expect(init.method).toBe('POST');
		expect(JSON.parse(String(init.body))).toEqual({
			key: KEY,
			plugin_version: 'CRSR1',
			lossy: 2,
			wait: 20,
			upscale: 2,
			resize: 4,
			resize_width: 400,
			resize_height: 300,
			cmyk2rgb: 0,
			keep_exif: 1,
			convertto: '+webp|+avif',
			bg_remove: '#ffffff',
			bg_remove_format: 'auto',
			refresh: 1,
			urllist: [SAMPLE],
			paramlist: [{ resize: 3, resize_width: 100, resize_height: 100 }],
			returndatalist: [{ id: 'a' }],
		});
	});

	it('rejects a paramList that does not match the URLs', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().images.optimize({ urls: [SAMPLE], paramList: [{}, {}] }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('keeps per-image error codes in the result', async () => {
		const failed = {
			Status: { Code: '-202', Message: 'Invalid image format' },
			OriginalURL: SAMPLE,
		};
		mockFetch([failed]);
		await expect(client().images.optimize({ urls: [SAMPLE] })).resolves.toEqual(
			[failed],
		);
	});

	it.each([
		['-401', 401],
		['-403', 402],
		['-404', 429],
		['-500', 503],
	])('turns account code %s into an ApiError %i', async (code, status) => {
		mockFetch({ Status: { Code: code, Message: 'Problem' } });
		await expect(
			client().images.optimize({ urls: [SAMPLE] }),
		).rejects.toMatchObject({ status, message: expect.stringContaining(code) });
	});

	it('removes the key from an error message that repeats it', async () => {
		mockFetch([{ Status: { Code: '-401', Message: `Invalid key ${KEY}` } }]);
		const error = await client()
			.account.status({})
			.then(
				() => undefined,
				(e: unknown) => e as Error,
			);
		expect(error?.message).toContain('[api key]');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('images.optimizeSync returns the file as base64', async () => {
		const bytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(bytes, { headers: { 'content-type': 'image/jpeg' } }),
			);
		const result = await client().images.optimizeSync({
			url: SAMPLE,
			lossy: 1,
		});
		expect(result).toEqual({
			contentType: 'image/jpeg',
			byteLength: 4,
			contentBase64: Buffer.from(bytes).toString('base64'),
		});
		const { url, init } = lastCall(fetchMock);
		expect(url).toBe('https://api.shortpixel.com/v2/reducer-sync.php');
		expect(JSON.parse(String(init.body))).toMatchObject({
			key: KEY,
			url: SAMPLE,
			lossy: 1,
		});
	});

	it('images.optimizeSync reports a JSON answer as an error', async () => {
		mockFetch({ Status: { Code: '-202', Message: 'Invalid image' } });
		await expect(
			client().images.optimizeSync({ url: SAMPLE }),
		).rejects.toMatchObject({ status: 422 });
	});

	it('images.upload sends the files as multipart with file_paths', async () => {
		const fetchMock = mockFetch([{ ...OPTIMIZED, localPath: '/x/a.jpg' }]);
		await client().images.upload({
			files: [
				{ filename: 'a.jpg', contentBase64: 'AQID', path: '/site/a.jpg' },
				{ filename: 'b.png', contentBase64: 'BAUG' },
			],
			lossy: 0,
			wait: 10,
		});
		const { url, init } = lastCall(fetchMock);
		expect(url).toBe('https://api.shortpixel.com/v2/post-reducer.php');
		const form = init.body as FormData;
		expect(form.get('key')).toBe(KEY);
		expect(form.get('lossy')).toBe('0');
		expect(form.get('wait')).toBe('10');
		expect(JSON.parse(String(form.get('file_paths')))).toEqual({
			file1: '/site/a.jpg',
			file2: 'b.png',
		});
		const file1 = form.get('file1') as File;
		expect(file1.name).toBe('a.jpg');
		expect(new Uint8Array(await file1.arrayBuffer())).toEqual(
			new Uint8Array([1, 2, 3]),
		);
	});

	it.each([
		['a data: URL', 'data:image/png;base64,AQID'],
		['text that is not base64', 'not base64!!'],
		['a truncated value', 'AQIDB'],
		['a truncated value with padding', 'AQIDB='],
	])('images.upload refuses %s before spending a credit', async (_, value) => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().images.upload({
				files: [{ filename: 'a.png', contentBase64: value }],
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([
		['URL-safe, line-wrapped', 'AQID\nBAUG-_8='],
		['unpadded', 'AQ'],
		['padded', 'AQ=='],
	])('images.upload accepts %s base64', async (_, value) => {
		mockFetch([OPTIMIZED]);
		await expect(
			client().images.upload({
				files: [{ filename: 'a.png', contentBase64: value }],
			}),
		).resolves.toBeDefined();
	});

	it('images.checkUpload polls by OriginalURL with file_urls', async () => {
		const fetchMock = mockFetch([OPTIMIZED], 'text/html; charset=UTF-8');
		const temp = 'https://api.shortpixel.com/u/abc/def.jpg';
		await expect(
			client().images.checkUpload({ fileUrls: [temp], lossy: 1 }),
		).resolves.toEqual([OPTIMIZED]);
		const form = lastCall(fetchMock).init.body as FormData;
		expect(JSON.parse(String(form.get('file_urls')))).toEqual([temp]);
		expect(form.get('file1')).toBeNull();
	});

	it('accepts the Post-Reducer status shape with the message under "0"', async () => {
		const expired = {
			Status: { Code: '-102', 0: 'Uploaded file is no longer available.' },
			OriginalURL: 'https://api.shortpixel.com/u/abc/def.jpg',
			localPath: '/usr/local/abc.jpg',
		};
		mockFetch([expired], 'text/html; charset=UTF-8');
		await expect(
			client().images.checkUpload({ fileUrls: [expired.OriginalURL] }),
		).resolves.toEqual([expired]);
	});

	it('images.status and images.cleanup post the key and URLs', async () => {
		const fetchMock = mockFetch({ Status: { Code: 0, Message: 'Not found' } });
		await expect(client().images.status({ url: SAMPLE })).resolves.toEqual({
			Status: { Code: 0, Message: 'Not found' },
		});
		expect(lastCall(fetchMock).url).toBe(
			'https://api.shortpixel.com/v2/image-status.php',
		);
		expect(JSON.parse(String(lastCall(fetchMock).init.body))).toEqual({
			key: KEY,
			url: SAMPLE,
		});
		const cleaned = {
			Status: { Code: '2', Message: 'Cleanup performed' },
			urllist: [SAMPLE],
		};
		fetchMock.mockResolvedValue(Response.json(cleaned));
		await expect(client().images.cleanup({ urls: [SAMPLE] })).resolves.toEqual(
			cleaned,
		);
		expect(lastCall(fetchMock).url).toBe(
			'https://api.shortpixel.com/v2/cleanup.php',
		);
	});

	it('account.status posts the key and the site to check', async () => {
		const status = {
			Status: { Code: '2', Message: 'Success' },
			APICallsMade: '4.00000000000',
			APICallsQuota: 100,
			DomainCheck: 'Accessible',
			Unlimited: false,
			PlanCode: 'free',
		};
		const fetchMock = mockFetch(status);
		await expect(
			client().account.status({ siteUrl: 'https://example.com' }),
		).resolves.toEqual(status);
		const { url, init } = lastCall(fetchMock);
		expect(url).toBe('https://api.shortpixel.com/v2/api-status.php');
		const form = init.body as FormData;
		expect(form.get('key')).toBe(KEY);
		expect(form.get('DomainCheck')).toBe('https://example.com');
	});
});

describe('CDN domain API', () => {
	it('domains.read needs no key and parses the text/html JSON', async () => {
		const answer = {
			Status: 2,
			Unlimited: false,
			HasAccount: true,
			TemporaryRedirectOrigin: false,
			0: 'OK',
			Domain: 'example.com',
		};
		const fetchMock = mockFetch(answer, 'text/html; charset=UTF-8');
		await expect(
			client().domains.read({ domain: 'example.com' }),
		).resolves.toEqual(answer);
		expect(lastCall(fetchMock).url).toBe(
			'https://no-cdn.shortpixel.ai/read-domain/example.com',
		);
	});

	it.each([
		['add', 'add-domain/example.com/KEY'],
		['set', 'set-domain/example.com/KEY'],
		['revoke', 'revoke-domain/example.com/KEY'],
		['purgeStorage', 'purge-storage-bulk/KEY/example.com'],
		['purgeCdn', 'purge-cdn-cache-bulk/KEY/example.com'],
		['usage', 'read-domain-cdn-usage/example.com/KEY'],
	] as const)('domains.%s calls /%s', async (op, path) => {
		const fetchMock = mockFetch(
			{ Status: 2, Message: 'Domain associated.' },
			'text/html; charset=UTF-8',
		);
		await expect(
			client().domains[op]({ domain: 'example.com' }),
		).resolves.toMatchObject({ Status: 2 });
		expect(lastCall(fetchMock).url).toBe(
			`https://no-cdn.shortpixel.ai/${path.replace('KEY', KEY)}`,
		);
	});

	it('refuses an HTML page sent with HTTP 200 instead of a status object', async () => {
		mockFetch('<html><body>Service unavailable</body></html>', 'text/html');
		await expect(
			client().domains.revoke({ domain: 'example.com' }),
		).rejects.toThrow(/unexpected response/);
	});

	it('domains.read stores the numeric status even when ShortPixel sends strings', async () => {
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
		mockFetch(
			{ Status: '2', CDNQuota: '100', UsedCDN: '0', HasAccount: true },
			'text/html',
		);
		const upsertByEntityId = jest.fn(async () => undefined);
		const ctx = {
			key: KEY,
			database: {},
			db: { domains: { upsertByEntityId } },
			$getAccountId: async () => {
				throw new Error('no account in this test');
			},
		} as unknown as Parameters<typeof domainsRead>[0];
		await domainsRead(ctx, { domain: 'example.com' });
		expect(upsertByEntityId).toHaveBeenCalledWith(
			'example.com',
			expect.objectContaining({
				status: 2,
				cdnQuota: 100,
				usedCdn: 0,
				hasAccount: true,
			}),
		);

		upsertByEntityId.mockRejectedValueOnce(new Error('db down'));
		mockFetch({ Status: 2 }, 'text/html');
		await expect(
			domainsRead(ctx, { domain: 'example.com' }),
		).resolves.toMatchObject({ Status: 2 });
	});

	it('domains.usage keeps the daily breakdowns, or [] when empty', async () => {
		const usage = {
			Email: 'owner@example.com',
			APIQuota: 100,
			DaysToReset: 29,
			UsedCDN: [],
			UsedCredits: false,
		};
		mockFetch(usage, 'text/html');
		await expect(
			client().domains.usage({ domain: 'example.com' }),
		).resolves.toEqual(usage);
	});

	it('refuses a domain with a path in it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().domains.read({ domain: 'example.com/../x' }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('hides the key in the URL of a failed CDN call', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('<html>oops</html>', {
				status: 500,
				headers: { 'content-type': 'text/html' },
			}),
		);
		const error = await client()
			.domains.add({ domain: 'example.com' })
			.then(
				() => undefined,
				(e: unknown) => e as Error & { status?: number },
			);
		expect(error?.status).toBe(500);
		expect(JSON.stringify({ ...error, message: error?.message })).not.toContain(
			KEY,
		);
	});
});

describe('Adaptive Images', () => {
	it('builds the CDN URL from the settings without a request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().images.adaptiveUrl({
				imageUrl: SAMPLE,
				width: 300,
				height: 300,
				crop: 'bottom',
				quality: 'glossy',
				to: 'avif',
				keepExif: false,
				ret: 'img',
				client: 'shop',
			}),
		).resolves.toEqual({
			url: `https://cdn.shortpixel.ai/shop/w_300,h_300,c_bottom,q_glossy,to_avif,ex_0,ret_img/${SAMPLE}`,
		});
		await expect(
			client().images.adaptiveUrl({
				imageUrl: SAMPLE,
				specialCrop: '700x1000:2400x1000:480x200',
				cdn: false,
			}),
		).resolves.toEqual({
			url: `https://no-cdn.shortpixel.ai/client/sc_700x1000:2400x1000:480x200,ret_wait/${SAMPLE}`,
		});
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('images.adaptive fetches that URL and can skip the bytes', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(new Uint8Array([1, 2, 3]), {
				headers: { 'content-type': 'image/webp' },
			}),
		);
		const result = await client().images.adaptive({
			imageUrl: SAMPLE,
			width: 120,
			includeData: false,
		});
		expect(result).toEqual({
			url: `https://cdn.shortpixel.ai/client/w_120,ret_wait/${SAMPLE}`,
			contentType: 'image/webp',
			byteLength: 3,
		});
		expect(lastCall(fetchMock).url).toBe(result.url);
	});
});

describe('retries', () => {
	it('lets core retry a real HTTP 429 but not a quota code inside a 200', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('{}', {
					status: 429,
					headers: { 'content-type': 'application/json', 'retry-after': '0' },
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ Status: { Code: '-403', Message: 'Quota exceeded' } }),
			);
		await expect(client().account.status({})).rejects.toMatchObject({
			status: 402,
		});
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});
});
