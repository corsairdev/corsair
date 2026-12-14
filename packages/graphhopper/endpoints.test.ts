import { ApiError, request } from 'corsair/http';
import { graphhopper } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = graphhopper({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('graphhopper endpoints', () => {
	it('geocodes with the key query and drops extra fields', async () => {
		mockRequest.mockResolvedValue({
			hits: [
				{
					name: 'Berlin',
					point: { lat: 52.52, lng: 13.4 },
					osm_id: 123,
					street: 'Unter den Linden',
				},
			],
		});
		const result = await calls().geocode.search(ctx(), {
			query: 'Berlin',
			limit: 1,
		});
		expect(result).toEqual({
			hits: [{ name: 'Berlin', lat: 52.52, lon: 13.4 }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({ BASE: 'https://graphhopper.com/api/1' });
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/geocode',
			query: { q: 'Berlin', limit: 1, key: 'test-key' },
		});
	});

	it('returns route distance and time without coordinates', async () => {
		mockRequest.mockResolvedValue({
			paths: [
				{
					distance: 1000,
					time: 120000,
					points: { coordinates: [[13.4, 52.5]] },
					instructions: [{ text: 'Turn left' }],
				},
			],
		});
		const result = await calls().routes.get(ctx(), {
			points: ['52.517,13.388', '52.520,13.405'],
		});
		expect(result).toEqual({ distance: 1000, time: 120000 });
		expect(JSON.stringify(result)).not.toContain('Turn left');
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/route',
			query: {
				point: ['52.517,13.388', '52.520,13.405'],
				profile: 'car',
				key: 'test-key',
			},
		});
	});

	it('posts a vehicle routing problem in the official shape', async () => {
		mockRequest.mockResolvedValue({ job_id: 'job-123456', status: 'waiting' });
		const result = await calls().vrp.post(ctx(), {
			points: ['52.517,13.388', '53.552,9.999'],
		});
		expect(result).toEqual({ job_id: 'job-123456', status: 'waiting' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/vrp',
			body: {
				vehicles: [
					{
						vehicle_id: 'vehicle-1',
						start_address: {
							location_id: 'stop-1',
							lon: 13.388,
							lat: 52.517,
						},
					},
				],
				services: [
					{
						id: 'stop-2',
						address: { location_id: 'stop-2', lon: 9.999, lat: 53.552 },
					},
				],
			},
		});
	});

	it('rejects a point with a slash', async () => {
		await expect(
			calls().routes.get(ctx(), { points: ['../x', '52.5,13.4'] }),
		).rejects.toThrow('points are invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://graphhopper.com/api/1/geocode?key=test-key&q=Berlin',
				},
				{
					url: 'https://graphhopper.com/api/1/geocode?key=test-key',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.geocode.search(ctx(), { query: 'Berlin' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('GraphHopper HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
