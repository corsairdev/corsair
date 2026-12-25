import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { doublehq, doublehqEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof doublehqEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	/** A type the route wants although it has no body. */
	contentType?: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = { clientId: 'fixture-id', clientSecret: 'fixture-secret' };
const plugin = doublehq({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).doublehq
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The plugin keeps one token, so the tests below see only their own request.
beforeAll(async () => {
	mock.mockImplementation(async (address, init) => {
		if (String(address) !== 'https://api.doublehq.com/oauth/token')
			return new Response(null, { status: 404 });
		expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual(
			{
				grant_type: 'client_credentials',
				client_id: 'fixture-id',
				client_secret: 'fixture-secret',
			},
		);
		return Response.json({ access_token: 'granted', expires_in: 86400 });
	});
	await call('clients.count', {}).catch(() => undefined);
	expect(mock).toHaveBeenCalledTimes(2);
});
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://api.doublehq.com${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer granted',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.contentType ?? (c.encode === 'json' ? 'application/json' : null),
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(doublehqEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(4);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = doublehqEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			refused.push(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
	expect(refused).toEqual([]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				...['..', '.', 'a/b', 'a\\b', '', 'a\nb', '%2e%2e', 'a%2Fb', 'a%252Fb'],
				...((routes[c.id] as Route).names?.includes(name)
					? [' ', ' .. ']
					: ['a b', 'a?b', 'a#b']),
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'true', '{"success":true}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['{"status":"error"}', 'the answer reports an error'],
			['{"message":"private"}', 'a shape this operation does not know'],
		] as const) {
			// Where a reply is documented as an open object, a message is one.
			const schema: z.ZodType = doublehqEndpointSchemas[c.id].output;
			if (
				body.includes('message') &&
				schema.safeParse(JSON.parse(body)).success
			)
				continue;
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'failed' }));
		if (
			!(doublehqEndpointSchemas[c.id].output as z.ZodType).safeParse({
				id: 7,
				status: 'failed',
			}).success
		)
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
	}
});

it('does not take a bare false, 0 or word for a finished change', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			!SCALAR.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of ['false', '0', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('tells a refused change from a record whose own status is "Failed"', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const status of ['error', 'failed'])
			for (const more of [{}, { request_id: 'r1' }, { id: null }]) {
				mock.mockResolvedValueOnce(Response.json({ status, ...more }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					'the answer reports an error',
				);
			}
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'Failed' }));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_client_id: async () => 'stored',
			get_client_secret: async () => 'secret',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ clientId: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_client_id: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'closes.listForClient': ['clientId'],
	'closes.create': ['clientId'],
	'files.listWithLinks': ['clientId'],
	'clients.get': ['clientId'],
	'clients.getAssignments': ['clientId'],
	'clients.listContacts': ['clientId'],
	'clients.listAttachments': ['clientId'],
	'clients.getDetails': ['clientId'],
	'clients.replaceDetails': ['clientId'],
	'contacts.get': ['contactId'],
	'contacts.rename': ['contactId'],
	'contacts.setAccess': ['contactId'],
	'notes.get': ['digitalNoteId'],
	'files.list': ['clientId'],
	'files.createFolder': ['clientId'],
	'files.upload': ['clientId'],
	'files.count': ['clientId'],
	'files.rename': ['clientId', 'nodeId'],
	'files.move': ['clientId', 'nodeId'],
	'files.trash': ['clientId', 'nodeId'],
	'webhooks.delete': ['hookId'],
	'metrics.listTabs': ['clientId'],
	'metrics.createTab': ['clientId'],
	'metrics.renameTab': ['clientId', 'tabId'],
	'metrics.deleteTab': ['clientId', 'tabId'],
	'metrics.listVariables': ['clientId'],
	'metrics.createVariable': ['clientId', 'tabId'],
	'metrics.updateVariable': ['clientId', 'tabId', 'variableId'],
	'metrics.deleteVariable': ['clientId', 'tabId', 'variableId'],
	'metrics.listVisuals': ['clientId'],
	'metrics.createVisual': ['clientId'],
	'metrics.arrangeVisuals': ['clientId'],
	'metrics.updateVisual': ['clientId', 'visualId'],
	'metrics.deleteVisual': ['clientId', 'visualId'],
	'organizers.applyTemplate': ['templateId'],
	'organizers.applyTemplateAndPublish': ['templateId'],
	'organizers.get': ['organizerId'],
	'organizers.rename': ['organizerId'],
	'organizers.setVisibility': ['organizerId'],
	'organizers.replaceContent': ['organizerId'],
	'organizers.complete': ['organizerId'],
	'organizers.getResponses': ['organizerId'],
	'organizers.updateResponses': ['organizerId'],
	'posts.get': ['postId'],
	'properties.listForColumn': ['propertyColumnId'],
	'properties.countForColumn': ['propertyColumnId'],
	'properties.listForClient': ['clientId'],
	'properties.create': ['clientId'],
	'properties.countForClient': ['clientId'],
	'properties.update': ['clientId', 'propertyId'],
	'properties.delete': ['clientId', 'propertyId'],
	'reports.getProfitAndLoss': ['clientId'],
	'reports.getBalanceSheet': ['clientId'],
	'reports.getCashFlow': ['clientId'],
	'tasks.get': ['taskId'],
	'tasks.update': ['taskId'],
	'customTasks.get': ['taskId'],
	'customTasks.update': ['taskId'],
	'users.get': ['userId'],
	'users.rename': ['userId'],
	'users.setAccess': ['userId'],
	'users.delete': ['userId'],
	'users.listBranches': ['userId'],
	'users.grantBranch': ['userId', 'branchId'],
	'users.revokeBranch': ['userId', 'branchId'],
	'users.setPersonalInbox': ['userId'],
	'users.setEmailAccess': ['userId'],
};
const LISTS: readonly Id[] = [
	'branches.list',
	'emails.list',
	'metrics.listTabs',
	'metrics.listVariables',
	'metrics.listVisuals',
	'organizers.list',
	'organizers.listTemplates',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = ['files.upload'];
