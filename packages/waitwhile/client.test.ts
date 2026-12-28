import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { waitwhile } from './index';

const { api } = createCorsair({
	plugins: [waitwhile({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).waitwhile;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const answer = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const last = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(address)),
		body: JSON.parse(String(init?.body)),
	};
};
const id = 'FejxZ0WWpXTjzIScVEq0';

// The live answer without a key on 25 December 2026.
it('reads a missing key as a refused sign-in', async () => {
	answer(
		{
			statusCode: 401,
			error: 'Unauthorized',
			message: 'Missing authentication',
			errorCode: 'missing_authentication',
		},
		401,
	);
	await expect(api.locations.list({ limit: 1 })).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('missing_authentication'),
	});
});

it('annotates a visit without a message, and asks everywhere else', async () => {
	answer({ id });
	await api.visits.annotate({ visitId: id, notes: 'Window' });
	expect(last().url.search).toBe('?suppressMessages=true');
	expect(last().body).toEqual({ notes: 'Window' });
	answer({ id });
	await api.visits.update({
		visitId: id,
		state: 'SERVING',
		suppressMessages: false,
	});
	expect(last().url.search).toBe('?suppressMessages=false');
	expect(last().body).toEqual({ state: 'SERVING' });
});

it('leaves out what works as a key, and never touches metadata', async () => {
	const visit = {
		id,
		name: 'Sam',
		publicId: 'Kk1Bui',
		messagingTokens: [{ type: 'FCM', token: 'private' }],
		liveActivityToken: { fcmToken: 'private' },
		metadata: { publicId: 'kept', secret: 'kept' },
	};
	const plain = {
		id,
		name: 'Sam',
		metadata: { publicId: 'kept', secret: 'kept' },
	};
	answer(visit);
	expect(await api.visits.get({ visitId: id })).toEqual(plain);
	answer({ results: [visit], endAt: id });
	expect(await api.visits.list({})).toEqual({ results: [plain], endAt: id });
	answer(visit);
	expect(await api.visits.getPublicId({ visitId: id })).toEqual({
		...plain,
		publicId: 'Kk1Bui',
	});
	answer({ id, userId: 'a', key: 'private' });
	expect(await api.apiKeys.get({ apiKeyId: id })).toEqual({ id, userId: 'a' });
	answer({ id, userId: 'a', key: 'shown once' });
	expect(await api.apiKeys.create({ userId: 'a' })).toHaveProperty(
		'key',
		'shown once',
	);
	answer({
		id,
		url: 'https://example.org/hook?key=private',
		secret: 'private',
		customHeaders: { a: 'private' },
		oAuth: { clientSecret: 'private' },
		eventTypes: ['visit.created'],
	});
	expect(await api.webhooks.get({ webhookId: id })).toEqual({
		id,
		url: 'https://example.org/[set]',
		eventTypes: ['visit.created'],
	});
	await expect(
		api.webhooks.update({ webhookId: id, url: 'https://example.org/[set]' }),
	).rejects.toThrow('stands for a value');
});

it('takes one visit or several as the answer to a change of several', async () => {
	const change = { visitIds: [id], suppressMessages: true };
	answer([{ id }]);
	expect(await api.visits.cancelMany(change)).toEqual([{ id }]);
	answer({ id });
	expect(await api.visits.cancelMany(change)).toEqual({ id });
});

it('takes no empty answer of several visits for a cancelled one', async () => {
	const change = { visitIds: [id], suppressMessages: true };
	for (const body of [[], [{}], {}]) {
		answer(body);
		await expect(api.visits.cancelMany(change)).rejects.toThrow(
			'Check the outcome',
		);
	}
});

it('reads a refusal in the form Waitwhile gives it, whatever the status', async () => {
	answer({ statusCode: 403, errorCode: 'access_blocked' });
	await expect(api.visits.delete({ visitId: id })).rejects.toThrow(
		'the answer reports an error access_blocked',
	);
	answer({ statusCode: 409, message: 'private' });
	await expect(api.visits.deleteMany({ body: [id] })).rejects.toThrow(
		'the answer reports an error.',
	);
	answer({ statusCode: 200, message: 'OK' });
	expect(await api.visits.delete({ visitId: id })).toEqual({
		statusCode: 200,
		message: 'OK',
	});
	mock.mockResolvedValueOnce(new Response(null));
	expect(await api.visits.delete({ visitId: id })).toBeNull();
	// A message that did not arrive says so beside its id.
	const failed = { id, state: 'FAILED', errorCode: 'unreachable' };
	answer(failed);
	expect(await api.messages.get({ messageId: id })).toEqual(failed);
});

