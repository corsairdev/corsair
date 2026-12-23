import { createCorsair } from 'corsair/core';
import { olostep } from './index';

const batch = 'batch_a1b2c3d4e5f6g7h8';
function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	return {
		fetchMock,
		api: createCorsair({ plugins: [olostep({ key: 'mock-olostep-api-key' })] })
			.olostep.api,
	};
}
afterEach(() => jest.restoreAllMocks());

it('uses a Bearer token for the documented balance operation', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ credits: 600, allow_usage: true }),
	);
	await expect(api.credits.get({})).resolves.toMatchObject({ credits: 600 });
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.olostep.com/user/credits/info');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-olostep-api-key',
	);
});

it('follows a cursor returned by Olostep batch items', async () => {
	const { api, fetchMock } = connect();
	const first = {
		object: 'batch_items',
		batch_id: batch,
		items: [],
		cursor: 1,
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json({ ...first, cursor: null }));
	const result = await api.batches.items.list({ batch_id: batch, limit: 1 });
	await expect(
		api.batches.items.list({
			batch_id: batch,
			limit: 1,
			cursor: result.cursor ?? 0,
		}),
	).resolves.toMatchObject({ cursor: null });
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.olostep.com/v1/batches/batch_a1b2c3d4e5f6g7h8/items?limit=1',
		'https://api.olostep.com/v1/batches/batch_a1b2c3d4e5f6g7h8/items?cursor=1&limit=1',
	]);
});

it('sends the scrape request with the exact vendor JSON fields', async () => {
	const { api, fetchMock } = connect();
	const input = {
		url_to_scrape: 'https://en.wikipedia.org/wiki/Web_scraping',
		formats: ['markdown' as const],
	};
	fetchMock.mockResolvedValueOnce(
		Response.json({
			id: 'scrape_a1b2c3d4e5f6g7h8',
			object: 'scrape',
			url_to_scrape: input.url_to_scrape,
			result: { markdown_content: '# Web scraping' },
		}),
	);
	await api.scrapes.create(input);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.olostep.com/v1/scrapes');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(input);
});

it('deletes an Olostep file with the documented method and URL', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({
			id: 'file_a1b2c3d4e5f6g7h8',
			object: 'file',
			deleted: true,
		}),
	);
	await api.files.delete({ file_id: 'file_a1b2c3d4e5f6g7h8' });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.olostep.com/v1/files/file_a1b2c3d4e5f6g7h8',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it('preserves the Olostep insufficient-credit error', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ detail: 'Insufficient credits' }, { status: 402 }),
	);
	await expect(
		api.scrapes.create({
			url_to_scrape: 'https://en.wikipedia.org/wiki/Web_scraping',
		}),
	).rejects.toMatchObject({
		status: 402,
		message: 'Olostep 402: Insufficient credits',
	});
});
