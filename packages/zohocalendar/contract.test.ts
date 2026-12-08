import { zohocalendarEndpointsNested as api } from './endpoints/catalog';
import { getZohoCalendarOutputSchema } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { ZohoCalendarContext } from './index';
import { zohocalendar } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoCalendarContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/calendar/help/api/get-activity-logs.html
it('continues organization activity using both provider cursor fields', async () => {
	const first = {
		data: {
			lastIndexTime: '1695280570886003',
			lastEntityId: '1695280570886003_sas@172.20.24.55',
			audit: [
				{
					requestTime: 1695376234990,
					subCategory: 'ZRB_FEATURES',
					mainCategory: 'CALENDAR',
					operationType: 'ADD',
					status: 'success',
				},
			],
		},
	};
	const last = { data: { audit: [] } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const result = await api.activity.list(ctx, { limit: 10 });
	expect(result).toEqual(first);
	await expect(
		api.activity.list(ctx, {
			limit: 10,
			lastEntityId: result.data?.lastEntityId ?? undefined,
			lastIndexTime: result.data?.lastIndexTime ?? undefined,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://calendar.zoho.com/api/v1/organization/activity?limit=10',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://calendar.zoho.com/api/v1/organization/activity?limit=10&lastEntityId=1695280570886003_sas%40172.20.24.55&lastIndexTime=1695280570886003',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

// https://www.zoho.com/calendar/help/api/response-codes.html
it('preserves the API reason and maps conflict to the validation handler', async () => {
	const body = {
		message:
			'The request cannot be fulfilled due to a conflict in the state of the resource.',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 409 }));
	const error = await api.calendars
		.delete(ctx, { calendar_uid: 'rRjhA3SbTlC3kH1GZRq4hA==' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 409,
		body,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://calendar.zoho.com/api/v1/calendars/rRjhA3SbTlC3kH1GZRq4hA%3D%3D',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

// https://www.zoho.com/calendar/help/api/post-create-calendar.html
it('encodes the calendarData JSON as a query parameter on POST', async () => {
	const calendarData = {
		name: 'New Calendar',
		color: '#101010',
		textcolor: '#FFFFFF',
		include_infreebusy: 'true',
		timezone: 'Asia/calcutta',
		description: 'New Calendar',
		private: 'enable',
		visibility: 'true',
		public: 'freebusy',
		reminders: [{ action: 'email', minutes: 15 }],
	} as const;
	const input = {
		...calendarData,
		reminders: [{ action: 'email', minutes: 15 }],
	};
	const body = {
		calendars: [
			{
				name: 'New Calendar',
				color: '#101010',
				timezone: 'Asia/calcutta',
				uid: '2468c1df20934b42829fe429343d8c3b',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 201 }));
	await expect(
		api.calendars.create(ctx, { calendarData: input }),
	).resolves.toEqual(body);
	const [location, request] = fetch.mock.calls[0] ?? [];
	const url = new URL(String(location));
	expect(url.origin + url.pathname).toBe(
		'https://calendar.zoho.com/api/v1/calendars',
	);
	expect([...url.searchParams.keys()]).toEqual(['calendarData']);
	expect(JSON.parse(url.searchParams.get('calendarData') ?? '')).toEqual(
		calendarData,
	);
	expect(request?.method).toBe('POST');
	expect(request?.body).toBeUndefined();
});

// https://www.zoho.com/calendar/help/api/delete-event.html
it('requires an ETag and sends the current ETag header on DELETE', async () => {
	const body = {
		events: [
			{ uid: 'd8510b3d19dd477db6777191147efc1e@zoho.com', estatus: 'deleted' },
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	const args = {
		calendar_uid: 'l9WWZCf_SJWcr3uIuBOq5g==',
		event_uid: 'd8510b3d19dd477db6777191147efc1e@zoho.com',
	};
	await expect(api.events.delete(ctx, args)).rejects.toThrow('latest etag');
	expect(fetch).not.toHaveBeenCalled();
	await expect(
		api.events.delete(ctx, { ...args, etag: '1669355735290' }),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://calendar.zoho.com/api/v1/calendars/l9WWZCf_SJWcr3uIuBOq5g%3D%3D/events/d8510b3d19dd477db6777191147efc1e%40zoho.com',
	);
	expect(request?.method).toBe('DELETE');
	expect(request?.body).toBeUndefined();
	expect(new Headers(request?.headers).get('etag')).toBe('1669355735290');
});

it('refreshes the account in the EU and sends the Calendar authorization header', async () => {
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
		calendars: [
			{
				uid: '2468c1df20934b42829fe429343d8c3b',
				name: 'New Calendar',
				color: '#101010',
			},
		],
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
	const buildKey = zohocalendar().keyBuilder;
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
		api.calendars.list(
			{ ...ctx, key, keys: keys as unknown as ZohoCalendarContext['keys'] },
			{ category: 'own', showhiddencal: true },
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
		'https://calendar.zoho.eu/api/v1/calendars?category=own&showhiddencal=true',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

test('accepts the documented event-based free/busy response', () => {
	const documented = {
		freebusy: [
			{
				startTime: '20170419T190000Z',
				endTime: '20170419T193000Z',
				fbtype: 'busy',
			},
		],
	};
	expect(
		getZohoCalendarOutputSchema('availability.get').parse(documented),
	).toEqual(documented);
});

// https://www.zoho.com/calendar/help/api/patch-partial-update-event.html
it('patches only attendee data through the documented query parameter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ events: [] }));
	const event = {
		calendar_uid: '1683be4ab6c74d2ab02e6440a0b34d4a',
		event_uid: '00ddd721fa414033bf127e9e74aac381@zoho.com',
	};
	const attendeedata = {
		attendees: [{ email: 'attendee@example.test', permission: '1' }],
		notify_attendee: 1 as const,
	};
	await api.events.patch(ctx, { ...event, attendeedata });
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.origin).toBe('https://calendar.zoho.com');
	expect(url.pathname).toBe(
		'/api/v1/calendars/1683be4ab6c74d2ab02e6440a0b34d4a/events/00ddd721fa414033bf127e9e74aac381%40zoho.com',
	);
	expect(JSON.parse(String(url.searchParams.get('attendeedata')))).toEqual(
		attendeedata,
	);
	expect(url.searchParams.has('eventdata')).toBe(false);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('PATCH');
});

it('forwards a recurring edit scope on PATCH and PUT', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ events: [] }));
	const event = {
		calendar_uid: '1683be4ab6c74d2ab02e6440a0b34d4a',
		event_uid: 'event@zoho.com',
		etag: '1683716863334',
	};
	const recurrence = {
		recurrenceid: '20270128T103000Z',
		recurrence_edittype: 'only' as const,
	};
	await api.events.patch(ctx, {
		...event,
		eventdata: { ...recurrence, title: 'Quarterly plan' },
	});
	await api.events.update(ctx, {
		...event,
		eventdata: {
			...recurrence,
			dateandtime: { start: '20270128T103000Z', end: '20270128T110000Z' },
		},
	});
	expect(
		fetch.mock.calls.map(([url, init]) => [
			init?.method,
			JSON.parse(String(new URL(String(url)).searchParams.get('eventdata')))
				.recurrence_edittype,
		]),
	).toEqual([
		['PATCH', 'only'],
		['PUT', 'only'],
	]);
});

it('returns a valid 1 MiB PDF inline to direct SDK callers', async () => {
	const pdf = new Uint8Array(1024 * 1024);
	pdf.set(new TextEncoder().encode('%PDF-1.7'));
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(pdf, {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	const result = await api.attachments.download(ctx, {
		calendar_uid: '1683be4ab6c74d2ab02e6440a0b34d4a',
		event_uid: 'event@zoho.com',
		file_id: '310935000000203007',
		apimode: 'download',
	});
	expect(result.byteLength).toBe(pdf.length);
	expect(Buffer.from(result.contentBase64 ?? '', 'base64')).toEqual(
		Buffer.from(pdf),
	);
});
