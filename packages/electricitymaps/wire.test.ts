import { createCorsair } from 'corsair/core';
import { electricitymaps } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [electricitymaps({ key })] })
	.electricitymaps.api;

it('carbonIntensity.getLatest sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: 'gCO\u2082eq/kWh',
		temporalGranularity: 'hourly',
		data: {
			datetime: '2026-10-29T08:00:00.000Z',
			value: 129.47,
			source: 'Electricity Maps',
			isEstimated: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.carbonIntensity.getLatest({ zone: 'DK-DK2' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-intensity/actuals/latest',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({ zone: 'DK-DK2' });
	expect(init?.body).toBeUndefined();
});

it('carbonIntensity.getRange sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: 'gCO\u2082eq/kWh',
		temporalGranularity: 'hourly',
		data: [
			{
				datetime: '2026-10-29T08:00:00.000Z',
				value: 129.47,
				source: 'Electricity Maps',
				isEstimated: false,
			},
			{ datetime: '2026-10-29T09:00:00.000Z', value: null },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.carbonIntensity.getRange({
			zone: 'DK-DK2',
			start: '2026-10-29T08:00:00Z',
			end: '2026-10-29T10:00:00Z',
			temporalGranularity: 'hourly',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-intensity/actuals/range',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		zone: 'DK-DK2',
		start: '2026-10-29T08:00:00Z',
		end: '2026-10-29T10:00:00Z',
		temporalGranularity: 'hourly',
	});
	expect(init?.body).toBeUndefined();
});

it('carbonIntensity.getPast sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: 'gCO\u2082eq/kWh',
		temporalGranularity: 'hourly',
		data: {
			datetime: '2026-10-29T08:00:00.000Z',
			value: 129.47,
			source: 'Electricity Maps',
			isEstimated: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.carbonIntensity.getPast({
			zone: 'DK-DK2',
			datetime: '2026-10-29T08:00:00Z',
			emissionFactorType: 'direct',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-intensity/actuals/past',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		zone: 'DK-DK2',
		datetime: '2026-10-29T08:00:00Z',
		emissionFactorType: 'direct',
	});
	expect(init?.body).toBeUndefined();
});

it('carbonIntensity.getForecast sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: 'gCO\u2082eq/kWh',
		temporalGranularity: 'hourly',
		data: [
			{
				datetime: '2026-10-29T08:00:00.000Z',
				value: 129.47,
				source: 'Electricity Maps',
				isEstimated: false,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.carbonIntensity.getForecast({ zone: 'DK-DK2', horizonHours: 24 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-intensity/forecasts/latest',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		zone: 'DK-DK2',
		horizonHours: '24',
	});
	expect(init?.body).toBeUndefined();
});

it('renewableEnergy.getLatest sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: '%',
		temporalGranularity: 'hourly',
		data: {
			datetime: '2026-10-29T08:00:00.000Z',
			value: 67,
			source: 'Electricity Maps',
			isEstimated: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.renewableEnergy.getLatest({
			lat: 41.877,
			lon: -88.0703,
			flowTraced: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/renewable-energy/actuals/latest',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		lat: '41.877',
		lon: '-88.0703',
		flowTraced: 'false',
	});
	expect(init?.body).toBeUndefined();
});

it('renewableEnergy.getRange sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: '%',
		temporalGranularity: 'hourly',
		data: [
			{
				datetime: '2026-10-29T08:00:00.000Z',
				value: 67,
				source: 'Electricity Maps',
				isEstimated: false,
			},
			{ datetime: '2026-10-29T09:00:00.000Z', value: null },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.renewableEnergy.getRange({
			zone: 'DK-DK2',
			start: '2026-10-29T08:00:00Z',
			end: '2026-10-29T10:00:00Z',
			temporalGranularity: 'hourly',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/renewable-energy/actuals/range',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		zone: 'DK-DK2',
		start: '2026-10-29T08:00:00Z',
		end: '2026-10-29T10:00:00Z',
		temporalGranularity: 'hourly',
	});
	expect(init?.body).toBeUndefined();
});

it('carbonFreeEnergy.getLatest sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: '%',
		temporalGranularity: 'hourly',
		data: {
			datetime: '2026-10-29T08:00:00.000Z',
			value: 85,
			source: 'Electricity Maps',
			isEstimated: false,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.carbonFreeEnergy.getLatest({
			lat: 41.877,
			lon: -88.0703,
			flowTraced: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-free-energy/actuals/latest',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		lat: '41.877',
		lon: '-88.0703',
		flowTraced: 'false',
	});
	expect(init?.body).toBeUndefined();
});

it('carbonFreeEnergy.getRange sends the documented GET request', async () => {
	const fixture = {
		zone: 'DK-DK2',
		unit: '%',
		temporalGranularity: 'hourly',
		data: [
			{
				datetime: '2026-10-29T08:00:00.000Z',
				value: 85,
				source: 'Electricity Maps',
				isEstimated: false,
			},
			{ datetime: '2026-10-29T09:00:00.000Z', value: null },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.carbonFreeEnergy.getRange({
			zone: 'DK-DK2',
			start: '2026-10-29T08:00:00Z',
			end: '2026-10-29T10:00:00Z',
			temporalGranularity: 'hourly',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.electricitymaps.com/v5/carbon-free-energy/actuals/range',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('auth-token')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		zone: 'DK-DK2',
		start: '2026-10-29T08:00:00Z',
		end: '2026-10-29T10:00:00Z',
		temporalGranularity: 'hourly',
	});
	expect(init?.body).toBeUndefined();
});

const noData = {
	zone: 'DK-DK2',
	unit: '%',
	temporalGranularity: 'hourly',
	data: null,
};
it.each([
	[
		'carbon intensity',
		() => api.carbonIntensity.getLatest({ zone: noData.zone }),
	],
	[
		'past carbon intensity',
		() =>
			api.carbonIntensity.getPast({
				zone: noData.zone,
				datetime: '2026-10-29T08:00:00Z',
			}),
	],
	[
		'renewable share',
		() => api.renewableEnergy.getLatest({ zone: noData.zone }),
	],
	[
		'carbon-free share',
		() => api.carbonFreeEnergy.getLatest({ zone: noData.zone }),
	],
] as const)('preserves null data for %s', async (_, run) => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(noData));
	await expect(run()).resolves.toEqual(noData);
});
it('still requires an array for range data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(noData));
	await expect(
		api.carbonIntensity.getRange({
			zone: noData.zone,
			start: '2026-10-29T08:00:00Z',
			end: '2026-10-29T10:00:00Z',
		}),
	).rejects.toThrow(
		'Invalid ElectricityMaps carbonIntensity.getRange response',
	);
});
