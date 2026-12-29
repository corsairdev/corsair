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
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		byId[c.id]!.form ? null : 'application/json',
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
		'Invalid BoldTrail (kvCORE)',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', code: 'too_many_requests' },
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
	const check = cases.find((c) => c.id === 'contacts.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ errors: ['Authentication Failed'] }, { status: 401 }),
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
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('BoldTrail (kvCORE) accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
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
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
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
	'contacts.createLead',
	'contacts.updateSettings',
	'contacts.delete',
	'contacts.recordListingView',
	'contacts.addTags',
	'contacts.removeTags',
	'contacts.sendEmail',
	'contacts.sendText',
	'contacts.askQuestion',
	'contacts.requestShowing',
	'calls.log',
	'calls.update',
	'searchAlerts.create',
	'searchAlerts.update',
	'searchAlerts.delete',
	'searchAlerts.send',
	'listings.create',
	'listings.update',
	'listings.delete',
	'offices.create',
	'offices.update',
	'offices.delete',
	'offices.addUser',
	'offices.updateUser',
	'offices.removeUser',
	'teams.create',
	'teams.update',
	'teams.delete',
	'teams.addUser',
	'teams.removeUser',
	'users.create',
	'users.update',
	'users.delete',
	'users.scheduleDeletion',
	'users.setVacation',
	'users.setSender',
	'testimonials.create',
	'testimonials.update',
	'testimonials.delete',
	'transactions.delete',
	'transactions.removeUser',
	'transactions.removeContact',
	'superAccount.transferContact',
	'superAccount.archiveContacts',
	'superAccount.deleteContacts',
	'superAccount.refreshCampaigns',
	'superAccount.refreshTemplates',
	'superAccount.syncScheduledEmail',
	'superAccount.syncScheduledEmailToUsers',
	'superAccount.deleteSyncedEmail',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'calls.logUnanswered',
		{ contact_id: 1, body: { result: 3 } },
		'body.result',
	],
	[
		'calls.logUnanswered',
		{ contact_id: 1, body: { result: 1, direction: 'inbound' } },
		'body',
	],
	[
		'teams.create',
		{ body: { name: 'a', visibility: 1, show_user_on_site: 1 } },
		'body',
	],
	[
		'teams.addUser',
		{ team_id: 1, body: { user_id: 1, is_admin: 0, is_primary: 1 } },
		'body',
	],
	[
		'users.update',
		{ user_id: 1, body: { email: 'a@example.org', primary_office_id: 1 } },
		'body',
	],
	[
		'contacts.createLead',
		{
			body: {
				first_name: 'a',
				last_name: 'b',
				email: 'a@example.org',
				email_optin: 1,
				skip_new_notification: true,
			},
		},
		'body.text_on',
	],
	['contacts.update', { contact_id: 1, body: { text_on: 1 } }, 'body'],
	['contacts.update', { contact_id: 1, body: {} }, 'body'],
	['contacts.removeTags', { contact_id: 1, body: [] }, 'body'],
	['contacts.addTags', { contact_id: 1, body: { tags: [] } }, 'body.tags'],
	[
		'searchAlerts.create',
		{ contact_id: 1, body: { number: 1, active: 1, types: ['Condos'] } },
		'body.areas',
	],
	['searchAlerts.delete', { contact_id: 1, number: 3 }, 'number'],
	['users.delete', { user_id: 1, body: {} }, 'body.assign_to_agent_id'],
	['users.delete', { user_id: 1 }, 'body'],
	[
		'users.delete',
		{ user_id: 1, body: { assign_to_agent_id: 1, assign_to_entity_id: 2 } },
		'body.assign_to_agent_id',
	],
	['users.updateProfile', { user_id: 1, body: { company_admin: 1 } }, 'body'],
	[
		'users.updateDetails',
		{ user_id: 1, body: { vanity_email: 'a@example.org' } },
		'body',
	],
	[
		'users.scheduleDeletion',
		{ body: { user_ids: [], delete_date: '2027-01-01' } },
		'body.user_ids',
	],
	[
		'users.scheduleDeletion',
		{ body: { user_ids: ['1'], delete_date: '2027-02-30' } },
		'body.delete_date',
	],
	[
		'teams.update',
		{ team_id: 1, body: { name: 'a', visibility: 1 } },
		'body.status',
	],
	['offices.update', { office_id: 1, body: { name: 'a' } }, 'body.visibility'],
	['listings.create', { body: { address: 'a' } }, 'body.status'],
	[
		'superAccount.refreshCampaigns',
		{ body: { account_id: 1 } },
		'body.campaign_ids',
	],
	[
		'superAccount.refreshCampaigns',
		{ body: { campaign_ids: [1] } },
		'body.account_id',
	],
	[
		'superAccount.refreshTemplates',
		{ body: { account_id: [] } },
		'body.account_id',
	],
	[
		'superAccount.deleteContacts',
		{ body: { account_id: 1, contact_ids: [0] } },
		'body.contact_ids.0',
	],
	[
		'testimonials.create',
		{
			body: {
				who: 'a',
				when: '2027-01-01',
				source: 'b',
				status: 1,
				testimonial: 'c',
				rating: 5,
			},
		},
		'body.website_id',
	],
	[
		'calls.update',
		{ contact_id: 1, action_id: 1, body: { notes: 'a' } },
		'body.date',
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
it('takes a record for done whatever its own status says, except a plain failure', async () => {
	const change = cases.find((c) => c.id === 'transactions.create')!;
	for (const record of [
		{ id: 7, status: 'Offer rejected' },
		{ id: 7, status: 'Declined' },
		{ id: 7, status: 'Not started' },
		{ id: 7, status: 'Not completed' },
		{ id: 7, status: 'Not sent' },
		{ id: 7, status: 'Not to be sent' },
		{ id: 7, status: 'Has been changed' },
		{ id: 7, status: 'Agent changed' },
		{ transaction_id: 7, status: 'No offers' },
		{ data: { id: 7, status: 'Rejected' } },
	]) {
		mock().mockResolvedValueOnce(Response.json(record));
		expect(await call(change.id, change.args)).toEqual(record);
	}
	for (const refused of [
		{ id: 7, status: 'error' },
		{ id: 7, status: 'Failed' },
		{ id: 7, status: 'denied' },
		{ id: 7, status: 'refused' },
		{ id: 7, status: 'not deleted' },
		{ id: 7, status: 'Not removed' },
		{ id: 7, status: "wasn't saved" },
		{ id: 7, status: 'Listing wasn’t updated' },
		{ id: 7, status: 'not created' },
		{ id: 7, status: 'Not added' },
		{ contact_id: 7, status: "hasn't changed" },
		{ id: 7, status: 'could not be deleted' },
		{ id: 7, status: "couldn't be saved" },
		{ id: 7, status: 'Listing has not been updated' },
		{ id: 7, status: 'hasn’t been removed' },
		{ id: 7, status: 'Closed', message: 'Not saved' },
		{ id: 0, status: 'Not saved' },
		{ reason: 'private', status: 'rejected' },
	]) {
		mock().mockResolvedValueOnce(Response.json(refused));
		expect((await refusal(change)).message).toContain(
			'Check the outcome before retrying',
		);
	}
});
it('takes only the documented yes for done', async () => {
	const some = cases.filter(
		(c) => byId[c.id]!.open && byId[c.id]!.tells && !c.before,
	);
	expect(some.length).toBeGreaterThan(0);
	for (const c of some) {
		const yes = [c.response].flat()[0] as Json;
		mock().mockResolvedValueOnce(
			Response.json({ message: 'Saved', status: 'error', success: true }),
		);
		await expect(call(c.id, c.args)).rejects.toThrow(c.id);
		for (const body of [
			'',
			'[]',
			...no,
			...no.map((message) => JSON.stringify({ ...yes, message })),
		]) {
			mock().mockResolvedValueOnce(new Response(body));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
	}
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
