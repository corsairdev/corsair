import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { adtraction } from './index';

const key = 'unit-adtraction-token';
const client = () =>
	createCorsair({ plugins: [adtraction({ key })] }).adtraction.api;

it('pages search from zero with an exact JSON body and returns count and price headers', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(
			Response.json([{ productName: 'Macadamia Nuts' }], {
				headers: { count: '12', minprice: '50.50', maxprice: '150' },
			}),
		)
		.mockResolvedValueOnce(Response.json([], { headers: { count: '12' } }));
	const api = client();
	await expect(
		api.products.search({
			body: { keyword: 'macadamia', page: 0, pageSize: 10 },
		}),
	).resolves.toMatchObject({ count: 12, minprice: 50.5, maxprice: 150 });
	await expect(
		api.products.search({
			body: { keyword: 'macadamia', page: 1, pageSize: 10 },
		}),
	).resolves.toEqual({ data: [], count: 12 });
	expect(
		fetch.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			init?.body,
		]),
	).toEqual([
		[
			'https://api.adtraction.net/v2/partner/products',
			'POST',
			'{"keyword":"macadamia","page":0,"pageSize":10}',
		],
		[
			'https://api.adtraction.net/v2/partner/products',
			'POST',
			'{"keyword":"macadamia","page":1,"pageSize":10}',
		],
	]);
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('X-Token')).toBe(
		key,
	);
});

it('uses v3 with omitted optional channel id and parses an empty collection', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json([]));
	await expect(
		client().commissions.listTypes({ programId: 23959067 }),
	).resolves.toEqual([]);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://api.adtraction.net/v3/partner/programs/commissions/23959067',
	);
});

it('updates channel approval with the documented v3 JSON keys', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json({ success: true }));
	await expect(
		client().advertiserChannels.update({
			body: { channelId: 26148592, approvalStatus: 0, rejectReason: 3 },
		}),
	).resolves.toMatchObject({ success: true });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.adtraction.net/v3/client/channels');
	expect(init?.method).toBe('PUT');
	expect(init?.body).toBe(
		'{"channelId":26148592,"approvalStatus":0,"rejectReason":3}',
	);
});

it('keeps the original transaction error when an input contains empty or punctuation-only text', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	for (const orderId of ['', ' ', '-']) {
		fetch.mockResolvedValueOnce(
			Response.json(
				{ success: false, errors: ['Missing required input: orderId'] },
				{ status: 400 },
			),
		);
		await expect(
			client().advertiserTransactions.update({
				body: { orderId, transactionStatus: 5 },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Adtraction HTTP 400: Missing required input: orderId',
		});
	}
});

it.each([1, 1000])(
	'handles the reset epoch encoded at scale %i without exceeding its retry budget',
	async (scale) => {
		const fetch = jest.mocked(globalThis.fetch);
		const epoch = Math.floor(Date.now() / 1000) + 120;
		fetch.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too Many Requests' },
				{
					status: 429,
					headers: {
						'X-RateLimit-Limit': '30',
						'X-RateLimit-Remaining': '0',
						'X-RateLimit-Reset': String(epoch * scale),
					},
				},
			),
		);
		await expect(client().markets.list({})).rejects.toMatchObject({
			status: 429,
			rateLimitReset: epoch * 1000,
			rateLimitLimit: 30,
			rateLimitRemaining: 0,
			message: 'Adtraction HTTP 429: Too Many Requests',
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

it('downloads the PDF without attempting to parse it as JSON', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		new Response('%PDF-1.7\n', {
			headers: { 'Content-Type': 'application/pdf' },
		}),
	);
	await expect(
		client().payments.downloadSpecification({ paymentId: 1401232332 }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: 'JVBERi0xLjcK',
		byteLength: 9,
	});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://api.adtraction.net/v2/partner/payments/pdf/1401232332',
	);
});

it('uses a default option with empty database keys, then prefers a stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'adtraction', 'default');
		const app = createCorsair({
			plugins: [adtraction({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.adtraction.issue_new_dek();
		await app.adtraction.keys.issue_new_dek();
		const fetch = jest.mocked(globalThis.fetch);
		fetch
			.mockResolvedValueOnce(Response.json([]))
			.mockResolvedValueOnce(Response.json([]));
		await app.adtraction.api.markets.list({});
		await app.adtraction.keys.set_api_key('unit-stored-adtraction');
		await app.adtraction.api.markets.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-Token'),
			),
		).toEqual([key, 'unit-stored-adtraction']);
	} finally {
		db.cleanup();
	}
});

it('rejects a later optional path value when an earlier path value is omitted', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	await expect(
		client().programs.listDirectory({ categoryId: 1 }),
	).rejects.toThrow('Supply earlier Adtraction path inputs');
	expect(fetch).not.toHaveBeenCalled();
});

it('distinguishes no matching transactions from a missing transaction update', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json({ message: 'No transactions found.' }),
	);
	const body = {
		fromDate: '2026-12-01T00:00:00Z',
		toDate: '2026-12-10T00:00:00Z',
		transactionStatus: 5 as const,
	};
	await expect(client().advertiserTransactions.list({ body })).resolves.toEqual(
		[],
	);
	fetch.mockResolvedValueOnce(
		Response.json({
			message: 'Order with orderId:AB could not be found.',
			status: 200,
		}),
	);
	await expect(
		client().advertiserTransactions.update({
			body: { orderId: 'AB', transactionStatus: 5 },
		}),
	).rejects.toMatchObject({
		status: 404,
		message: 'Adtraction could not find the transaction.',
	});
});

it('uses the adjustment report’s documented local dates and lowercase currency filter', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json([]));
	const body = {
		fromDate: '2026-09-01',
		toDate: '2026-09-30T12:30',
		currency: 'sek',
	};
	await expect(client().partnerAdjustments.list({ body })).resolves.toEqual([]);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('returns a standalone file above the core inline default and accepts case-insensitive PDF media type', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const bytes = Buffer.alloc(700001);
	fetch.mockResolvedValueOnce(
		new Response(bytes, { headers: { 'Content-Type': 'Application/PDF' } }),
	);
	await expect(
		client().payments.downloadSpecification({ paymentId: 1401232332 }),
	).resolves.toMatchObject({
		byteLength: bytes.length,
		contentType: 'application/pdf',
		contentBase64: bytes.toString('base64'),
	});
});

it('does not replay an exclusive coupon after a transport failure', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockRejectedValueOnce(new Error('connection lost'));
	await expect(
		client().exclusiveCoupons.get({
			programId: 42,
			channelId: 7,
			uniqueId: 'test-claim',
		}),
	).rejects.toThrow('Adtraction connection failed');
	expect(fetch).toHaveBeenCalledTimes(1);
});
