import { createCorsair } from 'corsair/core';
import { tidycal } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [tidycal({ key })] }).tidycal.api;

it('bookingTypes.list sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: 7, title: 'Check-in', duration_minutes: 30 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.bookingTypes.list({ page: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/booking-types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1' });
	expect(init?.body).toBeUndefined();
});
it('bookingTypes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.bookingTypes.list({ page: 1 })).rejects.toThrow(/response/);
});

it('bookingTypes.get sends the documented GET request', async () => {
	const fixture = { data: { id: 7, title: 'Check-in', duration_minutes: 30 } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.bookingTypes.get({ bookingType: 7 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/booking-types/7',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('bookingTypes.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.bookingTypes.get({ bookingType: 7 })).rejects.toThrow(
		/response/,
	);
});

it('bookingTypes.timeslots sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				starts_at: '2026-11-05T09:00:00Z',
				ends_at: '2026-11-05T09:30:00Z',
				available_bookings: 2,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bookingTypes.timeslots({
			bookingType: 7,
			starts_at: '2026-11-05T09:00:00Z',
			ends_at: '2026-11-05T09:30:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/booking-types/7/timeslots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		starts_at: '2026-11-05T09:00:00Z',
		ends_at: '2026-11-05T09:30:00Z',
	});
	expect(init?.body).toBeUndefined();
});
it('bookingTypes.timeslots rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bookingTypes.timeslots({
			bookingType: 7,
			starts_at: '2026-11-05T09:00:00Z',
			ends_at: '2026-11-05T09:30:00Z',
		}),
	).rejects.toThrow(/response/);
});

it('bookings.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 23,
				booking_type_id: 7,
				starts_at: '2026-11-05T09:00:00Z',
				ends_at: '2026-11-05T09:30:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.bookings.list({
			starts_at: '2026-11-05T09:00:00Z',
			include_teams: true,
			order_by: 'starts_at asc',
			page: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://tidycal.com/api/bookings');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		starts_at: '2026-11-05T09:00:00Z',
		include_teams: 'true',
		order_by: 'starts_at asc',
		page: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('bookings.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.bookings.list({
			starts_at: '2026-11-05T09:00:00Z',
			include_teams: true,
			order_by: 'starts_at asc',
			page: 1,
		}),
	).rejects.toThrow(/response/);
});

it('bookings.get sends the documented GET request', async () => {
	const fixture = {
		id: 23,
		booking_type_id: 7,
		starts_at: '2026-11-05T09:00:00Z',
		ends_at: '2026-11-05T09:30:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.bookings.get({ booking: 23 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://tidycal.com/api/bookings/23');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('bookings.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.bookings.get({ booking: 23 })).rejects.toThrow(/response/);
});

it('bookings.reschedules sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ id: 1, booking_id: 23, previous_starts_at: '2026-11-05T09:00:00Z' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.bookings.reschedules({ page: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/booking-reschedules',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1' });
	expect(init?.body).toBeUndefined();
});
it('bookings.reschedules rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.bookings.reschedules({ page: 1 })).rejects.toThrow(
		/response/,
	);
});

it('schedules.list sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: 1, name: 'Working hours', is_default: true }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.schedules.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/availability-schedules',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('schedules.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.schedules.list({})).rejects.toThrow(/response/);
});

it('schedules.get sends the documented GET request', async () => {
	const fixture = { data: { id: 1, name: 'Working hours', is_default: true } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.schedules.get({ schedule: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/availability-schedules/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('schedules.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.schedules.get({ schedule: 1 })).rejects.toThrow(/response/);
});

it('teams.list sends the documented GET request', async () => {
	const fixture = { data: [{ id: 11, name: 'Support' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.list({ page: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://tidycal.com/api/teams');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1' });
	expect(init?.body).toBeUndefined();
});
it('teams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.list({ page: 1 })).rejects.toThrow(/response/);
});

it('teams.get sends the documented GET request', async () => {
	const fixture = { id: 11, name: 'Support' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.get({ team: 11 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://tidycal.com/api/teams/11');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.get({ team: 11 })).rejects.toThrow(/response/);
});

it('teams.users sends the documented GET request', async () => {
	const fixture = { data: [{ id: 13, name: 'Host' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.users({ team: 11, page: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/teams/11/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1' });
	expect(init?.body).toBeUndefined();
});
it('teams.users rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.users({ team: 11, page: 1 })).rejects.toThrow(
		/response/,
	);
});

it('teams.bookings sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 23,
				booking_type_id: 7,
				starts_at: '2026-11-05T09:00:00Z',
				ends_at: '2026-11-05T09:30:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.bookings({
			team: 11,
			page: 1,
			start_date: '2026-11-01',
			host_id: 13,
			cancelled: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/teams/11/bookings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		start_date: '2026-11-01',
		host_id: '13',
		cancelled: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('teams.bookings rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.bookings({
			team: 11,
			page: 1,
			start_date: '2026-11-01',
			host_id: 13,
			cancelled: false,
		}),
	).rejects.toThrow(/response/);
});

it('teams.bookingTypes sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: 7, title: 'Check-in', duration_minutes: 30 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.bookingTypes({ team: 11, page: 1 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/teams/11/booking-types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1' });
	expect(init?.body).toBeUndefined();
});
it('teams.bookingTypes rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.bookingTypes({ team: 11, page: 1 })).rejects.toThrow(
		/response/,
	);
});

it('teams.bookingType sends the documented GET request', async () => {
	const fixture = { data: { id: 7, title: 'Check-in', duration_minutes: 30 } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.bookingType({ team: 11, bookingType: 7 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://tidycal.com/api/teams/11/booking-types/7',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.bookingType rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.bookingType({ team: 11, bookingType: 7 }),
	).rejects.toThrow(/response/);
});
