import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import type { Raw } from './client';
import { API_VERSION } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { scispace, scispaceEndpointSchemas } from './index';
import type { Reply } from './mock';
import { answer, api, FILE, failure, KEY, sent } from './mock';

type Id = keyof typeof scispaceEndpointSchemas;
// Requests and answers copied from SciSpace's own documentation. They differ per operation.
const examples: {
	id: Id;
	from: string;
	input?: Raw;
	output?: Raw;
}[] = JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const published = (id: Id) => {
	const found = examples.find((e) => e.id === id && 'output' in e);
	if (!found) throw new Error(`No published answer for ${id}`);
	// Compared with what comes out, whatever it is.
	return found.output as object;
};

const TASK = 'task_8f3c1a5d2b7e4c9a8d6f0e1b3a5c7d9e';
const question = { query: 'Which targets look promising in pediatric AML?' };

const cases = [
	{
		id: 'papers.search',
		run: () =>
			api.papers.search({
				query: 'climate change',
				filters: { year: { gte: 2020, lte: 2024 }, is_open_access: true },
				page: 2,
				page_size: 50,
			}),
		sends: 'POST /v1/search',
		body: {
			query: 'climate change',
			filters: { year: { gte: 2020, lte: 2024 }, is_open_access: true },
			page: 2,
			page_size: 50,
		},
	},
	{
		id: 'tasks.create',
		run: () =>
			api.tasks.create({
				input: question,
				sources: [
					{ type: 'files', paths: ['/Trials'], ids: [FILE.id] },
					{ type: 'papers', databases: ['pubmed'], paper_count: 20 },
				],
				metadata: { project: 'aml' },
			}),
		sends: 'POST /v1/tasks',
		body: {
			input: question,
			sources: [
				{ type: 'files', paths: ['/Trials'], ids: [FILE.id] },
				{ type: 'papers', databases: ['pubmed'], paper_count: 20 },
			],
			metadata: { project: 'aml' },
		},
	},
	{
		id: 'tasks.followUp',
		run: () => api.tasks.followUp({ task_id: TASK, input: question }),
		sends: 'POST /v1/tasks',
		body: { task_id: TASK, input: question },
		answers: published('tasks.create'),
	},
	{
		id: 'tasks.get',
		run: () => api.tasks.get({ task_id: TASK }),
		sends: `GET /v1/tasks/${TASK}`,
	},
	{
		id: 'tasks.stop',
		run: () => api.tasks.stop({ task_id: TASK }),
		sends: `POST /v1/tasks/${TASK}/stop`,
	},
	{
		id: 'files.list',
		run: () =>
			api.files.list({
				path: '/R&D + 100%/Phase 2',
				recursive: false,
				sort_by: 'updated_at',
				sort_order: 'desc',
				page: 1,
				page_size: 5,
			}),
		sends:
			'GET /v1/files?path=%2FR%26D+%2B+100%25%2FPhase+2&recursive=false&sort_by=updated_at&sort_order=desc&page=1&page_size=5',
	},
	{
		id: 'files.get',
		run: () => api.files.get({ file_id: FILE.id }),
		sends: `GET /v1/files/${FILE.id}`,
	},
	{
		id: 'files.move',
		run: () => api.files.move({ file_id: FILE.id, new_path: '/Archive/a.txt' }),
		sends: `PATCH /v1/files/${FILE.id}`,
		body: { new_path: '/Archive/a.txt' },
	},
] satisfies {
	id: Id;
	run: () => Reply;
	sends: string;
	body?: object;
	answers?: object;
}[];

it.each(cases)('$id sends $sends', async (c) => {
	const reply = 'answers' in c ? c.answers : published(c.id);
	answer(Response.json(reply));
	expect(await c.run()).toEqual(reply);
	const [request] = sent;
	expect(sent).toHaveLength(1);
	expect(`${request!.method} ${request!.url}`).toBe(
		c.sends.replace(' ', ' https://api.scispace.com'),
	);
	expect(request!.headers.get('api-key')).toBe(KEY);
	expect(request!.headers.get('SciSpace-Version')).toBe(API_VERSION);
	expect(request!.redirect).toBe('error');
	const body = await request!.text();
	expect(body ? JSON.parse(body) : undefined).toEqual(
		'body' in c ? c.body : undefined,
	);
	expect(request!.headers.get('Content-Type')).toBe(
		'body' in c ? 'application/json' : null,
	);
});

