import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { glpi, glpiEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof glpiEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	url: string;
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
	/** Answers to what the plugin reads before it sends this. */
	// Reply bodies differ per operation.
	first?: { status: number; body: unknown }[];
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = {
	baseUrl: 'https://glpi.example.org',
	clientId: 'fixture-id',
	clientSecret: 'fixture-secret',
	username: 'robin',
	key: 'fixture-pass',
};
const plugin = glpi({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).glpi.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The first call signs in; the token then serves every test here.
beforeAll(async () => {
	mock
		.mockReset()
		.mockResolvedValueOnce(
			Response.json({
				token_type: 'Bearer',
				access_token: 'fixture-token',
				expires_in: 3600,
			}),
		)
		.mockResolvedValueOnce(Response.json({ user_id: 2 }));
	await call('session.get', {});
	expect(mock).toHaveBeenCalledTimes(2);
});
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

/** Queues the answers to what an operation reads first. */
const before = (c: Case) => {
	for (const { status, body } of c.first ?? [])
		mock.mockResolvedValueOnce(Response.json(body, { status }));
};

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

it.each(wire)('$id sends $method $url', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	before(c);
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
	expect(mock).toHaveBeenCalledTimes((c.first?.length ?? 0) + 1);
	const [address, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(c.url);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture-token',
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
		Object.keys(glpiEndpointSchemas).sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = glpiEndpointSchemas[example.id][io];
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
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				'a b',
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
		before(c);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', 'null']) {
			before(c);
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			before(c);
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

it('takes no other answer to a change for done', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && !LOOSE.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	const wrong: string[] = [];
	for (const c of changes)
		for (const body of [
			false,
			0,
			'Failed',
			[],
			['error'],
			{ success: 'false' },
			{ status: 'rejected' },
			{ message: 'Not saved' },
			{ detail: 'nope' },
			{ result: 'failed' },
		]) {
			before(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('taken for done'),
				(e) => e,
			);
			if (
				!error.message.includes('Check the outcome before retrying.') ||
				/Not saved|nope/.test(error.message)
			)
				wrong.push(`${c.id} ${JSON.stringify(body)}: ${error.message}`);
			mock.mockReset().mockRejectedValue(new Error('offline'));
		}
	expect(wrong).toEqual([]);
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read' && !v.first) ?? wire[0]!;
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
			before(c);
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
		before(c);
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
			get_client_id: async () => 'id',
			get_client_secret: async () => 'secret',
			get_username: async () => 'Zoë Lee',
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
	'entities.get': ['id'],
	'tickets.get': ['id'],
	'tickets.update': ['id'],
	'tickets.delete': ['id'],
	'changes.get': ['id'],
	'changes.update': ['id'],
	'changes.delete': ['id'],
	'problems.get': ['id'],
	'problems.update': ['id'],
	'problems.delete': ['id'],
	'timeline.list': ['itemtype', 'items_id'],
	'followups.list': ['itemtype', 'items_id'],
	'followups.create': ['itemtype', 'items_id'],
	'followups.get': ['itemtype', 'items_id', 'id'],
	'followups.update': ['itemtype', 'items_id', 'id'],
	'followups.delete': ['itemtype', 'items_id', 'id'],
	'ticketTasks.list': ['itemtype', 'items_id'],
	'ticketTasks.create': ['itemtype', 'items_id'],
	'ticketTasks.get': ['itemtype', 'items_id', 'id'],
	'ticketTasks.update': ['itemtype', 'items_id', 'id'],
	'ticketTasks.delete': ['itemtype', 'items_id', 'id'],
	'solutions.list': ['itemtype', 'items_id'],
	'solutions.create': ['itemtype', 'items_id'],
	'solutions.get': ['itemtype', 'items_id', 'id'],
	'solutions.update': ['itemtype', 'items_id', 'id'],
	'solutions.delete': ['itemtype', 'items_id', 'id'],
	'approvals.list': ['itemtype', 'items_id'],
	'approvals.request': ['itemtype', 'items_id'],
	'approvals.get': ['itemtype', 'items_id', 'id'],
	'approvals.answer': ['itemtype', 'items_id', 'id'],
	'approvals.delete': ['itemtype', 'items_id', 'id'],
	'attachments.list': ['itemtype', 'items_id'],
	'team.list': ['itemtype', 'items_id'],
	'team.add': ['itemtype', 'items_id'],
	'team.remove': ['itemtype', 'items_id'],
	'costs.list': ['itemtype', 'items_id'],
	'costs.create': ['itemtype', 'items_id'],
	'costs.get': ['itemtype', 'items_id', 'id'],
	'costs.update': ['itemtype', 'items_id', 'id'],
	'costs.delete': ['itemtype', 'items_id', 'id'],
	'linkedArticles.list': ['itemtype', 'items_id'],
	'linkedArticles.link': ['itemtype', 'items_id'],
	'linkedArticles.unlink': ['itemtype', 'items_id', 'id'],
	'pendingReasons.get': ['itemtype', 'items_id'],
	'stats.getOverTime': ['itemtype'],
	'stats.groupByField': ['itemtype'],
	'stats.groupByAsset': ['itemtype'],
	'stats.groupByAssetField': ['itemtype'],
	'users.get': ['id'],
	'users.update': ['id'],
	'users.setActive': ['id'],
	'users.delete': ['id'],
	'users.listUsedItems': ['id'],
	'users.listManagedItems': ['id'],
	'groups.get': ['id'],
	'assets.list': ['itemtype'],
	'assets.create': ['itemtype'],
	'assets.get': ['itemtype', 'id'],
	'assets.update': ['itemtype', 'id'],
	'assets.delete': ['itemtype', 'id'],
	'installations.list': ['itemtype', 'items_id'],
	'installations.add': ['itemtype', 'items_id'],
	'installations.remove': ['itemtype', 'items_id', 'id'],
	'assetDetails.listVolumes': ['itemtype', 'items_id'],
	'assetDetails.listOperatingSystems': ['itemtype', 'items_id'],
	'assetDetails.listAntivirus': ['itemtype', 'items_id'],
	'assetDetails.listVirtualMachines': ['itemtype', 'items_id'],
	'assetDetails.listComponents': ['itemtype', 'items_id', 'component'],
	'financials.get': ['itemtype', 'items_id'],
	'financials.create': ['itemtype', 'items_id'],
	'financials.update': ['itemtype', 'items_id'],
	'financials.delete': ['itemtype', 'items_id'],
	'assetContracts.list': ['itemtype', 'items_id'],
	'assetContracts.link': ['itemtype', 'items_id'],
	'assetContracts.unlink': ['itemtype', 'items_id', 'id'],
	'software.get': ['id'],
	'software.update': ['id'],
	'software.delete': ['id'],
	'softwareVersions.list': ['software_id'],
	'softwareVersions.create': ['software_id'],
	'softwareVersions.update': ['software_id', 'id'],
	'softwareVersions.delete': ['software_id', 'id'],
	'licenses.get': ['id'],
	'licenses.update': ['id'],
	'licenses.delete': ['id'],
	'contracts.get': ['id'],
	'contracts.update': ['id'],
	'contracts.delete': ['id'],
	'suppliers.get': ['id'],
	'suppliers.update': ['id'],
	'suppliers.delete': ['id'],
	'budgets.get': ['id'],
	'budgets.update': ['id'],
	'budgets.delete': ['id'],
	'domains.get': ['id'],
	'domains.update': ['id'],
	'domains.delete': ['id'],
	'documents.get': ['id'],
	'documents.update': ['id'],
	'documents.delete': ['id'],
	'certificates.get': ['id'],
	'certificates.update': ['id'],
	'certificates.delete': ['id'],
	'documents.download': ['id'],
	'dropdowns.list': ['itemtype'],
	'dropdowns.create': ['itemtype'],
	'dropdowns.get': ['itemtype', 'id'],
	'dropdowns.update': ['itemtype', 'id'],
	'dropdowns.delete': ['itemtype', 'id'],
	'locations.get': ['id'],
	'locations.update': ['id'],
	'locations.delete': ['id'],
	'itilCategories.get': ['id'],
	'itilCategories.update': ['id'],
	'itilCategories.setAssignee': ['id'],
	'itilCategories.delete': ['id'],
	'projects.get': ['id'],
	'projects.update': ['id'],
	'projects.delete': ['id'],
	'projectTasks.get': ['id'],
	'projectTasks.update': ['id'],
	'projectTasks.delete': ['id'],
	'projectTeam.list': ['project_id'],
	'projectTeam.add': ['project_id'],
	'projectTeam.remove': ['project_id', 'id'],
	'projectItems.list': ['project_id', 'itemtype'],
	'projectItems.link': ['project_id', 'itemtype'],
	'projectItems.unlink': ['project_id', 'itemtype', 'items_id'],
	'articles.get': ['id'],
	'articles.update': ['id'],
	'articles.setFaq': ['id'],
	'articles.delete': ['id'],
	'articleComments.list': ['article_id'],
	'articleComments.create': ['article_id'],
	'articleComments.get': ['article_id', 'id'],
	'articleComments.update': ['article_id', 'id'],
	'articleComments.delete': ['article_id', 'id'],
	'articleRevisions.list': ['article_id'],
	'articleRevisions.get': ['article_id', 'revision'],
	'notes.list': ['itemtype', 'items_id'],
	'notes.create': ['itemtype', 'items_id'],
	'notes.get': ['itemtype', 'items_id', 'id'],
	'notes.update': ['itemtype', 'items_id', 'id'],
	'notes.delete': ['itemtype', 'items_id', 'id'],
	'trash.restore': ['itemtype', 'id'],
	'trash.purge': ['itemtype', 'id'],
};
const LISTS: readonly Id[] = [
	'entities.list',
	'tickets.list',
	'changes.list',
	'problems.list',
	'timeline.list',
	'followups.list',
	'ticketTasks.list',
	'solutions.list',
	'approvals.list',
	'attachments.list',
	'team.list',
	'costs.list',
	'linkedArticles.list',
	'stats.listReports',
	'stats.groupByField',
	'stats.groupByAsset',
	'stats.groupByAssetField',
	'users.list',
	'users.listUsedItems',
	'users.listManagedItems',
	'groups.list',
	'profiles.list',
	'assets.search',
	'assets.list',
	'installations.list',
	'assetDetails.listVolumes',
	'assetDetails.listOperatingSystems',
	'assetDetails.listAntivirus',
	'assetDetails.listVirtualMachines',
	'assetDetails.listComponents',
	'assetContracts.list',
	'software.list',
	'softwareVersions.list',
	'licenses.list',
	'contracts.list',
	'suppliers.list',
	'budgets.list',
	'domains.list',
	'documents.list',
	'certificates.list',
	'dropdowns.list',
	'locations.list',
	'itilCategories.list',
	'projects.list',
	'projectTasks.list',
	'projectTeam.list',
	'projectItems.list',
	'articles.list',
	'articleComments.list',
	'articleRevisions.list',
	'articleCategories.list',
	'notes.list',
	'slas.list',
];
// Their documented answer is text of any kind.
const LOOSE: readonly string[] = [];
