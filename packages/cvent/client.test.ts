import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { cvent, cventEndpointInputSchemas as inputs } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** New credentials each time, so no test sees the token of another. */
const connect = (region?: string) =>
	createCorsair({
		plugins: [
			cvent({
				clientId: `id-${next++}`,
				clientSecret: 'private-secret',
				region,
				permissions: { mode: 'open' },
			}),
		],
	}).cvent.api;
const calls = () =>
	mock.mock.calls
		.map(([address, init]) => ({ url: String(address), init }))
		.filter(({ url }) => !url.endsWith('/oauth2/token'));
const body = () => JSON.parse(String(calls().at(-1)?.init?.body));
const serve = (reply: () => Response) =>
	mock.mockImplementation(async (address) =>
		String(address).endsWith('/oauth2/token')
			? Response.json({ access_token: 'granted', expires_in: 3600 })
			: reply(),
	);
const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;
const eventId = 'e1';

test('signs in at the data center of the account', async () => {
	serve(() => Response.json({}));
	for (const [region, host] of [
		[undefined, 'https://api-platform.cvent.com'],
		['', 'https://api-platform.cvent.com'],
		['North America', 'https://api-platform.cvent.com'],
		['europe', 'https://api-platform-eur.cvent.com'],
	] as const) {
		mock.mockClear();
		await connect(region)
			.account.getUsageTier({})
			.catch(() => undefined);
		expect(mock.mock.calls.map(([address]) => String(address))).toEqual([
			`${host}/ea/oauth2/token`,
			`${host}/ea/usage/tier`,
		]);
	}
	mock.mockClear();
	await expect(
		connect('evil.example').account.getUsageTier({}),
	).rejects.toThrow('north_america or europe');
	expect(mock).not.toHaveBeenCalled();
});

test('shares one token, and replaces a refused one once, for a change too', async () => {
	const api = connect();
	let value = 0;
	mock.mockImplementation(async (address, init) => {
		if (String(address).endsWith('/oauth2/token'))
			return Response.json({ access_token: `t${++value}`, expires_in: 3600 });
		return new Headers(init?.headers).get('Authorization') === 'Bearer t2'
			? new Response(null, { status: 204 })
			: Response.json({ code: 401, message: 'private' }, { status: 401 });
	});
	await Promise.all(
		['a', 'b', 'c'].map((contactId) => api.contacts.delete({ contactId })),
	);
	expect(value).toBe(2);
	expect(calls()).toHaveLength(6);
});

test('wrong credentials are a failed sign-in', async () => {
	for (const status of [400, 401, 403]) {
		mock.mockReset().mockResolvedValue(new Response('private', { status }));
		const failed = connect().account.getUsageTier({});
		await expect(failed).rejects.toMatchObject({ status: 401 });
		await expect(failed).rejects.toThrow('needs the region europe');
		await expect(failed).rejects.not.toThrow('private');
		expect(mock).toHaveBeenCalledTimes(1);
	}
});

test('tells a missing scope and a used-up day from other refusals', async () => {
	for (const [status, message, words] of [
		[403, 'Forbidden', 'lacks the scope'],
		[429, 'Limit Exceeded', 'start again at midnight UTC'],
		[429, 'Too Many Requests', 'wait before the next one'],
	] as const) {
		serve(() => Response.json({ code: status, message }, { status }));
		await expect(
			connect().contacts.delete({ contactId: 'c1' }),
		).rejects.toThrow(words);
	}
});

test('never shows government numbers or the personal links of attendees', async () => {
	const contact = {
		id: 'c1',
		firstName: 'Ana',
		customFields: [{ id: 'f1', name: 'passport', value: ['kept'] }],
	};
	const secret = {
		socialSecurityNumber: '1',
		passportNumber: '2',
		passport: { number: '2' },
		nationalIdentificationNumber: '3',
	};
	serve(() => Response.json({ ...contact, ...secret }));
	await expect(connect().contacts.get({ contactId: 'c1' })).resolves.toEqual(
		contact,
	);
	serve(() =>
		Response.json({
			paging: { limit: 1 },
			data: [
				{
					id: 'a1',
					webLinks: { modify: { href: 'https://x.example/s3cr3t' } },
					contact: { ...contact, ...secret },
				},
			],
		}),
	);
	await expect(connect().attendees.list({})).resolves.toEqual({
		paging: { limit: 1 },
		data: [{ id: 'a1', contact }],
	});
	expect(
		takes('contacts.update', { contactId: 'c1', passportNumber: '2' }),
	).toBe(false);
	expect(
		takes('contacts.create', {
			body: [
				{
					firstName: 'Ana',
					lastName: 'Lopez',
					email: 'ana@example.org',
					socialSecurityNumber: '1',
				},
			],
		}),
	).toBe(false);
});

