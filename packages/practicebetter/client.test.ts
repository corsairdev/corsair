import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import {
	practicebetterEndpointInputSchemas as inputs,
	practicebetter,
} from './index';

jest.mock('corsair/http', () => {
	const http =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	return { ...http, resolveFileInput: jest.fn(http.resolveFileInput) };
});
const fetched = jest.mocked(resolveFileInput);
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** New credentials each time, so no test sees the token of another. */
const connect = () =>
	createCorsair({
		plugins: [
			practicebetter({
				clientId: `id-${next++}`,
				clientSecret: 'private-secret',
				permissions: { mode: 'open' },
			}),
		],
	}).practicebetter.api;
const HOST = 'https://api.practicebetter.io';
const calls = () =>
	mock.mock.calls
		.map(([address, init]) => ({
			url: String(address),
			method: init?.method ?? 'GET',
			init,
		}))
		.filter(({ url }) => !url.endsWith('/oauth2/token'));
const body = () => JSON.parse(String(calls().at(-1)?.init?.body));
/** Answers the sign-in with a token, a read with `saved` and a change with `done`. */
const serve = (
	saved: unknown,
	done: () => Response = () => Response.json({ id: 'c1' }),
) =>
	mock.mockImplementation(async (address, init) => {
		if (String(address).endsWith('/oauth2/token'))
			return Response.json({ access_token: 'granted', expires_in: 3600 });
		if (init?.method !== 'GET') return done();
		return saved === null
			? new Response(null, { status: 204 })
			: Response.json(saved);
	});
const changes = () => calls().filter(({ method }) => method !== 'GET');
const recordId = 'c1';
const client = {
	id: 'c1',
	isActive: false,
	profile: {
		firstName: 'Ana',
		lastName: 'Lopez',
		emailAddress: 'ana@example.org',
		dateOfBirth: '1986-04-23T00:00:00Z',
		dayOfBirth: '1986-04-23',
		gender: 'female',
		genderIdentity: 'Woman/Girl',
		emergencyContacts: [{ id: 'e1', firstName: 'Luis', lastName: 'Lopez' }],
		somethingNew: 'kept',
	},
};

test('shares one token, and replaces a refused one once, for a change too', async () => {
	const api = connect();
	let value = 0;
	mock.mockImplementation(async (address, init) => {
		if (String(address).endsWith('/oauth2/token'))
			return Response.json({ access_token: `t${++value}`, expires_in: 3600 });
		return new Headers(init?.headers).get('Authorization') === 'Bearer t2'
			? new Response(null)
			: Response.json({ errorMessage: 'Unauthorized' }, { status: 401 });
	});
	await Promise.all(
		['a', 'b', 'c'].map((sessionId) => api.sessions.delete({ sessionId })),
	);
	expect(value).toBe(2);
	expect(calls()).toHaveLength(6);
});

test('wrong credentials are a failed sign-in, whatever status says so', async () => {
	for (const status of [400, 401, 403]) {
		mock.mockReset().mockResolvedValue(new Response('private', { status }));
		const failed = connect().reference.listTimeZones({});
		await expect(failed).rejects.toMatchObject({ status: 401 });
		await expect(failed).rejects.not.toThrow('private');
		expect(mock).toHaveBeenCalledTimes(1);
	}
	mock
		.mockReset()
		.mockResolvedValue(Response.json({ access_token: 'bad token' }));
	await expect(connect().reference.listTimeZones({})).rejects.toThrow(
		'gave no token',
	);
});

test('says what the statuses of Practice Better mean', async () => {
	for (const [status, words] of [
		[461, 'has no access to this part'],
		[423, 'does not include this'],
		[421, 'this client is deactivated. clients.setPortalAccess'],
	] as const) {
		serve({}, () => Response.json({ errorMessage: 'private' }, { status }));
		await expect(
			connect().tags.create({ name: 'Spring' }),
		).rejects.toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
	}
	serve({}, () => new Response(null, { status: 409 }));
	await expect(
		connect().sessions.book({
			clientRecordId: recordId,
			serviceId: 's1',
			serviceType: 'phone',
			sessionDate: '2026-12-01T15:00:00Z',
			notify: false,
		}),
	).rejects.toThrow('the time is probably taken in the calendar');
	await expect(connect().tags.create({ name: 'Spring' })).rejects.toThrow(
		'it conflicts with the current state',
	);
});

