// Literal requests and responses for Acuity Scheduling's API v1: routes, bodies and answers from
// the reference pages (developers.acuityscheduling.com/reference, fetched 2026-12-08), and, where
// the live API answered differently (12-08 trial account), the real answer trimmed to the fields
// the test reads.
import { AuthMissingError } from 'corsair/core';
import { createAcuitySchedulingOperation } from './endpoints';
import type { AcuitySchedulingContext } from './index';
import { acuityscheduling } from './index';

const KEY = 'c9f1e7a24b6d38f05a2e9c71d4b8f362';
const USER_ID = '24681357';
const BASIC = `Basic ${Buffer.from(`${USER_ID}:${KEY}`).toString('base64')}`;
const API = 'https://acuityscheduling.com/api/v1';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: Record<string, string> = { userId: USER_ID },
	key = KEY,
	tenantId?: string,
): AcuitySchedulingContext {
	return {
		key,
		options,
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as AcuitySchedulingContext;
}

function respond(...replies: Array<[number, unknown, string?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, type] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		if (body === undefined) return new Response(null, { status });
		return typeof body === 'string'
			? new Response(body, {
					status,
					headers: { 'content-type': type ?? 'text/plain' },
				})
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				});
	});
}

function jsonBody(index = 0): unknown {
	return JSON.parse(String(sent[index]?.body));
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

// The booking example on the POST /appointments page, as Acuity answers it.
const BOOKED = {
	id: 31991639,
	firstName: 'Bob',
	lastName: 'McTest',
	phone: '',
	email: 'bob.mctest@mctest.example',
	date: 'February 3, 2016',
	time: '2:00pm',
	endTime: '3:00pm',
	datetime: '2016-02-03T14:00:00-0800',
	price: '0.00',
	paid: 'no',
	type: 'Regular Visit',
	appointmentTypeID: 1,
	classID: null,
	duration: '60',
	calendar: 'My Calendar',
	calendarID: 1,
	canceled: false,
	labels: [{ id: 1, name: 'Completed', color: 'pink' }],
	forms: [],
};

describe('credentials', () => {
	it('signs in with the stored user id and key, bound together', async () => {
		const keyBuilder = acuityscheduling().keyBuilder as unknown as KeyBuilder;
		const bound = await keyBuilder(
			{
				tenantId: 'harbor',
				keys: {
					get_api_key: async () => KEY,
					get_user_id: async () => USER_ID,
				},
			},
			'endpoint',
		);
		respond([200, [{ id: 3, name: 'Completed', color: 'pink' }]]);
		await createAcuitySchedulingOperation('labels.list')(
			context({}, bound, 'harbor'),
			{},
		);
		expect(sent[0]?.url).toBe(`${API}/labels`);
		expect(sent[0]?.headers.get('authorization')).toBe(BASIC);
	});

	it('uses the key and userId options only for the default tenant', async () => {
		const plugin = acuityscheduling({ key: KEY, userId: USER_ID });
		const keyBuilder = plugin.keyBuilder as unknown as KeyBuilder;
		await expect(keyBuilder({ keys: {} }, 'endpoint')).resolves.toBe(
			JSON.stringify({ key: KEY, userId: USER_ID }),
		);
		// A named tenant never falls back to the options.
		await expect(
			keyBuilder(
				{
					tenantId: 'northside',
					keys: {
						get_api_key: async () => null,
						get_user_id: async () => null,
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		respond([200, []]);
		await expect(
			createAcuitySchedulingOperation('labels.list')(
				context({ userId: USER_ID }, KEY, 'northside'),
				{},
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});

	it('pairs the key option with the stored user id, and refuses a stored id that differs from the option', async () => {
		const stored = {
			get_api_key: async () => 'stored-key',
			get_user_id: async () => USER_ID,
		};
		const bound = await (
			acuityscheduling({ key: KEY }).keyBuilder as unknown as KeyBuilder
		)({ keys: stored }, 'endpoint');
		expect(bound).toBe(JSON.stringify({ key: KEY, userId: USER_ID }));
		respond([200, []]);
		await createAcuitySchedulingOperation('labels.list')(
			context({}, bound),
			{},
		);
		expect(sent[0]?.headers.get('authorization')).toBe(BASIC);

		const mixed = await (
			acuityscheduling({ key: KEY, userId: '99999999' })
				.keyBuilder as unknown as KeyBuilder
		)({ keys: stored }, 'endpoint');
		await expect(
			createAcuitySchedulingOperation('labels.list')(
				context({ userId: '99999999' }, mixed),
				{},
			),
		).rejects.toThrow(
			'Acuity Scheduling credential belongs to a different account',
		);
		expect(sent).toHaveLength(1);
	});

	it('asks a tenant with a key but no user id to connect, from the key builder', async () => {
		const keyBuilder = acuityscheduling().keyBuilder as unknown as KeyBuilder;
		await expect(
			keyBuilder(
				{
					tenantId: 'harbor',
					keys: {
						get_api_key: async () => KEY,
						get_user_id: async () => null,
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			(acuityscheduling({ key: KEY }).keyBuilder as unknown as KeyBuilder)(
				{ keys: {} },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("sends a named tenant's calls with its stored user id, whatever the option says", async () => {
		respond([200, []]);
		const stored = JSON.stringify({ key: KEY, userId: USER_ID });
		await createAcuitySchedulingOperation('labels.list')(
			context({ userId: '99999999' }, stored, 'harbor'),
			{},
		);
		expect(sent[0]?.headers.get('authorization')).toBe(BASIC);
	});

	it('refuses a stored user id that differs from the option, and a user id that is not digits', async () => {
		respond([200, []]);
		const stored = JSON.stringify({ key: KEY, userId: USER_ID });
		await expect(
			createAcuitySchedulingOperation('labels.list')(
				context({ userId: '99999999' }, stored),
				{},
			),
		).rejects.toThrow(
			'Acuity Scheduling credential belongs to a different account',
		);
		await expect(
			createAcuitySchedulingOperation('labels.list')(
				context({ userId: '2468:extra' }),
				{},
			),
		).rejects.toThrow('Invalid Acuity Scheduling user id');
		await expect(
			createAcuitySchedulingOperation('labels.list')(context({}), {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});

	it('checks webhooks with the stored main admin key and the account key', async () => {
		const keyBuilder = acuityscheduling({ key: 'options-key' })
			.keyBuilder as unknown as KeyBuilder;
		await expect(
			keyBuilder(
				{
					tenantId: 'harbor',
					keys: {
						get_webhook_signature: async () => 'admin-key',
						get_api_key: async () => KEY,
					},
				},
				'webhook',
			),
		).resolves.toBe(`admin-key\n${KEY}`);
		await expect(
			keyBuilder(
				{ keys: { get_webhook_signature: async () => null } },
				'webhook',
			),
		).resolves.toBe('options-key');
	});
});

describe('Acuity Scheduling API v1, literal docs examples', () => {
	it('books as an admin without notifying the client, with form answers', async () => {
		respond([200, BOOKED]);
		const booked = await createAcuitySchedulingOperation('appointments.create')(
			context(),
			{
				datetime: '2016-02-03T14:00:00-0800',
				appointmentTypeID: 1,
				calendarID: 1,
				firstName: 'Bob',
				lastName: 'McTest',
				email: 'bob.mctest@mctest.example',
				fields: [{ id: 1, value: 'Party time!' }],
				admin: true,
				noEmail: true,
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/appointments?admin=true&noEmail=true`);
		expect(jsonBody()).toEqual({
			datetime: '2016-02-03T14:00:00-0800',
			appointmentTypeID: 1,
			calendarID: 1,
			firstName: 'Bob',
			lastName: 'McTest',
			email: 'bob.mctest@mctest.example',
			fields: [{ id: 1, value: 'Party time!' }],
		});
		expect(booked).toMatchObject({ id: 31991639, duration: '60' });
	});

	it('books as an admin without an email ("Optional for admins")', async () => {
		respond([200, BOOKED]);
		await createAcuitySchedulingOperation('appointments.create')(context(), {
			datetime: '2016-02-03T14:00:00-0800',
			appointmentTypeID: 1,
			calendarID: 1,
			firstName: 'Bob',
			lastName: 'McTest',
			notes: 'My notes.',
			admin: true,
		});
		expect(jsonBody()).toEqual({
			datetime: '2016-02-03T14:00:00-0800',
			appointmentTypeID: 1,
			calendarID: 1,
			firstName: 'Bob',
			lastName: 'McTest',
			notes: 'My notes.',
		});
	});

	it('sets one label, and refuses two before sending', async () => {
		respond([200, BOOKED]);
		await createAcuitySchedulingOperation('appointments.update')(context(), {
			id: 31991639,
			labels: [{ id: 3 }],
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(`${API}/appointments/31991639`);
		expect(jsonBody()).toEqual({ labels: [{ id: 3 }] });
		await expect(
			createAcuitySchedulingOperation('appointments.update')(context(), {
				id: 31991639,
				labels: [{ id: 3 }, { id: 4 }],
			}),
		).rejects.toThrow('Invalid input for acuityscheduling appointments.update');
		expect(sent).toHaveLength(1);
	});

	it('cancels with a note and reschedules to any free calendar (calendarID null)', async () => {
		respond([200, { ...BOOKED, canceled: true, noShow: false }], [200, BOOKED]);
		await createAcuitySchedulingOperation('appointments.cancel')(context(), {
			id: 31991639,
			cancelNote: 'The clinic is closed for the holiday; please rebook.',
			noEmail: true,
		});
		expect(sent[0]?.url).toBe(
			`${API}/appointments/31991639/cancel?noEmail=true`,
		);
		expect(jsonBody(0)).toEqual({
			cancelNote: 'The clinic is closed for the holiday; please rebook.',
		});
		await createAcuitySchedulingOperation('appointments.reschedule')(
			context(),
			{
				id: 31991639,
				datetime: '2016-02-04T14:00:00-0800',
				calendarID: null,
			},
		);
		expect(sent[1]?.url).toBe(`${API}/appointments/31991639/reschedule`);
		expect(jsonBody(1)).toEqual({
			datetime: '2016-02-04T14:00:00-0800',
			calendarID: null,
		});
	});

	it('repeats the bracketed key for add-on and ignored appointment ids', async () => {
		respond([200, [{ time: '2016-02-04T13:00:00-0800', slotsAvailable: 1 }]]);
		await createAcuitySchedulingOperation('availability.listTimes')(context(), {
			date: '2016-02-04',
			appointmentTypeID: 1,
			addonIDs: [1, 3],
			ignoreAppointmentIDs: [31991639],
		});
		const url = new URL(String(sent[0]?.url));
		expect(url.pathname).toBe('/api/v1/availability/times');
		expect(url.searchParams.getAll('addonIDs[]')).toEqual(['1', '3']);
		expect(url.searchParams.getAll('ignoreAppointmentIDs[]')).toEqual([
			'31991639',
		]);
		expect(url.searchParams.get('date')).toBe('2016-02-04');
	});

	it('finds the client by its current name and writes the new values', async () => {
		respond([
			200,
			{
				firstName: 'Bob',
				lastName: 'Burger',
				phone: '888-888-8888',
				notes: '',
			},
		]);
		await createAcuitySchedulingOperation('clients.update')(context(), {
			firstName: 'Bob',
			lastName: 'McTest',
			newLastName: 'Burger',
			newPhone: '888-888-8888',
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(`${API}/clients?firstName=Bob&lastName=McTest`);
		expect(jsonBody()).toEqual({ lastName: 'Burger', phone: '888-888-8888' });
	});

	it('deletes a client by name (the answer has no body)', async () => {
		respond([200, '']);
		const result = await createAcuitySchedulingOperation('clients.delete')(
			context(),
			{
				firstName: 'Bob',
				lastName: 'Burger',
				phone: '888-888-8888',
			},
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			`${API}/clients?firstName=Bob&lastName=Burger&phone=888-888-8888`,
		);
		expect(result).toBeDefined();
	});

	it('subscribes a URL to an event (Dynamic Webhooks page)', async () => {
		respond([
			200,
			{
				id: 1,
				event: 'appointment.scheduled',
				target: 'https://127.0.0.1/test-create',
				status: 'active',
			},
		]);
		const hook = await createAcuitySchedulingOperation(
			'webhookSubscriptions.create',
		)(context(), {
			event: 'appointment.scheduled',
			target: 'https://127.0.0.1/test-create',
		});
		expect(sent[0]?.url).toBe(`${API}/webhooks`);
		expect(jsonBody()).toEqual({
			event: 'appointment.scheduled',
			target: 'https://127.0.0.1/test-create',
		});
		expect(hook).toMatchObject({ id: 1, status: 'active' });
		await expect(
			createAcuitySchedulingOperation('webhookSubscriptions.create')(
				context(),
				{
					event: 'appointment.deleted',
					target: 'https://127.0.0.1/test-create',
				} as never,
			),
		).rejects.toThrow('Invalid input');
	});

	it('reads the webhook source ranges from /meta', async () => {
		respond([200, { hooks: ['52.24.140.0/24', '2600:1f14:e1c::/48'] }]);
		const meta = await createAcuitySchedulingOperation('meta.get')(
			context(),
			{},
		);
		expect(sent[0]?.url).toBe(`${API}/meta`);
		expect(meta).toEqual({ hooks: ['52.24.140.0/24', '2600:1f14:e1c::/48'] });
	});

	it('drops confirmation links and the package code from appointment answers (X68)', async () => {
		const links = {
			confirmationPage:
				'https://acuityscheduling.com/schedule.php?owner=11145481&id[]=1220aa9f41091c50c0cc659385cfa1d0&action=appt',
			confirmationPagePaymentLink:
				'https://acuityscheduling.com/schedule.php?owner=11145481&action=appt&id%5B%5D=1220aa9f41091c50c0cc659385cfa1d0&paymentLink=true',
			certificate: 'SPRING20',
		};
		respond([200, [{ ...BOOKED, ...links }]], [200, { ...BOOKED, ...links }]);
		const list = await createAcuitySchedulingOperation('appointments.list')(
			context(),
			{ max: 1 },
		);
		const one = await createAcuitySchedulingOperation('appointments.get')(
			context(),
			{ id: BOOKED.id },
		);
		for (const answer of [list, one]) {
			const text = JSON.stringify(answer);
			expect(text).not.toContain('1220aa9f41091c50c0cc659385cfa1d0');
			expect(text).not.toContain('SPRING20');
			expect(text).toContain('"id":31991639');
		}
		expect(
			acuityscheduling().endpointMeta?.['certificates.list']?.riskLevel,
		).toBe('destructive');
	});

	it('keeps the live appointment list shape (duration as text, labels null)', async () => {
		respond([
			200,
			[
				{
					id: 1184620539,
					firstName: 'Maya',
					lastName: 'Okafor',
					duration: '60',
					price: '0.00',
					labels: null,
					forms: [],
					addonIDs: [],
					canceled: false,
				},
			],
		]);
		const list = await createAcuitySchedulingOperation('appointments.list')(
			context(),
			{ minDate: '2026-12-01', maxDate: '2026-12-31', showall: true, max: 5 },
		);
		expect(sent[0]?.url).toBe(
			`${API}/appointments?max=5&minDate=2026-12-01&maxDate=2026-12-31&showall=true`,
		);
		expect(list).toEqual([
			expect.objectContaining({ duration: '60', labels: null }),
		]);
	});

	it("keeps Acuity's message and error code", async () => {
		respond([
			400,
			{
				status_code: 400,
				message: 'We could not find an available calendar.',
				error: 'no_available_calendar',
			},
		]);
		await expect(
			createAcuitySchedulingOperation('appointments.create')(context(), {
				datetime: '2016-02-03T14:00:00-0800',
				appointmentTypeID: 1,
				firstName: 'Bob',
				lastName: 'McTest',
				email: 'bob.mctest@mctest.example',
			}),
		).rejects.toThrow('We could not find an available calendar.');
	});
});
