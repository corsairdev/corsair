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
const credential = (key: string) =>
	JSON.stringify({
		key,
		secret_key: 'mock-secret',
		api_host: 'api.leadsquared.com',
	});
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(
	id: string,
	args: Json,
	ctx: object = { key: credential(key) },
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
	expect(headers.get('x-LSQ-AccessKey')).toBe(key);
	expect(headers.get('x-LSQ-SecretKey')).toBe('mock-secret');
	expect(headers.get('Authorization')).toBeNull();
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
		const error = await call(c.id, c.args, { key: credential(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid LeadSquared',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				Status: 'Error',
				ExceptionType: 'MXApiCallQuotaExceededException',
				ExceptionMessage: 'private',
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('MXApiCallQuotaExceededException');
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
it('names the right host when the region is wrong', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{
				Status: 'Error',
				ExceptionType: 'MXInvalidAPIHostException',
				ExceptionMessage:
					'Invalid API host provided. Please use `<api-us11.leadsquared.com>` as API host instead of `<api-in21.leadsquared.com>`.',
			},
			{ status: 401 },
		),
	);
	const error = await refusal(byRisk('read'));
	expect(error.status).toBe(401);
	expect(error.message).toContain(
		'in the region United States (us11), so its API host is api-us11.leadsquared.com',
	);
});
it('passes on the type of an error, and never its message', async () => {
	// The answer in LeadSquared's page on errors.
	const body = {
		Status: 'Error',
		ExceptionType: 'MXMandatoryAttributeMissingException',
		ExceptionMessage: "'leadId' is mandatory for updating private",
	};
	const c = byRisk('destructive');
	for (const status of [500, 200]) {
		mock().mockResolvedValueOnce(Response.json(body, { status }));
		const { message, status: thrown } = await refusal(c);
		expect(message).toContain('MXMandatoryAttributeMissingException');
		expect(message).not.toContain('private');
		// Nothing was changed, so nobody is told to send it again.
		expect(thrown).toBe(400);
	}
	// A fault of LeadSquared itself says nothing about the outcome.
	const faults = [
		...['MXInternalException', 'MXDatabaseTimeoutException', undefined],
		...['NullReferenceException', 'WebException', 'System.Net.WebException'],
	];
	for (const type of faults)
		for (const status of [500, 200]) {
			mock().mockResolvedValueOnce(
				Response.json({ ...body, ExceptionType: type }, { status }),
			);
			const error = await refusal(c);
			expect([type, error.status]).toEqual([type, 500]);
			expect(error.message).toContain('Check the outcome before retrying');
		}
});
it('leaves automations alone unless somebody asks for them', async () => {
	const c = cases.find((x) => x.id === 'leads.updateSettings')!;
	for (const [start_automations, sent] of [
		[true, 'true'],
		[false, null],
	] as const) {
		const spy = mock().mockResolvedValueOnce(reply(c.response));
		await call(c.id, { ...c.args, start_automations });
		expect(
			new URL(String(spy.mock.calls.at(-1)![0])).searchParams.get(
				'postUpdatedLead',
			),
		).toBe(sent);
	}
	await expect(
		call(c.id, { ...c.args, start_automations: null }),
	).rejects.toThrow('start_automations');
});
it('leaves the choice of an address out when every address is meant', async () => {
	const c = cases.find((x) => x.id === 'emails.sendToLead')!;
	const { input } = endpointSchemas['emails.sendToLead'];
	for (const [RecipientEmailFields, sent] of [
		[null, undefined],
		['mx_Secondary_Email', 'mx_Secondary_Email'],
	] as const) {
		// Parsed once by a framework, and once more by the operation.
		const args = input.parse({
			body: { ...(c.args.body as Json), RecipientEmailFields },
		});
		const spy = mock().mockResolvedValueOnce(reply(c.response));
		await call(c.id, args as Json);
		expect(
			JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)).RecipientEmailFields,
		).toBe(sent);
	}
});
it('returns every row of a bulk change, also those that failed', async () => {
	const some: [string, (rows: Json[]) => Value, Json, Json][] = [
		[
			'leads.createMany',
			(rows) => rows,
			{ LeadId: 'l1', LeadCreated: true },
			{ LeadId: null, LeadCreated: false },
		],
		[
			'activities.createMany',
			(Response) => ({ Response }),
			{ ProspectActivityId: 'a1', ActivityCreated: true },
			{ ActivityCreated: false },
		],
		[
			'opportunities.updateMany',
			(Response) => ({ Response }),
			{ OpportunityUpdated: true },
			{ OpportunityUpdated: false },
		],
	];
	for (const [id, framed, good, bad] of some) {
		const c = cases.find((x) => x.id === id)!;
		for (const rows of [
			[good, bad],
			[bad, good],
			[bad, bad],
			[good, { Error: 'No email' }],
		]) {
			const body = framed(rows.map((row, i) => ({ RowNumber: i + 1, ...row })));
			mock().mockResolvedValueOnce(Response.json(body));
			expect(await call(id, c.args)).toEqual(body);
		}
		// No row, or one that says nothing, is no answer.
		for (const rows of [[], [{ RowNumber: 1 }]]) {
			mock().mockResolvedValueOnce(Response.json(framed(rows)));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
	}
});
it('says so when an opportunity was not saved', async () => {
	const c = cases.find((x) => x.id === 'opportunities.capture')!;
	const row = c.response as Json;
	const twin = {
		...row,
		CreatedOpportunityId: null,
		ConflictedOpportunityId: 'o1',
	};
	for (const Status of [0, 2]) {
		mock().mockResolvedValueOnce(Response.json({ ...twin, Status }));
		await expect(call(c.id, c.args)).resolves.toMatchObject({ Status });
	}
	mock().mockResolvedValueOnce(Response.json({ ...twin, Status: 1 }));
	const stopped = call(c.id, c.args);
	await expect(stopped).rejects.toThrow(
		'Status is 1 and not 0. Look at the opportunity o1 with opportunities.get,',
	);
	// With a status the approval would be given back, although the lead can be changed.
	await expect(stopped).rejects.not.toHaveProperty('status');
	mock().mockResolvedValueOnce(
		Response.json({
			...twin,
			Status: 1,
			CreatedOpportunityId: 'o2',
			ConflictedOpportunityId: false,
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Look at the opportunity o2 with',
	);
	mock().mockResolvedValueOnce(
		Response.json({
			...twin,
			Status: 1,
			ConflictedOpportunityId: 'a private text',
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Look at the opportunity of this lead with',
	);
	mock().mockResolvedValueOnce(
		Response.json({
			...twin,
			Status: 1,
			CreatedOpportunityId: 'o2',
			ConflictedOpportunityId: 'a private text',
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Look at the opportunity o2 with',
	);
	mock().mockResolvedValueOnce(
		Response.json({ ...twin, ConflictedOpportunityId: false }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(
		'in a way it does not document',
	);
});
it('names the type of a refused capture and keeps the approval used', async () => {
	const c = cases.find((x) => x.id === 'opportunities.capture')!;
	const twin = {
		...(c.response as Json),
		CreatedOpportunityId: null,
		ConflictedOpportunityId: 'o1',
	};
	// The refusal in the reference: a type, and no ID at all.
	const ExceptionType = 'MXDuplicateEntryException';
	mock().mockResolvedValueOnce(
		Response.json({
			...twin,
			Status: 1,
			ConflictedOpportunityId: null,
			ExceptionType,
			ExceptionMessage: 'private',
		}),
	);
	const refused = call(c.id, c.args);
	await expect(refused).rejects.toThrow(
		'opportunities.capture with an error (MXDuplicateEntryException). Check the outcome before retrying',
	);
	await expect(refused).rejects.not.toThrow('private');
	await expect(refused).rejects.not.toHaveProperty('status');
	mock().mockResolvedValueOnce(
		Response.json({ ...twin, Status: 1, ExceptionType }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Status is 1 and not 0 (MXDuplicateEntryException). Look at the opportunity o1 with',
	);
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
	const check = cases.find((c) => c.id === 'account.countDueTasks')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					Status: 'Error',
					ExceptionType: 'MXInvalidAccessDetailsException',
					ExceptionMessage: 'Invalid AccessKey or SecretKey provided',
					IsMXException: false,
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
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const replies: [string, string][] = [
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('LeadSquared accepted ' + change.id);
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
	'leads.capture',
	'leads.updateSettings',
	'leads.updateMany',
	'leads.merge',
	'leads.reset',
	'leads.delete',
	'leads.markInvalid',
	'leads.markValid',
	'leads.createField',
	'notes.delete',
	'lists.empty',
	'activities.delete',
	'activities.deleteMany',
	'opportunities.capture',
	'opportunities.update',
	'opportunities.updateMany',
	'opportunities.delete',
	'tasks.createWithReminder',
	'tasks.update',
	'tasks.delete',
	'tasks.cancelAppointments',
	'sales.create',
	'sales.update',
	'sales.cancel',
	'products.delete',
	'accounts.delete',
	'users.create',
	'users.activate',
	'users.deactivate',
	'users.notify',
	'emails.sendToLead',
	'emails.sendCampaign',
	'webhooks.create',
	'webhooks.update',
	'webhooks.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'leads.update',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			body: [{ Attribute: ' ProspectStage', Value: 'Customer' }],
		},
		'body.0.Attribute',
	],
	[
		'leads.updateSettings',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			body: [{ Attribute: 'ProspectStage', Value: 'Customer' }],
		},
		'start_automations',
	],
	[
		'emails.sendToLead',
		{
			body: {
				SenderType: 'UserEmailAddress',
				Sender: 'marketeer@example.com',
				RecipientType: 'LeadEmailAddress',
				Recipient: 'johnsmith@example.com',
				EmailType: 'Html',
				ContentHTML: 'Welcome John',
				ContentText: 'Welcome John',
				Subject: 'Example Subject',
				IncludeEmailFooter: true,
			},
		},
		'body.RecipientEmailFields',
	],
	[
		'emails.sendToLead',
		{
			body: {
				SenderType: 'UserEmailAddress',
				RecipientType: 'LeadEmailAddress',
				Recipient: 'johnsmith@example.com',
				EmailType: 'Html',
				ContentHTML: 'Welcome John',
				ContentText: 'Welcome John',
				Subject: 'Example Subject',
				IncludeEmailFooter: true,
				RecipientEmailFields: 'mx_Secondary_Email',
			},
		},
		'body.Sender',
	],
	[
		'emails.sendToLead',
		{
			body: {
				SenderType: 'UserEmailAddress',
				Sender: 'marketeer@example.com',
				RecipientType: 'LeadEmailAddress',
				Recipient: 'johnsmith@example.com',
				EmailType: 'Html',
				ContentHTML: 'Welcome John',
				ContentText: 'Welcome John',
				Subject: 'Example Subject',
				IncludeEmailFooter: true,
				RecipientEmailFields: 'mx_Secondary_Email',
				Schedule: '2017-10-13 10:00:00',
			},
		},
		'body.Schedule',
	],
	[
		'emails.sendCampaign',
		{
			body: {
				EmailLibraryName: 'Spring offer',
				SenderType: 'User',
				From_UserIdEmailAddress: 'marketeer@example.com',
				ListId: '42e2bc7f-7b96-11e9-ae3d-020714094d7e',
				Schedule: '2017-10-13 10:00:00',
				EmailCampaignName: 'Spring offer',
				IncludeEmailFooter: true,
			},
		},
		'body.Schedule',
	],
	[
		'webhooks.update',
		{
			body: {
				WebhookId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				Description: 'New leads',
				URL: 'https://hooks.example.org/***',
				Method: 'POST',
				ContentType: 'application/json',
				WebhookEvent: '3',
				NotifyOnFailure: true,
				CustomHeaders: [{ Key: 'x-api-key', Value: 'a long random text' }],
			},
		},
		'body.URL',
	],
	[
		'webhooks.update',
		{
			body: {
				WebhookId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				Description: 'New leads',
				URL: 'https://hooks.example.org/leadsquared',
				Method: 'POST',
				ContentType: 'application/json',
				WebhookEvent: '3',
				NotifyOnFailure: true,
			},
		},
		'body.CustomHeaders',
	],
	[
		'users.notify',
		{
			body: {
				EmailContent: { From: 'a@example.org', Subject: 'a', ContentHTML: 'b' },
				UserEmailAddresses: ['a@example.org'],
				Roles: ['Administrator'],
			},
		},
		'body.UserEmailAddresses',
	],
	[
		'opportunities.capture',
		{
			body: {
				LeadDetails: [{ Attribute: 'EmailAddress', Value: 'a@example.org' }],
				Opportunity: { OpportunityEventCode: 12000 },
			},
		},
		'body.LeadDetails',
	],
	[
		'leads.update',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			body: [{ Attribute: 'ProspectStage', Value: 'Customer' }],
		},
		'body.0.Attribute',
	],
	[
		'leads.update',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			body: [{ Attribute: 'DoNotEmail', Value: '0' }],
		},
		'body.0.Attribute',
	],
	[
		'leads.update',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			body: [{ Attribute: 'LeadType', Value: 'OT_1' }],
		},
		'body.0.Attribute',
	],
	[
		'leads.updateSettings',
		{
			lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			start_automations: false,
			body: [{ Attribute: 'mx_City', Value: 'Chennai' }],
		},
		'body.0.Attribute',
	],
	[
		'leads.update',
		{ lead_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e', body: [] },
		'body',
	],
	[
		'leads.reset',
		{
			body: {
				ProspectId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				FromDate: '2027-01-01 00:00:00',
				ToDate: '2027-01-02 00:00:00',
			},
		},
		'body.TaskTypeList',
	],
	[
		'leads.listModified',
		{
			body: {
				Parameter: {
					FromDate: '2027-01-02 00:00:00',
					ToDate: '2027-01-01 00:00:00',
				},
			},
		},
		'body.Parameter',
	],
	[
		'leads.listModified',
		{
			body: {
				Parameter: {
					FromDate: '2027-02-30 00:00:00',
					ToDate: '2027-03-01 00:00:00',
				},
			},
		},
		'body.Parameter.FromDate',
	],
	[
		'accounts.delete',
		{ account_id: '5492ac10-3fc9-4114-8d07-04a5e8917b3e' },
		'with_leads',
	],
	[
		'tasks.create',
		{
			body: {
				Name: 'a',
				RelatedEntity: 1,
				DueDate: '2027-01-04 10:00:00',
				TaskType: { Name: 'a' },
			},
		},
		'body.RelatedEntityId',
	],
	[
		'tasks.create',
		{
			body: {
				Name: 'a',
				RelatedEntity: 0,
				DueDate: '2027-01-04 10:00:00',
				TaskType: { Name: 'a' },
				NotifyBy: '1100',
			},
		},
		'body',
	],
	[
		'tasks.update',
		{
			body: {
				UserTaskId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				Name: 'a',
				RelatedEntity: 1,
				DueDate: '2027-01-04 10:00:00',
				RelatedEntityId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			},
		},
		'body.NotifyBy',
	],
	[
		'tasks.listAppointments',
		{
			body: {
				FromDate: '2027-01-01',
				ToDate: '2027-06-01',
				Users: ['5492ac10-3fc9-4114-8d07-04a5e8917b3e'],
			},
		},
		'body.ToDate',
	],
	[
		'activities.deleteMany',
		{
			body: {
				ProspectId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				ActivityEventList: [],
				FromDate: '2027-01-01 00:00:00',
				ToDate: '2027-01-02 00:00:00',
			},
		},
		'body.ActivityEventList',
	],
	[
		'users.create',
		{
			body: {
				FirstName: 'a',
				EmailAddress: 'a@example.org',
				Role: 'Sales_User',
				Password: 'x',
			},
		},
		'body',
	],
	[
		'users.notify',
		{
			body: {
				EmailContent: { From: 'a@example.org', Subject: 'a', ContentHTML: 'b' },
				UserEmailAddresses: [],
				Roles: [],
			},
		},
		'body.UserEmailAddresses',
	],
	[
		'accounts.create',
		{
			body: {
				CompanyType: { CompanyTypeName: 'a' },
				CompanyProperties: [{ Attribute: 'Phone', Value: '1' }],
			},
		},
		'body.CompanyProperties',
	],
	[
		'emails.sendToLead',
		{
			body: {
				SenderType: 'UserEmailAddress',
				Sender: 'marketeer@example.com',
				RecipientType: 'LeadEmailAddress',
				Recipient: 'johnsmith@example.com',
				EmailType: 'Template',
				ContentHTML: 'Welcome John',
				ContentText: 'Welcome John',
				Subject: 'Example Subject',
				IncludeEmailFooter: true,
				RecipientEmailFields: 'mx_Secondary_Email',
			},
		},
		'body.EmailType',
	],
	[
		'emails.sendToLead',
		{
			body: {
				SenderType: 'UserEmailAddress',
				Sender: 'marketeer@example.com',
				RecipientType: 'LeadEmailAddress',
				Recipient: 'johnsmith@example.com',
				EmailType: 'Html',
				ContentHTML: 'Welcome John',
				ContentText: 'Welcome John',
				Subject: 'Example Subject',
				RecipientEmailFields: 'mx_Secondary_Email',
			},
		},
		'body.IncludeEmailFooter',
	],
	[
		'webhooks.create',
		{
			body: {
				Description: 'New leads',
				URL: 'http://example.org',
				Method: 'POST',
				ContentType: 'application/json',
				WebhookEvent: '3',
				NotifyOnFailure: true,
				CustomHeaders: [{ Key: 'x-api-key', Value: 'a long random text' }],
			},
		},
		'body.URL',
	],
	[
		'notes.update',
		{
			body: {
				RelatedProspectId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
				ProspectNoteId: '5492ac10-3fc9-4114-8d07-04a5e8917b3e',
			},
		},
		'body.Note',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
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
