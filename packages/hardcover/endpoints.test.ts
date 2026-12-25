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

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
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
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe('application/json');
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' ? null : 'application/json',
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

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Hardcover',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'too_many_requests', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('too_many_requests');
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
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_token',
					error_description: 'Invalid or expired token',
				},
				{ status: 401 },
			),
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
		expect(message).toContain('Hardcover accepted ' + change.id);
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
	'lists.removeBook',
	'journal.update',
	'lists.update',
	'library.publishReview',
	'library.setPrivacy',
	'library.removeBook',
	'journal.setPrivacy',
	'lists.setPrivacy',
	'lists.addBookToShared',
	'lists.delete',
	'goals.update',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'reads.add',
		{ user_book_id: 1, body: { finished_at: null } },
		'body.finished_at',
	],
	[
		'reads.update',
		{ read_id: 1, body: { action_at: '2026-09-24T21:00' } },
		'body.action_at',
	],
	[
		'library.update',
		{ user_book_id: 1, body: { review_markdown: 'x' } },
		'body',
	],
	['library.update', { user_book_id: 1, body: {} }, 'body'],
	[
		'library.addBook',
		{ body: { book_id: 1, status_id: 1, privacy_setting_id: 1 } },
		'body',
	],
	['library.update', { user_book_id: 1, body: { rating: 4.3 } }, 'body.rating'],
	[
		'journal.add',
		{ body: { book_id: 1, event: 'note', entry: 'a', privacy_setting_id: 1 } },
		'body',
	],
	['lists.create', { body: { name: 'a', privacy_setting_id: 1 } }, 'body'],
	[
		'goals.create',
		{
			body: {
				description: '2027 reading goal',
				metric: 'book',
				goal: 24,
				start_date: '2027-01-01',
				end_date: '2027-12-31',
				conditions: {},
				privacy_setting_id: 1,
			},
		},
		'body',
	],
	['books.getMany', { book_ids: [] }, 'book_ids'],
	['library.removeBook', { user_book_id: 0 }, 'user_book_id'],
	[
		'reads.update',
		{ read_id: 1, body: { finished_at: '2026-02-30' } },
		'body.finished_at',
	],
	['editions.findByIsbn', { isbn: '978-0547928227' }, 'isbn'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it.each([
	[
		{ data: { x: { id: null, error: 'You must own this entry' } } },
		'This record belongs to someone else',
	],
	[{ errors: ['List not found'] }, 'There is no such record'],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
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
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
it('takes a GraphQL error for a refusal, and keeps its text out', async () => {
	const { id, args } = byRisk('write');
	const root = byId[id]!.at.split('.')[0]!;
	const replies: [Json, string][] = [
		[
			{
				errors: [
					{ message: 'private', extensions: { code: 'validation-failed' } },
				],
			},
			'(validation-failed)',
		],
		[{ data: { [root]: { id: null, error: 'private' } } }, 'failed with 400'],
		[
			{ data: { [root]: { id: null, errors: ['private'] } } },
			'failed with 400',
		],
		[
			{
				data: {
					[root]: { id: null, error: 'You must own this entry, private' },
				},
			},
			'This record belongs to someone else',
		],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(Response.json(body));
		const error: Error = await call(id, args).then(
			() => new Error('was not refused'),
			(e) => e,
		);
		expect(error.message).toContain(text);
		expect(error.message).not.toContain('private');
	}
});
it('names the scope a connection lacks', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{
				error: 'insufficient_scope',
				error_description: 'private',
				scope: 'write:lists',
			},
			{ status: 403 },
		),
	);
	expect((await refusal(byRisk('write'))).message).toContain(
		'(insufficient_scope). Missing scope: write:lists.',
	);
});
it('reads only the library of the person who signed in', () => {
	for (const [id, { graphql }] of Object.entries(byId))
		if (
			/user_books|lists|goals|reading_journals|notification/.test(graphql) &&
			graphql.startsWith('query')
		)
			expect([id, graphql.includes('{ me {')]).toEqual([id, true]);
});
// Hardcover's API rules allow the person's own data and facts about books. They rule out
// what other readers wrote or rated, and links to its images.
it('asks for no ratings, counts, tags or images of other readers', () => {
	const others =
		/cached_|image|ratings|reviews|users|likes|followers|trending|tagg|mood|results/;
	const catalog =
		/^(catalog|books|editions|authors|series|characters|publishers)\./;
	for (const [id, { graphql }] of Object.entries(byId)) {
		expect([id, others.exec(graphql)?.[0]]).toEqual([id, undefined]);
		if (catalog.test(id))
			expect([id, /rating|review/.test(graphql)]).toEqual([id, false]);
	}
	expect(JSON.stringify(cases)).not.toMatch(/assets\.hardcover|\.jpe?g/);
});
it('refuses a change that holds nothing but undefined', async () => {
	const spy = mock();
	// Only code can send undefined, JSON has no word for it.
	const body = { rating: undefined } as unknown as Json;
	await expect(
		call('library.update', { user_book_id: 1, body }),
	).rejects.toThrow('input at body.');
	expect(spy).not.toHaveBeenCalled();
});
it('sends no condition that was not asked for', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: { me: [{ user_books: [] }] } }),
	);
	expect(await call('library.list', {})).toEqual([]);
	await call('library.list', { min_rating: 4, owned: true });
	const sent = spy.mock.calls.map(
		([, init]) => JSON.parse(String(init?.body)).variables,
	);
	expect(sent).toEqual([
		{ where: {} },
		{ where: { rating: { _gte: 4 }, owned: { _eq: true } } },
	]);
});
