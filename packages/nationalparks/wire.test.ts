import { createCorsair } from 'corsair/core';
import { nationalparks } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [nationalparks({ key })] }).nationalparks
	.api;

it('parks.list sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '5',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				fullName: 'Acadia National Park',
				states: 'ME',
				activities: [{ id: 'sample', name: 'Hiking' }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/parks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		stateCode: 'ME',
		q: 'Acadia',
		start: '0',
		limit: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('parks.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).rejects.toThrow(/response/);
});

it('parks.alerts sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				title: 'Trail closed',
				category: 'Caution',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.parks.alerts({ parkCode: 'acad' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/alerts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('parks.alerts rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.parks.alerts({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('parks.fees sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				parkCode: 'acad',
				fees: [{ cost: '6.00', description: 'Example reservation' }],
				passes: [],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.parks.fees({ parkCode: 'acad' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/feespasses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('parks.fees rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.parks.fees({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('parks.news sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				title: 'Visitor information',
				releaseDate: '2025-05-03',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.parks.news({ parkCode: 'acad' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/newsreleases',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('parks.news rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.parks.news({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('facilities.visitorCenters sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				name: 'Visitor center',
				operatingHours: [{ standardHours: { monday: 'Closed' } }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.facilities.visitorCenters({ parkCode: 'acad' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/visitorcenters',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('facilities.visitorCenters rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.facilities.visitorCenters({ parkCode: 'acad' }),
	).rejects.toThrow(/response/);
});

it('facilities.campgrounds sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				name: 'Sample campground',
				numberOfSitesReservable: '34',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.facilities.campgrounds({ parkCode: 'acad' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/campgrounds',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('facilities.campgrounds rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.facilities.campgrounds({ parkCode: 'acad' }),
	).rejects.toThrow(/response/);
});

it('facilities.parking sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				id: 'lot',
				name: 'Main lot',
				liveStatus: { isActive: false, estimatedWaitTimeInMinutes: null },
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.facilities.parking({ parkCode: 'acad' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/parkinglots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('facilities.parking rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.facilities.parking({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('explore.places sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{ id: 'point', title: 'Overlook', relatedParks: [{ parkCode: 'acad' }] },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.explore.places({ parkCode: 'acad' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/places',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('explore.places rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.explore.places({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('explore.thingsToDo sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				id: 'thing',
				title: 'Guided walk',
				season: ['summer'],
				relatedParks: [{ parkCode: 'acad' }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.explore.thingsToDo({ parkCode: 'acad' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/thingstodo',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('explore.thingsToDo rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.explore.thingsToDo({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});

it('explore.tours sends the documented GET request', async () => {
	const fixture = {
		total: '1',
		start: '0',
		limit: '50',
		data: [
			{
				id: 'tour',
				title: 'Park loop',
				park: { parkCode: 'acad' },
				stops: [{ ordinal: '1', assetName: 'Visitor center' }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.explore.tours({ parkCode: 'acad' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://developer.nps.gov/api/v1/tours',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ parkCode: 'acad' });
	expect(init?.body).toBeUndefined();
});
it('explore.tours rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.explore.tours({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});
