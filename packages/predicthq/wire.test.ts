import { createCorsair } from 'corsair/core';
import { predicthq } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [predicthq({ key })] }).predicthq.api;

it('places.search sends the documented GET request', async () => {
	const fixture = {
		count: 1,
		results: [
			{
				id: '2643743',
				name: 'London',
				type: 'locality',
				location: [-0.1257, 51.5085],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.places.search({ q: 'London', country: 'GB', limit: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.predicthq.com/v1/places');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		country: 'GB',
		limit: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('places.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.places.search({ q: 'London', country: 'GB', limit: 5 }),
	).rejects.toThrow(/response/);
});

it('places.hierarchies sends the documented GET request', async () => {
	const fixture = {
		count: 1,
		place_hierarchies: [[{ place_id: '2643743', type: 'locality' }]],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.places.hierarchies({ 'location.place_id': '2643743', limit: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/places/hierarchies',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'location.place_id': '2643743',
		limit: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('places.hierarchies rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.places.hierarchies({ 'location.place_id': '2643743', limit: 1 }),
	).rejects.toThrow(/response/);
});

it('places.radius sends the documented GET request', async () => {
	const fixture = {
		radius: 5,
		radius_unit: 'km',
		location: { lat: 37.7749, lon: -122.4194 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.places.radius({
			'location.origin': '37.7749,-122.4194',
			radius_unit: 'km',
			industry: 'retail',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/suggested-radius/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'location.origin': '37.7749,-122.4194',
		radius_unit: 'km',
		industry: 'retail',
	});
	expect(init?.body).toBeUndefined();
});
it('places.radius rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.places.radius({
			'location.origin': '37.7749,-122.4194',
			radius_unit: 'km',
			industry: 'retail',
		}),
	).rejects.toThrow(/response/);
});

it('events.search sends the documented GET request', async () => {
	const fixture = {
		count: 1,
		overflow: false,
		results: [
			{
				id: 'demo',
				title: 'Example',
				category: 'concerts',
				state: 'active',
				rank: 55,
				country: 'GB',
				start: '2026-01-01T12:00:00Z',
				end: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.events.search({
			'place.scope': '2643743',
			'start.gte': '2026-01-01',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/events/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'place.scope': '2643743',
		'start.gte': '2026-01-01',
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('events.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.events.search({
			'place.scope': '2643743',
			'start.gte': '2026-01-01',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('events.count sends the documented GET request', async () => {
	const fixture = { count: 2, categories: { concerts: 2 } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.events.count({ country: 'GB', category: 'concerts,festivals' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/events/count/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		country: 'GB',
		category: 'concerts,festivals',
	});
	expect(init?.body).toBeUndefined();
});
it('events.count rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.events.count({ country: 'GB', category: 'concerts,festivals' }),
	).rejects.toThrow(/response/);
});

it('broadcasts.search sends the documented GET request', async () => {
	const fixture = {
		count: 1,
		overflow: false,
		results: [
			{
				broadcast_id: 'example',
				record_status: 'active',
				updated: '2026-01-02T10:00:00Z',
				first_seen: '2026-01-01T10:00:00Z',
				phq_viewership: 942,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.broadcasts.search({ 'event.category': 'sports', limit: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/broadcasts/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'event.category': 'sports',
		limit: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('broadcasts.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.broadcasts.search({ 'event.category': 'sports', limit: 5 }),
	).rejects.toThrow(/response/);
});

it('broadcasts.count sends the documented GET request', async () => {
	const fixture = { count: 4 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.broadcasts.count({ 'phq_viewership.gte': 500 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.predicthq.com/v1/broadcasts/count/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'phq_viewership.gte': '500',
	});
	expect(init?.body).toBeUndefined();
});
it('broadcasts.count rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.broadcasts.count({ 'phq_viewership.gte': 500 }),
	).rejects.toThrow(/response/);
});
