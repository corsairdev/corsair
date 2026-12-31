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
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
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
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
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
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	// fetch refuses what a mock takes, such as a GET with a body.
	for (const [sentTo, options] of spy.mock.calls)
		expect(() => new Request(sentTo, options)).not.toThrow();
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Token ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes arguments again that a framework has parsed already', () => {
	const all = [
		...examples.requests,
		...cases.map((c): [string, Json] => [c.id, c.args]),
	];
	for (const [id, args] of all) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(input.parse(args)).error?.issues]).toEqual([
			id,
			undefined,
		]);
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
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Clientify',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ detail: 'private', code: 'throttled' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('throttled');
	expect(error.message).not.toContain('private');
	expect(error.body).toEqual({ message: error.message });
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
it('names the fields that Clientify refuses at the top of its answer', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ email: ['private is no address'], detail: 'private' },
			{ status: 400 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: email.');
	expect(message).not.toContain('private');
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
it('takes any answer to a new quote status for done, unless it names an error', async () => {
	const some = cases.filter((c) => byId[c.id]!.anyAnswer);
	expect(some).toHaveLength(7);
	for (const c of some) {
		for (const body of [
			'',
			'{}',
			'{"status":"accepted"}',
			'{"status":"rejected"}',
			'{"status":"payed"}',
			'Estado cambiado.',
			'"Estado cambiado."',
			'"rejected"',
			'{"message":"rejected"}',
			'{"id":1}',
			'{"result":"ok"}',
			'{"state":"rejected"}',
		]) {
			mock().mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const body of [
			'{"error":"a private text"}',
			'{"detail":"private"}',
			'{"success":false}',
			'{"status":"failed"}',
			'{"message":"Not saved"}',
			'{"code":403,"message":"x"}',
			'{"data":{"message":"Not saved"}}',
			'Error: permission denied',
			'"Error: permission denied"',
			'"Not saved"',
			'"Request refused"',
			'{"message":"Request refused"}',
			'{"result":"error"}',
			'{"state":"failed"}',
			'{"outcome":"denied"}',
			'{"data":{"result":"error"}}',
			JSON.stringify({ id: c.args.budget_id, result: 'error' }),
			'<html>',
		]) {
			mock().mockResolvedValueOnce(new Response(body));
			expect((await refusal(c)).message).not.toContain('private');
		}
	}
});
it('names the reason that the inbox gives for a refusal', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error_code: 'TEMPLATE_REQUIRED', detail: 'private' },
			{ status: 400 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('(TEMPLATE_REQUIRED)');
	expect(message).not.toContain('private');
});
it('returns a failed status that somebody asked for', async () => {
	mock().mockResolvedValueOnce(Response.json({ status: 'failed' }));
	expect(
		await call('campaigns.get', { campaign_id: 1, fields: ['status'] }),
	).toEqual({ status: 'failed' });
	// An explicit refusal stays one, whatever was asked for.
	for (const [fields, body] of [
		[['success'], { success: false }],
		[['error', 'status'], { error: 'private', status: 'failed' }],
		[['errors'], { errors: ['private'] }],
	] as const) {
		mock().mockResolvedValueOnce(Response.json(body));
		await expect(
			call('campaigns.get', { campaign_id: 1, fields: [...fields] }),
		).rejects.toThrow('campaigns.get failed with 400');
	}
	// Nobody asked for these fields, so this is no campaign.
	for (const body of [
		{ status: 'error', message: 'private' },
		{ status: 'failed' },
		{ success: true, status: 'error' },
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		const refused = call('campaigns.get', { campaign_id: 1, fields: ['name'] });
		await expect(refused).rejects.toThrow('campaigns.get failed with 400');
	}
});
it('does not read the text of a note or a message for a refusal', async () => {
	const text = 'El cliente no quiere llamadas';
	const note = () =>
		call('conversations.addNote', {
			conversation_id: 1,
			body: { message: text },
		});
	const start = () =>
		call('conversations.start', {
			body: { channel_id: 12, contact_id: 5, message: text },
		});
	for (const run of [note, start]) {
		for (const body of [
			{ id: 77, message: text },
			{ id: 77, message: text + '\n' },
			{ data: { id: 77, message: text } },
		]) {
			mock().mockResolvedValueOnce(Response.json(body));
			expect(await run()).toEqual(body);
		}
		// Any other text is an answer of Clientify.
		for (const body of [
			{ id: 77, message: 'No enviado' },
			{ message: 'Not sent' },
			{ id: 77, message: text, error: 'private' },
		]) {
			mock().mockResolvedValueOnce(Response.json(body));
			await expect(run()).rejects.toThrow('Check the outcome before retrying');
		}
	}
});
it("reads Clientify's own example of a product, with its taxes and custom fields", async () => {
	const own = examples.replies.find(
		([id]) => id === 'products.get',
	)![1] as Json;
	expect(
		[own.taxes, own.custom_fields].every((x) => Array.isArray(x) && x.length),
	).toBe(true);
	for (const product of [
		own,
		{ ...own, taxes: [], custom_fields: [] },
		{ ...own, taxes: '', custom_fields: null },
	]) {
		mock().mockResolvedValueOnce(Response.json(product));
		expect(await call('products.get', { product_id: 8421 })).toEqual(product);
		const page = { count: 1, next: null, previous: null, results: [product] };
		mock().mockResolvedValueOnce(Response.json(page));
		expect(await call('products.list', { search: 'Portatil' })).toEqual(page);
	}
});
// The reference calls all of these text, because Clientify names no type for them.
it.each<[string, Json]>([
	[
		'contacts.get',
		{
			other_companies: [{ id: 5 }],
			address_city: null,
			local_time: { hour: 9 },
		},
	],
	['contacts.list', { other_companies: [], address_country: 34 }],
	['companies.list', { tags_color: [] }],
	[
		'deals.list',
		{
			budget: { id: 4 },
			contact_id: 5,
			company_id: null,
			contact_phone: ['+34600111222'],
		},
	],
	[
		'tasks.list',
		{
			related_contacts_data: [{ id: 5 }],
			guest_users_ids: [],
			recurring_days_of_week: [1, 3],
			related_deals_data: [{ id: 1 }],
		},
	],
	['quotes.list', { contact: 5, company: { id: 6 }, deal: null, amount: 1450 }],
	['orders.list', { contact_data: { id: 5 }, deal_data: {}, store: 3 }],
])('%s takes any kind of value for a computed field', async (id, computed) => {
	const c = cases.find((x) => x.id === id)!;
	const filled = (body: Value) => {
		const reply = structuredClone(body) as Json;
		const record = (
			Array.isArray(reply.results) ? reply.results[0] : reply
		) as Json;
		// Each of them is a field of the reply, or the test would show nothing.
		for (const name of Object.keys(computed))
			expect([name, name in record]).toEqual([name, true]);
		Object.assign(record, computed);
		return reply;
	};
	mock().mockResolvedValueOnce(Response.json(filled(c.response)));
	expect(await call(id, c.args)).toEqual(filled(c.result ?? c.response));
});
it('reads a history as a page or as a list, and nothing else', async () => {
	for (const c of cases.filter((x) => x.id.endsWith('.listHistory'))) {
		const entry = {
			id: 1,
			type: 'call',
			extra: { seconds: 40 },
			extra_datetime: null,
			comments: [{ text: 'a' }],
		};
		for (const body of [
			{ count: 1, results: [entry] },
			{ count: 0, results: [] },
			[entry],
			[],
		]) {
			mock().mockResolvedValueOnce(Response.json(body));
			expect(await call(c.id, c.args)).toEqual(body);
		}
		for (const body of ['', '{}', '{"count":3}', '"text"']) {
			mock().mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(c.id);
		}
	}
});
it('keeps the name of a stage out of the error when another one was saved', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			id: 1,
			pipeline_id: 3,
			pipeline_stage_desc: 'Acme_Renewal',
		}),
	);
	const moved = call('deals.move', {
		deal_id: 1,
		body: { pipeline_id: 3, pipeline_stage_desc: 'Acme_Lost' },
	});
	const { message }: Error = await moved.then(
		() => new Error('moved'),
		(error) => error,
	);
	expect(message).toContain(
		'in its reply pipeline_stage_desc is not what was asked for',
	);
	expect(message).not.toContain('Acme');
});
it('reads a quote that failed once as the quote, not as a failed request', async () => {
	const some = cases.filter(
		(c) =>
			c.id.startsWith('quotes.') && (byId[c.id]!.anyAnswer || byId[c.id]!.open),
	);
	expect(some).toHaveLength(8);
	for (const c of some) {
		const quote = {
			id: c.args.budget_id!,
			status: 'failed',
			message: 'Not before May',
		};
		mock().mockResolvedValueOnce(Response.json(quote));
		expect(await call(c.id, c.args)).toEqual(quote);
		mock().mockResolvedValueOnce(Response.json({ ...quote, id: 7 }));
		await expect(call(c.id, c.args)).rejects.toThrow(c.id);
	}
});
it('does not take the error of a change without a documented reply for done', async () => {
	const some = cases.filter(
		(c) => byId[c.id]!.open && byId[c.id]!.riskLevel !== 'read',
	);
	expect(some.length).toBeGreaterThan(0);
	for (const c of some) {
		mock().mockResolvedValueOnce(Response.json({ detail: 'Not allowed' }));
		expect((await refusal(c)).message).toContain(
			'Check the outcome before retrying',
		);
	}
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'users.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ detail: 'Api key not provided.' }, { status: 401 }),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const replies: [string, string][] = [
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Clientify accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('takes the answer to a missing key for a refused sign-in, and no other 404', async () => {
	const c = byRisk('read');
	for (const [answer, status] of [
		[{ detail: 'Api key not provided.' }, 401],
		[{ message: 'Api key not provided.' }, 401],
		[{ detail: 'Not found.' }, 404],
		[{ detail: 'Api key has no access to this.' }, 404],
	] as const) {
		mock().mockResolvedValueOnce(Response.json(answer, { status: 404 }));
		expect(await refusal(c)).toMatchObject({ status });
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
			[{ status: 'error', message: 'private' }, 400],
			[{ status: 'failed' }, 400],
			[{ success: true, status: 'failed' }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty, open, tells, anyAnswer } = byId[c.id]!;
		if (anyAnswer) continue;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"id":0}',
			'{"data":{}}',
			'{"data":{"id":0}}',
			'{"data":{"message":"Not saved"}}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty && (!open || tells)) words.push('{}');
		// Without the fields that prove it, nobody says that the change was accepted.
		if (tells && !empty) words.push('', 'null', 'true', '7', '"text"');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
			if (!body.startsWith('{')) expect(message).not.toContain('accepted');
		}
	}
});
// Puts a value on a path such as data.id. Every step on it is an object here.
function put(node: Value, path: string, value: Value) {
	const names = path.split('.');
	const last = names.pop()!;
	const parent = names.reduce(
		(item, name) => (item as Json)[name]!,
		node,
	) as Json;
	parent[last] = value;
}
it('says so when the reply shows something else than was asked for', async () => {
	let checked = 0;
	for (const c of cases) {
		const { repeats = {}, becomes = {}, fixed } = byId[c.id]!;
		// The body of these changes is an object.
		const asked: Json = { ...fixed, ...(c.args.body as Json | undefined) };
		const paths = [
			...Object.entries(repeats).flatMap(([name, path]) =>
				name
					.split('.')
					.reduce<Value | undefined>(
						(item, key) => (item as Json | undefined)?.[key],
						asked,
					) == null
					? []
					: [path],
			),
			...Object.keys(becomes),
		];
		for (const path of paths) {
			checked++;
			const body = structuredClone(c.response);
			put(body, path, 'other');
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			expect(message).toContain('in its reply ' + path + ' is ');
		}
	}
	expect(checked).toBeGreaterThan(0);
});

