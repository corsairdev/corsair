import { createCorsair } from 'corsair';
import { mireye } from './index';

const key = 'test-key';

function client(apiKey?: string) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [mireye({ key: apiKey })],
	}).mireye.api;
}

afterEach(() => jest.restoreAllMocks());

it('fetches the field catalog without a credential', async () => {
	const catalog = {
		version: '1',
		contract: 'free',
		us_envelope: { max_lat: 72 },
		fields: [],
		presets: { terrain: ['elevation'] },
		billing: { currency: 'USD', unit: 'location', price_usd: '0.00' },
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(catalog));
	await expect(client().fields.list({})).resolves.toEqual(catalog);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.mireye.com/v1/meta/fields');
	expect(new Headers(init?.headers).has('x-api-key')).toBe(false);
});

it('geocodes an address and preserves the match quality', async () => {
	const input = { address: '1 Market St, San Francisco, CA' };
	const result = {
		lat: 37.79,
		lng: -122.4,
		accuracy_type: 'rooftop',
		parcel_grade: true,
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	await expect(client(key).locations.geocode(input)).resolves.toEqual(result);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.mireye.com/v1/geocode');
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(input);
});

it('fetches cited property fields and preserves null values and partial failures', async () => {
	const input = { lat: 37.63, lng: -122.42, fields: ['nfhl_flood_zone'] };
	const result = {
		lat: input.lat,
		lng: input.lng,
		fields: {
			nfhl_flood_zone: {
				value: null,
				source: 'FEMA_NFHL',
				status: 'unavailable',
			},
		},
		partial_failures: ['nfhl_flood_zone'],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	await expect(client(key).locations.fetch(input)).resolves.toEqual(result);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.mireye.com/v1/fetch');
	expect(JSON.parse(String(init?.body))).toEqual(input);
});

it('rejects mixed address and coordinate inputs before a request', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		client(key).locations.fetch({
			address: '1 Market St, San Francisco, CA',
			lat: 37,
			lng: -122,
			preset: 'terrain',
		}),
	).rejects.toThrow('Supply one address or both lat and lng.');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('preserves the status and drops echoed addresses from provider errors', async () => {
	const address = '1 Market St, San Francisco, CA';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Address not found: ' + address },
				{ status: 404 },
			),
		);
	await expect(
		client(key).locations.geocode({ address }),
	).rejects.toMatchObject({
		status: 404,
		message: 'Mireye request failed (HTTP 404)',
		body: {},
		request: { method: 'POST', url: '/v1/geocode' },
	});
});

it('keeps the Mireye error code and operation id but not the message', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: {
					error: 'coord_out_of_bounds',
					message:
						'V1 supports US coordinates only; received lat=51.5, lng=-0.12',
					operation_id: 'op_1',
					retryable: false,
				},
			},
			{ status: 400 },
		),
	);
	const error = await client(key)
		.locations.fetch({ lat: 51.5, lng: -0.12, fields: ['elevation'] })
		.catch((e: unknown) => e);
	expect(error).toMatchObject({
		status: 400,
		message: 'Mireye request failed (HTTP 400 coord_out_of_bounds)',
		body: {
			error: 'coord_out_of_bounds',
			operation_id: 'op_1',
			retryable: false,
		},
	});
	expect(JSON.stringify(error)).not.toContain('51.5');
});