test('an ordinary change of a contact keeps the opt-out as it is', async () => {
	serve(() => Response.json({ id: 'c1' }));
	await connect().contacts.update({
		contactId: 'c1',
		company: null,
		title: 'CEO',
	});
	expect(calls()[0]).toMatchObject({
		url: 'https://api-platform.cvent.com/ea/contacts/c1',
		init: { method: 'PATCH' },
	});
	expect(body()).toEqual({ id: 'c1', company: null, title: 'CEO' });
	expect(
		takes('contacts.update', { contactId: 'c1', optOut: { optedOut: false } }),
	).toBe(false);
	expect(
		takes('contacts.create', {
			body: [
				{
					firstName: 'Ana',
					lastName: 'Lopez',
					email: 'ana@example.org',
					optOut: { optedOut: false },
				},
			],
		}),
	).toBe(false);
	expect(takes('contacts.update', { contactId: 'c1' })).toBe(false);
	expect(
		takes('contacts.create', {
			body: [{ firstName: 'Ana', lastName: 'Lopez', email: 'ana@example.org' }],
			upsert: true,
		}),
	).toBe(false);
	expect(takes('contacts.create', { body: [] })).toBe(false);
	for (const id of [
		'contacts.setOptOut',
		'attendees.setEmailSubscription',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('a message to people is always a choice', () => {
	const attendee = {
		event: { id: 'e1' },
		contact: { id: 'c1' },
		status: 'Accepted',
	};
	expect(takes('attendees.add', { body: [attendee] })).toBe(false);
	expect(
		takes('attendees.add', { body: [{ ...attendee, sendEmail: false }] }),
	).toBe(true);
	const { status: _, ...unclear } = attendee;
	expect(
		takes('attendees.add', { body: [{ ...unclear, sendEmail: false }] }),
	).toBe(false);
	expect(takes('attendees.update', { attendeeId: 'a1', ...attendee })).toBe(
		false,
	);
	expect(
		takes('appointments.cancel', { appointmentEventId: 'e1', apptId: 'p1' }),
	).toBe(false);
	expect(
		takes('appointments.cancel', {
			appointmentEventId: 'e1',
			apptId: 'p1',
			suppressNotifications: true,
		}),
	).toBe(true);
	expect(
		takes('eventRoles.assign', {
			event: { id: 'e1' },
			eventRole: { id: 'r1' },
			user: { id: 'u1' },
		}),
	).toBe(false);
	expect(
		takes('emails.send', {
			event: { id: 'e1' },
			email: { id: 'm1' },
			attendees: [],
			resendToPreviousRecipients: false,
		}),
	).toBe(false);
	for (const id of [
		'attendees.add',
		'attendees.update',
		'appointments.create',
		'appointments.update',
		'appointments.cancel',
		'emails.send',
		'surveys.sendEmail',
		'orders.updateQuantityItem',
		'eventRoles.assign',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('new speakers and exhibitors stay hidden, and showing them is a choice', async () => {
	serve(() => Response.json({ id: 'x1' }, { status: 201 }));
	await connect().speakers.create({
		event: { id: 'e1' },
		firstName: 'Ana',
		lastName: 'Lopez',
	});
	expect(body()).toMatchObject({ visibility: false });
	await connect().exhibitors.create({ eventId, name: 'Acme' });
	expect(body()).toEqual({
		name: 'Acme',
		hidden: true,
		event: { id: eventId },
	});
	expect(
		takes('speakers.create', {
			event: { id: 'e1' },
			firstName: 'Ana',
			lastName: 'Lopez',
			visibility: true,
		}),
	).toBe(false);
	expect(
		takes('speakers.update', {
			speakerId: 's1',
			event: { id: 'e1' },
			firstName: 'Ana',
			lastName: 'Lopez',
		}),
	).toBe(false);
	expect(
		takes('exhibitors.update', { eventId, exhibitorId: 'x1', name: 'Acme' }),
	).toBe(false);
	expect(
		takes('exhibitors.update', {
			eventId,
			exhibitorId: 'x1',
			name: 'Acme',
			hidden: false,
			deleted: true,
		}),
	).toBe(false);
});

test('fills in the ids a body repeats from the path', async () => {
	serve(() => Response.json({ id: 'f1', value: ['Gala'] }));
	await connect().events.setCustomField({
		eventId,
		customFieldId: 'f1',
		value: ['Gala'],
	});
	expect(body()).toEqual({ id: 'f1', value: ['Gala'] });
	serve(() =>
		Response.json({ type: 'Registration', enabled: false, locked: false }),
	);
	await connect().events.setFeature({
		eventId,
		type: 'Registration',
		enabled: false,
	});
	expect(calls().at(-1)?.url).toBe(
		'https://api-platform.cvent.com/ea/events/e1/features/Registration',
	);
	expect(body()).toEqual({ type: 'Registration', enabled: false });
});

test('a copy never goes into an event that is there', () => {
	expect(takes('events.copy', { eventId, agenda: { featureData: true } })).toBe(
		true,
	);
	expect(takes('events.copy', { eventId, event: { id: 'e2' } })).toBe(false);
});

test('launching, merging and recording money name what they do', () => {
	expect(takes('events.launchFeature', { eventId, type: 'Registration' })).toBe(
		false,
	);
	expect(
		takes('contacts.merge', {
			contactId: 'c1',
			secondaryContacts: ['c2', 'c3', 'c4'],
		}),
	).toBe(false);
	const payment = {
		eventId,
		paymentType: 'Offline Charge',
		paymentMethod: 'Cash',
		date: '2027-06-01T10:00:00Z',
	};
	expect(takes('transactions.recordOffline', payment)).toBe(false);
	expect(
		takes('transactions.recordOffline', { ...payment, partialPayment: false }),
	).toBe(true);
	for (const id of [
		'events.launchFeature',
		'contacts.merge',
		'contacts.obfuscate',
		'transactions.recordOffline',
	] as const)
		expect(endpointMeta[id]).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
});

test('gives back what happened to each one of many', async () => {
	const reply = [
		{ status: 201, data: { id: 'c1' } },
		{ status: 409, message: 'Conflict' },
	];
	serve(() => Response.json(reply, { status: 207 }));
	const contact = {
		firstName: 'Ana',
		lastName: 'Lopez',
		email: 'ana@example.org',
	};
	await expect(
		connect().contacts.create({ body: [contact, contact] }),
	).resolves.toEqual(reply);
	serve(() => Response.json({}, { status: 207 }));
	await expect(connect().contacts.create({ body: [contact] })).rejects.toThrow(
		'Check the outcome before retrying.',
	);
});

test('a used-up day is never tried again, however short the wait', async () => {
	for (const [message, asked] of [
		['Limit Exceeded', 1],
		['Too Many Requests', 4],
	] as const) {
		serve(() =>
			Response.json(
				{ code: 429, message },
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		);
		mock.mockClear();
		await expect(connect().events.get({ eventId: 'e1' })).rejects.toThrow(
			'429',
		);
		expect(
			mock.mock.calls.filter(([address]) =>
				String(address).endsWith('/events/e1'),
			),
		).toHaveLength(asked);
	}
});

test('a payment that failed is an answer, a bare refusal is not', async () => {
	const payment = { id: 'payment-1', success: false };
	serve(() => Response.json(payment));
	await expect(
		connect().transactions.get({ transactionId: 'payment-1' }),
	).resolves.toEqual(payment);
	serve(() => Response.json({ success: false }));
	await expect(
		connect().transactions.get({ transactionId: 'payment-1' }),
	).rejects.toThrow('reports an error');
});

test('the history of a contact hides the values of hidden fields', async () => {
	const line = (updatedFieldName: string) => ({
		updatedFieldName,
		oldValue: '111-22-3333',
		newValue: '999',
	});
	serve(() =>
		Response.json({
			paging: { limit: 5 },
			data: [
				line('Last Name'),
				line('Social Security Number'),
				line('passportNumber'),
				line('National ID Number'),
			],
		}),
	);
	await expect(
		connect().contacts.getHistory({ contactId: 'c1' }),
	).resolves.toMatchObject({
		data: [
			line('Last Name'),
			{ updatedFieldName: 'Social Security Number' },
			{ updatedFieldName: 'passportNumber' },
			{ updatedFieldName: 'National ID Number' },
		],
	});
	const found = await connect().contacts.getHistory({ contactId: 'c1' });
	expect(JSON.stringify(found).match(/111-22-3333/g)).toHaveLength(1);
});

test('an email that was asked for has an id to follow it by', async () => {
	serve(() => Response.json({ status: 'IN-PROGRESS' }));
	await expect(
		connect().emails.send({
			event: { id: 'e1' },
			email: { id: 'm1' },
			attendees: ['a1'],
			resendToPreviousRecipients: false,
		}),
	).rejects.toThrow('Check the outcome before retrying.');
	expect(
		mock.mock.calls.some(([address]) =>
			String(address).endsWith('/ea/events/emails'),
		),
	).toBe(true);
});
