import { createCorsair } from 'corsair/core';
import { tidycalEndpointMeta } from './endpoints';
import { tidycal } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [tidycal({ key, permissions: { mode: 'open' } })],
}).tidycal.api;

it('bookingTypes.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { id: 7, title: 'Demo', duration_minutes: 30 } }),
		);
	expect(
		await api.bookingTypes.create({
			title: 'Demo',
			description: 'Meet our team',
			duration_minutes: 30,
			url_slug: 'demo-call',
		}),
	).toEqual({ data: { id: 7, title: 'Demo', duration_minutes: 30 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/booking-types');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		title: 'Demo',
		description: 'Meet our team',
		duration_minutes: 30,
		url_slug: 'demo-call',
	});
	expect(tidycalEndpointMeta['bookingTypes.create'].riskLevel).toBe('write');
});

it('bookingTypes.update sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { id: 7, title: 'Demo', duration_minutes: 30 } }),
		);
	expect(
		await api.bookingTypes.update({ bookingType: 7, title: 'Demo' }),
	).toEqual({ data: { id: 7, title: 'Demo', duration_minutes: 30 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/booking-types/7');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ title: 'Demo' });
	expect(tidycalEndpointMeta['bookingTypes.update'].riskLevel).toBe('write');
});

it('bookingTypes.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ message: 'Deleted' }));
	expect(await api.bookingTypes.delete({ bookingType: 7 })).toEqual({
		message: 'Deleted',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/booking-types/7');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(tidycalEndpointMeta['bookingTypes.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('bookings.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: 3,
				starts_at: '2027-04-28T16:00:00Z',
				ends_at: '2027-04-28T16:30:00Z',
			},
		}),
	);
	expect(
		await api.bookings.create({
			bookingType: 7,
			name: 'Example',
			email: 'guest@example.test',
			timezone: 'UTC',
			starts_at: '2027-04-28T16:00:00Z',
		}),
	).toEqual({
		data: {
			id: 3,
			starts_at: '2027-04-28T16:00:00Z',
			ends_at: '2027-04-28T16:30:00Z',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://tidycal.com/api/booking-types/7/bookings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Example',
		email: 'guest@example.test',
		timezone: 'UTC',
		starts_at: '2027-04-28T16:00:00Z',
	});
	expect(tidycalEndpointMeta['bookings.create'].riskLevel).toBe('destructive');
});

it('bookings.reschedule sends the validated PATCH and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 3,
			starts_at: '2027-04-28T16:00:00Z',
			ends_at: '2027-04-28T16:30:00Z',
		}),
	);
	expect(
		await api.bookings.reschedule({
			booking: 3,
			starts_at: '2027-04-28T16:00:00Z',
			notify: false,
		}),
	).toEqual({
		id: 3,
		starts_at: '2027-04-28T16:00:00Z',
		ends_at: '2027-04-28T16:30:00Z',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/bookings/3/reschedule');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		starts_at: '2027-04-28T16:00:00Z',
		notify: false,
	});
	expect(tidycalEndpointMeta['bookings.reschedule'].riskLevel).toBe(
		'destructive',
	);
});

it('bookings.approve sends the validated PATCH and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 3,
			starts_at: '2027-04-28T16:00:00Z',
			ends_at: '2027-04-28T16:30:00Z',
		}),
	);
	expect(await api.bookings.approve({ booking: 3 })).toEqual({
		id: 3,
		starts_at: '2027-04-28T16:00:00Z',
		ends_at: '2027-04-28T16:30:00Z',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/bookings/3/approve');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(tidycalEndpointMeta['bookings.approve'].riskLevel).toBe('destructive');
});

it('bookings.cancel sends the validated PATCH and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 3,
			starts_at: '2027-04-28T16:00:00Z',
			ends_at: '2027-04-28T16:30:00Z',
			cancelled_at: '2027-04-28T16:00:00Z',
		}),
	);
	expect(await api.bookings.cancel({ booking: 3, notify: false })).toEqual({
		id: 3,
		starts_at: '2027-04-28T16:00:00Z',
		ends_at: '2027-04-28T16:30:00Z',
		cancelled_at: '2027-04-28T16:00:00Z',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/bookings/3/cancel');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ notify: false });
	expect(tidycalEndpointMeta['bookings.cancel'].riskLevel).toBe('destructive');
});

it('bookings.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.bookings.delete({ booking: 3 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/bookings/3');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(tidycalEndpointMeta['bookings.delete'].riskLevel).toBe('destructive');
});

it('bookings.addGuest sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 3,
			starts_at: '2027-04-28T16:00:00Z',
			ends_at: '2027-04-28T16:30:00Z',
		}),
	);
	expect(
		await api.bookings.addGuest({
			booking: 3,
			name: 'Guest',
			email: 'invite@example.test',
		}),
	).toEqual({
		id: 3,
		starts_at: '2027-04-28T16:00:00Z',
		ends_at: '2027-04-28T16:30:00Z',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://tidycal.com/api/bookings/3/guests');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Guest',
		email: 'invite@example.test',
	});
	expect(tidycalEndpointMeta['bookings.addGuest'].riskLevel).toBe(
		'destructive',
	);
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [tidycal({ key, permissions: { mode: 'readonly' } })],
	}).tidycal.api;
	await expect(
		readonly.bookingTypes.create({
			title: 'Demo',
			description: 'Meet our team',
			duration_minutes: 30,
			url_slug: 'demo-call',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.bookingTypes.create>[0] = {
		title: 'Demo',
		description: 'Meet our team',
		duration_minutes: 30,
		url_slug: 'demo-call',
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.bookingTypes.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.bookingTypes.create({
			title: 'Demo',
			description: 'Meet our team',
			duration_minutes: 30,
			url_slug: 'demo-call',
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.bookingTypes.create({
			title: 'Demo',
			description: 'Meet our team',
			duration_minutes: 30,
			url_slug: 'demo-call',
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
