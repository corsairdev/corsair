import { zohobookingsEndpointsNested as api } from './endpoints/catalog';
import {
	getZohoBookingsInputSchema,
	getZohoBookingsOutputSchema,
} from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { ZohoBookingsContext } from './index';
import { zohobookings } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoBookingsContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/bookings/help/api/v1/fetch-appointment.html
it('follows the page parameter for the documented POST appointment listing', async () => {
	const first = {
		response: {
			status: 'success',
			returnvalue: {
				response: [
					{
						staff_name: ' Ashton Prince',
						customer_booking_start_time: '2023-07-24 13:30:00',
						notes: '',
					},
				],
			},
		},
	};
	const last = {
		response: { status: 'success', returnvalue: { response: [] } },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const range = {
		from_time: '2023-07-24 00:00:00',
		to_time: '2023-07-25 00:00:00',
	};
	await expect(
		api.appointments.list(ctx, { ...range, page: 1 }),
	).resolves.toEqual(first);
	await expect(
		api.appointments.list(ctx, { ...range, page: 2 }),
	).resolves.toEqual(last);
	for (const [index, page] of [1, 2].entries()) {
		const [url, request] = fetch.mock.calls[index] ?? [];
		expect(url).toBe(
			'https://www.zohoapis.com/bookings/v1/json/fetchappointment',
		);
		expect(request?.method).toBe('POST');
		const form =
			request?.body instanceof FormData
				? request.body
				: new URLSearchParams(String(request?.body));
		expect(Object.fromEntries(form)).toEqual({ ...range, page: String(page) });
	}
});

it('preserves the Bookings reason when the failure is in a successful HTTP envelope', async () => {
	const reason = { status: 'failure', message: 'Invalid Booking ID' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ response: { status: 'failure', returnvalue: reason } }),
		);
	const error = await api.appointments
		.get(ctx, { booking_id: '#AN-00014' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 400,
		body: reason,
		message: expect.stringContaining(reason.message),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://www.zohoapis.com/bookings/v1/json/getappointment?booking_id=%23AN-00014',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/bookings/help/api/v1/create-customer.html
it('sends the customerMap parameter as JSON', async () => {
	const data = {
		name: 'Peter John',
		email: 'peter.john@zylker.com',
		contact_number: '+11345678901',
	};
	const body = {
		response: {
			returnvalue: {
				response: [
					{
						id: '150220000000558268',
						...data,
						type: 'Guest',
						status: 'success',
					},
				],
			},
			status: 'success',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.customers.create(ctx, { customerMap: data }),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://www.zohoapis.com/bookings/v1/json/addcustomer');
	expect(request?.method).toBe('POST');
	const form =
		request?.body instanceof FormData
			? request.body
			: new URLSearchParams(String(request?.body));
	expect([...form.keys()]).toEqual(['customerMap']);
	expect(JSON.parse(String(form.get('customerMap')))).toEqual(data);
});

// https://www.zoho.com/bookings/help/api/v1/delete-customer.html
it('passes the documented uppercase customer ID on the POST delete', async () => {
	const body = {
		response: {
			returnvalue: {
				message: 'Customer deleted successfully..',
				status: 'success',
			},
			status: 'success',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.customers.delete(ctx, { customerMap: { ID: '150220000000558268' } }),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://www.zohoapis.com/bookings/v1/json/deletecustomer');
	expect(request?.method).toBe('POST');
	const form =
		request?.body instanceof FormData
			? request.body
			: new URLSearchParams(String(request?.body));
	expect(Object.fromEntries(form)).toEqual({
		customerMap: '{"ID":"150220000000558268"}',
	});
});

it('refreshes on the EU Accounts host and sends the Bookings OAuth header', async () => {
	const keys = {
		get_api_domain: async () => 'https://www.zohoapis.eu',
		get_integration_credentials: async () => ({
			client_id: 'mock-client',
			client_secret: 'mock-secret',
		}),
		get_access_token: async () => 'mock-expired',
		get_refresh_token: async () => 'mock-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
	};
	const body = {
		response: {
			returnvalue: {
				data: [{ id: '3848021000000027004', name: 'California' }],
			},
			status: 'success',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://www.zohoapis.eu',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(body));
	const buildKey = zohobookings().keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-eu',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		api.workspaces.list(
			{ ...ctx, key, keys: keys as unknown as ZohoBookingsContext['keys'] },
			{},
		),
	).resolves.toEqual(body);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zoho.eu/oauth/v2/token');
	expect(refreshRequest?.method).toBe('POST');
	expect(
		Object.fromEntries(new URLSearchParams(String(refreshRequest?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'mock-client',
		client_secret: 'mock-secret',
		refresh_token: 'mock-refresh',
	});
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://www.zohoapis.eu/bookings/v1/json/workspaces',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

test('creates a service with Zoho’s multipart data object', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			response: {
				returnvalue: {
					message: 'Service created successfully.',
					status: 'success',
				},
				status: 'success',
			},
		}),
	);
	try {
		const data = { name: 'Demo Training Session', workspace_id: '12345678' };
		await api.services.create({ ...ctx, options: { region: 'sa' } }, data);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			'https://www.zohoapis.sa/bookings/v1/json/createservice',
		);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
		const body = fetch.mock.calls[0]?.[1]?.body;
		expect(body).toBeInstanceOf(FormData);
		expect(Array.from((body as FormData).entries())).toEqual([
			['data', JSON.stringify(data)],
		]);
	} finally {
		fetch.mockRestore();
	}
});

test('requires an availability date and accepts the documented date-grouped payload', () => {
	const input = getZohoBookingsInputSchema('availability.list');
	const service_id = '406669000001231112';
	const staff_id = '406669000011139014';
	expect(input.safeParse({ service_id, staff_id }).success).toBe(false);
	expect(
		input.safeParse({ service_id, date_list: ['14-Dec-2026'] }).success,
	).toBe(false);
	expect(
		input.safeParse({ service_id, staff_id, date_list: ['14-Dec-2026'] })
			.success,
	).toBe(true);
	const documented = {
		response: {
			returnvalue: {
				response: true,
				data: {
					'14-Dec-2026': 'Slots Not Available',
					'15-Dec-2026': ['07:00 AM'],
				},
				time_zone: 'Asia/Kolkata',
			},
			status: 'success',
		},
	};
	expect(
		getZohoBookingsOutputSchema('availability.list').parse(documented),
	).toEqual(documented);
});

it('requires a booking ID and preserves an unavailable-slot reason', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({
				response: {
					status: 'success',
					returnvalue: {
						status: 'failure',
						message: 'The selected slot is unavailable.',
					},
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				response: {
					status: 'success',
					returnvalue: { status: 'upcoming', booking_id: '#AN-00014' },
				},
			}),
		);
	const input = {
		service_id: '3848021000000027083',
		staff_id: '3848021000000027052',
		from_time: '28-Jan-2027 11:00:00',
		customer_details: { name: 'Jordan' },
	};
	await expect(api.appointments.book(ctx, input)).rejects.toThrow(/booking_id/);
	await expect(api.appointments.book(ctx, input)).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('The selected slot is unavailable.'),
	});
	await expect(api.appointments.book(ctx, input)).resolves.toMatchObject({
		response: { returnvalue: { booking_id: '#AN-00014' } },
	});
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('removes echoed customer details from status text and numeric error fields', async () => {
	const email = 'jordan@example.test';
	const phone = 2025550100;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: 'Invalid customer.',
				contact_number: phone,
				code: 87,
			},
			{ status: 400, statusText: `Invalid customer ${email}` },
		),
	);
	await expect(
		api.appointments.book(ctx, {
			service_id: '3848021000000027083',
			staff_id: '3848021000000027052',
			from_time: '28-Jan-2027 11:00:00',
			customer_details: { name: 'Jordan', email, phone_number: phone },
		}),
	).rejects.toMatchObject({
		status: 400,
		statusText: 'Invalid customer [REDACTED]',
		body: {
			message: 'Invalid customer.',
			contact_number: '[REDACTED]',
			code: 87,
		},
	});
});

it('sends each date override mutation in one data part', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	const override = {
		type: 'unavailability',
		mode: 'specific_dates',
		dates: ['27-Dec-2026'],
		all_day: true,
	};
	const create = {
		availability_for: 'business' as const,
		overrides: [override],
	};
	const update = { overrides: [{ ...override, id: '82045000000210001' }] };
	const remove = { ids: ['82045000000210001'] };
	await api.dateOverrides.create(ctx, create);
	await api.dateOverrides.update(ctx, update);
	await api.dateOverrides.deleteMany(ctx, remove);
	for (const [index, [route, data]] of [
		['createdateoverrides', create],
		['updatedateoverrides', update],
		['deletedateoverrides', remove],
	].entries()) {
		expect(fetch).toHaveBeenNthCalledWith(
			index + 1,
			`https://www.zohoapis.com/bookings/v1/json/${route}`,
			expect.objectContaining({ method: 'POST', body: expect.any(FormData) }),
		);
		const form = fetch.mock.calls[index]?.[1]?.body as FormData;
		expect([...form.entries()]).toEqual([['data', JSON.stringify(data)]]);
	}
});

it('lists business date overrides without a staff or resource ID', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await api.dateOverrides.list(ctx, { availability_for: 'business' });
	expect(fetch).toHaveBeenCalledWith(
		'https://www.zohoapis.com/bookings/v1/json/fetchdateoverrides?availability_for=business',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('sends the contact assigned to a resource and the empty offline meeting type', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	const resourceMap = {
		id: '150220000000678304',
		user_in_charge: 'room-manager@example.test',
	};
	await api.resources.update(ctx, { resourceMap });
	expect(
		JSON.parse(
			String(
				new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)).get(
					'resourceMap',
				),
			),
		),
	).toEqual(resourceMap);
	const input = {
		id: '3848021000000027004',
		meeting_mode: 'offline',
		meeting_type: '',
	};
	await api.services.update(ctx, input);
	expect(
		new URLSearchParams(String(fetch.mock.calls[1]?.[1]?.body)).get(
			'meeting_type',
		),
	).toBe('');
});