it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !byId[c.id]!.open && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'contacts.setStatus',
	'contacts.setConsent',
	'contacts.delete',
	'contacts.merge',
	'contacts.deleteEmail',
	'contacts.deletePhone',
	'contacts.deleteAddress',
	'contacts.deleteWebsite',
	'contacts.deleteCustomValue',
	'companies.delete',
	'companies.deleteEmail',
	'companies.deletePhone',
	'companies.deleteAddress',
	'companies.deleteWebsite',
	'companies.deleteCustomValue',
	'sectors.delete',
	'contactTags.delete',
	'companyTags.delete',
	'dealTags.delete',
	'dealSources.delete',
	'lossReasons.delete',
	'winReasons.delete',
	'deals.move',
	'deals.close',
	'deals.delete',
	'deals.deleteCustomValue',
	'deals.removeProduct',
	'pipelines.delete',
	'pipelines.deleteStage',
	'quotes.update',
	'quotes.delete',
	'quotes.accept',
	'quotes.reject',
	'quotes.markPaid',
	'quotes.publish',
	'quotes.cancel',
	'quotes.setPending',
	'quotes.setDraft',
	'quotes.send',
	'tasks.createWithGuests',
	'tasks.setGuests',
	'tasks.delete',
	'taskTypes.delete',
	'calls.delete',
	'products.delete',
	'orders.delete',
	'emailTemplates.update',
	'emailTemplates.delete',
	'channels.setForwarding',
	'conversations.start',
	'conversations.sendMessage',
	'conversations.close',
	'conversations.setBot',
	'conversations.launchAgent',
	'conversations.launchChatbot',
	'customFields.delete',
	'webhooks.set',
	'webhooks.clear',
	'webhooks.activate',
	'webhooks.deactivate',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['contacts.update', { contact_id: 1, body: { status: 'Client' } }, 'body'],
	[
		'webhooks.set',
		{ entity: 'contacts', body: { target: 'https://hooks.example.org/***' } },
		'body.target',
	],
	[
		'channels.setForwarding',
		{
			channel_id: 1,
			body: { external_webhook: 'https://hooks.example.org/***' },
		},
		'body.external_webhook',
	],
	[
		'tasks.create',
		{ body: { name: 'a', related_contacts: [] } },
		'body.related_contacts',
	],
	['contacts.update', { contact_id: 1, body: { unsubscribed: false } }, 'body'],
	['contacts.update', { contact_id: 1, body: { emails: [] } }, 'body'],
	['contacts.merge', { body: { contacts_id: [12, 12] } }, 'body.contacts_id'],
	['contacts.merge', { body: { contacts_id: [12] } }, 'body.contacts_id'],
	['deals.update', { deal_id: 1, body: { status: 3 } }, 'body'],
	['deals.update', { deal_id: 1, body: { pipeline_id: 3 } }, 'body'],
	['deals.update', { deal_id: 1, body: { pipeline_stage_desc: 'b' } }, 'body'],
	[
		'deals.move',
		{ deal_id: 1, body: { pipeline_id: 3 } },
		'body.pipeline_stage_desc',
	],
	[
		'deals.create',
		{ body: { name: 'a', amount: '1.00', pipeline_stage_desc: 'b' } },
		'body.pipeline_id',
	],
	['deals.create', { body: { name: 'a', amount: '1,00' } }, 'body.amount'],
	[
		'tasks.create',
		{ body: { name: 'a', guest_users: ['a@example.org'] } },
		'body',
	],
	[
		'tasks.createWithGuests',
		{ body: { name: 'a', guest_users: ['a@example.org'] } },
		'body.not_send_mail',
	],
	[
		'conversations.start',
		{ body: { channel_id: 1, contact_id: 2 } },
		'body.message',
	],
	[
		'conversations.start',
		{ body: { channel_id: 1, contact_id: 2, message: 'a', template_id: 3 } },
		'body.message',
	],
	[
		'conversations.sendMessage',
		{ conversation_id: 1, body: {} },
		'body.message',
	],
	[
		'conversations.addTags',
		{ conversation_id: 1, body: { tag_ids: [] } },
		'body.tag_ids',
	],
	[
		'channels.setForwarding',
		{ channel_id: 1, body: {} },
		'body.external_webhook',
	],
	[
		'channels.setForwarding',
		{ channel_id: 1, body: { external_webhook: 'http://example.org' } },
		'body.external_webhook',
	],
	[
		'webhooks.set',
		{ entity: 'orders', body: { target: 'https://example.org' } },
		'entity',
	],
	[
		'quotes.send',
		{ budget_id: 1, body: { to: 'a@example.org', subject: 'a', body: 'b' } },
		'body.owner',
	],
	['quotes.create', { body: { name: 'a', items: [] } }, 'body.items'],
	[
		'products.create',
		{ body: { name: 'a', price: '1.00', categories: ['1', '2'] } },
		'body.categories',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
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

// Sentences that name the change and deny it.
const no = [
	...[
		"wasn't deleted",
		'wasn’t deleted',
		"couldn't be updated",
		'could not be updated',
	],
	...[
		'nothing deleted',
		'request rejected: zero alerts deleted',
		'unsuccessfully created',
	],
];
it('reads a reply the reference does not show', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.open && !byId[c.id]!.tells && !c.before,
	)!;
	const good = [
		...[
			'',
			'{}',
			'true',
			'{"id":7}',
			'{"message":"Successfully updated"}',
			'{"detail":"Successfully updated"}',
			'{"id":9,"name":"Error"}',
		],
		...[
			'{"success":true}',
			'{"success":true,"data":null}',
			'{"data":{"id":7}}',
		],
	];
	for (const body of good) {
		mock().mockResolvedValueOnce(new Response(body));
		await expect(call(change.id, change.args)).resolves.toBeDefined();
	}
	for (const body of [
		...[
			'false',
			'0',
			'"Failed"',
			'["Failed"]',
			'["x"]',
			'[{}]',
			'[{"success":false,"id":1}]',
		],
		...[
			'{"status":"pending"}',
			'{"result":"error"}',
			'{"code":400,"message":"Saved"}',
			'{"id":7,"error":"private"}',
			'{"data":null}',
		],
		...no.map((message) => JSON.stringify({ message })),
		...no.map((message) => JSON.stringify({ data: { message } })),
		...no.map((message) => JSON.stringify([{ id: 7, message }])),
	]) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ message: 'Saved', status: 'error', success: true }),
	);
	await expect(call(change.id, change.args)).rejects.toThrow(change.id);
	// The record that was asked for has a status of its own, another one doesn't count.
	const own = cases.find(
		(c) =>
			byId[c.id]!.open &&
			!byId[c.id]!.tells &&
			!c.before &&
			byId[c.id]!.path.includes('{'),
	)!;
	const [, field] = /\{(\w+)\}/.exec(byId[own.id]!.path)!;
	const failed = {
		id: own.args[field!]!,
		status: 'FAILED',
		message: 'Not delivered',
	};
	for (const body of [failed, { data: failed }]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect(await call(own.id, own.args)).toEqual(body);
	}
	for (const body of [
		...[
			{ ...failed, id: 'x9' },
			{ ...failed, success: false },
			{ ...failed, error: 'private' },
		],
		...['result', 'state', 'outcome'].map((name) => ({
			...failed,
			[name]: 'rejected',
		})),
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		await expect(call(own.id, own.args)).rejects.toThrow(own.id);
	}
	mock().mockResolvedValueOnce(new Response('Successfully created'));
	expect(await call(change.id, change.args)).toEqual({
		message: 'Successfully created',
	});
	for (const body of [...no, '<p>Successfully created</p>']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			"but its reply couldn't be read",
		);
	}
});