it('takes every request and answer in the documentation of SciSpace', () => {
	expect(examples.filter((e) => 'input' in e).length).toBeGreaterThan(15);
	expect(examples.filter((e) => 'output' in e).length).toBeGreaterThan(8);
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = scispaceEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io} from ${example.from}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
		// Nothing is dropped or changed on the way.
		expect(parsed.data).toEqual(example[io]);
	}
});

const none = async () => {
	throw new Error('this should have been refused');
};
const caught = (promise: Reply) =>
	promise.then(none).catch((error: Error) => error);

describe('refuses before anything is sent', () => {
	const task = (more: object) => () =>
		// These are wrong on purpose, so the types have to let them through.
		api.tasks.create({ input: question, ...more } as never);
	it.each<[string, () => Reply, string]>([
		['a blank query', () => api.papers.search({ query: '  ' }), 'query'],
		[
			'closed papers only, which SciSpace cannot do',
			() =>
				api.papers.search({
					query: 'x',
					filters: { is_open_access: false as never },
				}),
			'filters.is_open_access',
		],
		[
			'eq beside gte',
			() =>
				api.papers.search({
					query: 'x',
					filters: { year: { eq: 2020, gte: 2019 } },
				}),
			'give eq alone',
		],
		[
			'years the wrong way round',
			() =>
				api.papers.search({
					query: 'x',
					filters: { year: { gte: 2024, lte: 2020 } },
				}),
			'later than lte',
		],
		[
			'two papers sources',
			task({ sources: [{ type: 'papers' }, { type: 'papers' }] }),
			'one papers source at most',
		],
		[
			'a files source without files',
			task({ sources: [{ type: 'files' }] }),
			'1 to 10 paths and ids',
		],
		[
			'a files source with 11',
			task({
				sources: [
					{ type: 'files', ids: Array.from({ length: 11 }, () => FILE.id) },
				],
			}),
			'1 to 10 paths and ids',
		],
		[
			'databases on a files source',
			task({
				sources: [{ type: 'files', paths: ['/a'], databases: ['arxiv'] }],
			}),
			'databases',
		],
		['a follow-up through tasks.create', task({ task_id: TASK }), 'task_id'],
		[
			'17 labels',
			task({
				metadata: Object.fromEntries(
					Array.from({ length: 17 }, (_, i) => [`k${i}`, 'v']),
				),
			}),
			'at most 16',
		],
		[
			'an ID that leaves its place in the address',
			() => api.files.get({ file_id: 'file_a/../../tasks' }),
			'file_id',
		],
		[
			'an encoded slash in an ID',
			() => api.tasks.stop({ task_id: 'task_a%2Fb' }),
			'task_id',
		],
		...[
			'note.txt',
			'/',
			'/a//b.txt',
			'/a/../b.txt',
			'/a/',
			'/a\nb.txt',
			`/${'é'.repeat(128)}`,
			`/${Array.from({ length: 9 }, () => 'a'.repeat(100)).join('/')}/b`,
		].map((path): [string, () => Reply, string] => [
			`the path ${JSON.stringify(path.slice(0, 20))}`,
			() => api.files.move({ file_id: FILE.id, new_path: path }),
			'a path starts with /',
		]),
	])('%s', async (_, run, words) => {
		const error = await caught(run());
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain(words);
		expect(error.message).toContain('nothing was sent');
		expect(sent).toHaveLength(0);
	});
	it('without repeating a label that somebody made up', async () => {
		const error = await caught(
			api.tasks.create({
				input: question,
				metadata: { 'ana@example.org': 'x'.repeat(513) },
			}),
		);
		expect(error.message).toContain('metadata.[name]');
		expect(error.message).not.toContain('ana@');
		// The same for a field that does not exist.
		const extra = await caught(
			api.papers.search({ query: 'x', 'ana@example.org': 1, q: 2 } as never),
		);
		expect(extra.message).toContain('there is no field [name], q');
		expect((extra as ApiError).body.message).not.toContain('ana@');
		expect(sent).toHaveLength(0);
	});
	it('but takes whole folders as a source, also the top', async () => {
		answer(Response.json(published('tasks.create')));
		const sources = [
			{ type: 'files' as const, paths: ['/', '/Trials/', '/Trials/a.pdf'] },
		];
		await api.tasks.create({ input: question, sources });
		expect(await sent[0]!.json()).toMatchObject({ sources });
	});
	it('but takes long names and folders with a slash at the end', async () => {
		answer(Response.json(FILE), Response.json({ data: [], total: 0 }));
		await api.files.move({
			file_id: FILE.id,
			new_path: `/é/${'a'.repeat(255)}`,
		});
		await api.files.list({ path: '/Trials/' });
		expect(sent).toHaveLength(2);
	});
});