it('takes ALL for the locations of a changed user', async () => {
	answer({ id, locationIds: 'ALL' });
	expect(await api.users.update({ userId: id, locationIds: 'ALL' })).toEqual({
		id,
		locationIds: 'ALL',
	});
});

const text = (body: string) =>
	mock.mockResolvedValueOnce(
		new Response(body, { headers: { 'Content-Type': 'text/csv' } }),
	);
it('returns an export as text, without guest pages and phone tokens', async () => {
	text('id,name\n1,Sam');
	expect(await api.visits.export({ locationId: id })).toBe('id,name\n1,Sam');
	text(
		'\uFEFFid,"Public ID",notes,liveActivityToken.fcmToken\r\n1,secret-page,"a, ""b""\nsecond line",secret-token\r\n2,,,\r\n',
	);
	expect(await api.visits.export({ locationId: id })).toBe(
		'id,notes\n1,"a, ""b""\nsecond line"\n2,',
	);
	text('id;publicId;name\n1;secret-page;Sam, Ann');
	expect(await api.visits.export({ locationId: id })).toBe(
		'id;name\n1;Sam, Ann',
	);
	text(
		JSON.stringify([
			{
				id,
				publicId: 'secret-page',
				metadata: { publicId: 'kept' },
				liveActivityToken: { fcmToken: 'secret-token' },
			},
		]),
	);
	expect(
		JSON.parse(
			String(await api.visits.export({ locationId: id, format: 'JSON' })),
		),
	).toEqual([{ id, metadata: { publicId: 'kept' } }]);
	// Rows that do not fit the head could show the id in another column.
	text('id,publicId,name\n1,a "b,secret-page,Sam');
	const error: Error = await api.visits.export({ locationId: id }).then(
		() => new Error('no failure'),
		(e) => e,
	);
	expect(error.message).toContain('Ask for format JSON');
	expect(error.message).not.toContain('secret');
});

it('says that an export is broken without quoting it', async () => {
	text('[{"email":"guest@example.org", name');
	const error: Error = await api.visits
		.export({ locationId: id, format: 'JSON' })
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(error.message).toBe(
		'Waitwhile visits.export: the export is broken JSON, so nothing of it is shown. Ask for it again.',
	);
	expect(error.cause).toBeUndefined();
});

it('hides the guest page in the bookings of a session too', async () => {
	const session = {
		seriesId: id,
		date: '2027-06-01T10:00:00Z',
		serviceId: id,
		numAvailableSpots: 3,
	};
	answer([{ ...session, bookings: [{ id, publicId: 'secret-page' }] }]);
	const reply = await api.sessions.listAvailability({
		locationId: id,
		fromDate: '2027-06-01T00:00',
		toDate: '2027-06-02T00:00',
	});
	expect(reply).toEqual([{ ...session, bookings: [{ id }] }]);
	const places: number | string | null | undefined =
		reply[0]?.numAvailableSpots;
	expect(places).toBe(3);
	answer([{ ...session, numAvailableSpots: { of: 3 } }]);
	await expect(
		api.sessions.listAvailability({
			locationId: id,
			fromDate: '2027-06-01T00:00',
			toDate: '2027-06-02T00:00',
		}),
	).rejects.toThrow('sessions.listAvailability');
});