test('a change of a client keeps the rest of the record', async () => {
	serve(client);
	await connect().clients.update({
		recordId,
		profile: { lastName: 'Lopez-Marin', notes: null },
	});
	expect(body()).toEqual({
		isActive: false,
		profile: { ...client.profile, lastName: 'Lopez-Marin', notes: null },
	});
	// The older fields say the same thing in another way, so they go when the new ones change.
	await connect().clients.update({
		recordId,
		profile: { dayOfBirth: '1987-04-23', genderIdentity: 'Agender' },
	});
	const { dateOfBirth, gender, ...rest } = client.profile;
	expect(body().profile).toEqual({
		...rest,
		dayOfBirth: '1987-04-23',
		genderIdentity: 'Agender',
	});
	await connect().clients.setPortalAccess({ recordId, isActive: true });
	expect(body()).toEqual({ isActive: true, profile: client.profile });
});

test('changes nothing when the record did not come back whole', async () => {
	const { isActive: _, ...unclear } = client;
	for (const saved of [
		{},
		unclear,
		{ ...client, profile: null },
		{ ...client, profile: { firstName: 'Ana' } },
	]) {
		mock.mockClear();
		serve(saved);
		await expect(
			connect().clients.update({ recordId, profile: { notes: 'x' } }),
		).rejects.toThrow('Nothing was changed.');
		expect(changes()).toEqual([]);
	}
	for (const saved of [null, { medicationProducts: [{ id: 'm1' }] }]) {
		serve(saved);
		await expect(
			connect().medicalHistory.update({ recordId, notes: 'x' }),
		).rejects.toThrow('Use medicalHistory.create.');
		expect(changes()).toEqual([]);
	}
});