describe('says what went wrong', () => {
	it.each([
		[401, 'unauthorized', 'did not accept the API key'],
		[402, 'insufficient_balance', 'Add credits under Billing'],
		[404, 'resource_not_found', 'no such file, folder or task'],
		[409, 'invalid_state', 'tasks.stop'],
		[409, 'name_conflict', 'already belongs'],
		[410, 'events_expired', 'tasks.get'],
		[400, 'a_new_code', 'a value was not accepted'],
		[418, 'a_new_code', 'the request was not accepted'],
	])('%i %s', async (status, code, words) => {
		answer(failure(status, code, 'sources[0].paths[1]'));
		const error = await caught(api.tasks.create({ input: question }));
		// A status below 500 says that nothing was done.
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: { code } });
		expect(error.message).toContain(words);
		expect(error.message).toContain('Check sources[0].paths[1].');
		expect(error.message).not.toContain('private');
		// Hub shows the first 200 characters of this one.
		const { message } = (error as ApiError).body;
		expect(message).toContain(words);
		expect(message.length).toBeLessThan(200);
	});

	it('also when the gateway answers in its own way', async () => {
		answer(
			Response.json({ message: 'private', request_id: 'a' }, { status: 401 }),
			new Response('<html>private</html>', { status: 414 }),
		);
		expect(await caught(api.files.list({}))).toMatchObject({
			status: 401,
			message: expect.stringContaining('did not accept the API key'),
		});
		expect(await caught(api.files.list({}))).toMatchObject({
			status: 414,
			message: expect.not.stringContaining('private'),
		});
	});

	it('leaves out a field name that is more than a name', async () => {
		answer(failure(400, 'invalid_parameter', 'x y ana@example.org'));
		const error = await caught(api.files.list({}));
		expect(error.message).not.toContain('ana@');
	});
});

describe('when nobody knows whether a change went through', () => {
	const unclear = [
		() => new Error('socket closed at a private address'),
		() => failure(502, 'bad_gateway'),
		() => new Response('not json'),
		() => Response.json({ status: 'queued' }),
	];
	it.each([
		['tasks.create', () => api.tasks.create({ input: question }), 'Logs'],
		[
			'tasks.followUp',
			() => api.tasks.followUp({ task_id: TASK, input: question }),
			'tasks.get',
		],
		['tasks.stop', () => api.tasks.stop({ task_id: TASK }), 'tasks.get'],
		[
			'files.move',
			() => api.files.move({ file_id: FILE.id, new_path: '/b' }),
			'files.get',
		],
	] as const)('%s says where to look', async (_, run, where) => {
		for (const next of unclear) {
			answer(next());
			const error = await caught(run());
			// No status: one below 500 would say that nothing was done.
			expect(error).toMatchObject({ name: 'SciSpaceUnclearError' });
			expect(error).not.toHaveProperty('status');
			expect(error.message).toContain(where);
			expect(error.message).not.toContain('private');
			const { message } = (error as Error & { body: { message: string } }).body;
			expect(message.length).toBeLessThan(200);
		}
	});
	it('a read only failed', async () => {
		for (const next of unclear) {
			answer(next());
			const error = await caught(api.tasks.get({ task_id: TASK }));
			expect(error).toBeInstanceOf(ApiError);
			expect(error.message).not.toContain('before you send it again');
		}
	});
});

