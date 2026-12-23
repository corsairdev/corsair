import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { luma } from './index';

const key = 'luma_sk_unit-test';
const api = () => createCorsair({ plugins: [luma({ key })] }).luma.api;
let mockedFetch: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
beforeEach(() => {
	mockedFetch = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

it('marks operations that can send event and membership emails destructive', () => {
	const { endpointMeta } = luma({ key });
	expect(endpointMeta?.['events.update']?.riskLevel).toBe('destructive');
	expect(endpointMeta?.['hosts.add']?.riskLevel).toBe('destructive');
	expect(endpointMeta?.['membershipMembers.add']?.riskLevel).toBe(
		'destructive',
	);
});

it.each(fixtures)(
	'$op preserves the documented Luma request',
	async ({ op, method, url, input, answer }) => {
		if (op === 'events.cancel')
			mockedFetch.mockResolvedValueOnce(
				Response.json({ cancellation_token: 'unit-cancellation' }),
			);
		mockedFetch.mockResolvedValueOnce(Response.json(answer));
		const [group = '', action = ''] = op.split('.');
		const client = api() as unknown as Record<
			string,
			Record<string, (value: unknown) => Promise<unknown>>
		>;
		await expect(client[group]![action]!(input)).resolves.toEqual(answer);
		const [request, init] = mockedFetch.mock.calls.at(-1) ?? [];
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('x-luma-api-key')).toBe(key);
		const actualBody =
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined;
		const body = 'body' in input ? input.body : undefined;
		expect(actualBody).toEqual(
			op === 'events.cancel'
				? { ...body, cancellation_token: 'unit-cancellation' }
				: body,
		);
	},
);

it('performs both cancellation steps for the same calendar without returning the token', async () => {
	mockedFetch.mockResolvedValueOnce(
		Response.json({ cancellation_token: 'sample-confirmation' }),
	);
	mockedFetch.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api().events.cancel({
			calendarId: 'cal-example',
			body: { event_id: 'evt-example', should_refund: true },
		}),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(
		mockedFetch.mock.calls.map(([url, init]) => [
			String(url),
			new Headers(init?.headers).get('x-luma-calendar-id'),
			JSON.parse(String(init?.body)),
		]),
	).toEqual([
		[
			'https://public-api.luma.com/v1/events/cancel/request',
			'cal-example',
			{ event_id: 'evt-example' },
		],
		[
			'https://public-api.luma.com/v1/events/cancel',
			'cal-example',
			{
				event_id: 'evt-example',
				should_refund: true,
				cancellation_token: 'sample-confirmation',
			},
		],
	]);
});

it('scrubs cancellation tokens from provider errors', async () => {
	mockedFetch.mockResolvedValueOnce(
		Response.json({ cancellation_token: 'sample-confirmation' }),
	);
	mockedFetch.mockResolvedValueOnce(
		Response.json(
			{ message: 'Invalid token sample-confirmation.' },
			{ status: 422 },
		),
	);
	await expect(
		api().events.cancel({ body: { event_id: 'evt-example' } }),
	).rejects.toMatchObject({
		status: 422,
		message: 'Luma HTTP 422: Invalid token [REDACTED].',
	});
});

it('preserves validation details with empty or punctuation-only contact input', async () => {
	for (const query of ['', ' ', '-']) {
		mockedFetch.mockResolvedValueOnce(
			Response.json(
				{ message: 'Please enter a valid query.' },
				{ status: 422 },
			),
		);
		await expect(api().contacts.list({ query })).rejects.toMatchObject({
			status: 422,
			message: 'Luma HTTP 422: Please enter a valid query.',
		});
	}
});

it('masks a webhook response secret and preserves unrelated fields', async () => {
	mockedFetch.mockResolvedValueOnce(
		Response.json({
			id: 'webhook-example',
			status: 'active',
			secret: 'whsec_unit-test',
		}),
	);
	await expect(api().webhooks.get({ id: 'webhook-example' })).resolves.toEqual({
		id: 'webhook-example',
		status: 'active',
	});
});

it('returns a success acknowledgment when Luma sends no body', async () => {
	mockedFetch.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().calendars.get({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
});

it('uses configured defaults when encrypted storage is empty, then prefers stored credentials and calendar', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'luma', 'default');
		const app = createCorsair({
			plugins: [luma({ key, calendarId: 'cal-option' })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.luma.issue_new_dek();
		await app.luma.keys.issue_new_dek();
		mockedFetch.mockImplementation(async () => Response.json({}));
		await app.luma.api.calendars.get({});
		await app.luma.keys.set_api_key('luma_sk_unit-stored');
		await app.luma.api.calendars.get({});
		await app.luma.keys.set_calendar_id('cal-stored');
		await app.luma.api.calendars.get({});
		expect(
			mockedFetch.mock.calls.map(([, init]) => {
				const headers = new Headers(init?.headers);
				return [
					headers.get('x-luma-api-key'),
					headers.get('x-luma-calendar-id'),
				];
			}),
		).toEqual([
			[key, 'cal-option'],
			['luma_sk_unit-stored', 'cal-option'],
			['luma_sk_unit-stored', 'cal-stored'],
		]);
	} finally {
		db.cleanup();
	}
});

it('requires a target before mutating contacts or adding a Luma event', async () => {
	await expect(api().contacts.block({ body: {} })).rejects.toThrow(
		'Supply a contact ID or email',
	);
	await expect(
		api().calendarEvents.add({ body: { platform: 'luma' } }),
	).rejects.toThrow('Supply a Luma event ID');
	expect(mockedFetch).not.toHaveBeenCalled();
});

it('validates the selected calendar and preserves account location data', async () => {
	const client = createCorsair({
		plugins: [luma({ key, calendarId: 'invalid-default' })],
	});
	mockedFetch.mockResolvedValueOnce(
		Response.json({
			id: 'cal-valid',
			coordinate: { latitude: 40.1, longitude: -73.2 },
		}),
	);
	await expect(
		client.luma.api.calendars.get({ calendarId: 'cal-valid' }),
	).resolves.toMatchObject({
		coordinate: { latitude: 40.1, longitude: -73.2 },
	});
	expect(
		new Headers(mockedFetch.mock.calls[0]?.[1]?.headers).get(
			'x-luma-calendar-id',
		),
	).toBe('cal-valid');
});