test('a plain change of a client reaches neither email, access nor lists', () => {
	const update = (profile: object) =>
		inputs['clients.update'].safeParse({ recordId, profile }).success;
	expect(update({ notes: 'x' })).toBe(true);
	expect(update({ mobilePhone: '+14155550100' })).toBe(false);
	expect(
		inputs['clients.updateContacts'].safeParse({
			recordId,
			profile: { mobilePhone: '+14155550100' },
		}).success,
	).toBe(true);
	for (const id of [
		'medicalHistory.update',
		'dietLifestyle.update',
		'clients.updateContacts',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	for (const name of [
		'emailAddress',
		'emergencyContacts',
		'secondaryContacts',
		'healthcareProviders',
		'healthInsuranceProfile',
	])
		expect(
			update({ [name]: name === 'emailAddress' ? 'a@example.org' : [] }),
		).toBe(false);
	expect(update({})).toBe(false);
	expect(update({ firstName: null })).toBe(false);
	expect(
		inputs['clients.update'].safeParse({
			recordId,
			isActive: true,
			profile: { notes: 'x' },
		}).success,
	).toBe(false);
	for (const id of [
		'clients.updateContacts',
		'clients.setPortalAccess',
		'clients.updateTags',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('a new client gets no message', async () => {
	serve({});
	const profile = {
		firstName: 'Ana',
		lastName: 'Lopez',
		emailAddress: 'ana@example.org',
	};
	await connect().clients.create({ isActive: true, profile });
	expect(body()).toEqual({
		isActive: true,
		profile,
		sendInvitation: false,
		sendNutriQ: false,
		sendNutriQv2: false,
		sendWellnessQuestionnaire: false,
	});
	for (const more of [
		{ sendInvitation: true },
		{ formIds: ['f1'] },
		{ tagActions: { actions: [] } },
	])
		expect(
			inputs['clients.create'].safeParse({ isActive: true, profile, ...more })
				.success,
		).toBe(false);
	expect(inputs['clients.create'].safeParse({ profile }).success).toBe(false);
});

test('measurements never overwrite the entry of a day', async () => {
	const add = () =>
		connect().bodyMeasurements.create({
			recordId,
			entryDate: '2026-12-01',
			heartRate: 64,
		});
	for (const [items, words] of [
		[[{ id: 'm1', entryDate: '2026-12-01' }], 'Use bodyMeasurements.update.'],
		// A filter that was ignored proves nothing.
		[[{ id: 'm1', entryDate: '2026-11-01' }], 'not clear if this day has one'],
	] as const) {
		serve({ count: 1, hasMore: false, items });
		await expect(add()).rejects.toThrow(words);
		expect(changes()).toEqual([]);
	}
	serve({});
	await expect(add()).rejects.toThrow('Nothing was changed.');
	expect(changes()).toEqual([]);
	serve({ count: 0, hasMore: false, items: [] });
	await add();
	expect(body()).toEqual({ entryDate: '2026-12-01', heartRate: 64 });
});

test('a change of measurements never deletes the entry', async () => {
	serve({
		id: 'm1',
		entryDate: '2026-12-01',
		heartRate: 64,
		dateCreated: '2026-12-01T08:00:00Z',
	});
	const change = (values: { heartRate: number | null }) =>
		connect().bodyMeasurements.update({ recordId, id: 'm1', ...values });
	await change({ heartRate: 66 });
	expect(body()).toEqual({ id: 'm1', entryDate: '2026-12-01', heartRate: 66 });
	mock.mockClear();
	await expect(change({ heartRate: null })).rejects.toThrow(
		'Use bodyMeasurements.delete',
	);
	await expect(
		connect().bodyMeasurements.update({ recordId, id: 'm2', heartRate: 66 }),
	).rejects.toThrow('another entry came back');
	expect(changes()).toEqual([]);
});

test('settings of a consultant start from what is saved', async () => {
	const profile = { firstName: 'Mia', lastName: 'Green' };
	serve({ id: 'p1', profile });
	// Every consultant has booking settings, so without them the answer was not whole.
	await expect(
		connect().consultants.updateBookingSettings({
			bookingSettings: { calendarSlotDuration: 30 },
		}),
	).rejects.toThrow('Nothing was changed.');
	expect(changes()).toEqual([]);
	await connect().consultants.updateWebAnalytics({
		asConsultantId: 'p2',
		webAnalyticsSettings: { facebookPixelId: '1' },
	});
	expect(calls().at(-2)?.url).toBe(
		`${HOST}/consultant/profile?as_consultant=p2`,
	);
	expect(body()).toEqual({
		asConsultantId: 'p2',
		webAnalyticsSettings: { facebookPixelId: '1' },
	});
	// Without the list of designations nobody knows what a save would clear. null is an empty list.
	mock.mockClear();
	await expect(
		connect().consultants.updateProfile({ bio: 'x' }),
	).rejects.toThrow('Nothing was changed.');
	expect(changes()).toEqual([]);
	serve({ id: 'p1', profile: { ...profile, professionalDesignations: null } });
	await connect().consultants.updateProfile({ bio: 'x' });
	expect(body()).toMatchObject({
		firstName: 'Mia',
		bio: 'x',
		professionalDesignations: [],
	});
});

test('a message to a client is always a choice', () => {
	const book = {
		clientRecordId: 'c1',
		serviceId: 's1',
		serviceType: 'phone',
		sessionDate: '2026-12-01T15:00:00Z',
	};
	const takes = (id: keyof typeof inputs, value: object) =>
		inputs[id].safeParse(value).success;
	expect(takes('sessions.book', book)).toBe(false);
	expect(takes('sessions.book', { ...book, notify: false })).toBe(true);
	expect(
		takes('sessions.book', {
			...book,
			notify: false,
			sessionDate: '2026-12-01T15:00:00',
		}),
	).toBe(false);
	expect(
		takes('sessions.book', { ...book, notify: false, serviceType: 'virtual' }),
	).toBe(false);
	expect(
		takes('sessions.book', {
			...book,
			notify: false,
			serviceType: 'virtual',
			telehealthSettings: { launchApplication: 'zoom' },
		}),
	).toBe(true);
	expect(
		takes('clientPackages.create', {
			clientRecordId: 'c1',
			packageId: 'p1',
			name: 'Six',
		}),
	).toBe(false);
	expect(
		takes('sessions.cancel', {
			sessionId: 's1',
			cancelRecurringAutomations: false,
		}),
	).toBe(false);
	// The client always hears of a cancelled package, so a choice would be a false promise.
	expect(
		takes('clientPackages.cancel', {
			instanceId: 'i1',
			cancelPendingBookings: true,
			cancelRecurringAutomations: true,
			notify: false,
		}),
	).toBe(false);
	for (const id of [
		'sessions.book',
		'sessions.reschedule',
		'sessions.cancel',
		'clientPackages.create',
		'clientPackages.cancel',
		'formRequests.send',
		'programs.enroll',
		'clients.createAndInvite',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('forms and programs name their clients in one way, and never everyone', () => {
	for (const [id, rest] of [
		['formRequests.send', { formIds: ['f1'] }],
		['programs.enroll', { courseId: 'p1' }],
	] as const) {
		const takes = (who: object) =>
			inputs[id].safeParse({ ...rest, ...who }).success;
		expect(takes({ clientRecordIds: ['c1'] })).toBe(true);
		expect(takes({ clientRecords: { tagIds: ['t1'] } })).toBe(true);
		for (const who of [
			{},
			{ clientRecordIds: [] },
			{ clientRecords: {} },
			{ clientRecords: { tagIds: [] } },
			{ clientRecordIds: ['c1'], clientRecords: { ids: ['c2'] } },
		])
			expect(takes(who)).toBe(false);
	}
	expect(
		inputs['programs.unenroll'].safeParse({ courseId: 'p1' }).success,
	).toBe(false);
	expect(
		inputs['bodyMeasurements.delete'].safeParse({ recordId }).success,
	).toBe(false);
});

test('forms that were sent with one failure are not a failed call', async () => {
	const send = () =>
		connect().formRequests.send({ clientRecordId: 'c1', formIds: ['f1'] });
	const partial = {
		errorCode: 'nta_api',
		externalFormErrorMessage: 'No account',
	};
	serve({}, () => Response.json(partial));
	await expect(send()).resolves.toEqual(partial);
	serve({}, () => new Response(null, { status: 202 }));
	await expect(send()).resolves.toBeNull();
	serve({}, () => Response.json({ message: 'Not sent' }));
	await expect(send()).rejects.toThrow('Check the outcome before retrying.');
});

test('reads a file from where it is kept, without the token', async () => {
	const place = 'https://files.example/a.pdf?signature=private';
	const get = () =>
		connect().labRequests.downloadAttachment({
			labRequestId: 'l1',
			itemId: 'i1',
		});
	const answer = (location: string | undefined) =>
		mock.mockImplementation(async (address) =>
			String(address).endsWith('/oauth2/token')
				? Response.json({ access_token: 'granted', expires_in: 3600 })
				: new Response(null, {
						status: 302,
						headers: location ? { Location: location } : {},
					}),
		);
	answer(place);
	const bytes = Buffer.from('Hello');
	fetched.mockResolvedValueOnce({
		bytes,
		filename: 'a.pdf',
		contentType: 'application/pdf',
		file: new File([bytes], 'a.pdf'),
	});
	await expect(get()).resolves.toMatchObject({
		byteLength: 5,
		contentType: 'application/pdf',
		filename: 'a.pdf',
	});
	expect(calls().at(-1)?.url).toBe(
		`${HOST}/consultant/labrequests/l1/attachments/i1?alt=media`,
	);
	// Corsair's own download: it takes the address alone, and only a public one.
	expect(fetched).toHaveBeenLastCalledWith(
		{ url: place },
		{ httpsOnly: true, maxBytes: expect.any(Number) },
	);
	// A refusal of the file server is no file, though the address gives it a name.
	const refusal = Buffer.from('{"success":false,"error":"not available"}');
	fetched.mockResolvedValueOnce({
		bytes: refusal,
		filename: 'a.pdf',
		contentType: 'application/json',
		file: new File([refusal], 'a.pdf'),
	});
	await expect(get()).rejects.toThrow('the answer reports an error');
	fetched.mockResolvedValueOnce({
		bytes: refusal,
		filename: 'a.pdf',
		contentType: 'Application/JSON',
		file: new File([refusal], 'a.pdf'),
	});
	await expect(get()).rejects.toThrow('the answer reports an error');
	fetched.mockRejectedValueOnce(new Error('private'));
	const failed = get();
	await expect(failed).rejects.toThrow(
		'could not be read from where it is kept',
	);
	await expect(failed).rejects.not.toThrow('private');
	const before = fetched.mock.calls.length;
	for (const location of [undefined, 'http://files.example/a.pdf', '/local']) {
		answer(location);
		await expect(get()).rejects.toThrow('without an address');
	}
	expect(fetched).toHaveBeenCalledTimes(before);
	// Nothing on the machine or its network is read.
	answer('https://127.0.0.1/a.pdf');
	await expect(get()).rejects.toThrow(
		'could not be read from where it is kept',
	);
});

test('never follows another redirect', async () => {
	serve([]);
	await connect().reference.listTimeZones({});
	expect(calls()[0]?.init?.redirect).toBe('error');
});

test('shows the signing secret once and never the path of an address', async () => {
	const hook = {
		id: 'w1',
		endpointUrl: 'https://bob:pw@crm.example/in/s3cr3t?k=1',
		events: ['invoice.paid'],
		plaintextSigningSecret: 'c2VjcmV0',
	};
	const { plaintextSigningSecret, ...plain } = {
		...hook,
		endpointUrl: 'https://crm.example/[set]',
	};
	serve(hook, () => Response.json(hook));
	const values = {
		endpointUrl: hook.endpointUrl,
		eventTypes: ['invoice.paid'],
		verificationToken: 'a-long-random-text',
	};
	await expect(connect().webhooks.create(values)).resolves.toEqual({
		...plain,
		plaintextSigningSecret,
	});
	await expect(
		connect().webhooks.get({ subscriptionId: 'w1' }),
	).resolves.toEqual(plain);
	serve({ count: 1, hasMore: false, items: [hook] });
	await expect(connect().webhooks.list({})).resolves.toMatchObject({
		items: [plain],
	});
	mock.mockClear();
	await expect(
		connect().webhooks.create({ ...values, endpointUrl: plain.endpointUrl }),
	).rejects.toThrow('Give the whole value');
	expect(mock).not.toHaveBeenCalled();
});

test('leaves out the offset Practice Better is about to remove', () => {
	for (const route of Object.values(routes))
		expect('query' in route ? route.query : []).not.toContain('skip');
});

test('an update reads what is there like any other reply, and takes ids as numbers', async () => {
	serve({ id: 7, entryDate: '2026-12-01', heartRate: 64 });
	await connect().bodyMeasurements.update({
		recordId: 'c1',
		id: 7,
		heartRate: 66,
	});
	expect(body()).toMatchObject({
		id: 7,
		entryDate: '2026-12-01',
		heartRate: 66,
	});
	mock.mockClear();
	serve({ id: [], notes: 'old' });
	await expect(
		connect().medicalHistory.update({ recordId: 'c1', notes: 'new' }),
	).rejects.toThrow('Nothing was changed.');
	serve({
		profile: {
			firstName: 'Mia',
			lastName: 'Green',
			availabilitySettings: {},
			bookingSettings: [],
		},
	});
	await expect(
		connect().consultants.updateBookingSettings({
			bookingSettings: { calendarSlotDuration: 15 },
		}),
	).rejects.toThrow('Nothing was changed.');
	expect(changes()).toHaveLength(0);
});

test('a medication never loses a value that a save cannot carry', async () => {
	const change = {
		recordId,
		object: 'clientmedication' as const,
		id: 'm1',
		productName: 'Metformin',
		frequency: 'daily',
		startDate: '2026-01-01T00:00:00Z',
		endDate: '2026-12-01T00:00:00Z',
	};
	const has = (list: object) =>
		serve(
			{ medicationProducts: [], supplementProducts: [], ...list },
			() => new Response(null),
		);
	for (const [list, words] of [
		[
			{
				medicationProducts: [
					{ id: 'm1', dosage: '500 mg', route: 'oral', form: null },
				],
			},
			'dosage, route',
		],
		[
			{
				supplementProducts: [
					{ id: 'm1', dose: 2, timeOfDay: {}, conditionsTreated: [] },
				],
			},
			'dose',
		],
		[{ medicationProducts: [{ id: 'm2' }] }, 'could not be read whole'],
	] as const) {
		mock.mockClear();
		has(list);
		const failed = connect().healthProducts.update(change);
		await expect(failed).rejects.toThrow(words);
		await expect(failed).rejects.toThrow('Nothing was changed.');
		expect(changes()).toEqual([]);
	}
	// Only the lists come back, without the id of a medical history.
	has({ supplementProducts: [{ id: 'm3', productName: 'Zinc' }] });
	await expect(
		connect().healthProducts.list({ recordId }),
	).resolves.toMatchObject({ supplementProducts: [{ id: 'm3' }] });
	serve({});
	await expect(connect().healthProducts.list({ recordId })).rejects.toThrow(
		'shape',
	);
	has({
		medicationProducts: [{ id: 'm1', dosage: 0, form: 'unknown', route: null }],
	});
	await connect().healthProducts.update(change);
	expect(changes()).toHaveLength(1);
});
