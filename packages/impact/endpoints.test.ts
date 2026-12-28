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
const account = (side: string) =>
	JSON.stringify({
		token: 'secret',
		sid: 'IRexample1',
		type: side === 'any' ? 'brand' : side,
	});
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

// A file comes back as text or base64, with its type and size.
function file(value: Value) {
	const { text, contentBase64, contentType } = value as Record<string, string>;
	return new Response(text ?? Buffer.from(contentBase64!, 'base64'), {
		headers: { 'Content-Type': contentType! },
	});
}
// Files in a form are compared by their names.
const plain = (form: FormData) =>
	Object.fromEntries(
		[...form].map(([name, value]) => [
			name,
			typeof value === 'string' ? value : value.name,
		]),
	);
const byId: Record<string, Route> = routes;
function call(
	id: string,
	args: Json,
	ctx: object = { key: account(byId[id]!.side) },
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
		byId[c.id]!.binary
			? file(c.response)
			: reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(
		'Basic ' + Buffer.from('IRexample1:secret').toString('base64'),
	);
	expect(headers.get('IR-Version')).toBe(
		{ brand: '14', any: '14', partner: '16', agency: '3' }[byId[c.id]!.side],
	);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || init?.body instanceof FormData
			? null
			: byId[c.id]!.urlencoded
				? 'application/x-www-form-urlencoded'
				: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? plain(init.body)
			: byId[c.id]!.urlencoded
				? Object.fromEntries(new URLSearchParams(String(init?.body)))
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
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const error = await call(c.id, { ...c.args, AliceSmith: 1 }).catch((e) => e);
	expect(error.message).toContain('Invalid impact.com ' + c.id);
	expect(error.message).toContain('a field that this does not know');
	expect(error.message).not.toContain('AliceSmith');
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ Status: 'ERROR', code: 'limit_reached', Message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('limit_reached');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe(
		'impact.com ' + c.id + ' failed with 429. ' + message,
	);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('takes a missing scope for a permission and does not send the change again', async () => {
	const c = byRisk('destructive');
	const spy = mock().mockResolvedValueOnce(
		Response.json({ error: 'insufficient_scope' }, { status: 401 }),
	);
	const refresh = jest.fn(async () => 'fresh');
	const error = await call(c.id, c.args, {
		key: account(byId[c.id]!.side),
		_refreshAuth: refresh,
	}).catch((e) => e);
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).not.toContain('Reconnect');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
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
	const check = cases.find((c) => c.id === 'jobs.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ status: 401, title: 'Unauthorized' }, { status: 401 }),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) =>
			byId[c.id]!.riskLevel !== 'read' &&
			!byId[c.id]!.empty &&
			!byId[c.id]!.says &&
			!c.before,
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
		expect(message).toContain('impact.com accepted ' + change.id);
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
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('does not take an empty download for a file', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.binary)) {
		mock().mockResolvedValueOnce(new Response(''));
		await expect(call(c.id, c.args)).rejects.toThrow('unreadable reply');
	}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		words.push('"FAILED"', '{"approved":false}', '{"error_message":"private"}');
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]', '{"id":0}');
		// The same inside the frame that the documented reply comes in.
		// What stands under errors is a refusal of its own kind.
		for (const [frame, inside] of Object.entries(c.response ?? {}))
			if (frame !== 'errors' && inside && typeof inside === 'object')
				for (const word of [
					...(mayBeEmpty ? [] : [{}]),
					...['Failed', { message: 'Not saved' }, { status: 'rejected' }],
				])
					words.push(JSON.stringify({ [frame]: word }));
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			// Some refusals have a sentence of their own.
			const { fails } = byId[c.id]!;
			if (!fails || !message.includes(fails.say))
				expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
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
	'brandAccount.update',
	'brandPrograms.unsubscribeContact',
	'brandPartners.create',
	'brandGroups.update',
	'brandGroups.delete',
	'brandContracts.accept',
	'brandContracts.decline',
	'brandContacts.delete',
	'brandNotes.delete',
	'brandActions.update',
	'brandActions.reverse',
	'brandConversions.submit',
	'brandAds.create',
	'brandAds.update',
	'brandDeals.create',
	'brandDeals.update',
	'brandDeals.delete',
	'brandPromoCodes.create',
	'brandPromoCodes.expire',
	'brandCodeRequests.approve',
	'brandCodeRequests.reject',
	'brandCatalogs.upload',
	'brandCatalogs.setPull',
	'brandCatalogItems.create',
	'brandCatalogItems.update',
	'brandCatalogItems.updateMany',
	'brandCatalogItems.delete',
	'brandExceptionLists.update',
	'brandExceptionLists.addItem',
	'brandExceptionLists.deleteItem',
	'brandExceptionLists.deleteAllItems',
	'brandExceptionLists.replaceItems',
	'brandGeneralLists.update',
	'brandGeneralLists.addItem',
	'brandGeneralLists.deleteItem',
	'brandGeneralLists.deleteAllItems',
	'brandGeneralLists.replaceItems',
	'brandCodeLists.update',
	'brandCodeLists.addItem',
	'brandCodeLists.deleteItem',
	'brandCodeLists.deleteAllItems',
	'brandSurveys.create',
	'brandSurveys.update',
	'brandSurveys.delete',
	'brandSurveys.setCover',
	'brandCustomFields.delete',
	'partnerConversions.submit',
	'partnerPayouts.setSchedule',
	'agencyAccount.update',
	'agencyCompliance.submit',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'brandActions.list',
		{ CampaignId: 1, StartDate: '2027-01-04T00:00:00Z' },
		'EndDate',
	],
	['brandActions.list', { CampaignId: 1, PageSize: 100 }, 'PageSize'],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Amount: 0 } },
		'body.Reason',
	],
	[
		'brandActions.update',
		{ body: { OrderId: '1', Reason: 'ORDER_UPDATE', Amount: 1 } },
		'body.ActionId',
	],
	[
		'brandActions.update',
		{
			body: {
				ActionId: '1',
				Reason: 'ORDER_UPDATE',
				Amount: 1,
				ItemSubTotalDelta: 1,
			},
		},
		'body.Amount',
	],
	[
		'brandActions.reverse',
		{ body: { DispositionCode: 'REJECTED' } },
		'body.ActionId',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Amount: 1, Reason: '' } },
		'body.Reason',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Amount: 1, Reason: 'RESET' } },
		'body.Reason',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Amount: 1, Reason: 'reset' } },
		'body.Reason',
	],
	[
		'brandActions.update',
		{
			body: { ActionId: '1', Reason: 'ORDER_UPDATE', DispositionCode: 'RESET' },
		},
		'body.DispositionCode',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Reason: 'ORDER_UPDATE', Amount: -50 } },
		'body.Amount',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Reason: 'ORDER_UPDATE', Sku: 'a', Quantity: -3 } },
		'body.Quantity',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Reason: 'ORDER_UPDATE', Quantity: 3 } },
		'body.Sku',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Reason: 'ORDER_UPDATE', ItemSubTotalDelta: -3 } },
		'body.Sku',
	],
	[
		'brandActions.update',
		{ body: { ActionId: '1', Reason: 'ORDER_UPDATE' } },
		'body.Amount',
	],
	[
		'brandConversions.submit',
		{
			body: {
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				CustomerId: 'c',
				CreatorCampaignId: 5,
			},
		},
		'body.MediaPartnerId',
	],
	[
		'brandCodeRequests.approve',
		{ RequestId: 1, body: { PromoCode: 'SUMMER', CreditPolicy: 'WINNER' } },
		'body.MatchMode',
	],
	[
		'brandCodeRequests.approve',
		{
			RequestId: 1,
			body: { PromoCode: '.+', CreditPolicy: 'WINNER', MatchMode: 'RE' },
		},
		'body.PromoCode',
	],
	[
		'partnerConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				ActionTrackerId: 1,
				MediaPartnerId: 1,
				ConversionType: 'card',
			},
		},
		'body.ConversionType',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
			},
		},
		'body.EventTypeId',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				Amount: 5,
			},
		},
		'body.CurrencyCode',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				CurrencyCode: 'USD',
				Amount: 5,
				Items: [{ Sku: 'a' }],
			},
		},
		'body.Amount',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				CurrencyCode: 'USD',
				Items: [{ Sku: 'a', Price: 1, SubTotal: 1 }],
			},
		},
		'body.Items.0.SubTotal',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				CustomerEmail: 'sam@example.org',
			},
		},
		'body.CustomerEmail',
	],
	[
		'brandConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
				Custom: { Text51: 'a' },
			},
		},
		'body.Custom',
	],
	[
		'brandConversions.submit',
		{
			body: {
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				EventTypeId: 1,
			},
		},
		'body.ClickId',
	],
	['brandCatalogs.upload', { CatalogId: 1, body: {} }, 'body.data'],
	[
		'brandCatalogItems.updateMany',
		{ CatalogId: 1, body: [{ Name: 'a' }] },
		'body',
	],
	['brandCodeRequests.approve', { RequestId: 1, body: {} }, 'body.PromoCode'],
	[
		'brandNotes.update',
		{ CampaignId: 1, NoteId: 1, body: { AttachmentsRemove: '1' } },
		'body',
	],
	['brandDeals.update', { DealId: 1, body: {} }, 'body'],
	[
		'partnerConversions.submit',
		{
			body: {
				ClickId: 'c1',
				CampaignId: 1,
				EventDate: '2027-01-04T12:00:00Z',
				OrderId: '1',
				ActionTrackerId: 1,
				MediaPartnerId: 1,
				Amount: -5,
			},
		},
		'body.Amount',
	],
	[
		'partnerPayouts.setSchedule',
		{ body: { PaymentSchedulingType: 'FIXED_DAY', PaymentThreshold: 50 } },
		'body.PaymentSchedulingType',
	],
	[
		'partnerPayouts.setSchedule',
		{
			body: { PaymentSchedulingType: 'BALANCE_THRESHOLD', PaymentThreshold: 5 },
		},
		'body.PaymentThreshold',
	],
	['partnerTrackingLinks.create', { ProgramId: 1, CustomPath: 'a' }, 'Type'],
	['brandClicks.export', { ProgramId: 1 }, 'Date'],
	[
		'brandCatalogs.upload',
		{
			CatalogId: '<catalog ID>',
			body: { data: '<https link to a file with all products>' },
		},
		'CatalogId',
	],
	[
		'brandExceptionLists.replaceItems',
		{
			ExceptionListId: '<list ID>',
			body: { File: '<https link to a file with all items>' },
		},
		'ExceptionListId',
	],
	[
		'brandGeneralLists.replaceItems',
		{
			ListId: '<list ID>',
			body: { File: '<https link to a file with all items>' },
		},
		'ListId',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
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
it('never shows what signs in as a brand or at an FTP server', async () => {
	const brand = {
		Id: '1',
		Name: 'Acme',
		RestAccountURL:
			'https://SIDX:private@api.impactradius.com/Advertisers/SIDX',
	};
	const catalog = {
		Id: '2',
		Name: 'Cups',
		FTPLocations: ['ftp://user:private@ftp.example.org/a.xml'],
	};
	mock()
		.mockResolvedValueOnce(Response.json([brand]))
		.mockResolvedValueOnce(Response.json(brand))
		.mockResolvedValueOnce(Response.json({ Catalogs: [catalog] }))
		.mockResolvedValueOnce(Response.json(catalog));
	const seen = [
		await call('agencyBrands.list', {}),
		await call('agencyBrands.get', { AdvertiserId: 1 }),
		await call('partnerCatalogs.list', {}),
		await call('partnerCatalogs.get', { Id: 2 }),
	];
	expect(seen[1]).toEqual({ Id: '1', Name: 'Acme' });
	expect(seen[3]).toEqual({ Id: '2', Name: 'Cups' });
	expect(JSON.stringify(seen)).not.toMatch(/private|SIDX|user/);
});
it('does not try again when the limit of the day is used up', async () => {
	for (const [id, retries] of [
		['reports.export', 0],
		['brandClicks.export', 0],
		['partnerClicks.export', 0],
		['reports.run', 3],
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		for (const headers of [{}, { 'Retry-After': '5' }]) {
			mock().mockResolvedValueOnce(
				Response.json(
					{},
					{ status: 429, headers: headers as Record<string, string> },
				),
			);
			const error = await refusal(c);
			expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
				maxRetries: retries,
			});
			expect(error.message.includes('daily limit')).toBe(!retries);
		}
	}
});
it('keeps the contents of a large export', async () => {
	mock().mockResolvedValueOnce(
		new Response(Buffer.alloc(2_000_000, 7), {
			headers: { 'Content-Type': 'application/zip' },
		}),
	);
	const file = (await call('jobs.download', { JobId: '1' })) as Json;
	expect(Buffer.from(String(file.contentBase64), 'base64')).toEqual(
		Buffer.alloc(2_000_000, 7),
	);
});
it('names the fields of a refused conversion', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ field: 'EventTypeId', message: 'private' }] },
			{ status: 400 },
		),
	);
	const { message } = await refusal(
		cases.find((c) => c.id === 'brandConversions.submit')!,
	);
	expect(message).toContain('Fields: EventTypeId.');
	expect(message).not.toContain('private');
});
it('takes the status ERROR beside an ID for a refusal, but for a job', async () => {
	for (const id of [
		'brandSurveys.create',
		'brandSurveys.update',
		'brandCatalogs.setPull',
	]) {
		mock().mockResolvedValueOnce(
			Response.json({ Status: 'ERROR', Id: '7', Message: 'private' }),
		);
		const { message } = await refusal(cases.find((c) => c.id === id)!);
		expect(message).toContain(id + ' failed with 400');
	}
});
it('reads 2,000 actions a page unless told otherwise', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ Actions: [] }),
	);
	await call('brandActions.list', { CampaignId: 1 });
	await call('brandActions.list', { CampaignId: 1, PageSize: 5000 });
	expect(
		spy.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('PageSize'),
		),
	).toEqual(['2000', '5000']);
});
it('sends an ad without a file as a plain form', async () => {
	const ad = {
		Name: 'Summer',
		CampaignId: '1017',
		AdType: 'TEXT_LINK',
		Language: 'ENGLISH',
		LinkText: 'Cups',
	};
	const spy = mock().mockImplementation(async () =>
		Response.json({ Status: 'OK', Uri: '/Advertisers/x/Ads/1' }),
	);
	await call('brandAds.create', {
		body: { ...ad, TargetMediaPartners: ['1', '2'] },
	});
	const sent = spy.mock.calls[0]![1]!;
	expect(new Headers(sent.headers).get('Content-Type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(
		new URLSearchParams(String(sent.body)).get('TargetMediaPartners'),
	).toBe('1,2');
	await call('brandAds.create', {
		body: {
			...ad,
			AdType: 'BANNER',
			BannerCreativeFile: { base64: 'aGVsbG8=', filename: 'a.png' },
		},
	});
	expect(spy.mock.calls[1]![1]!.body).toBeInstanceOf(FormData);
	await expect(
		call('brandAds.create', { body: { ...ad, TargetMediaPartners: [] } }),
	).rejects.toThrow('body.TargetMediaPartners');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('takes a code pattern only when it is narrow', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ Status: 'OK', Uri: '/Advertisers/x/PromoCodes/1' }),
	);
	const code = (Code: string, Type = 'RE') =>
		call('brandPromoCodes.create', {
			body: {
				AssignedPartnerId: 1,
				CampaignId: 1,
				CreditPolicy: 'ALWAYS',
				Code,
				Type,
			},
		});
	for (const wide of [
		'.*',
		'',
		'[A-Z]+',
		'\\d+',
		'\\d{6}',
		'[A-Z]{1,20}',
		'SUMMER|',
		'SUMMER|[A-Z]{6}',
		'SUMMER(',
		'SUMMER[Z-A]',
		'SUMMER[0-9]{9,1}',
		'^.',
		'SU',
		'SUMMER.*',
		'SUMMER' + '0'.repeat(200),
	])
		await expect(code(wide)).rejects.toThrow('body.Code');
	expect(spy).not.toHaveBeenCalled();
	// Run as a pattern, this one takes minutes.
	const started = Date.now();
	await expect(code('^(?:.?){60}Y$')).rejects.toThrow('body.Code');
	expect(Date.now() - started).toBeLessThan(1000);
	for (const fine of ['SUMMER[0-9]{2}', '^SPRING\\d{1,3}$', 'SUMMER|WINTER-24'])
		await code(fine);
	await code('.*', 'LI');
	expect(spy).toHaveBeenCalledTimes(4);
});
it('names the fields in the error shape of impact.com, also inside a 200', async () => {
	const body = {
		Status: 'ERROR',
		Message: 'private',
		Errors: [{ Field: 'AccountId', Message: 'private' }],
	};
	const c = cases.find((x) => x.id === 'brandDeals.create')!;
	for (const status of [200, 400]) {
		mock().mockResolvedValueOnce(Response.json(body, { status }));
		const error = await refusal(c);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain('Fields: AccountId.');
		expect(error.message).not.toContain('private');
	}
});
it('works for a brand through the account of its agency', async () => {
	const agency = { key: account('agency') };
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ Campaigns: [] }))
		.mockResolvedValueOnce(Response.json({ Jobs: [] }))
		.mockResolvedValueOnce(Response.json([]));
	await call('brandPrograms.list', { BrandId: 2747168 }, agency);
	await call('jobs.list', { BrandId: 2747168 }, agency);
	await call('jobs.list', {}, agency);
	const base = 'https://api.impact.com/Agencies/IRexample1';
	expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
		base + '/Advertisers/2747168/Campaigns',
		base + '/Advertisers/2747168/Jobs',
		base + '/Jobs',
	]);
	expect(
		spy.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('IR-Version'),
		),
	).toEqual([null, null, '3']);
});
it('says which kind of account a call needs', async () => {
	const spy = mock();
	const tries: [string, Json, string, string][] = [
		['brandPrograms.list', {}, 'agency', 'needs BrandId'],
		['brandPrograms.list', {}, 'partner', 'works for a brand account'],
		['partnerPrograms.list', {}, 'brand', 'works for a partner account'],
		['agencyBrands.list', {}, 'brand', 'works for a agency account'],
		['brandPrograms.list', { BrandId: 1 }, 'brand', 'only for an agency'],
	];
	for (const [id, args, type, text] of tries)
		await expect(call(id, args, { key: account(type) })).rejects.toThrow(text);
	expect(spy).not.toHaveBeenCalled();
});
it('numbers order lines and sends own fields under their names', async () => {
	const c = cases.find((x) => x.id === 'brandConversions.submit')!;
	expect(c.body).toMatchObject({
		ItemSku1: 'CUP-01',
		ItemQuantity1: '2',
		ItemSubTotal1: '39.98',
		ItemSku2: 'CUP-02',
		ItemPrice2: '9.5',
		Text1: 'spring',
	});
	const spy = mock().mockResolvedValueOnce(reply(c.response));
	await call(c.id, c.args);
	const sent = String(spy.mock.calls[0]![1]?.body);
	expect(sent).toContain('ItemSku2=CUP-02');
	expect(sent).not.toMatch(/Items|Custom/);
});
it('shows the end of tax IDs and bank accounts only', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({
				BankAccountNumber: 'DE89370400440532013000',
				BeneficiaryTaxPayerId: '12345',
				PaymentDay: '15',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ CompanyName: 'Acme', EinSsnForeignTaxId: '12-3456789' }),
		);
	expect(await call('partnerPayouts.getSettings', {})).toEqual({
		BankAccountNumber: '***3000',
		BeneficiaryTaxPayerId: '***',
		PaymentDay: '15',
	});
	expect(await call('brandAccount.get', {})).toEqual({
		CompanyName: 'Acme',
		EinSsnForeignTaxId: '***6789',
	});
	const spy = mock();
	for (const [id, field] of [
		['brandAccount.update', 'EinSsnForeignTaxId'],
		['partnerPayouts.setSchedule', 'BankAccountNumber'],
	] as const)
		await expect(
			call(id, {
				body: {
					PaymentSchedulingType: 'FIXED_DAY',
					PaymentDay: 1,
					[field]: '1',
				},
			}),
		).rejects.toThrow('input at body');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('does not take a job that still runs for its file', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ Id: '1', Status: 'RUNNING' }, { status: 202 }),
	);
	await expect(call('jobs.download', { JobId: '1' })).rejects.toThrow(
		'Call jobs.get until it is COMPLETED',
	);
	mock().mockResolvedValueOnce(
		new Response('a,b', {
			headers: {
				'Content-Type': 'application/octet-stream',
				'Content-Disposition': 'attachment; filename="clicks.csv"',
			},
		}),
	);
	expect(await call('jobs.download', { JobId: '1' })).toMatchObject({
		text: 'a,b',
		filename: 'clicks.csv',
	});
});
it('shows a job that failed, and why', async () => {
	const failed = {
		Id: '3f9a1c2e',
		Status: 'ERROR',
		StatusMessage: 'The report has too many rows',
		Replayable: true,
	};
	mock()
		.mockResolvedValueOnce(Response.json(failed))
		.mockResolvedValueOnce(
			Response.json({ Status: 'ERROR', Message: 'private' }),
		);
	expect(await call('jobs.get', { JobId: '3f9a1c2e' })).toEqual(failed);
	await expect(call('jobs.get', { JobId: '3f9a1c2e' })).rejects.toThrow(
		'jobs.get failed with 400',
	);
});
it('shortens every kind of tax number', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			CompanyName: 'Acme',
			IndirectTaxNumber: 'GB123456789',
			IndirectTax: { Country: 'GB', Number: 'GB123456789' },
		}),
	);
	expect(await call('brandAccount.get', {})).toEqual({
		CompanyName: 'Acme',
		IndirectTaxNumber: '***6789',
		IndirectTax: { Country: 'GB', Number: '***6789' },
	});
});
it('passes the filters of a report on under the names it lists', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json([{ Clicks: '12' }]));
	expect(
		await call('reports.run', {
			ReportId: 'r1',
			filters: { START_DATE: '2027-01-01', SUBAID: 1017 },
		}),
	).toEqual([{ Clicks: '12' }]);
	expect(String(spy.mock.calls[0]![0])).toMatch(
		/Reports\/r1\?START_DATE=2027-01-01&SUBAID=1017$/,
	);
	await expect(
		call('reports.run', { ReportId: 'r1', filters: { 'a&b': '1' } }),
	).rejects.toThrow('filters');
});
it('sends a file as a form', async () => {
	const c = cases.find((x) => x.id === 'brandCatalogs.upload')!;
	const spy = mock().mockResolvedValueOnce(reply(c.response));
	await call(c.id, c.args);
	const file = (spy.mock.calls[0]![1]?.body as FormData).get('data') as File;
	expect([file.name, file.type, await file.text()]).toEqual([
		'example.csv',
		'text/csv',
		'hello',
	]);
	await expect(
		call(c.id, { ...c.args, body: { data: 'http://example.org/a.csv' } }),
	).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(1);
});
