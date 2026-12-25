import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { nifty, niftyEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof niftyEndpointSchemas;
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
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'nft_user_fixture' };
const plugin = nifty({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).nifty.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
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
		`https://openapi.niftypm.com/api/v3${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer nft_user_fixture',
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
		Object.keys(niftyEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = niftyEndpointSchemas[example.id][io];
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

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '{"id":1}', '[]', 'true']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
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
			expect(error.message).toContain('the answer reports an error');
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
		keys: { get_api_key: async () => 'stored' },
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
	'activities.get': ['id'],
	'actors.get': ['id'],
	'chats.get': ['id'],
	'chats.update': ['id'],
	'chats.delete': ['id'],
	'checkIns.get': ['id'],
	'checkIns.update': ['id'],
	'checkIns.delete': ['id'],
	'checkIns.addAssignees': ['id'],
	'checkIns.removeAssignees': ['id'],
	'checkIns.addSubscribers': ['id'],
	'checkIns.removeSubscribers': ['id'],
	'checkInRequests.get': ['id'],
	'checkInRequests.delete': ['id'],
	'checkInRequests.addAssignees': ['id'],
	'checkInRequests.removeAssignees': ['id'],
	'checklists.get': ['id'],
	'checklists.update': ['id'],
	'checklists.delete': ['id'],
	'checklistItems.get': ['id'],
	'checklistItems.update': ['id'],
	'checklistItems.delete': ['id'],
	'customFields.get': ['id'],
	'documents.get': ['id'],
	'documents.update': ['id'],
	'documents.delete': ['id'],
	'documents.addLabels': ['id'],
	'documents.removeLabels': ['id'],
	'documents.getContent': ['id'],
	'documents.append': ['id'],
	'documents.editText': ['id'],
	'documents.restore': ['id'],
	'files.get': ['id'],
	'files.update': ['id'],
	'files.delete': ['id'],
	'files.addSubscribers': ['id'],
	'files.removeSubscribers': ['id'],
	'files.addLabels': ['id'],
	'files.removeLabels': ['id'],
	'files.restore': ['id'],
	'forms.get': ['id'],
	'goals.get': ['id'],
	'goals.update': ['id'],
	'goals.setAccess': ['id'],
	'goals.delete': ['id'],
	'goalGroups.get': ['id'],
	'goalGroups.update': ['id'],
	'goalGroups.delete': ['id'],
	'labels.get': ['id'],
	'labels.update': ['id'],
	'labels.delete': ['id'],
	'labels.restore': ['id'],
	'lists.get': ['id'],
	'lists.update': ['id'],
	'lists.delete': ['id'],
	'lists.addAssignees': ['id'],
	'lists.removeAssignees': ['id'],
	'lists.hideFromRoles': ['id'],
	'lists.showToRoles': ['id'],
	'lists.addGoals': ['id'],
	'lists.removeGoals': ['id'],
	'members.get': ['id'],
	'members.update': ['id'],
	'members.setRole': ['id'],
	'members.remove': ['id'],
	'messages.get': ['id'],
	'messages.update': ['id'],
	'messages.delete': ['id'],
	'messages.restore': ['id'],
	'notifications.get': ['id'],
	'portfolios.get': ['id'],
	'portfolios.update': ['id'],
	'portfolios.setOwner': ['id'],
	'portfolios.delete': ['id'],
	'portfolios.addMembers': ['id'],
	'portfolios.removeMembers': ['id'],
	'portfolios.restore': ['id'],
	'projects.get': ['id'],
	'projects.update': ['id'],
	'projects.setAccess': ['id'],
	'projects.delete': ['id'],
	'projects.transfer': ['id'],
	'projects.addMember': ['id'],
	'projects.removeMember': ['id'],
	'projects.restore': ['id'],
	'projectActivities.get': ['id'],
	'projectFolders.get': ['id'],
	'projectFolders.update': ['id'],
	'projectFolders.delete': ['id'],
	'recurringRules.get': ['id'],
	'recurringRules.update': ['id'],
	'recurringRules.delete': ['id'],
	'reminders.get': ['id'],
	'reminders.update': ['id'],
	'reminders.delete': ['id'],
	'roles.get': ['id'],
	'roles.update': ['id'],
	'roles.delete': ['id'],
	'statuses.get': ['id'],
	'statuses.update': ['id'],
	'statuses.setRules': ['id'],
	'statuses.delete': ['id'],
	'statuses.addApprovers': ['id'],
	'statuses.removeApprovers': ['id'],
	'statuses.hideFromRoles': ['id'],
	'statuses.showToRoles': ['id'],
	'tasks.get': ['id'],
	'tasks.update': ['id'],
	'tasks.replaceLinks': ['id'],
	'tasks.move': ['id'],
	'tasks.setClientVisible': ['id'],
	'tasks.delete': ['id'],
	'tasks.addAssignees': ['id'],
	'tasks.removeAssignees': ['id'],
	'tasks.addLabels': ['id'],
	'tasks.removeLabels': ['id'],
	'tasks.addSubscribers': ['id'],
	'tasks.removeSubscribers': ['id'],
	'tasks.hideFromRoles': ['id'],
	'tasks.showToRoles': ['id'],
	'tasks.addConnectedTasks': ['id'],
	'tasks.removeConnectedTasks': ['id'],
	'tasks.attachDocument': ['id'],
	'tasks.detachDocument': ['id'],
	'taskHandoffs.get': ['id'],
	'taskHandoffs.delete': ['id'],
	'taskRequests.get': ['id'],
	'taskRequests.edit': ['id'],
	'taskRequests.respond': ['id'],
	'taskRequests.askAgain': ['id'],
	'taskRequests.decline': ['id'],
	'taskRequests.askForInfo': ['id'],
	'taskRequests.withdraw': ['id'],
	'taskRequests.discard': ['id'],
	'taskRequests.retryStep': ['id'],
	'taskRequests.stageUpload': ['id'],
	'timeEntries.get': ['id'],
	'timeEntries.update': ['id'],
	'timeEntries.delete': ['id'],
	'webhooks.get': ['id'],
	'webhooks.update': ['id'],
	'webhooks.delete': ['id'],
	'webhooks.test': ['id'],
	'webhooks.rotateSecret': ['id'],
	'webhooks.listDeliveries': ['id'],
	'webhooks.restore': ['id'],
};
const LISTS: readonly Id[] = [
	'activities.list',
	'actors.list',
	'chats.list',
	'chats.search',
	'checkIns.list',
	'checkIns.search',
	'checkInRequests.list',
	'checklists.list',
	'checklistItems.list',
	'customFields.list',
	'documents.list',
	'documents.search',
	'files.list',
	'files.search',
	'forms.list',
	'goals.list',
	'goals.search',
	'goalGroups.list',
	'goalGroups.search',
	'labels.list',
	'labels.search',
	'lists.list',
	'lists.search',
	'members.list',
	'messages.list',
	'messages.search',
	'notifications.list',
	'portfolios.list',
	'portfolios.search',
	'projects.list',
	'projects.search',
	'projectActivities.list',
	'projectFolders.list',
	'recurringRules.list',
	'reminders.list',
	'roles.list',
	'roles.search',
	'statuses.list',
	'statuses.search',
	'tasks.list',
	'tasks.search',
	'tasks.getInputSchema',
	'taskHandoffs.list',
	'taskRequests.list',
	'timeEntries.list',
	'timeEntries.search',
	'webhooks.list',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = ['files.upload', 'taskRequests.stageUpload'];