// The message of the reference, as an event carries it.
const events: { type: string; data: Record<string, unknown> }[] = JSON.parse(
	readFileSync(join(__dirname, 'waitwhile-events.json'), 'utf8'),
);
const { data: sample } = events.find(({ type }) => type === 'message.created')!;
it.each(['messages.get', 'messages.list', 'messages.setRead'])(
	'%s shows no way into the page of a guest',
	async (name) => {
		expect(JSON.stringify(sample).split(/mmKbn1(?!nx)/)).toHaveLength(6);
		answer(
			name === 'messages.list' ? { results: [sample], endAt: id } : sample,
		);
		const reply = await (api as unknown as Loose).messages![
			name.split('.')[1]!
		]!(
			name === 'messages.list'
				? {}
				: {
						messageId: id,
						...(name === 'messages.setRead' && { isRead: true }),
					},
		);
		const message = 'results' in reply ? (reply.results as object[])[0] : reply;
		expect(JSON.stringify(reply)).not.toMatch(/mmKbn1(?!nx)|qrcode/);
		expect(message).toMatchObject({
			visitId: sample.visitId,
			recipient: 'guest@email.com',
			body: expect.stringContaining(
				'<a href="https://waitwhile.com/[set]">cancel yourself</a>',
			),
			substitutions: {
				businessName: 'My Waitlist',
				qrCodeImageLink: 'https://api.waitwhile.com/[set]',
			},
		});
		expect(message).not.toHaveProperty('substitutions.publicId');
	},
);
it('takes guest pages out of text messages, and phone tokens', async () => {
	const seen = async (message: object) => {
		answer({ id, ...message });
		return api.messages.get({ messageId: id });
	};
	expect(
		await seen({
			body: 'You are next. Cancel: waitwhile.com/l/shop/Kk1Bui or reply 1/2. Mail ann@example.org',
			recipient: '+1 (415) 555-0100',
		}),
	).toEqual({
		id,
		body: 'You are next. Cancel: waitwhile.com/[set] or reply 1/2. Mail ann@example.org',
		recipient: '+1 (415) 555-0100',
	});
	// A page can stand on a domain of the customer, and the id in the text alone.
	expect(
		await seen({
			body: 'Code Kk1Bui, see https://bob:pw@queue.example.org?v=Kk1Bui',
			substitutions: { publicId: 'Kk1Bui', nested: { code: 'Kk1Bui' } },
		}),
	).toEqual({
		id,
		body: 'Code [set], see https://queue.example.org/[set]',
		substitutions: { nested: { code: '[set]' } },
	});
	expect(
		await seen({ channel: 'APP', recipient: 'dXk3:APA91bPhoneToken' }),
	).toEqual({ id, channel: 'APP', recipient: '[set]' });
	expect(await seen({ recipient: null })).toEqual({ id, recipient: null });
});

it('hides the same values in the log of changes', async () => {
	const url = 'https://api.waitwhile.com/v2/visits/a';
	answer({
		results: [
			{
				id,
				url,
				entity: { id, type: 'WEBHOOK' },
				changes: [
					{ name: 'secret', op: 'update', new: 'private', old: null },
					{ name: 'publicId', op: 'add', new: 'Kk1Bui' },
					{
						name: 'url',
						op: 'update',
						new: 'https://example.org/hook/private',
						old: 'https://example.org',
					},
					{ name: 'state', op: 'update', new: 'SERVING', old: 'WAITING' },
				],
				info: [
					{ name: 'record', value: '{"publicId":"Kk1Bui"}' },
					{ name: 'record', value: String.raw`{\"key\":\"private\"}` },
				],
			},
		],
	});
	expect(await api.audits.list({})).toEqual({
		results: [
			{
				id,
				url,
				entity: { id, type: 'WEBHOOK' },
				changes: [
					{ name: 'secret', op: 'update', new: '[set]', old: null },
					{ name: 'publicId', op: 'add', new: '[set]' },
					{
						name: 'url',
						op: 'update',
						new: 'https://example.org/[set]',
						old: 'https://example.org',
					},
					{ name: 'state', op: 'update', new: 'SERVING', old: 'WAITING' },
				],
				info: [
					{ name: 'record', value: '[set]' },
					{ name: 'record', value: '[set]' },
				],
			},
		],
	});
});

it('reads a long value in the log of changes quickly', async () => {
	const reply = {
		results: [{ info: [{ value: `"${'token'.repeat(40_000)}` }] }],
	};
	answer(reply);
	const before = process.cpuUsage();
	expect(await api.audits.list({})).toEqual(reply);
	expect(process.cpuUsage(before).user).toBeLessThan(1_000_000);
});

