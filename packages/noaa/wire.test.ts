import { createCorsair } from 'corsair/core';
import { noaa } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [noaa({ key })] }).noaa.api;

it('datasets.list sends the documented GET request', async () => {
	const fixture = {
		results: [
			{
				id: 'GSOY',
				name: 'Global Summary of the Year',
				datacoverage: 1,
				mindate: '1763-01-01',
				maxdate: '2015-01-01',
			},
		],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datasets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datatypeid: 'TOBS',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('datasets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).rejects.toThrow(/response/);
});

it('datasets.get sends the documented GET request', async () => {
	const fixture = {
		id: 'GSOY',
		name: 'Global Summary of the Year',
		datacoverage: 1,
		mindate: '1763-01-01',
		maxdate: '2015-01-01',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.datasets.get({ id: 'GSOY' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datasets/GSOY',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('datasets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.datasets.get({ id: 'GSOY' })).rejects.toThrow(/response/);
});

it('dataCategories.list sends the documented GET request', async () => {
	const fixture = {
		results: [{ id: 'TEMP', name: 'Air Temperature' }],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.dataCategories.list({ datasetid: 'GHCND', limit: 25, offset: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datacategories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datasetid: 'GHCND',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('dataCategories.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.dataCategories.list({ datasetid: 'GHCND', limit: 25, offset: 1 }),
	).rejects.toThrow(/response/);
});

it('dataCategories.get sends the documented GET request', async () => {
	const fixture = { id: 'TEMP', name: 'Air Temperature' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.dataCategories.get({ id: 'TEMP' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datacategories/TEMP',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('dataCategories.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.dataCategories.get({ id: 'TEMP' })).rejects.toThrow(
		/response/,
	);
});

it('dataTypes.list sends the documented GET request', async () => {
	const fixture = {
		results: [{ id: 'TMAX', name: 'Maximum temperature' }],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.dataTypes.list({ datacategoryid: 'TEMP', limit: 25, offset: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datatypes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datacategoryid: 'TEMP',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('dataTypes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.dataTypes.list({ datacategoryid: 'TEMP', limit: 25, offset: 1 }),
	).rejects.toThrow(/response/);
});

it('dataTypes.get sends the documented GET request', async () => {
	const fixture = { id: 'TMAX', name: 'Maximum temperature' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.dataTypes.get({ id: 'TMAX' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/datatypes/TMAX',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('dataTypes.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.dataTypes.get({ id: 'TMAX' })).rejects.toThrow(/response/);
});

it('locationCategories.list sends the documented GET request', async () => {
	const fixture = {
		results: [{ id: 'CITY', name: 'City' }],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.locationCategories.list({
			datasetid: 'GHCND',
			limit: 25,
			offset: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/locationcategories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datasetid: 'GHCND',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('locationCategories.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.locationCategories.list({ datasetid: 'GHCND', limit: 25, offset: 1 }),
	).rejects.toThrow(/response/);
});

it('locationCategories.get sends the documented GET request', async () => {
	const fixture = { id: 'CITY', name: 'City' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.locationCategories.get({ id: 'CITY' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/locationcategories/CITY',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('locationCategories.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.locationCategories.get({ id: 'CITY' })).rejects.toThrow(
		/response/,
	);
});

it('locations.list sends the documented GET request', async () => {
	const fixture = {
		results: [{ id: 'FIPS:37', name: 'North Carolina' }],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.locations.list({
			locationcategoryid: 'ST',
			limit: 25,
			offset: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/locations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		locationcategoryid: 'ST',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('locations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.locations.list({ locationcategoryid: 'ST', limit: 25, offset: 1 }),
	).rejects.toThrow(/response/);
});

it('locations.get sends the documented GET request', async () => {
	const fixture = { id: 'FIPS:37', name: 'North Carolina' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.locations.get({ id: 'FIPS:37' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/locations/FIPS%3A37',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('locations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.locations.get({ id: 'FIPS:37' })).rejects.toThrow(
		/response/,
	);
});

it('stations.list sends the documented GET request', async () => {
	const fixture = {
		results: [
			{
				id: 'GHCND:USC00010008',
				name: 'Sample station',
				elevation: 140,
				elevationUnit: 'METERS',
			},
		],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.stations.list({
			datasetid: 'GHCND',
			locationid: 'FIPS:01',
			limit: 25,
			offset: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/stations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datasetid: 'GHCND',
		locationid: 'FIPS:01',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('stations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.stations.list({
			datasetid: 'GHCND',
			locationid: 'FIPS:01',
			limit: 25,
			offset: 1,
		}),
	).rejects.toThrow(/response/);
});

it('stations.get sends the documented GET request', async () => {
	const fixture = {
		id: 'GHCND:USC00010008',
		name: 'Sample station',
		elevation: 140,
		elevationUnit: 'METERS',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.stations.get({ id: 'GHCND:USC00010008' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/stations/GHCND%3AUSC00010008',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('stations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.stations.get({ id: 'GHCND:USC00010008' })).rejects.toThrow(
		/response/,
	);
});

it('observations.list sends the documented GET request', async () => {
	const fixture = {
		results: [
			{
				date: '2010-05-01T00:00:00',
				datatype: 'TMAX',
				station: 'GHCND:USC00010008',
				value: 24.5,
				attributes: ',,0,',
			},
		],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.observations.list({
			datasetid: 'GHCND',
			stationid: 'GHCND:USC00010008',
			datatypeid: 'TMAX',
			startdate: '2010-05-01',
			enddate: '2010-05-31',
			units: 'metric',
			limit: 25,
			offset: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://www.ncei.noaa.gov/cdo-web/api/v2/data',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		datasetid: 'GHCND',
		stationid: 'GHCND:USC00010008',
		datatypeid: 'TMAX',
		startdate: '2010-05-01',
		enddate: '2010-05-31',
		units: 'metric',
		limit: '25',
		offset: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('observations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.observations.list({
			datasetid: 'GHCND',
			stationid: 'GHCND:USC00010008',
			datatypeid: 'TMAX',
			startdate: '2010-05-01',
			enddate: '2010-05-31',
			units: 'metric',
			limit: 25,
			offset: 1,
		}),
	).rejects.toThrow(/response/);
});