it.each([
	[
		{ status: 'already_payed' },
		'This quote is paid already, and nothing was changed',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
});
// Puts a value where a path such as data.*.url points, and counts the places.
function place(node: object, [head, ...rest]: string[], value: string): number {
	let places = 0;
	for (const name of head === '*' ? Object.keys(node) : [head!]) {
		const child = Reflect.get(node, name);
		if (rest.length && child && typeof child === 'object')
			places += place(child, rest, value);
		else if (!rest.length && child !== undefined)
			places += Number(Reflect.set(node, name, value));
	}
	return places;
}
it('shows only the host of an address that can hold a key', async () => {
	const host = 'https://hooks.example.org';
	const hidden = [
		'/private',
		'/private/..',
		'/private/../',
		'/.',
		'?k=private',
		'/#private',
		' ',
	];
	const saved: [string, string][] = [
		[host, host],
		[host + '/', host],
		['https://user:private@hooks.example.org', host + '/***'],
		['private', '***'],
		...hidden.map((end): [string, string] => [host + end, host + '/***']),
	];
	let places = 0;
	for (const c of cases.filter((x) => byId[x.id]!.maskUrls))
		for (const [address, shown] of saved) {
			// Every reply here is an object or a list, or it would have no such path.
			const body = structuredClone(c.response) as object;
			const expected = structuredClone(c.result) as object;
			for (const path of byId[c.id]!.maskUrls!) {
				places += place(body, path.split('.'), address);
				place(expected, path.split('.'), shown);
			}
			answer(c, Response.json(body));
			expect(await call(c.id, c.args)).toEqual(expected);
		}
	expect(places).toBeGreaterThan(0);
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