// Each reply in the form its own page of the reference gives it.
it('reads notes, channels, languages and states as the reference types them', async () => {
	const note = { id, content: 'Prefers a window', createdByName: 'Ann' };
	for (const notes of [[], [note]]) {
		answer(notes);
		expect(await api.customerNotes.list({ customerId: 'c' })).toEqual(notes);
	}
	const setting = { type: 'WAITLIST-ALERT', channels: ['SMS', 'EMAIL'] };
	answer(setting);
	expect(
		await api.messageSettings.get({
			locationId: id,
			messageType: 'waitlist-alert',
		}),
	).toEqual(setting);
	const status = { id, publicLocales: ['en-US'] };
	answer(status);
	expect(await api.locationStatus.get({ locationId: id })).toEqual(status);
	answer(status);
	expect(await api.locationStatus.refresh({ locationId: id })).toEqual(status);
	answer({ id });
	await api.webhooks.create({
		url: 'https://example.org/hook',
		eventTypes: ['visit.created'],
		visitStates: ['WAITING'],
	});
	expect(last().body).toMatchObject({ visitStates: ['WAITING'] });
});

// The calls are wrong on purpose, so the typed inputs are left aside.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
it.each([
	['visits.create', { locationId: id, state: 'WAITING', name: 'Sam' }],
	['visits.create', { state: 'WAITING', suppressMessages: true }],
	[
		'visits.create',
		{
			locationId: id,
			state: 'BOOKED',
			date: '2027-06-01',
			suppressMessages: true,
		},
	],
	['visits.update', { visitId: id, state: 'SERVING' }],
	['visits.update', { visitId: id, suppressMessages: true }],
	['visits.annotate', { visitId: id, state: 'COMPLETE' }],
	['visits.annotate', { visitId: id, addTags: ['CANCELLED'] }],
	['visits.annotate', { visitId: id }],
	['visits.cancel', { visitId: id }],
	['visits.cancelMany', { visitIds: [], suppressMessages: true }],
	['visits.deleteMany', { body: [] }],
	['visits.expirePending', { visitIds: [] }],
	[
		'visits.create',
		{ locationId: id, state: 'BOOKED', suppressMessages: true },
	],
	[
		'visits.create',
		{
			locationId: id,
			state: 'BOOKED',
			date: '2027-02-30T10:00',
			suppressMessages: true,
		},
	],
	[
		'visits.cancel',
		{ visitId: id, suppressMessages: true, message: { short: 'Sorry' } },
	],
	[
		'visits.cancel',
		{ visitId: id, suppressMessages: true, resendMessages: true },
	],
	[
		'visits.cancelMany',
		{ visitIds: [id], suppressMessages: true, message: { short: 'Sorry' } },
	],
	[
		'visits.update',
		{
			visitId: id,
			state: 'SERVING',
			suppressMessages: true,
			resendMessages: true,
		},
	],
	[
		'visits.copy',
		{
			targetVisit: { locationId: id },
			ids: [],
			completeOriginalVisit: true,
			suppressMessages: true,
		},
	],
	[
		'visits.copy',
		{ targetVisit: { locationId: id }, ids: [id], suppressMessages: true },
	],
	[
		'visits.copy',
		{
			targetVisit: {},
			ids: [id],
			completeOriginalVisit: true,
			suppressMessages: true,
		},
	],
	[
		'visits.copy',
		{
			targetLocationId: id,
			targetVisit: { locationId: id },
			ids: [id],
			completeOriginalVisit: true,
			suppressMessages: true,
		},
	],
	['locations.resetData', { locationId: id }],
	['locations.resetData', { locationId: id, clearWaiting: false }],
	['locations.setOpen', { locationId: id, isForceOpen: true }],
	[
		'locations.setOpen',
		{ locationId: id, isForceOpen: true, isForceClosed: true },
	],
	['users.update', { userId: 'CX66OjfGV7aFJoAhDq7p', password: 'a' }],
	['users.delete', { userId: 'CX66OjfGV7aFJoAhDq7p', force: true }],
	['invites.create', { name: 'Ann', email: 'ann@example.org' }],
	[
		'webhooks.create',
		{ url: 'http://example.org', eventTypes: ['visit.created'] },
	],
	['webhooks.create', { url: 'https://example.org' }],
])('%s refuses %j', async (name, args) => {
	const [group, verb] = name.split('.');
	await expect(
		(api as unknown as Loose)[group!]![verb!]!(args),
	).rejects.toThrow('Invalid Waitwhile');
	expect(mock).not.toHaveBeenCalled();
});

it('deletes at most 200 visits in one call', async () => {
	const body = Array.from({ length: 201 }, (_, n) => `v${n}`);
	await expect(api.visits.deleteMany({ body })).rejects.toThrow(
		'Invalid Waitwhile',
	);
	expect(mock).not.toHaveBeenCalled();
});
