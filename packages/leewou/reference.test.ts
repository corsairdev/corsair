import { createCorsair } from 'corsair/core';
import { leewou } from './index';

const KEY = 'mock-leewou-key';
const LIST_ID = '67bd73fee39f9f46eedb3f13';
const EXPORT_ID = '67bd7431e39f9f46eedb3f15';
const PDF = '%PDF-1.7\n% vendor result\n%%EOF';

function api(key = KEY) {
	return createCorsair({
		plugins: [leewou({ key, permissions: { mode: 'open' } })],
	}).leewou.api;
}

afterEach(() => jest.restoreAllMocks());

it('sends a creator filter in the JSON body with workspace Bearer auth', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			total: 1,
			page: 1,
			results: [{ username: 'natgeo' }],
		}),
	);
	await api().creators.search({
		platform: 'instagram',
		page_size: 5,
		filters: { creator: { followers: { min: 20000 } } },
	});
	const [url, init] = wire.mock.calls[0] ?? [];
	expect([
		url,
		init?.method,
		new Headers(init?.headers).get('authorization'),
	]).toEqual([
		'https://api.leewou.com/v1/creators/search',
		'POST',
		`Bearer ${KEY}`,
	]);
	expect(JSON.parse(String(init?.body))).toEqual({
		platform: 'instagram',
		page_size: 5,
		filters: { creator: { followers: { min: 20000 } } },
	});
});

it('requests async report preparation and returns the vendor retry interval', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 'preparing',
				platform: 'instagram',
				username: 'natgeo',
				retry_after_seconds: 1200,
				message: 'Report preparation is in progress.',
			},
			{ status: 202, headers: { 'Retry-After': '1200' } },
		),
	);
	await expect(
		api().creators.getReport({
			platform: 'instagram',
			username: 'natgeo',
			sections: ['stats'],
		}),
	).resolves.toMatchObject({ status: 'preparing', retry_after_seconds: 1200 });
	expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('prefer')).toBe(
		'respond-async',
	);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('polls an export by its list and export IDs before fetching the CSV as a file', async () => {
	const csv = 'creator,platform\r\nnatgeo,instagram\r\n';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				id: EXPORT_ID,
				format: 'csv',
				list_id: LIST_ID,
				status: 'completed',
			}),
		)
		.mockResolvedValueOnce(
			new Response(csv, {
				headers: { 'Content-Type': 'text/csv; charset=utf-8' },
			}),
		);
	const client = api();
	await expect(
		client.exports.get({ listId: LIST_ID, exportId: EXPORT_ID }),
	).resolves.toMatchObject({ status: 'completed' });
	await expect(
		client.exports.download({ listId: LIST_ID, exportId: EXPORT_ID }),
	).resolves.toMatchObject({
		filename: 'leewou-creator-export.csv',
		text: csv,
	});
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		`https://api.leewou.com/v1/lists/${LIST_ID}/exports/${EXPORT_ID}`,
		`https://api.leewou.com/v1/lists/${LIST_ID}/exports/${EXPORT_ID}/file`,
	]);
});

it('returns PDF bytes from the paid report route and declines an HTML body', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(PDF, { headers: { 'Content-Type': 'application/pdf' } }),
		)
		.mockResolvedValueOnce(
			new Response('<html>Login</html>', {
				headers: { 'Content-Type': 'application/pdf' },
			}),
		);
	const request = { platform: 'instagram' as const, username: 'natgeo' };
	const client = api();
	await expect(client.creators.downloadReport(request)).resolves.toMatchObject({
		filename: 'leewou-creator-report.pdf',
		contentBase64: Buffer.from(PDF).toString('base64'),
	});
	await expect(client.creators.downloadReport(request)).rejects.toThrow(
		'answered without a file',
	);
});

it('refuses a blank credits body and preserves a numeric balance matching a short key', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ balance: 42, reserved: 0 }));
	const client = api('42');
	await expect(client.account.getCredits({})).rejects.toThrow(
		'answered without a valid JSON body',
	);
	await expect(client.account.getCredits({})).resolves.toMatchObject({
		balance: 42,
		reserved: 0,
	});
});

it('redacts an echoed API key, body input and properties without retrying a billed call', async () => {
	const privateValue = 'workspace-only@example.org';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'temporarily_unavailable',
					message: `Cannot search ${privateValue} using ${KEY}`,
					[KEY]: true,
				},
			},
			{ status: 503 },
		),
	);
	const error = await api()
		.analyses.findByEmail({ emails: [privateValue] })
		.catch((error: Error) => error);
	expect(error).toMatchObject({
		status: 503,
		message: 'Leewou 503: Cannot search [REDACTED] using [REDACTED]',
	});
	expect(JSON.stringify(error)).not.toMatch(/workspace-only|mock-leewou-key/);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects malformed header characters before constructing Bearer auth', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		api('mock-prefix\nmock-suffix').account.getCredits({}),
	).rejects.toThrow(
		'Leewou API key contains characters invalid in an Authorization header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves the retry time on a provider server error', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: { code: 'temporarily_unavailable', message: 'Try again later' },
			},
			{ status: 503, headers: { 'Retry-After': '120' } },
		),
	);
	await expect(api().account.getCredits({})).rejects.toMatchObject({
		status: 503,
		retryAfter: 120_000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
