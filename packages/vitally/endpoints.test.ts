import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { vitallyEndpointSchemas as schemas, vitally } from './index';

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
const opts = { key: 'fixture', workspaceDomain: 'acme.vitally.io' };
const plugin = vitally({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.vitally.api as unknown as Record<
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
it.each(wire)('$id sends the documented request', async (t) => {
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
	expect(headers.get('authorization')).toBe(
		'Basic ' + Buffer.from('fixture:').toString('base64'),
	);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
const first = wire.find((t) => t.id === 'admins.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'private', reqId: 'r-1' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('rate limit reached');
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
		get_workspace_domain: async () => null,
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
const accepts = (id: Id, args: object) =>
	schemas[id].input.safeParse(args).success;
it('goes to the data center of the workspace and nowhere else', async () => {
	const ask = async (workspaceDomain: string) => {
		const other = createCorsair({
			plugins: [vitally({ key: 'fixture', workspaceDomain })],
		});
		const mock = reply(Response.json({ results: [], next: null }));
		try {
			await other.vitally.api.admins.list({});
			return new URL(String(mock.mock.calls[0]![0])).origin;
		} finally {
			mock.mockRestore();
		}
	};
	for (const address of [
		'acme.vitally.io',
		'https://acme.vitally.io/settings',
		'acme.rest.vitally.io',
		'Acme',
	])
		expect(await ask(address)).toBe('https://acme.rest.vitally.io');
	for (const address of ['acme.vitally-eu.io', 'https://rest.vitally-eu.io/'])
		expect(await ask(address)).toBe('https://rest.vitally-eu.io');
	for (const address of [
		'acme.vitally.io.example.org',
		'example.org',
		'acme@example.org',
		'evilvitally-eu.io',
		'acme:8080',
	])
		await expect(ask(address)).rejects.toThrow();
});
it('walks pages with the cursor and stops on null', async () => {
	const mock = reply(
		Response.json({ results: [{ id: '1' }], next: 'a+b==' }),
		Response.json({ results: [], next: null }),
	);
	const first = await app.vitally.api.tasks.list({
		limit: 1,
		sortBy: 'createdAt',
	});
	const second = await app.vitally.api.tasks.list({
		limit: 1,
		sortBy: 'createdAt',
		from: first.next!,
	});
	expect(second.next).toBeNull();
	expect(new URL(String(mock.mock.calls[1]![0])).searchParams.get('from')).toBe(
		'a+b==',
	);
});
it('says which right a key lacks, without the sentence of the vendor', async () => {
	for (const [body, status, part] of [
		[
			{
				error:
					'This API key is read-only and cannot create, update, or delete data',
			},
			403,
			'read_only_key',
		],
		[
			{ error: 'private: API key lacks scope accounts.write' },
			403,
			'accounts.write',
		],
		[
			{ error: 'private', matches: [{ meeting: { id: '1' } }] },
			409,
			'meetings.find',
		],
	] as const) {
		const mock = reply(Response.json(body, { status }));
		// A rejection can be anything, so it stays unknown until the check that follows.
		const e: unknown = await app.vitally.api.accounts
			.update({ id: '1', body: { name: 'a' } })
			.catch((err: unknown) => err);
		expect(e).toMatchObject({ status });
		expect(String(e)).toContain(part);
		expect(String(e)).not.toContain('private');
		mock.mockRestore();
	}
});
it('never lets a plain write overwrite, resubscribe someone or show text to a customer', () => {
	const u = '0b6f1c2e',
		task = { name: 'a', accountId: u },
		nps = { userId: u, score: 9, respondedAt: '2026-12-01' },
		note = { accountId: u, note: 'a', noteDate: '2026-12-01' };
	const refused: [Id, object][] = [
		['tasks.create', { body: { ...task, externalId: 'x' } }],
		['tasks.create', { body: { ...task, templateId: u } }],
		['tasks.create', { body: { ...task, externalDescription: 'x' } }],
		['tasks.update', { id: u, body: { externalDescription: 'x' } }],
		['npsResponses.create', { body: { ...nps, externalId: 'x' } }],
		['notes.create', { body: { ...note, externalId: 'x' } }],
		[
			'users.create',
			{
				body: {
					externalId: 'a',
					accountIds: [u],
					unsubscribedFromConversations: false,
				},
			},
		],
		['users.update', { id: u, body: { unsubscribedFromConversations: false } }],
		['users.update', { id: u, body: { isPermanentlyBounced: false } }],
		// Vitally removes every tag when tags is missing
		['notes.update', { id: u, body: { subject: 'a' } }],
	];
	for (const [id, args] of refused)
		expect([id, accepts(id, args)]).toEqual([id, false]);
	for (const [id, args] of [
		['tasks.create', { body: task }],
		['npsResponses.create', { body: nps }],
		['notes.create', { body: note }],
		['notes.update', { id: u, body: { tags: [] } }],
	] as [Id, object][])
		expect([id, accepts(id, args)]).toEqual([id, true]);
});
it('asks for the parent, match or search value Vitally needs', () => {
	const u = '0b6f1c2e',
		transcript = [{ speaker: { externalId: 'a' }, sentences: [] }];
	const cases: [Id, object, boolean][] = [
		['projects.create', { body: { templateId: u } }, false],
		[
			'projects.create',
			{ body: { templateId: u, accountId: u, organizationId: u } },
			false,
		],
		['projects.create', { body: { templateId: u, organizationId: u } }, true],
		['tasks.create', { body: { name: 'a' } }, false],
		['users.create', { body: { externalId: 'a' } }, false],
		['users.search', {}, false],
		['users.search', { email: 'a', externalId: 'b' }, false],
		['users.search', { emailSubdomain: 'example.org' }, true],
		['customFields.list', { model: 'customObjects' }, false],
		['customFields.list', { model: 'tasks' }, true],
		['customObjectRecords.search', { customObjectId: u }, false],
		[
			'customObjectRecords.search',
			{ customObjectId: u, customFieldValue: 'a' },
			false,
		],
		[
			'customObjectRecords.search',
			{ customObjectId: u, customFieldId: u, customFieldValue: 'a' },
			true,
		],
		['meetings.find', { body: { title: 'a' } }, false],
		[
			'meetings.find',
			{ body: { startDateTime: '2026-01-15T17:00:00Z' } },
			true,
		],
		['transcripts.upload', { body: { transcript } }, false],
		['transcripts.upload', { body: { transcript, meetingId: u } }, true],
		[
			'transcripts.upload',
			{ body: { transcript, recorderCallId: 'a', createIfNotFound: true } },
			false,
		],
		['meetings.addParticipant', { id: u, body: { type: 'attendee' } }, false],
		[
			'meetings.addParticipant',
			{ id: u, body: { type: 'attendee', email: 'a', userId: 'b' } },
			false,
		],
	];
	for (const [id, args, good] of cases)
		expect([id, args, accepts(id, args)]).toEqual([id, args, good]);
});
it('checks dates against the calendar', () => {
	for (const [dueDate, good] of [
		['2026-12-31', true],
		['2026-12-31T17:00:00Z', true],
		['2026-02-30', false],
		['31/12/2026', false],
		['2026-12-31T17:00:00', false],
	] as const)
		expect([
			dueDate,
			accepts('tasks.update', { id: '1', body: { dueDate } }),
		]).toEqual([dueDate, good]);
});
it('keeps a done delete with an empty reply apart from a refused one', async () => {
	reply(new Response(null, { status: 204 }));
	expect(
		await app.vitally.api.customObjectRecords.archive({
			customObjectId: '1',
			recordId: '2',
		}),
	).toBeNull();
	reply(
		Response.json(
			{ error: "Can't unarchive an object that is not archived" },
			{ status: 400 },
		),
	);
	await expect(
		app.vitally.api.customObjectRecords.unarchive({
			customObjectId: '1',
			recordId: '2',
		}),
	).rejects.toMatchObject({ status: 400 });
});
it('warns on every create that an externalId may already be taken', () => {
	for (const id of [
		'accounts',
		'organizations',
		'users',
		'conversations',
		'messages',
		'customObjectRecords',
	].map((g) => g + '.create') as Id[])
		expect([id, endpointMeta[id].description]).toEqual([
			id,
			expect.stringMatching(
				/If the externalId exists, Vitally may change .+ instead\. Upper and lower case count as the same/,
			),
		]);
});
it('looks up any external ID that a create takes', async () => {
	for (const [id, path] of [
		['accounts.get', 'accounts'],
		['organizations.get', 'organizations'],
		['users.get', 'users'],
	] as [Id, string][]) {
		const mock = reply(Response.json({ id: '1', externalId: 'customer/42' }));
		await call(id, { id: 'customer/42' });
		expect(String(mock.mock.calls[0]![0])).toBe(
			'https://acme.rest.vitally.io/resources/' + path + '/customer%2F42',
		);
		mock.mockRestore();
		expect(schemas[id].input.safeParse({ id: '..' }).success).toBe(false);
	}
});
it('links and unlinks by an external ID with a slash', async () => {
	const ids = [
		'projects.linkTask',
		'projects.unlinkTask',
		'customObjectRecords.linkAccount',
		'customObjectRecords.unlinkAccount',
		'customObjectRecords.linkOrganization',
		'customObjectRecords.unlinkOrganization',
	] as const;
	for (const id of ids) {
		const t = wire.find((t) => t.id === id)!,
			name = id.startsWith('projects.') ? 'taskId' : 'recordId';
		const mock = reply(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		await call(id, { ...t.args, [name]: 'crm/42', source: 'salesforce' });
		const url = String(mock.mock.calls[0]![0]);
		expect([id, url]).toEqual([id, expect.stringContaining('/crm%2F42')]);
		expect(url).toContain('source=salesforce');
		mock.mockRestore();
	}
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'admins.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: 'Invalid API Token',
				reqId: '4d995520-001e-11f2-bf04-5124cf668390',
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
	const check = wire.find((t) => t.id === 'admins.list')!;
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
				'accounts.remove',
				'organizations.remove',
				'users.remove',
				'meetings.remove',
				'meetings.addParticipant',
				'meetings.removeParticipant',
				'conversations.remove',
				'messages.remove',
				'notes.remove',
				'tasks.remove',
				'projects.remove',
				'projects.unlinkTask',
				'npsResponses.remove',
				'customObjectRecords.archive',
				'customObjectRecords.unlinkAccount',
				'customObjectRecords.unlinkOrganization',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		[
			'accounts.remove',
			'organizations.remove',
			'users.remove',
			'meetings.remove',
			'meetings.addParticipant',
			'meetings.removeParticipant',
			'conversations.remove',
			'messages.remove',
			'notes.remove',
			'tasks.remove',
			'projects.remove',
			'projects.unlinkTask',
			'npsResponses.remove',
			'customObjectRecords.archive',
			'customObjectRecords.unlinkAccount',
			'customObjectRecords.unlinkOrganization',
		].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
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
