import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { zammad, zammadEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof zammadEndpointSchemas;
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
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://support.example.org', key: 'fixture' };
const plugin = zammad({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the tree is read by name. Every operation
// takes and gives something else: its own schemas check both.
const api: Record<
	string,
	Record<string, (args: never) => Promise<unknown>>
> = createCorsair({ plugins: [plugin] }).zammad.api;
// Wrong arguments are tried too, so nothing is known about them here.
const call = (id: Id, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args as never);
};
const mock = jest.spyOn(globalThis, 'fetch');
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
	expect(url.origin + url.pathname).toBe(
		`https://support.example.org${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Token token=fixture',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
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
		Object.keys(zammadEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = zammadEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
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

it('takes only no answer or the documented one for a finished change', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeNull();
		}
		for (const [body, words] of [
			['0', 'does not know'],
			['false', 'does not know'],
			['"Failed"', 'does not know'],
			['["private"]', 'does not know'],
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('takes a bare word or number for no result of a change', async () => {
	for (const c of wire.filter(
		(v) => v.risk !== 'read' && v.accept === 'application/json',
	))
		for (const body of ['0', 'false', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'credentials'],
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
			expect(error.message).toContain(
				route.own ? 'does not know' : 'the answer reports an error',
			);
			expect(error.message).not.toContain('private');
		}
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
			get_base_url: async () => 'https://a.example',
			get_api_key: async () => 'stored',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'tickets.get': ['id'],
	'tickets.update': ['id'],
	'tickets.moveToGroup': ['id'],
	'tickets.setCustomer': ['id'],
	'tickets.delete': ['id'],
	'tickets.getHistory': ['id'],
	'tickets.merge': ['source_ticket_id', 'target_ticket_number'],
	'tickets.summarize': ['id'],
	'articles.listByTicket': ['id'],
	'articles.get': ['id'],
	'articles.setVisibility': ['id'],
	'articles.delete': ['id'],
	'articles.getAttachment': ['ticket_id', 'article_id', 'id'],
	'articles.getRawEmail': ['id'],
	'tags.rename': ['id'],
	'tags.delete': ['id'],
	'mentions.unfollow': ['id'],
	'timeEntries.list': ['ticket_id'],
	'timeEntries.create': ['ticket_id'],
	'timeEntries.get': ['ticket_id', 'id'],
	'timeEntries.update': ['ticket_id', 'id'],
	'timeEntries.delete': ['ticket_id', 'id'],
	'timeReports.byActivity': ['year', 'month'],
	'timeReports.byTicket': ['year', 'month'],
	'timeReports.byCustomer': ['year', 'month'],
	'timeReports.byOrganization': ['year', 'month'],
	'timeTypes.update': ['id'],
	'users.get': ['id'],
	'users.update': ['id'],
	'users.setLogin': ['id'],
	'users.setActive': ['id'],
	'users.setRoles': ['id'],
	'users.setGroups': ['id'],
	'users.setOrganizations': ['id'],
	'users.delete': ['id'],
	'users.getHistory': ['id'],
	'organizations.get': ['id'],
	'organizations.update': ['id'],
	'organizations.setSharing': ['id'],
	'organizations.setMembers': ['id'],
	'organizations.setActive': ['id'],
	'organizations.delete': ['id'],
	'organizations.getHistory': ['id'],
	'groups.get': ['id'],
	'groups.update': ['id'],
	'groups.delete': ['id'],
	'roles.get': ['id'],
	'roles.update': ['id'],
	'states.get': ['id'],
	'states.update': ['id'],
	'states.delete': ['id'],
	'priorities.get': ['id'],
	'priorities.update': ['id'],
	'priorities.delete': ['id'],
	'overviews.get': ['id'],
	'overviews.update': ['id'],
	'overviews.delete': ['id'],
	'macros.get': ['id'],
	'macros.update': ['id'],
	'macros.delete': ['id'],
	'triggers.get': ['id'],
	'triggers.update': ['id'],
	'triggers.delete': ['id'],
	'jobs.get': ['id'],
	'jobs.update': ['id'],
	'jobs.delete': ['id'],
	'jobs.run': ['id'],
	'slas.get': ['id'],
	'slas.update': ['id'],
	'slas.delete': ['id'],
	'calendars.get': ['id'],
	'calendars.update': ['id'],
	'calendars.delete': ['id'],
	'textModules.get': ['id'],
	'textModules.update': ['id'],
	'textModules.delete': ['id'],
	'templates.get': ['id'],
	'templates.update': ['id'],
	'templates.delete': ['id'],
	'webhooks.get': ['id'],
	'webhooks.update': ['id'],
	'webhooks.delete': ['id'],
	'reportProfiles.get': ['id'],
	'reportProfiles.update': ['id'],
	'reportProfiles.delete': ['id'],
	'workflows.get': ['id'],
	'workflows.update': ['id'],
	'workflows.delete': ['id'],
	'signatures.get': ['id'],
	'signatures.update': ['id'],
	'emailAddresses.get': ['id'],
	'emailAddresses.update': ['id'],
	'emailAddresses.delete': ['id'],
	'objects.get': ['id'],
	'objects.update': ['id'],
	'objects.delete': ['id'],
	'notifications.get': ['id'],
	'notifications.setSeen': ['id'],
	'notifications.delete': ['id'],
	'checklists.get': ['id'],
	'checklists.update': ['id'],
	'checklists.delete': ['id'],
	'checklistItems.get': ['id'],
	'checklistItems.update': ['id'],
	'checklistItems.delete': ['id'],
	'checklistTemplates.get': ['id'],
	'checklistTemplates.update': ['id'],
	'checklistTemplates.delete': ['id'],
	'sharedDrafts.get': ['ticket_id'],
	'sharedDrafts.set': ['ticket_id'],
	'sharedDrafts.delete': ['ticket_id'],
	'knowledgeBase.get': ['kb'],
	'knowledgeBase.update': ['kb'],
	'knowledgeBase.getPermissions': ['kb'],
	'knowledgeBase.setPermissions': ['kb'],
	'kbCategories.get': ['kb', 'id'],
	'kbCategories.update': ['kb', 'id'],
	'kbCategories.delete': ['kb', 'id'],
	'kbCategories.create': ['kb'],
	'kbCategories.getPermissions': ['kb', 'id'],
	'kbCategories.setPermissions': ['kb', 'id'],
	'kbCategories.reorderRoot': ['kb'],
	'kbCategories.reorderChildren': ['kb', 'id'],
	'kbCategories.reorderAnswers': ['kb', 'id'],
	'kbAnswers.get': ['kb', 'id'],
	'kbAnswers.update': ['kb', 'id'],
	'kbAnswers.delete': ['kb', 'id'],
	'kbAnswers.create': ['kb'],
	'kbAnswers.publish': ['kb', 'id'],
	'kbAnswers.makeInternal': ['kb', 'id'],
	'kbAnswers.archive': ['kb', 'id'],
	'kbAnswers.unarchive': ['kb', 'id'],
	'kbAnswers.addAttachment': ['kb', 'answer'],
	'kbAnswers.deleteAttachment': ['kb', 'answer', 'id'],
	'auditLogs.get': ['id'],
	'privacyTasks.get': ['id'],
};
const LISTS: readonly Id[] = [
	'tickets.search',
	'tickets.filter',
	'users.search',
	'organizations.search',
	'groups.search',
	'roles.search',
	'overviews.search',
	'macros.search',
	'triggers.search',
	'jobs.search',
	'textModules.search',
	'templates.search',
	'webhooks.search',
	'reportProfiles.search',
	'workflows.search',
	'knowledgeBase.search',
	'auditLogs.search',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
