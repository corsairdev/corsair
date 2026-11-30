import { createCorsair } from 'corsair';
import { heypocket } from './index';

const plugin = heypocket({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).heypocket;
afterEach(() => jest.restoreAllMocks());

it('searches recordings with a JSON request', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ results: [] }));
	await expect(
		api.recordings.search({ body: { query: 'Planning', limit: 10 } }),
	).resolves.toEqual({ results: [] });
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://public.heypocketai.com/api/v1/public/search');
	expect(options?.method).toBe('POST');
	expect(options?.body).toBe('{"query":"Planning","limit":10}');
});

it('uses organization cursor pagination and preserves the next cursor', async () => {
	const response = {
		recordings: [],
		pagination: { limit: 10, next_cursor: 'next' },
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.organizationRecordings.list({
			orgId: 'org:one',
			cursor: 'cursor/+',
			limit: 10,
		}),
	).resolves.toEqual(response);
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/api/v1/organization/org%3Aone/recordings');
	expect(url.searchParams.get('cursor')).toBe('cursor/+');
});

it('passes the permanent delete option only when requested', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	await expect(
		api.organizationRecordings.delete({
			orgId: 'org',
			recordingId: 'rec',
			permanent: true,
		}),
	).resolves.toEqual({ success: true });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://public.heypocketai.com/api/v1/organization/org/recordings/rec?permanent=true',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(
		plugin.endpointMeta?.['organizationRecordings.delete']?.riskLevel,
	).toBe('destructive');
});
