import { createCorsair } from 'corsair';
import { databuddy } from './index';

const options = { encryptDataAtRest: false } as const;
const key = 'test-key';

function client(apiKey?: string) {
	return createCorsair({ ...options, plugins: [databuddy({ key: apiKey })] })
		.databuddy.api;
}

afterEach(() => jest.restoreAllMocks());

it('discovers query types without sending a configured credential', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			success: true,
			types: ['summary_metrics'],
			presets: ['last_week'],
		}),
	);
	await expect(
		client(key).analytics.listQueryTypes({ includeMeta: true }),
	).resolves.toMatchObject({ types: ['summary_metrics'] });
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.databuddy.cc/v1/query/types?include_meta=true',
	);
	expect(new Headers(init?.headers).has('x-api-key')).toBe(false);
});

it('lists websites with the API key', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ success: true, websites: [], total: 0 }),
		);
	await expect(client(key).websites.list({})).resolves.toMatchObject({
		total: 0,
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.databuddy.cc/v1/query/websites');
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
});

it('serializes query scope and pagination and preserves failed parameters', async () => {
	const response = {
		success: true,
		data: [
			{ parameter: 'top_pages', success: true, data: [] },
			{ parameter: 'summary_metrics', success: false, error: 'Unavailable' },
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const report = {
		parameters: ['top_pages', 'summary_metrics'],
		preset: 'last_week',
		page: 2,
	};
	await expect(
		client(key).analytics.query({
			scope: { website_id: 'site/a&b', timezone: 'America/New_York' },
			report,
		}),
	).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(new URL(String(url)).searchParams.get('website_id')).toBe('site/a&b');
	expect(new URL(String(url)).searchParams.get('timezone')).toBe(
		'America/New_York',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(report);
});

it('sends a batch as an array and preserves per-report errors', async () => {
	const response = {
		success: true,
		batch: true,
		results: [
			{ queryId: 'overview', data: [] },
			{ queryId: 'pages', success: false, error: 'Unavailable' },
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const report = [
		{ id: 'overview', parameters: ['summary_metrics'], preset: 'last_week' },
		{ id: 'pages', parameters: ['top_pages'], preset: 'last_week' },
	];
	await expect(client(key).analytics.query({ report })).resolves.toEqual(
		response,
	);
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual(
		report,
	);
});

it('rejects an invalid result envelope', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	await expect(client(key).websites.list({})).rejects.toThrow(
		'unexpected response',
	);
});

it('rejects invalid pagination before sending the query', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		client(key).analytics.query({
			report: { parameters: ['top_pages'], preset: 'last_week', page: 1.5 },
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});
