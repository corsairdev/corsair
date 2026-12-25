import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { credential } from './test-credential';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(
	id: string,
	args: Json,
	ctx: object = { key: credential() },
): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk)!;
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = mock().mockResolvedValueOnce(
		byId[c.id]!.accept
			? new Response(String(c.response))
			: reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	// The mock takes anything. A real fetch refuses a GET with a body, for example.
	for (const [address, options] of spy.mock.calls)
		expect(() => new Request(address, options)).not.toThrow();
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(byId[c.id]!.accept ?? 'application/json');
	expect(headers.get('Content-Type')).toBe(
		c.body === undefined ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: credential(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const c = cases.find((x) => /\{/.test(byId[x.id]!.path))!;
	const field = /\{(\w+)\}/.exec(byId[c.id]!.path)![1]!;
	for (const bad of [
		'..',
		'a/b',
		'a\\b',
		'',
		'a?b',
		'a#b',
		'a b',
		'%2e%2e',
		'a%2Fb',
		'a%252Fb',
	])
		await expect(call(c.id, { ...c.args, [field]: bad })).rejects.toThrow(
			field,
		);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Guesty',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'RATE_LIMITED', message: 'private' } },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('RATE_LIMITED');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ message: 'Not Authorized' }, { status: 401 }),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Guesty accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'reservations.create',
	'reservations.updateStatus',
	'payments.refund',
	'calendar.update',
	'listings.update',
	'conversations.sendMessage',
	'tasks.createWithExpenses',
	'ownerDocuments.setSharing',
	'accountCustomFields.replaceAll',
	'descriptions.update',
	'rooms.updateBeds',
	'virtualTours.update',
	'photos.reorder',
	'photos.addByUrl',
	'tasks.update',
	'guests.update',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'calendar.update',
		{
			id: '1',
			body: { startDate: '2027-03-01', endDate: '2027-03-02', price: 0 },
		},
		'body.price',
	],
	[
		'calendar.update',
		{
			id: '1',
			body: { startDate: '2027-03-01', endDate: '2027-03-02', minNights: -1 },
		},
		'body.minNights',
	],
	[
		'calendar.update',
		{ id: '1', body: { startDate: '2027-03-01', endDate: '2027-03-02' } },
		'body',
	],
	[
		'calendar.update',
		{
			id: '1',
			body: {
				startDate: '2027-03-01',
				endDate: '2027-03-02',
				price: 90,
				isBasePrice: true,
			},
		},
		'body',
	],
	[
		'calendar.update',
		{
			id: '1',
			body: { startDate: '2027-03-01', endDate: '2027-02-01', price: 90 },
		},
		'body',
	],
	['calendar.updateMany', { body: [] }, 'body'],
	[
		'ratePlans.updateCalendar',
		{ ratePlanId: '1', listingId: '2', body: [] },
		'body',
	],
	[
		'rooms.updateBeds',
		{ spaceId: '1', body: { beds: { QUEEN_BED: 1 } } },
		'body.beds',
	],
	[
		'reservations.updateGuestCount',
		{
			reservationId: '1',
			body: { guestsCount: 3, numberOfGuests: { numberOfAdults: 3 } },
		},
		'body.numberOfGuests',
	],
	['virtualTours.update', { propertyId: '1', body: { url: '' } }, 'body.url'],
	['listings.updateDetails', { id: '1', body: { houseManual: 'Hi' } }, 'body'],
	[
		'accountCustomFields.replaceAll',
		{ id: '1', body: { customFields: [] } },
		'body.customFields',
	],
	[
		'ownerships.replaceForListing',
		{ listingId: '1', body: {} },
		'body.ownerships',
	],
	[
		'paymentMethods.create',
		{
			body: { guestId: '1', paymentProviderId: '2', confirmationCode: 'GY-1' },
		},
		'body._id',
	],
	[
		'payments.create',
		{
			body: {
				reservationId: '1',
				paymentMethodId: '2',
				amount: 5,
				isAuthorizationHold: true,
				isSecurityDeposit: true,
				releaseAuthorizationHold: { shouldTriggerAt: '2027-03-01T10:00:00Z' },
			},
		},
		'body.isSecurityDeposit',
	],
	[
		'conversations.sendMessage',
		{ conversationId: '1', body: { module: { type: 'sms' }, body: ' ' } },
		'body.body',
	],
	['payments.refund', { paymentId: '1', body: { amount: 0 } }, 'body.amount'],
	[
		'webhooks.create',
		{ body: { url: 'https://example.org/***', events: ['task.created'] } },
		'body.url',
	],
	['users.assignScope', { body: { userId: '1' } }, 'body.listingIds'],
	[
		'users.assignScope',
		{ body: { userId: '1', assignAll: true, listingIds: ['2'] } },
		'body.listingIds',
	],
	[
		'promotions.assignListings',
		{ promotionId: '1', body: { listings: [] } },
		'body.listings',
	],
	[
		'webhooks.create',
		{ body: { url: 'https://example.org/hook', events: [] } },
		'body.events',
	],
	['listings.updateDetails', { id: '1', body: { pms: {} } }, 'body'],
	['tasks.create', { body: { title: 'Clean', expenses: [] } }, 'body'],
	[
		'reservationComments.create',
		{ reservationId: '1', body: { body: 'Hi', mentions: ['1'] } },
		'body',
	],
	['vendors.update', { id: '1', body: { payoutMethod: {} } }, 'body'],
	[
		'owners.updateNotes',
		{ ownerId: '1', body: { email: 'sam@example.org' } },
		'body',
	],
	[
		'photos.updateCaption',
		{
			propertyId: '1',
			photoId: '2',
			body: { url: 'https://example.org/a.jpg' },
		},
		'body.caption',
	],
	[
		'calendar.get',
		{ id: '1', startDate: '2027-02-30', endDate: '2027-03-02' },
		'startDate',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes only the answer of a finished change where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	// Readable, but not the answer of a finished change.
	for (const body of ['false', '0', '"Failed"', '[]', '{"status":"error"}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ', but its reply was unexpected',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});
it('leaves the sign-ins of booking channels out of every reply', async () => {
	const integration = {
		_id: '1',
		platform: 'airbnb2',
		airbnb2: {
			credentials: { accessToken: 'private', refreshToken: 'private' },
			createdAt: '2026-01-15',
		},
		newIntegrationBackup: { credentials: { accessToken: 'private' } },
	};
	// The same names in the customer's own fields stay as they are.
	const customFields = [{ fieldId: '1', value: { credentials: 'mine' } }];
	const listing = { _id: '1', integrations: [integration], customFields };
	const spy = mock();
	for (const [id, args, body] of [
		['listings.get', { id: '1' }, listing],
		['listings.list', {}, { results: [listing] }],
		['listings.list', {}, [listing]],
		['integrations.get', { id: '1' }, integration],
		['integrations.list', {}, { results: [integration] }],
	] as const) {
		spy.mockResolvedValueOnce(Response.json(body));
		const text = JSON.stringify(await call(id, args));
		expect(text).toContain('2026-01-15');
		expect(text).not.toContain('private');
		if (id.startsWith('listings')) expect(text).toContain('mine');
	}
});
it('takes an empty account for what it is', async () => {
	const empty = { results: [], count: 0, limit: 25, skip: 0 };
	mock().mockImplementation(async () => Response.json(empty));
	expect(await call('listings.list', {})).toEqual(empty);
	expect(await call('integrations.list', {})).toEqual(empty);
});
it('sends conditions as JSON, and lists in the form each route reads', async () => {
	const spy = mock().mockImplementation(async () => Response.json([]));
	const sent = async (id: string, args: Json) => {
		await call(id, args).catch(() => undefined);
		return decodeURIComponent(String(spy.mock.calls.at(-1)![0])).split('?')[1];
	};
	expect(
		await sent('listings.list', {
			available: { checkIn: '2027-03-01', checkOut: '2027-03-08' },
		}),
	).toBe('available={"checkIn":"2027-03-01","checkOut":"2027-03-08"}');
	expect(await sent('reservations.get', { reservationIds: ['a', 'b'] })).toBe(
		'reservationIds[]=a&reservationIds[]=b',
	);
	expect(
		await sent('guestFolio.getOverview', {
			reservationIds: ['a', 'b'],
			fields: ['hostPayout', 'currency'],
		}),
	).toBe('reservationIds=a,b&fields=hostPayout,currency');
	expect(await sent('basicFees.list', { listingIds: ['a', 'b'] })).toBe(
		'listingIds=a&listingIds=b',
	);
	expect(
		await sent('reservations.search', {
			checkIn_gte: '2027-03-01',
			status: 'confirmed',
		}),
	).toContain('filter[checkIn][gte]=2027-03-01');
});
it('overwrites sub-units only in the operation that says so', async () => {
	const spy = mock().mockImplementation(async () => Response.json([]));
	const args = {
		propertyId: '1',
		body: { customFields: [{ fieldId: '2', value: 'x' }] },
	};
	await call('listingCustomFields.update', args).catch(() => undefined);
	await call('listingCustomFields.updateWithSubUnits', args).catch(
		() => undefined,
	);
	expect(spy.mock.calls.map(([url]) => String(url).split('?')[1])).toEqual([
		undefined,
		'updateSubUnits=true',
	]);
});
it('returns messages and templates exactly as they were written', async () => {
	const answer =
		'Your verification code is 123456: https://example.com/reset-password/{{token}}?token=abc';
	mock().mockResolvedValueOnce(
		Response.json({ _id: '1', question: 'Door?', answer, secret: 'mine' }),
	);
	expect(await call('savedReplies.get', { replyId: '1' })).toMatchObject({
		answer,
		secret: 'mine',
	});
});
it('reads the calendar the way the calendar guide shows it', async () => {
	const day = {
		date: '2027-03-01',
		listingId: '1',
		price: 120,
		status: 'available',
	};
	const reply = { status: 200, message: 'OK', data: { days: [day] } };
	mock().mockImplementation(async () => Response.json(reply));
	const dates = { startDate: '2027-03-01', endDate: '2027-03-02' };
	expect(await call('calendar.get', { id: '1', ...dates })).toEqual(reply);
	expect(
		await call('calendar.listForListings', { listingIds: '1', ...dates }),
	).toEqual(reply);
});
it('changes what Guesty lets you change on a custom field', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json([]));
	const customFields = [
		{ fieldId: '1', isPublic: true, isRequired: false, options: ['a', 'b'] },
	];
	await call('accountCustomFields.replaceAll', {
		id: '1',
		body: { customFields },
	}).catch(() => undefined);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		customFields,
	});
});
it('shows only the host of a saved address', async () => {
	const url = 'https://example.org/calendar/key-in-path.ics?s=token';
	mock()
		.mockResolvedValueOnce(Response.json([{ _id: '1', url, events: [] }]))
		.mockResolvedValueOnce(Response.json({ _id: '1', name: 'Airbnb', url }));
	expect(await call('webhooks.list', {})).toEqual([
		{ _id: '1', url: 'https://example.org/***', events: [] },
	]);
	expect(
		await call('importedCalendars.get', { importedCalendarId: '1' }),
	).toMatchObject({ url: 'https://example.org/***' });
});
it('leaves the key of a payment processor out of every reply', async () => {
	// The reply in Guesty's guide, shortened.
	const provider = {
		_id: '641bd04546d2a5002bd8c9d1',
		paymentProcessorKey: 'GUESTY_PAYMENTS',
		apiKey: 'private',
		paymentProviderId: '689e9c9232bad3f435482fb3',
	};
	const payload = {
		stripe_user_id: 'acct_1',
		access_token: 'private',
		refresh_token: 'private',
	};
	const pms = {
		paymentProcessing: { paymentProviders: { stripe: { payload } } },
	};
	const spy = mock();
	for (const [id, args, body] of [
		['paymentProviders.getForListing', { listingId: '1' }, provider],
		['paymentProviders.get', { providerId: '1' }, provider],
		['paymentProviders.getDefault', {}, { data: [provider] }],
		['paymentMethods.get', { paymentMethodId: '1' }, { _id: '1', payload }],
		['listings.get', { id: '1' }, { _id: '1', pms }],
	] as const) {
		spy.mockResolvedValueOnce(Response.json(body));
		const text = JSON.stringify(await call(id, args));
		expect(text).toMatch(/GUESTY_PAYMENTS|acct_1/);
		expect(text).not.toContain('private');
	}
});
it('says why a payment is refused', async () => {
	const pay = () => refusal(cases.find((c) => c.id === 'payments.charge')!);
	const spy = mock();
	const answer = (status: number, data: string) =>
		spy.mockResolvedValueOnce(
			Response.json({ error: { message: 'x', status, data } }, { status }),
		);
	answer(422, 'Payment is not chargeable');
	expect((await pay()).message).toContain('Payment is not chargeable.');
	answer(402, 'Card of Sam ending 4242 declined');
	const { message } = await pay();
	expect(message).toContain('The payment cannot proceed');
	expect(message).not.toMatch(/Sam|plan/);
});
it('recalculates a price only when asked to', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const sent = async (body: Json) => {
		await call('reservations.updateDates', { reservationId: '1', body }).catch(
			() => undefined,
		);
		return JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	};
	const times = { plannedArrival: '16:00' };
	expect(await sent(times)).toEqual({ ...times, applyRecalculation: false });
	expect(await sent({ ...times, applyRecalculation: true })).toEqual({
		...times,
		applyRecalculation: true,
	});
});
it('takes ok for an answer, with or without quotes', async () => {
	const change = cases.find((c) => c.id === 'calendar.update')!;
	for (const body of ['ok', '"ok"', 'OK\n']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['"ok', 'ok"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain("couldn't be read");
	}
});
it('takes a channel without a fee for what it is', async () => {
	mock().mockImplementation(async () => Response.json({}));
	const args = { listingId: '1', channel: 'airbnb2' };
	expect(await call('basicFees.getForChannel', args)).toEqual({});
	await expect(call('basicFees.get', { listingId: '1' })).rejects.toThrow(
		'Invalid or empty',
	);
});
it('asks for a page of messages', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ status: 200, data: { posts: [] } }),
	);
	await call('conversations.listPosts', {
		conversationId: '1',
		limit: 5,
	}).catch(() => undefined);
	expect(new URL(String(spy.mock.calls[0]![0])).searchParams.get('limit')).toBe(
		'5',
	);
});
