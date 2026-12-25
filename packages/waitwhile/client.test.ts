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

it('returns an export as text', async () => {
	mock.mockResolvedValueOnce(
		new Response('id,name\n1,Sam', { headers: { 'Content-Type': 'text/csv' } }),
	);
	expect(await api.visits.export({ locationId: id })).toBe('id,name\n1,Sam');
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
	['visits.copy', { targetLocationId: id, ids: [], suppressMessages: true }],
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
