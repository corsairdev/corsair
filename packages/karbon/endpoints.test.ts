import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { karbon, karbonEndpointSchemas as schemas } from './index';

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
const opts = { key: 'fixture', accessKey: 'fixture-access' };
const plugin = karbon({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.karbon.api as unknown as Record<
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
// File and header routes have their own tests below.
const special = [
	'files.download',
	'files.downloadByUrl',
	'files.upload',
	'webhookSubscriptions.create',
	'estimates.update',
	'estimates.setHourlyRate',
];
it.each(wire.filter((t) => !special.includes(t.id)))(
	'$id sends the documented request',
	async (t) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		const result = await call(t.id, t.args);
		// A webhook address comes back without its path.
		expect(result).toEqual(
			JSON.parse(
				JSON.stringify(t.response).replaceAll(
					'https://example.com/webhook',
					'https://example.com/***',
				),
			),
		);
		expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(t.url);
		expect(init).toMatchObject({ method: t.method, redirect: 'error' });
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			t.args.body === undefined ? null : 'application/json',
		);
		expect(headers.get('authorization')).toBe('Bearer fixture');
		expect(headers.get('accesskey')).toBe('fixture-access');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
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
const first = wire.find((t) => t.id === 'tenantSettings.get')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'slow_down',
					message: 'private',
					details: [{ target: 'workItem.ClientKey', message: 'private' }],
				},
			},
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
		get_access_key: async () => null,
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
it('sends files as form data, linked to one record', async () => {
	const mock = reply(
		Response.json({ Id: 'S8bsBjvCRJ3', Name: 'a.pdf' }, { status: 201 }),
	);
	const file = {
		base64: 'JVBERi0xLjc=',
		filename: 'a.pdf',
		contentType: 'application/pdf',
	};
	expect(
		await app.karbon.api.files.upload({
			EntityType: 'WorkItem',
			EntityKey: 'RXq4mD62PXg',
			FolderPath: 'Final/Tax Returns',
			file,
		}),
	).toEqual({ Id: 'S8bsBjvCRJ3', Name: 'a.pdf' });
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe('https://api.karbonhq.com/v3/Files');
	expect(new Headers(init?.headers).get('content-type')).toBeNull();
	const form = init?.body as FormData;
	expect([...form.keys()].sort()).toEqual([
		'file',
		'folder_path',
		'workitem_keys',
	]);
	expect(form.get('workitem_keys')).toBe('RXq4mD62PXg');
	expect((form.get('file') as File).name).toBe('a.pdf');
	expect(
		schemas['files.upload'].input.safeParse({
			EntityType: 'Contact',
			EntityKey: 'a',
			FolderPath: 'Final',
			file,
		}).success,
	).toBe(false);
	await expect(
		app.karbon.api.files.upload({
			EntityType: 'Contact',
			EntityKey: 'a',
			file: 'http://example.org/a.pdf',
		}),
	).rejects.toThrow();
});
it('follows a download to the file with both keys, and to Karbon only', async () => {
	const link = 'https://api.karbonhq.com/v3/Files?token=eyJ0';
	const pdf = () =>
		new Response('%PDF-1.7', {
			headers: {
				'Content-Type': 'application/pdf',
				'Content-Disposition': 'attachment; filename="return.pdf"',
			},
		});
	let mock = reply(
		new Response(null, { status: 302, headers: { Location: link } }),
		pdf(),
	);
	expect(
		await app.karbon.api.files.download({ FileContextKey: 'S8bsBjvCRJ3' }),
	).toMatchObject({
		filename: 'return.pdf',
		contentType: 'application/pdf',
		byteLength: 8,
	});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.karbonhq.com/v3/FileDetails/S8bsBjvCRJ3/Download',
		link,
	]);
	for (const [, init] of mock.mock.calls)
		expect(new Headers(init?.headers).get('accesskey')).toBe('fixture-access');
	mock.mockRestore();
	mock = reply(
		new Response(null, {
			status: 302,
			headers: { Location: 'https://example.org/v3/Files?token=a' },
		}),
	);
	await expect(
		app.karbon.api.files.download({ FileContextKey: 'S8bsBjvCRJ3' }),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockRestore();
	mock = reply(pdf());
	// Karbon's own examples write the path as /V3/Files
	await app.karbon.api.files.downloadByUrl({
		DownloadUrl: '/V3/Files?token=eyJ0',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(link.replace('/v3/', '/V3/'));
	for (const DownloadUrl of [
		'https://example.org/v3/Files?token=a',
		'//example.org/v3/Files?token=a',
		'/v3/Users?token=a',
		'/v3/Files',
	])
		await expect(
			app.karbon.api.files.downloadByUrl({ DownloadUrl }),
		).rejects.toThrow('not a Karbon file link');
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(
		Response.json({ error: { code: '4002' } }, { status: 404 }),
	);
	await expect(
		app.karbon.api.files.downloadByUrl({ DownloadUrl: link }),
	).rejects.toMatchObject({ status: 404 });
});
it('returns the key a budget line has after an edit', async () => {
	const args = {
		WorkItemKey: '4jgPTtcXxwC2',
		EstimateSummaryKey: '160F79F6-0',
		body: { EstimateMinutes: 90 },
	};
	const at =
		'https://api.karbonhq.com/v3/WorkItems/4jgPTtcXxwC2/EstimateSummaries/98f400ba-0';
	const mock = reply(
		new Response(null, { status: 204, headers: { 'OData-EntityId': at } }),
		new Response(null, { status: 204 }),
	);
	expect(await app.karbon.api.estimates.update(args)).toEqual({
		EstimateSummaryKey: '98f400ba-0',
	});
	expect(mock.mock.calls[0]![1]).toMatchObject({
		method: 'PATCH',
		body: '{"EstimateMinutes":90}',
	});
	expect(
		await app.karbon.api.estimates.setHourlyRate({
			...args,
			body: { HourlyRate: 180 },
		}),
	).toEqual({ EstimateSummaryKey: null });
	expect(
		schemas['estimates.update'].input.safeParse({
			...args,
			body: { EstimateMinutes: 1, EstimateAmount: 2 },
		}).success,
	).toBe(false);
	expect(
		schemas['estimates.update'].input.safeParse({
			...args,
			body: { HourlyRate: 2 },
		}).success,
	).toBe(false);
});
it('reads the next page from the link Karbon gives, for the same list only', async () => {
	const mock = reply(Response.json({ value: [] }));
	const nextLink =
		'https://api.karbonhq.com/v3/Contacts?$filter=FullName%20eq%20%27A%27&$top=50&$skip=50&state=x';
	await app.karbon.api.contacts.list({ nextLink });
	expect(String(mock.mock.calls[0]![0])).toBe(nextLink);
	for (const bad of [
		'https://example.org/v3/Contacts?$skip=1',
		'https://api.karbonhq.com/v3/Users?$skip=1',
		'page 2',
	])
		await expect(
			app.karbon.api.contacts.list({ nextLink: bad }),
		).rejects.toThrow('nextLink');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('writes a quote in an identifier twice', async () => {
	const mock = reply(Response.json({ ContactKey: 'a' }));
	await app.karbon.api.contacts.getByIdentifier({
		UserDefinedIdentifier: "O'BRIEN 1",
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		"https://api.karbonhq.com/v3/Contacts/GetContactByUserDefinedIdentifier(UserDefinedIdentifier='O''BRIEN%201')",
	);
});
it('keeps visibility, client emails, fees and roles out of the plain writes', () => {
	const work = {
		Title: 'a',
		AssigneeEmailAddress: 'a@example.org',
		ClientKey: 'c',
		ClientType: 'Contact',
		StartDate: '2026-04-01',
	};
	const refused: [Id, object][] = [
		[
			'contacts.create',
			{ body: { FirstName: 'a', LastName: 'b', RestrictionLevel: 'Hidden' } },
		],
		[
			'contacts.update',
			{ ContactKey: 'a', body: { RestrictionLevel: 'Public' } },
		],
		[
			'organizations.create',
			{ body: { FullName: 'a', RestrictionLevel: 'Hidden' } },
		],
		[
			'organizations.rename',
			{
				OrganizationKey: 'a',
				body: { FullName: 'a', RestrictionLevel: 'Public' },
			},
		],
		...['WorkTemplateKey', 'WorkScheduleKey'].map(
			(k) =>
				['workItems.create', { body: { ...work, [k]: 'k' } }] as [Id, object],
		),
		[
			'workItems.create',
			{
				body: {
					...work,
					ClientTaskRecipient: { RecipientKey: 'a', LinkType: 'Contact' },
				},
			},
		],
		[
			'workItems.create',
			{ body: { ...work, FeeSettings: { FeeType: 'NonBillable' } } },
		],
		[
			'workItems.update',
			{
				WorkItemKey: 'a',
				body: { FeeSettings: { FeeType: 'NonBillable', FeeValue: null } },
			},
		],
		[
			'workItems.update',
			{ WorkItemKey: 'a', body: { UserRoleAssignments: [] } },
		],
		[
			'workItems.update',
			{ WorkItemKey: 'a', body: { SecondaryStatus: 'Review' } },
		],
		['workItems.update', { WorkItemKey: 'a', body: {} }],
		[
			'workItems.setFees',
			{
				WorkItemKey: 'a',
				body: { FeeSettings: { FeeType: 'FixedFee', FeeValue: null } },
			},
		],
		[
			'workItems.setFees',
			{
				WorkItemKey: 'a',
				body: { FeeSettings: { FeeType: 'NonBillable', FeeValue: 5 } },
			},
		],
		[
			'webhookSubscriptions.create',
			{
				body: { TargetUrl: 'https://example.org', SigningKey: 'x'.repeat(16) },
			},
		],
		[
			'webhookSubscriptions.create',
			{
				body: {
					TargetUrl: 'https://example.org',
					WebhookType: 'Work',
					SigningKey: 'short',
				},
			},
		],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
	expect(
		schemas['workItems.create'].input.safeParse({ body: work }).success,
	).toBe(true);
	for (const StartDate of [
		'2026-02-30',
		'2026-13-01',
		'2026-04-01T25:00:00Z',
		'soon',
	])
		expect(
			schemas['workItems.create'].input.safeParse({
				body: { ...work, StartDate },
			}).success,
		).toBe(false);
});
it('takes back what a read returned, nulls included', () => {
	const pick = (id: Id, key: string) =>
		examples.find(
			(t) =>
				// The value is JSON whose fields differ per operation or account, so no stricter type fits.
				t.id === id && !t.args && (t.response as Record<string, unknown>)[key],
		)!.response as Record<string, unknown>;
	for (const [read, write, keys] of [
		[
			'contacts.get',
			'contacts.replace',
			[
				'FirstName',
				'MiddleName',
				'LastName',
				'ClientOwner',
				'ContactType',
				'RestrictionLevel',
				'EntityDescription',
				'AccountingDetail',
				'BusinessCards',
				'ClientTeam',
			],
		],
		[
			'organizations.get',
			'organizations.replace',
			[
				'FullName',
				'ClientOwner',
				'ContactType',
				'RestrictionLevel',
				'EntityDescription',
				'AccountingDetail',
				'BusinessCards',
				'ClientTeam',
			],
		],
		[
			'businessCards.get',
			'businessCards.replace',
			[
				'EntityType',
				'EntityKey',
				'IsPrimaryCard',
				'OrganizationKey',
				'WebSites',
				'EmailAddresses',
				'Addresses',
				'PhoneNumbers',
				'FacebookLink',
			],
		],
	] as [Id, Id, string[]][]) {
		const saved = pick(read, keys[0]!);
		const body = Object.fromEntries(
			keys.filter((k) => k in saved).map((k) => [k, saved[k]]),
		);
		const result = schemas[write].input.safeParse({
			ContactKey: 'a',
			OrganizationKey: 'a',
			BusinessCardKey: 'a',
			body,
		});
		const issues =
			result.error?.issues.filter(
				(e) => e.code !== 'unrecognized_keys' || e.path.length,
			) ?? [];
		expect([write, issues]).toEqual([write, []]);
	}
});
it('never returns a signing key, nor a token in a webhook address', async () => {
	const TargetUrl = 'https://user:pass@example.org/hook?token=abc';
	reply(
		Response.json(
			{ TargetUrl, WebhookType: 'Work', SigningKey: 'x'.repeat(20) },
			{ status: 201 },
		),
	);
	const made = await app.karbon.api.webhookSubscriptions.create({
		body: { TargetUrl, WebhookType: 'Work', SigningKey: 'x'.repeat(20) },
	});
	expect(made).toEqual({
		TargetUrl: 'https://user:***@example.org/***?token=***',
		WebhookType: 'Work',
	});
});
it('hides a path that is gone once the address is read', async () => {
	for (const saved of [
		'https://example.org/private/..',
		'https://example.org/private/%2e%2e/',
		'https://example.org\\private\\..',
	]) {
		reply(Response.json({ TargetUrl: saved, WebhookType: 'Work' }));
		expect(
			await app.karbon.api.webhookSubscriptions.get({
				WebhookType: 'Work',
			}),
		).toMatchObject({ TargetUrl: 'https://example.org/***' });
	}
});
it('says which field Karbon refused, without its sentence', async () => {
	reply(
		Response.json(
			{
				error: {
					code: '4003',
					message: 'private',
					details: [
						{
							code: 'InvalidProperty',
							target: 'workItem.WorkType',
							message: 'private',
						},
					],
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		app.karbon.api.workItems.update({
			WorkItemKey: 'a',
			body: { WorkType: 'Nope' },
		}),
	).rejects.toThrow(
		'Karbon workItems.update invalid request 400 (4003, field workItem.WorkType)',
	);
});
it('says what a replacement and a new folder can remove', async () => {
	for (const [id, text] of [
		['contacts.replace', /BusinessCardKey, EntityType and EntityKey/],
		['organizations.replace', /BusinessCardKey, EntityType and EntityKey/],
		['connectedFolders.connect', /first disconnects/],
		['workItems.replace', /SecondaryStatus/],
		['clientGroups.replace', /client team/],
	] as [Id, RegExp][])
		expect(endpointMeta[id].description).toMatch(text);
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ error: { message: 'x' } }, { status: 400 }),
	);
	const t = wire.find((w) => w.id === 'connectedFolders.connect')!;
	await expect(call(t.id, t.args)).rejects.toThrow('connectedFolders.get');
});
it('refuses what Karbon can not take, or would read as another record', async () => {
	const refused: [Id, object][] = [
		['files.list', { EntityType: 'ClientGroup', EntityKey: 'a' }],
		[
			'customFields.replaceValues',
			{
				EntityKey: 'a',
				body: {
					EntityKey: 'b',
					CustomFieldValues: [{ Key: 'k', Value: ['x'] }],
				},
			},
		],
		[
			'customFields.replaceValues',
			{ EntityKey: 'a', body: { CustomFieldValues: [] } },
		],
		[
			'workSchedules.replace',
			{
				WorkScheduleKey: 'a',
				body: {
					...(wire.find((w) => w.id === 'workSchedules.replace')!.args
						.body as object),
					WorkScheduleKey: 'b',
				},
			},
		],
		[
			'webhookSubscriptions.create',
			{
				body: {
					TargetUrl: 'https://example.org/h',
					WebhookType: 'Work',
					SigningKey: 'has+a/slash=and+plus',
				},
			},
		],
		// Hidden in a reply, so not the real address
		[
			'webhookSubscriptions.create',
			{
				body: {
					TargetUrl: 'https://example.org/h?token=***',
					WebhookType: 'Work',
					SigningKey: '0123456789abcdef',
				},
			},
		],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ ContactKey: 'a' }));
	await call('contacts.getByIdentifier', {
		UserDefinedIdentifier: "ACME/2026 O'Neil",
	});
	expect(String(mock.mock.calls[0]![0])).toContain(
		"UserDefinedIdentifier='ACME%2F2026%20O''Neil'",
	);
});
it('names the link to the next page in the reply of every list that takes one', async () => {
	for (const id of [
		'invoices.list',
		'payments.list',
		'customFields.list',
	] as const) {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			Response.json({
				value: [],
				'@odata.nextLink': 'https://api.karbonhq.com/v3/x?$skip=100',
			}),
		);
		const next = (
			await app.karbon.api[
				id === 'invoices.list'
					? 'invoices'
					: id === 'payments.list'
						? 'payments'
						: 'customFields'
			].list({})
		)['@odata.nextLink'];
		// A type error here means the field left the published reply.
		const link: string | null | undefined = next;
		expect(link).toContain('$skip=100');
		mock.mockRestore();
	}
});
it('refuses an address with a hidden part, whatever else is in it', () => {
	const ok = (TargetUrl: string) =>
		schemas['webhookSubscriptions.create'].input.safeParse({
			body: { TargetUrl, WebhookType: 'Work', SigningKey: '0123456789abcdef' },
		}).success;
	for (const bad of [
		'https://hook.example/x?bad=%ZZ&token=***',
		'https://hook.example/***',
		'https://hook.example/x?a=100%25&token=***',
	])
		expect([bad, ok(bad)]).toEqual([bad, false]);
	for (const good of [
		'https://hook.example/hooks/abc',
		'https://hook.example/?token=%252A%252A%252A',
	])
		expect([good, ok(good)]).toEqual([good, true]);
});
it('does not pass an error page or nothing off as a file', async () => {
	for (const answer of [
		new Response('<!doctype html><p>Sign in</p>', {
			headers: { 'content-type': 'text/html' },
		}),
		new Response(''),
	]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(answer);
		await expect(
			app.karbon.api.files.downloadByUrl({ DownloadUrl: '/v3/Files?token=a' }),
		).rejects.toThrow();
		mock.mockRestore();
	}
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'tenantSettings.get')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				statusCode: 401,
				message: 'Unauthorized. Auth token is missing or invalid.',
			},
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
	const check = wire.find((t) => t.id === 'tenantSettings.get')!;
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
			!t.id.startsWith('estimates.') &&
			![
				'contacts.replace',
				'organizations.replace',
				'clientGroups.rename',
				'clientGroups.replace',
				'businessCards.replace',
				'customFields.remove',
				'customFields.replaceValues',
				'workItems.update',
				'workItems.setFees',
				'workItems.setRoles',
				'workItems.replace',
				'workSchedules.update',
				'workSchedules.replace',
				'payments.reverseManual',
				'payments.removeManual',
				'teams.addMembers',
				'teams.removeMember',
				'files.update',
				'connectedFolders.disconnect',
				'webhookSubscriptions.setTypes',
				'webhookSubscriptions.remove',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'contacts.replace',
			'organizations.replace',
			'clientGroups.rename',
			'clientGroups.replace',
			'businessCards.replace',
			'customFields.remove',
			'customFields.replaceValues',
			'workItems.update',
			'workItems.setFees',
			'workItems.setRoles',
			'workItems.replace',
			'workSchedules.update',
			'workSchedules.replace',
			'payments.reverseManual',
			'payments.removeManual',
			'teams.addMembers',
			'teams.removeMember',
			'files.update',
			'connectedFolders.disconnect',
			'webhookSubscriptions.setTypes',
			'webhookSubscriptions.remove',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'contacts.replace')!;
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
