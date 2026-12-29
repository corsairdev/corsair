import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { birdeye, birdeyeEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	// Fixtures hold whatever the vendor's example holds, so their type is open.
	full?: Record<string, unknown>[];
	dropped?: string[];
	renamed?: Record<string, string>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = { key: 'fixture', businessNumber: '169744180007807' };
const plugin = birdeye({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.birdeye.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// subscriptions.list hides values, so it has its own test. // A draft or a published product carries its status, and a review ID goes out as a number.
function sent(t: Sample) {
	const body = t.args.body as Record<string, unknown> | undefined;
	if (t.id === 'products.create' || t.id === 'products.createDraft')
		return {
			...body,
			status: t.id === 'products.create' ? 'PUBLISH' : 'DRAFT',
		};
	return t.id === 'tickets.create'
		? { ...body, externalId: Number(body!.externalId) }
		: body;
}
it.each(wire.filter((t) => t.id !== 'subscriptions.list'))(
	'$id sends the documented request',
	async (t) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		const result = await call(t.id, t.args);
		expect(result).toEqual(t.response);
		expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(t.url);
		expect(init).toMatchObject({ method: t.method, redirect: 'error' });
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			t.args.body === undefined ? null : 'application/json',
		);
		expect(headers.get('x-api-key')).toBe('fixture');
		expect(headers.get('authorization')).toBeNull();
		expect(headers.get('x-business-number')).toBe(
			'scope' in routes[t.id]
				? String(t.args.businessNumber ?? opts.businessNumber)
				: null,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			sent(t),
		);
	},
);
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'business.getTree')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'slow_down', message: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_business_number: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});
const reply = (...responses: Response[]) => {
	const mock = intercept();
	for (const r of responses) mock.mockResolvedValueOnce(r);
	return mock;
};
it('leaves decimals and exponents alone while it protects long IDs', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		new Response(
			'{"id":7,"score":0.1234567890123456789,"big":1.5e21,"reviewId":1234567890123456789,"text":"1234567890123456789"}',
		),
	);
	const { score, big, reviewId, text } = (await app.birdeye.api.business.get({
		businessId: '1',
		// The value is JSON whose fields differ per operation or account, so no stricter type fits.
	})) as Record<string, unknown>;
	expect({ score, big, reviewId, text }).toEqual({
		score: 0.1234567890123456789,
		big: 1.5e21,
		reviewId: '1234567890123456789',
		text: '1234567890123456789',
	});
});
it('keeps all 19 digits of a review ID, in and out', async () => {
	const raw =
		'[{"reviewId":3943351204239963055,"comments":"call 1234567890123456789 \\"now\\"","rating":5.0}]';
	const mock = reply(
		new Response(raw),
		Response.json({ response: 'Thanks' }),
		Response.json({ ticketId: 1 }),
	);
	expect(await app.birdeye.api.reviews.listArchived({ body: {} })).toEqual([
		{
			reviewId: '3943351204239963055',
			comments: 'call 1234567890123456789 "now"',
			rating: 5,
		},
	]);
	await app.birdeye.api.reviews.reply({
		businessNumber: '169744180007807',
		reviewId: '3943351204239963055',
		body: { response: 'Thanks' },
	});
	expect(String(mock.mock.calls[1]![0])).toBe(
		'https://api.birdeye.com/resources/v1/review/reply/business/169744180007807/review/3943351204239963055',
	);
	await app.birdeye.api.tickets.create({
		businessNumber: '1',
		body: {
			ticketType: 'review',
			assignedTo: 'a@example.org',
			externalId: '3943351204239963055',
			description: '"externalId":"12"',
		},
	});
	const body = String(mock.mock.calls[2]![1]?.body);
	expect(body).toContain('"externalId":3943351204239963055');
	expect(body).toContain('\\"externalId\\":\\"12\\"');
});
it('uses the business number of the call before the saved one', async () => {
	const mock = reply(Response.json([]), Response.json([]));
	await app.birdeye.api.subscriptions.list({ businessNumber: '222' });
	await app.birdeye.api.subscriptions.list({});
	expect(
		mock.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('x-business-number'),
		),
	).toEqual(['222', '169744180007807']);
});
it('takes a refusal inside HTTP 200 for a refusal', async () => {
	// Examples from https://docs.birdeye.com/api/gmb-products
	const refusals = [
		['products.remove', { code: 2561, message: 'private' }, '(2561)'],
		[
			'products.addToListing',
			{ code: 2564, message: 'private' },
			'Check products.list',
		],
		[
			'products.update',
			{
				code: 2565,
				message: 'private',
				data: { errorAttributes: [{ type: 'title', message: 'private' }] },
			},
			'(2565, field title)',
		],
	] as const;
	for (const [id, body, said] of refusals) {
		const mock = reply(Response.json(body));
		const e = await call(id, wire.find((t) => t.id === id)!.args).catch(
			(err: Error) => err,
		);
		expect(String(e)).toContain(said);
		expect(String(e)).not.toContain('private');
		mock.mockRestore();
	}
});
it('reports a wrong business as not found, not as a bad key', async () => {
	for (const [code, status] of [
		[1011, 404],
		[1033, 403],
		[1161, 401],
	] as const) {
		const mock = reply(
			Response.json({ code, message: 'private' }, { status: 401 }),
		);
		await expect(app.birdeye.api.business.getTree({})).rejects.toMatchObject({
			status,
		});
		mock.mockRestore();
	}
});
it('hides the secrets of event subscriptions', async () => {
	reply(
		Response.json([
			{
				id: 'a',
				webhookUrl: 'https://u:p@example.org/hook?token=abc',
				eventName: 'REVIEW_CREATED',
				customHeaders: { 'X-Auth-Token': 'abc' },
			},
		]),
	);
	expect(await app.birdeye.api.subscriptions.list({})).toEqual([
		{
			id: 'a',
			webhookUrl: 'https://u:***@example.org/***?token=***',
			eventName: 'REVIEW_CREATED',
			customHeaders: { 'X-Auth-Token': '***' },
		},
	]);
	const body = {
		webhookUrl: 'https://example.org',
		eventName: 'REVIEW_CREATED',
		customHeaders: { 'X-Auth-Token': '***' },
	};
	expect(
		schemas['subscriptions.create'].input.safeParse({ businessId: 1, body })
			.success,
	).toBe(false);
	const again = (webhookUrl: string) =>
		schemas['subscriptions.create'].input.safeParse({
			businessId: 1,
			body: { webhookUrl, eventName: 'REVIEW_CREATED' },
		}).success;
	expect([
		again('https://example.org/hook?token=***'),
		again('https://example.org/hook?token=real'),
	]).toEqual([false, true]);
});
it('never reads an empty filter or list as everything', () => {
	const refused: [Id, object][] = [
		...[
			{},
			{ sources: [] },
			{ subBusinessIds: ['1'] },
			{ reviewIds: ['1'], searchStr: 'a' },
			{ reviewIds: [] },
		].flatMap((body) =>
			(['reviewTags.assign', 'reviewTags.unassign'] as const).map(
				(id) => [id, { businessId: 1, tag: 'a', body }] as [Id, object],
			),
		),
		['reviewTags.unassignAll', { businessId: 1, body: { tags: [] } }],
		['contacts.remove', { businessId: 1, body: { id: 5, businessIds: [] } }],
		[
			'contacts.save',
			{ businessNumber: 1, body: { email: 'a@example.org', businessIds: [] } },
		],
		['reviewTags.create', { businessId: 1, body: { tags: [] } }],
		['media.remove', { businessNumber: 1, body: { mediaIds: [] } }],
		['products.remove', { body: { productIds: [] } }],
		['googleServices.remove', { businessId: 1, body: { serviceIds: [] } }],
		...(['products.create', 'products.createDraft'] as const).map(
			(id) =>
				[
					id,
					{
						body: {
							...(wire.find((t) => t.id === id)!.args.body as object),
							businessNumbers: [],
						},
					},
				] as [Id, object],
		),
		[
			'users.update',
			{ userEmailId: 'a', entUser: false, body: { locationsNumberAccess: [] } },
		],
		[
			'users.update',
			{ userEmailId: 'a', entUser: false, body: { userRole: 'admin' } },
		],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
	expect(
		schemas['reviewTags.assign'].input.safeParse({
			businessId: 1,
			tag: 'a',
			body: { ratings: [1] },
		}).success,
	).toBe(true);
	// The same call with a location in the list is fine, so it is the empty list that is refused.
	expect(
		schemas['contacts.save'].input.safeParse({
			businessNumber: 1,
			body: { email: 'a@example.org', businessIds: [7] },
		}).success,
	).toBe(true);
	expect(
		schemas['contacts.remove'].input.safeParse({
			businessId: 1,
			body: { id: 5, businessIds: [7] },
		}).success,
	).toBe(true);
	expect(
		schemas['users.update'].input.safeParse({
			userEmailId: 'a',
			entUser: true,
			body: { userRole: 'admin' },
		}).success,
	).toBe(true);
});
it('keeps consent, publishing and access out of the plain writes', () => {
	const refused: [Id, object][] = [
		...['smsOptin', 'blocked', 'emailPreferences', 'smsPreferences'].map(
			(k) =>
				[
					'contacts.save',
					{
						body: { email: 'a@example.org', [k]: k.endsWith('s') ? {} : true },
					},
				] as [Id, object],
		),
		[
			'products.createDraft',
			{
				body: {
					...(wire.find((t) => t.id === 'products.createDraft')!.args
						.body as object),
					status: 'PUBLISH',
				},
			},
		],
		[
			'surveys.updateAppearance',
			{
				businessId: 1,
				surveyId: 1,
				body: { surveySettings: { enableThankyouEmail: true } },
			},
		],
		[
			'surveys.updateAppearance',
			{ businessId: 1, surveyId: 1, body: { accessControl: {} } },
		],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
});
it('refuses days that do not exist', () => {
	for (const [fromDate, ok] of [
		['02/30/2026', false],
		['2026-02-01', false],
		['12/31/2026', true],
		['4/1/2026', true],
	] as const)
		expect(
			schemas['reviewTags.assign'].input.safeParse({
				businessId: 1,
				tag: 'a',
				body: { fromDate },
			}).success,
		).toBe(ok);
});
it('refuses a check-in that names no location, so it can not land on the account', () => {
	const { businessNumber: _, ...args } = wire.find(
		(t) => t.id === 'contacts.checkIn',
	)!.args;
	expect(schemas['contacts.checkIn'].input.safeParse(args).success).toBe(false);
	expect(
		schemas['contacts.checkIn'].input.safeParse({ ...args, businessNumber: 1 })
			.success,
	).toBe(true);
});
it('says what a change clears, unschedules or records by itself', () => {
	for (const [id, text] of [
		['googleServices.update', /Fields you leave out are cleared/],
		[
			'social.updateScheduledPost',
			/taken off the schedule at locations you leave out/,
		],
		['contacts.checkIn', /agreed to texts/],
		['social.createPost', /If it has none/],
	] as [Id, RegExp][])
		expect([id, endpointMeta[id].description]).toEqual([
			id,
			expect.stringMatching(text),
		]);
});
it('sees a refusal that comes with 200, also where the reference shows no reply', async () => {
	for (const id of [
		'users.create',
		'reviewTags.create',
		'surveys.submitResponse',
		'social.createPost',
		'listings.create',
	] as Id[]) {
		const mock = reply(Response.json({ success: false, error: 'refused' }));
		await expect(
			call(id, wire.find((t) => t.id === id)!.args),
		).rejects.toMatchObject({ status: 400 });
		mock.mockRestore();
	}
});
it('hides a path that is gone once the address is read', async () => {
	for (const saved of [
		'https://example.org/private/..',
		'https://example.org/private/%2e%2e/',
		'https://example.org\\private\\..',
	]) {
		reply(
			Response.json([
				{ id: 'a', webhookUrl: saved, eventName: 'REVIEW_CREATED' },
			]),
		);
		expect(await app.birdeye.api.subscriptions.list({})).toMatchObject([
			{ webhookUrl: 'https://example.org/***' },
		]);
	}
});
it('hides the path of a hook address, which is a key in itself', async () => {
	reply(
		Response.json([
			{
				id: 'a',
				webhookUrl: 'https://hooks.zapier.com/hooks/catch/123456/abcdef/',
				eventName: 'REVIEW_CREATED',
			},
		]),
	);
	const said = await app.birdeye.api.subscriptions.list({});
	expect(said).toMatchObject([{ webhookUrl: 'https://hooks.zapier.com/***' }]);
	expect(
		schemas['subscriptions.create'].input.safeParse({
			businessId: 1,
			body: {
				webhookUrl: 'https://hooks.zapier.com/***',
				eventName: 'REVIEW_CREATED',
			},
		}).success,
	).toBe(false);
});
it('saves what a read calls websiteURL and logoURL, and turns its text back into numbers', async () => {
	const read = wire.find((t) => t.id === 'business.get')!.response as Record<
		string,
		// The value is JSON whose fields differ per operation or account, so no stricter type fits.
		unknown
	>;
	const mock = reply(Response.json({ code: 200, message: 'success' }));
	await call('business.update', { businessId: 1, body: read }).catch(() => {});
	// Parsed JSON has no type of its own. These are the fields that differ between Birdeye's read and its update.
	const sent = JSON.parse(String(mock.mock.calls[0]![1]?.body)) as {
		websiteUrl: string;
		logoUrl: string;
		coverImageUrl: string;
		isSEOEnabled: boolean;
		hoursOfOperations: { day: number }[];
	};
	expect(sent).toMatchObject({
		websiteUrl: read.websiteURL,
		logoUrl: read.logoURL,
		coverImageUrl: read.coverImageURL,
		isSEOEnabled: false,
	});
	expect(sent.hoursOfOperations.map((h) => h.day)).toEqual([
		0, 1, 2, 3, 4, 5, 6,
	]);
	for (const name of ['websiteURL', 'logoURL', 'reviewCount', 'placeId'])
		expect(JSON.stringify(sent)).not.toContain('"' + name + '"');
});
it('checks reports for any date and any company, not only those of the example', () => {
	for (const id of [
		'aiSearch.getVisibilityOverTime',
		'aiSearch.getVisibilityByCompetitor',
		'aiSearch.getShareOfVoice',
		'aiSearch.getCitationShareByCompetitor',
	] as Id[]) {
		const text = JSON.stringify(wire.find((t) => t.id === id)!.response);
		const other = text
			.replaceAll('04/03/2026', '11/21/2026')
			.replaceAll('Competitor A', 'Acme & Sons')
			.replaceAll('mysite.com', 'acme.example.org');
		expect([
			id,
			schemas[id].output.safeParse(JSON.parse(other)).success,
		]).toEqual([id, true]);
		expect([
			id,
			schemas[id].output.safeParse(
				Object.fromEntries(
					// Parsed JSON of any operation, so its fields have no common type.
					Object.entries(JSON.parse(other) as Record<string, unknown>).map(
						([name]) => [name, null],
					),
				),
			).success,
		]).toEqual([id, true]);
		// A wrong shape under a new date is noticed as well.
		if (other !== text)
			expect([
				id,
				schemas[id].output.safeParse(
					JSON.parse(
						other.replace(
							/("11\/21\/2026":)(\{[^{}]*\}|\{.*?\}\}|[-\d.]+)/,
							'$1true',
						),
					),
				).success,
			]).toEqual([id, false]);
	}
});
it('replaces a service with what the list returned, also when a price or a duration came as text', async () => {
	const service = {
		serviceId: 'svc-1',
		name: 'Teeth cleaning',
		currencyCode: 'USD',
		description: 'One visit.',
		group: 'Dental care',
	};
	for (const [price, duration] of [
		['120.50', '45'],
		[120.5, 45],
	]) {
		const mock = reply(new Response(''));
		await call('googleServices.update', {
			businessId: 1,
			body: { ...service, price, duration },
		});
		expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
			...service,
			price: 120.5,
			duration: 45,
		});
	}
	expect(
		schemas['googleServices.update'].input.safeParse({
			businessId: 1,
			body: { ...service, price: 'on request' },
		}).success,
	).toBe(false);
	expect(
		schemas['googleServices.update'].input.safeParse({
			businessId: 1,
			body: { ...service, serviceId: null },
		}).success,
	).toBe(false);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'business.getTree')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ status: 401, code: 1161, message: 'Invalid API key' },
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});
it('names an unexpected field in an error, but never an address or a sentence', async () => {
	const check = wire.find((t) => t.id === 'business.getTree')!;
	const said = (extra: object) =>
		call(check.id, { ...check.args, ...extra }).then(
			() => '',
			(e: Error) => e.message,
		);
	expect(await said({ pageCount: 1 })).toContain('pageCount');
	expect(await said({ 'jane@example.org': 1 })).toMatch(/^Invalid /);
	for (const key of ['jane@example.org', 'Call Jane Doe'])
		expect(await said({ [key]: 1 })).not.toContain(key);
});