describe('too many requests', () => {
	const limited = (code: string, wait: string) => () => {
		const response = failure(429, code);
		response.headers.set('Retry-After', wait);
		return response;
	};
	it('waits as told and sends it again', async () => {
		answer(
			limited('rate_limit_exceeded', '0'),
			Response.json(published('tasks.create')),
		);
		await api.tasks.create({ input: question });
		expect(sent).toHaveLength(2);
	});
	it('does not wait for a spend limit, or for more than a minute', async () => {
		answer(limited('spend_limit_exceeded', '0'));
		const error = await caught(api.papers.search({ query: 'x' }));
		expect(error.message).toContain('monthly spend limit');
		answer(limited('rate_limit_exceeded', '61'));
		await caught(api.papers.search({ query: 'x' }));
		expect(sent).toHaveLength(2);
	});
	it('sends nothing else again', async () => {
		answer(failure(503, 'service_unavailable'));
		await caught(api.files.list({}));
		expect(sent).toHaveLength(1);
		expect(await errorHandlers.DEFAULT.handler()).toEqual({ maxRetries: 0 });
	});
});

it('asks for approval where money or content is at stake', () => {
	const risky = Object.entries(endpointMeta)
		.filter(([, { riskLevel }]) => riskLevel === 'destructive')
		.map(([id]) => id);
	expect(risky.sort()).toEqual([
		'files.delete',
		'files.replace',
		'tasks.create',
		'tasks.followUp',
		'tasks.stop',
	]);
});

it('names real operations and arguments for following a task', () => {
	for (const id of ['tasks.create', 'tasks.followUp'] as const) {
		const { job } = endpointMeta[id];
		expect(published('tasks.create')).toHaveProperty(job.idPath);
		const { op, idArg, statusPath, done, failed } = job.status;
		const input = { [idArg]: TASK };
		expect(
			scispaceEndpointSchemas[op as Id].input.safeParse(input).success,
		).toBe(true);
		expect(
			scispaceEndpointSchemas[job.cancel!.op as Id].input.safeParse(input)
				.success,
		).toBe(true);
		expect([...done, ...failed]).toContain(
			(published('tasks.get') as Record<string, string>)[statusPath],
		);
	}
});

describe('the key', () => {
	const plugin = scispace({ key: 'from-options' });
	const build = (ctx: object, source: 'endpoint' | 'webhook' = 'endpoint') =>
		// Only what the key builder reads is here, not a whole context.
		Promise.resolve(
			plugin.keyBuilder!({ tenantId: 'default', ...ctx } as never, source),
		);
	it('is the stored one first, and the one in the options for a single tenant', async () => {
		const keys = { get_api_key: async () => 'stored' };
		expect(await build({ hasExplicitAccount: false, keys })).toBe('stored');
		expect(await build({ hasExplicitAccount: false })).toBe('from-options');
		const empty = {
			get_api_key: async () => {
				throw new Error('No DEK found for account');
			},
		};
		expect(await build({ hasExplicitAccount: false, keys: empty })).toBe(
			'from-options',
		);
		expect(await build({}, 'webhook')).toBe('');
	});
	it('is refused for another tenant or account, or when it is broken', async () => {
		for (const ctx of [
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
			{
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'a\nb' },
			},
		])
			await expect(build(ctx)).rejects.toThrow('scispace');
		const broken = {
			get_api_key: async () => {
				throw new Error('the database is down');
			},
		};
		await expect(
			build({ hasExplicitAccount: false, keys: broken }),
		).rejects.toThrow('the database is down');
	});
});
