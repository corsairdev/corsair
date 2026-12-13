import { createCorsair } from 'corsair/core';
import { climatiq } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [climatiq({ key })] }).climatiq.api;

it('versions.get sends the documented GET request', async () => {
	const fixture = { latest_release: '39' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.versions.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.climatiq.io/data/v1/data-versions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});

it('units.list sends the documented GET request', async () => {
	const fixture = {
		unit_types: [
			{ unit_type: 'Area', units: { area_unit: ['m2', 'km2', 'ft2', 'ha'] } },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.units.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.climatiq.io/data/v1/unit-types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});

it('factors.search sends the documented GET request', async () => {
	const fixture = {
		current_page: 1,
		last_page: 53,
		total_results: 53,
		results: [
			{
				id: 'e4256fa1-9527-42de-a46d-477f2c1bbb3f',
				activity_id:
					'commercial_vehicle-vehicle_type_truck_light-fuel_source_na-engine_size_na-vehicle_age_na-vehicle_weight_na',
				name: 'Light-Duty Truck',
				year: 2021,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.factors.search({
			data_version: '^37',
			query: 'light duty trucks',
			year: 2021,
			results_per_page: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.climatiq.io/data/v1/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		data_version: '^37',
		query: 'light duty trucks',
		year: '2021',
		results_per_page: '1',
	});
	expect(init?.body).toBeUndefined();
});

it('emissions.estimate sends the documented POST request', async () => {
	const fixture = {
		co2e: 292.18944133,
		co2e_unit: 'kg',
		emission_factor: {
			name: 'Steel section',
			activity_id: 'metals-type_steel_section',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emissions.estimate({
			emission_factor: {
				activity_id: 'metals-type_steel_section',
				data_version: '^33',
			},
			parameters: { weight: 100, weight_unit: 'kg' },
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.climatiq.io/data/v1/estimate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		emission_factor: {
			activity_id: 'metals-type_steel_section',
			data_version: '^33',
		},
		parameters: { weight: 100, weight_unit: 'kg' },
	});
});
