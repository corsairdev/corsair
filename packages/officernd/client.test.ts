import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { officernd } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** A new application each time, so no test sees the token of another. */
const connect = (orgSlug = 'my-space') =>
	createCorsair({
		plugins: [
			officernd({
				clientId: `client-${next++}`,
				clientSecret: 'private-secret',
				orgSlug,
				permissions: { mode: 'open' },
			}),
		],
	}).officernd.api;
const reply = (body: unknown, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const token = (value = 'granted') =>
	reply({ access_token: value, expires_in: 3599 });
const urls = () => mock.mock.calls.map(([address]) => String(address));
const bearer = (n: number) =>
	new Headers(mock.mock.calls[n]![1]?.headers).get('Authorization');

test('signs in once for each scope and shares the request', async () => {
	const api = connect('https://app.officernd.com/my-space/dashboard');
	token();
	reply({ _id: 'f1' });
	reply({ _id: 'f2' });
	await Promise.all([
		api.floors.get({ floorId: 'f1' }),
		api.floors.get({ floorId: 'f2' }),
	]);
	expect(urls().filter((url) => url.includes('identity'))).toHaveLength(1);
	expect(urls()[1]).toBe(
		'https://app.officernd.com/api/v2/organizations/my-space/floors/f1',
	);
	token();
	reply({ _id: 'm1' });
	await api.members.get({ memberId: 'm1' });
	const body = new URLSearchParams(String(mock.mock.calls[3]![1]?.body));
	expect(body.get('scope')).toBe('flex.community.members.read');
});

test('shares one new token after the old one ran out', async () => {
	const api = connect();
	reply({ access_token: 'old', expires_in: 1 });
	reply({ _id: 'f1' });
	await api.floors.get({ floorId: 'f1' });
	mock.mockClear();
	mock.mockImplementation(async (address) =>
		String(address).includes('identity')
			? Response.json({ access_token: 'new', expires_in: 3599 })
			: Response.json({ _id: 'f1' }),
	);
	await Promise.all([1, 2, 3].map(() => api.floors.get({ floorId: 'f1' })));
	expect(urls().filter((url) => url.includes('identity'))).toHaveLength(1);
	expect(urls()).toHaveLength(4);
});

test('keeps the wait of a refused sign-in', async () => {
	const api = connect();
	mock.mockResolvedValueOnce(
		new Response('{}', { status: 429, headers: { 'Retry-After': '120' } }),
	);
	await expect(api.floors.get({ floorId: 'f1' })).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

test('replaces a refused token once, for a change too', async () => {
	const api = connect();
	token('old');
	reply({}, 401);
	token('new');
	reply({ _id: 'c1' });
	await api.visitors.delete({ visitorId: 'v1' });
	expect([bearer(1), bearer(3)]).toEqual(['Bearer old', 'Bearer new']);
	reply({}, 401);
	token('newer');
	reply({}, 401);
	await expect(api.visitors.delete({ visitorId: 'v1' })).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(7);
});

test('tells wrong credentials from a missing scope, and says that nothing changed', async () => {
	for (const [status, body, mapped, words] of [
		[401, { error: 'invalid_client' }, 401, 'client secret was not accepted'],
		[400, { error: 'invalid_client' }, 401, 'client secret was not accepted'],
		[
			400,
			{ error: 'invalid_scope', error_description: 'private' },
			403,
			'lacks the scope flex.community.visitors.delete',
		],
		[503, 'private', 503, 'Nothing was changed'],
	] as const) {
		reply(body, status);
		const error = await connect()
			.visitors.delete({ visitorId: 'v1' })
			.catch((e: Error) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: mapped });
		expect(String(error)).toContain(words);
		expect(String(error)).not.toContain('private');
	}
	await expect(connect().visitors.delete({ visitorId: 'v1' })).rejects.toThrow(
		'did not answer. Nothing was changed',
	);
	reply({ access_token: '' });
	await expect(connect().visitors.delete({ visitorId: 'v1' })).rejects.toThrow(
		'gave no token',
	);
	// A failed sign-in is not kept.
	const api = connect();
	reply({ error: 'invalid_client' }, 401);
	await expect(api.organization.get({})).rejects.toThrow('not accepted');
	token();
	reply({ _id: 'o1' });
	await expect(api.organization.get({})).resolves.toBeDefined();
});

test('refuses a slug that is an address of someone else', async () => {
	await expect(
		connect('https://example.com/my-space').organization.get({}),
	).rejects.toThrow('organization slug is not valid');
	expect(mock).not.toHaveBeenCalled();
});

test('sends filters by the names OfficeRnD takes', async () => {
	token();
	reply({ results: [] });
	await connect().members.list({
		statusIn: ['active', 'lead'],
		createdAtFrom: '2027-01-01T00:00:00Z',
		createdAtBefore: '2027-02-01T00:00:00Z',
		properties: { floor: '3' },
		limit: 50,
		cursorNext: 'abc',
	});
	expect(Object.fromEntries(new URL(urls()[1]!).searchParams)).toEqual({
		'status[$in]': 'active,lead',
		'createdAt[$gte]': '2027-01-01T00:00:00Z',
		'createdAt[$lt]': '2027-02-01T00:00:00Z',
		'properties[floor]': '3',
		$limit: '50',
		$cursorNext: 'abc',
	});
});

test('shows a signing secret only when the webhook is made', async () => {
	const api = connect();
	const hook = {
		_id: 'w1',
		url: 'https://example.com/a?key=private',
		secret: 'private',
	};
	token();
	reply({ results: [hook] });
	expect(JSON.stringify(await api.webhooks.list({}))).not.toContain('private');
	token();
	reply(hook, 201);
	expect(
		await api.webhooks.create({ url: hook.url, eventTypes: ['fee.created'] }),
	).toMatchObject({ secret: 'private' });
	token();
	reply({ _id: 'i1', settings: { secret: 'private', isExternal: true } });
	expect(await api.integrations.get({ integrationId: 'i1' })).toEqual({
		_id: 'i1',
		settings: { isExternal: true },
	});
});

test('needs approval for money, bookings and messages', async () => {
	for (const id of [
		'bookings.create',
		'bookings.cancel',
		'checkout.execute',
		'memberships.create',
		'fees.create',
		'charges.create',
		'credits.create',
		'contracts.sign',
		'members.setBilling',
		'members.setPortalAccess',
		'posts.create',
		'events.create',
		'tickets.addComment',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	const api = connect();
	await expect(
		api.members.update({ memberId: 'a', isBillingPerson: true } as never),
	).rejects.toThrow('there is no field isBillingPerson');
	await expect(
		api.members.create({
			name: 'a',
			location: '603dfbc260f4054084125d36',
			startDate: '2027-06-01T00:00:00Z',
			isBillingPerson: true,
		} as never),
	).rejects.toThrow('there is no field isBillingPerson');
	expect(mock).not.toHaveBeenCalled();
});