it('treats an undefined field as left out, everywhere', async () => {
	for (const t of wire.filter(
		(t) =>
			t.risk !== 'read' &&
			t.args.body &&
			typeof t.args.body === 'object' &&
			!Array.isArray(t.args.body),
	)) {
		const plain = schemas[t.id].input.safeParse(t.args);
		const mock = intercept();
		mock.mockResolvedValue(new Response('', { status: 500 }));
		await call(t.id, {
			...t.args,
			nothing: undefined,
			body: { ...(t.args.body as object), nothing: undefined },
		}).catch(() => {});
		expect([t.id, plain.success, mock.mock.calls.length]).toEqual([
			t.id,
			true,
			1,
		]);
		expect(
			String(mock.mock.calls[0]![0]) + String(mock.mock.calls[0]![1]?.body),
		).not.toContain('nothing');
		mock.mockRestore();
	}
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			![
				'business.remove',
				'business.setStatus',
				'business.setProfileTabs',
				'business.setHierarchyLevel',
				'profileCards.update',
				'profileCards.remove',
				'customFields.update',
				'customFields.remove',
				'users.update',
				'users.remove',
				'users.sendPasswordReset',
				'reviewTags.remove',
				'reviewTags.assign',
				'reviewTags.unassign',
				'reviewTags.unassignAll',
				'reviewSources.remove',
				'reviewSources.setDefaults',
				'contacts.setPreferences',
				'contacts.remove',
				'tickets.update',
				'media.setCategory',
				'media.remove',
				'social.updateScheduledPost',
				'social.updatePublishedPost',
				'social.removePost',
				'googleQuestions.update',
				'googleQuestions.updateAnswer',
				'googleQuestions.remove',
				'googleQuestions.removeAnswer',
				'googleServices.update',
				'googleServices.remove',
				'googleServices.setMapping',
				'listings.update',
				'listings.publish',
				'listings.deactivate',
				'integrations.addLocation',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'business.remove',
			'business.setStatus',
			'business.setProfileTabs',
			'business.setHierarchyLevel',
			'profileCards.update',
			'profileCards.remove',
			'customFields.update',
			'customFields.remove',
			'users.update',
			'users.remove',
			'users.sendPasswordReset',
			'reviewTags.remove',
			'reviewTags.assign',
			'reviewTags.unassign',
			'reviewTags.unassignAll',
			'reviewSources.remove',
			'reviewSources.setDefaults',
			'contacts.setPreferences',
			'contacts.remove',
			'tickets.update',
			'media.setCategory',
			'media.remove',
			'social.updateScheduledPost',
			'social.updatePublishedPost',
			'social.removePost',
			'googleQuestions.update',
			'googleQuestions.updateAnswer',
			'googleQuestions.remove',
			'googleQuestions.removeAnswer',
			'googleServices.update',
			'googleServices.remove',
			'googleServices.setMapping',
			'listings.update',
			'listings.publish',
			'listings.deactivate',
			'integrations.addLocation',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		[
			'users.create',
			'reviewTags.create',
			'surveys.submitResponse',
			'social.createPost',
			'listings.create',
		].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'business.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

// These descriptions say to read the record first and send it back, so everything a read returns has to be accepted.
it.each(wire.filter((t) => t.full))(
	'$id takes back everything the read returns',
	async (t) => {
		for (const body of t.full!) {
			expect(
				schemas[t.id].input.safeParse({ ...t.args, body }).error?.issues ?? [],
			).toEqual([]);
			const mock = intercept();
			mock.mockResolvedValueOnce(
				t.response === null
					? new Response(null, { status: 204 })
					: Response.json(t.response, { status: t.status }),
			);
			await call(t.id, { ...t.args, body });
			const sent = JSON.parse(
				String(mock.mock.calls.at(-1)![1]?.body),
				// The value is JSON whose fields differ per operation or account, so no stricter type fits.
			) as Record<string, unknown>;
			// The fixture says what is left out or saved under another name. The routes are not asked, so a rule that goes missing fails here.
			const names = Object.keys(body)
				.filter((name) => !t.dropped!.includes(name))
				.map((name) => t.renamed![name] ?? name);
			expect(Object.keys(sent).sort()).toEqual([...new Set(names)].sort());
			mock.mockRestore();
		}
	},
);
