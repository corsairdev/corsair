import { createCorsair } from 'corsair';
import { mireye } from './index';

const plugin = mireye({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).mireye;
afterEach(() => jest.restoreAllMocks());

it('keeps batch failures and successes in request order', async () => {
	const fetchedAt = '2026-11-30T00:00:00Z';
	const response = {
		fetched_at: fetchedAt,
		results: [
			{
				index: 0,
				ok: true,
				lat: 29.3,
				lng: -94.8,
				fields: { elevation: { value: 4.2 } },
				partial_failures: [],
			},
			{ index: 1, ok: false, error: { code: 'address_not_found' } },
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const body = {
		locations: [{ lat: 29.3, lng: -94.8 }, { address: 'Nonexistent address' }],
		fields: ['elevation'],
	};
	await expect(
		api.locations.fetchBatch({ body, idempotencyKey: 'test-batch-id' }),
	).resolves.toEqual(response);
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.mireye.com/v1/fetch/batch');
	expect(JSON.parse(String(options?.body))).toEqual(body);
	expect(new Headers(options?.headers).get('idempotency-key')).toBe(
		'test-batch-id',
	);
});

it('forwards parcel search pagination and cost ceiling', async () => {
	const response = {
		matches: [],
		next_cursor: 'next',
		remarks: [],
		request_id: 'request',
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const body = {
		filters: [{ field: 'state2', op: 'eq' as const, value: 'TX' }],
		cursor: 'previous',
		max_cost_usd: '0.20',
	};
	await expect(api.parcels.search({ body })).resolves.toEqual(response);
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual(body);
	expect(plugin.endpointMeta?.['runs.submit']?.riskLevel).toBe('destructive');
});
