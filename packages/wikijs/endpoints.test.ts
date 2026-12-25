import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { wikijs, wikijsEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof wikijsEndpointSchemas;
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
	/** Answers to what it reads afterwards. */
	// Reply bodies differ per operation.
	after?: unknown[];
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://wiki.example.org', key: 'fixture' };
const plugin = wikijs({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).wikijs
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

/** Queues the answers to what an operation reads afterwards. */
const after = (c: Case) => {
	for (const body of c.after ?? [])
		mock.mockResolvedValueOnce(Response.json(body));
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
	after(c);
	const reply = await call(c.id, c.args);
	const main = c.first?.length ?? 0;
	expect(mock).toHaveBeenCalledTimes(main + 1 + (c.after?.length ?? 0));
	const [address, init] = mock.mock.calls[main]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(c.url);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json'
			? 'application/json'
			: c.encode === 'raw'
				? 'text/plain'
				: null,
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
		Object.keys(wikijsEndpointSchemas).sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = wikijsEndpointSchemas[example.id][io];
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
			after(c);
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
	'approvals.list': ['siteId'],
	'approvals.get': ['siteId', 'submissionId'],
	'approvals.approve': ['siteId', 'submissionId'],
	'approvals.reject': ['siteId', 'submissionId'],
	'approvals.listForPage': ['siteId', 'pageId'],
	'pages.getMySuggestion': ['siteId', 'pageId'],
	'pages.suggestEdit': ['siteId', 'pageId'],
	'files.get': ['siteId', 'assetId'],
	'files.update': ['siteId', 'assetId'],
	'files.delete': ['siteId', 'assetId'],
	'files.download': ['siteId', 'assetId'],
	'files.editImage': ['siteId', 'assetId'],
	'files.upload': ['siteId'],
	'blogs.listPosts': ['siteId'],
	'comments.list': ['siteId', 'pageId'],
	'comments.create': ['siteId', 'pageId'],
	'users.listComments': ['siteId', 'userId'],
	'comments.update': ['siteId', 'commentId'],
	'comments.delete': ['siteId', 'commentId'],
	'annotations.update': ['siteId', 'annotationId'],
	'annotations.delete': ['siteId', 'annotationId'],
	'annotations.setResolved': ['siteId', 'annotationId'],
	'comments.findUsers': ['siteId'],
	'feedback.listIdeas': ['siteId'],
	'feedback.setStatus': ['siteId', 'pageId'],
	'glossary.list': ['siteId'],
	'glossary.create': ['siteId'],
	'glossary.listCategories': ['siteId'],
	'glossary.findByName': ['siteId'],
	'glossary.get': ['siteId', 'termId'],
	'glossary.update': ['siteId', 'termId'],
	'glossary.delete': ['siteId', 'termId'],
	'navigation.getMenu': ['siteId', 'navId'],
	'notifications.list': ['siteId'],
	'notifications.countUnread': ['siteId'],
	'notifications.markRead': ['siteId'],
	'notifications.markAllRead': ['siteId'],
	'notifications.dismiss': ['siteId', 'notificationId'],
	'pages.create': ['siteId'],
	'pages.search': ['siteId'],
	'pages.listTemplates': ['siteId'],
	'pages.readByPath': ['siteId'],
	'pages.listTranslations': ['siteId'],
	'pages.get': ['siteId', 'pageId'],
	'pages.update': ['siteId', 'pageId'],
	'pages.updateDraft': ['siteId', 'pageId'],
	'pages.publish': ['siteId', 'pageId'],
	'pages.unpublish': ['siteId', 'pageId'],
	'pages.delete': ['siteId', 'pageId'],
	'pages.move': ['siteId', 'pageId'],
	'pages.render': ['siteId', 'pageId'],
	'pages.lock': ['siteId', 'pageId'],
	'pages.unlock': ['siteId', 'pageId'],
	'pages.listDeleted': ['siteId'],
	'pages.restore': ['siteId', 'pageId'],
	'pages.listVersions': ['siteId', 'pageId'],
	'pages.getVersion': ['siteId', 'pageId', 'versionId'],
	'pages.findByAlias': ['siteId', 'alias'],
	'pages.getPath': ['siteId', 'pageId'],
	'pages.listBacklinks': ['siteId', 'pageId'],
	'pages.listLinks': ['siteId', 'pageId'],
	'pages.listBrokenLinks': ['siteId'],
	'pages.markReviewed': ['siteId', 'pageId'],
	'pages.rate': ['siteId', 'pageId'],
	'pages.removeRating': ['siteId', 'pageId'],
	'tags.list': ['siteId'],
	'folders.listContents': ['siteId'],
	'pages.list': ['siteId'],
	'folders.get': ['siteId', 'folderId'],
	'folders.rename': ['siteId', 'folderId'],
	'folders.delete': ['siteId', 'folderId'],
	'folders.create': ['siteId'],
	'folders.move': ['siteId', 'folderId'],
	'folders.duplicate': ['siteId', 'folderId'],
	'users.getProfile': ['userId'],
	'pages.watch': ['siteId', 'pageId'],
	'pages.unwatch': ['siteId', 'pageId'],
	'pages.listWatched': ['siteId'],
};
const LISTS: readonly Id[] = [
	'approvals.listForPage',
	'comments.list',
	'users.listComments',
	'feedback.listIdeas',
	'notifications.list',
	'pages.listTranslations',
];
// What they read afterwards tells whether it is done.
const LOOSE: readonly string[] = [];
