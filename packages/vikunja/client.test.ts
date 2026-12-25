import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { vikunjaEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://vikunja.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: String(url).replace('https://vikunja.example.org/api/v2/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ id: 5 });
	});
});
afterEach(() => jest.restoreAllMocks());

const sent = async (id: Id, args: object) => {
	calls = [];
	await send(options, id, { ...args });
	return calls[0]?.body;
};

test.each([
	['https://vikunja.example.org', 'https://vikunja.example.org'],
	['vikunja.example.org/', 'https://vikunja.example.org'],
	['https://vikunja.example.org/projects/3/17', 'https://vikunja.example.org'],
	[
		'https://vikunja.example.org/user/settings/api-tokens?x=1#y',
		'https://vikunja.example.org',
	],
	['https://vikunja.example.org/api/v1', 'https://vikunja.example.org'],
	['https://vikunja.example.org/api/v2/docs', 'https://vikunja.example.org'],
	['https://example.org/tasks-app/', 'https://example.org/tasks-app'],
	['http://localhost:3456', 'http://localhost:3456'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://vikunja.example.org',
	'https://user:pass@vikunja.example.org',
	'https://vikunja.example.org\\@evil.example',
	'ftp://vikunja.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[
		401,
		{
			code: 11,
			message:
				'missing, malformed, expired or otherwise invalid token provided',
		},
		'without the permission',
	],
	[
		412,
		{
			detail:
				'This project is archived. Editing or creating new tasks is not possible.',
			code: 3008,
		},
		'3008): the project is archived',
	],
	[
		409,
		{ detail: 'This task is not in the trash.', code: 4042 },
		'not in the trash',
	],
	[
		400,
		{ detail: 'The task at index 1 is invalid: private words', code: 4031 },
		'none was made',
	],
	[
		400,
		{ detail: 'private words', code: 9999 },
		'9999): the request was not accepted',
	],
	[
		422,
		{
			detail: 'validation failed',
			errors: [
				{ message: 'private words', location: 'body.title', value: 'private' },
			],
		},
		'Check title.',
	],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(
		send(options, 'tasks.update', { task: 5, title: 'x' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('an id cannot reach the trash or another address', () => {
	for (const id of ['deleted', 'bulk', '0', 0, -3, '', '5/permanent', 1.5]) {
		expect(inputs['projects.delete'].safeParse({ id }).success).toBe(false);
		expect(inputs['tasks.delete'].safeParse({ task: id }).success).toBe(false);
	}
	expect(inputs['projects.delete'].safeParse({ id: '5' }).success).toBe(true);
	// A saved filter is read like a project, and has a negative id.
	expect(inputs['tasks.listInProject'].safeParse({ project: -3 }).success).toBe(
		true,
	);
	expect(
		inputs['tasks.listInProject'].safeParse({ project: 'deleted' }).success,
	).toBe(false);
	expect(inputs['projects.emptyTrash'].safeParse({}).success).toBe(false);
});

test('a change that changes nothing gives the record', async () => {
	replies = [
		new Response(null, { status: 304 }),
		json({ id: 5, title: 'Same' }),
	];
	await expect(
		send(options, 'tasks.update', { task: 5, title: 'Same' }),
	).resolves.toEqual({ id: 5, title: 'Same' });
	expect(calls.map(({ method, url, body }) => [method, url, body])).toEqual([
		['PATCH', 'tasks/5', { title: 'Same' }],
		['GET', 'tasks/5', undefined],
	]);
});

test('Markdown is asked for only with a new description', async () => {
	for (const [args, url] of [
		[{ title: 'x', format: 'markdown' }, 'tasks/5'],
		[{ description: 'x', format: 'markdown' }, 'tasks/5?format=markdown'],
		[{ title: 'x', format: 'html' }, 'tasks/5?format=html'],
	] as const) {
		calls = [];
		await send(options, 'tasks.update', { task: 5, ...args });
		expect(calls[0]?.url).toBe(url);
	}
});

test('names the fields of a change to several tasks', async () => {
	expect(
		await sent('tasks.updateMany', {
			task_ids: ['12', 13],
			priority: 0,
			due_date: null,
			add_labels: ['4'],
		}),
	).toEqual({
		task_ids: [12, 13],
		fields: ['priority', 'due_date'],
		values: { priority: 0 },
		label_changes: { add: [4] },
	});
	expect(
		await sent('tasks.removeLabels', { task_ids: [12], remove_labels: [6] }),
	).toEqual({
		task_ids: [12],
		label_changes: { remove: [6] },
	});
	expect(
		await sent('tasks.updateMatching', {
			project_id: '3',
			project_view_id: 17,
			filter: 'priority = 0',
			done: true,
		}),
	).toEqual({
		selector: { project_id: 3, project_view_id: 17, filter: 'priority = 0' },
		fields: ['done'],
		values: { done: true },
	});
	expect(
		await sent('tasks.moveMany', { task_ids: [12], project_id: '4' }),
	).toEqual({
		task_ids: [12],
		fields: ['project_id'],
		values: { project_id: 4 },
	});
	for (const args of [{}, { format: 'markdown' }])
		expect(
			inputs['tasks.updateMany'].safeParse({ task_ids: [12], ...args }).success,
		).toBe(false);
	expect(
		inputs['tasks.updateMatching'].safeParse({
			project_id: 3,
			project_view_id: 17,
			filter: '',
			done: true,
		}).success,
	).toBe(false);
});

test('a copy shares nothing unless its operation says so', async () => {
	expect(await sent('projects.duplicate', { projectid: 3 })).toEqual({
		duplicate_shares: false,
	});
	expect(await sent('projects.duplicateWithAccess', { projectid: 3 })).toEqual({
		duplicate_shares: true,
	});
	for (const [id, args] of [
		['projects.duplicate', { projectid: 3, duplicate_shares: true }],
		['projects.update', { id: 3, parent_project_id: 4 }],
		['tasks.update', { task: 5, assignees: [] }],
		['tasks.updateMany', { task_ids: [5], project_id: 4 }],
		['teams.update', { id: 3, is_public: true }],
		// Markdown would rewrite a description nobody sent.
		['tasks.move', { task: 5, project_id: 4, format: 'markdown' }],
		['projects.setArchived', { id: 3, is_archived: true, format: 'markdown' }],
		// What happens to webhooks and public links has to be said.
		['projectUsers.remove', { project: 3, user: 'sam' }],
		['projects.move', { id: 3, parent_project_id: 4 }],
		['tasks.create', { project: 3, title: 'x', reminders: [{}] }],
		[
			'tasks.create',
			{ project: 3, title: 'x', reminders: [{ relative_period: -60 }] },
		],
	] as const)
		expect(inputs[id].safeParse(args).success).toBe(false);
});

test('people go as records', async () => {
	expect(
		await sent('assignees.replace', { task: 5, assignees: ['2', 3] }),
	).toEqual({
		assignees: [{ id: 2 }, { id: 3 }],
	});
	expect(await sent('taskLabels.replace', { task: 5, labels: [] })).toEqual({
		labels: [],
	});
	expect(
		await sent('tasks.createMany', {
			project: 3,
			tasks: [{ title: '12', assignees: ['2'] }],
		}),
	).toEqual({ tasks: [{ title: '12', assignees: [{ id: 2 }] }] });
});

test('a webhook keeps its address, and its logins stay hidden', async () => {
	const target_url = 'https://sam:pass@hooks.example.org/a?token=abc';
	replies = [
		json({
			items: [{ id: 1, target_url: 'https://other.example' }],
			total_pages: 2,
		}),
		json({ items: [{ id: 2, target_url }], total_pages: 2 }),
		json({ id: 2, target_url }),
	];
	await expect(
		send(options, 'webhooks.setEvents', {
			project: 3,
			webhook: '2',
			events: ['task.created'],
		}),
	).resolves.toEqual({
		id: 2,
		target_url: 'https://[set]@hooks.example.org/[set]',
	});
	expect(calls[2]).toEqual({
		method: 'PUT',
		url: 'projects/3/webhooks/2',
		body: { target_url, events: ['task.created'] },
	});
	calls = [];
	replies = [json({ items: null, total_pages: 0 })];
	await expect(
		send(options, 'webhooks.setEvents', {
			project: 3,
			webhook: 9,
			events: ['task.created'],
		}),
	).rejects.toThrow('no such webhook');
	expect(calls).toHaveLength(1);
	await expect(
		send(options, 'webhooks.create', {
			project: 3,
			target_url: 'https://a.example/?k=[set]',
			events: ['x'],
		}),
	).rejects.toThrow('does not show');
});

test('reports a file the server did not take', async () => {
	const file = { base64: 'SGVsbG8=', filename: 'note.txt' };
	replies = [
		json(
			{
				success: [],
				errors: [
					{
						code: 4013,
						message:
							'The task attachment exceeds the configured file size of 5 bytes, filesize was 9',
					},
				],
			},
			201,
		),
	];
	await expect(
		send(options, 'attachments.upload', { task: 5, file }),
	).rejects.toThrow('the file is too large for this server');
	expect((calls[0]?.body as FormData).getAll('files')).toHaveLength(1);
});

test('looks for a webhook on every page', async () => {
	const page = (id: number) =>
		json({
			items: [{ id, target_url: 'https://hooks.example.org/a' }],
			total_pages: 120,
		});
	replies = [
		...Array.from({ length: 120 }, (_, at) => page(at + 1)),
		json({ id: 120 }),
	];
	await send(options, 'webhooks.setEvents', {
		project: 3,
		webhook: 120,
		events: ['task.created'],
	});
	expect(replies).toEqual([]);
});

test('a public link is given once, when it is made', async () => {
	const link = { id: 2, hash: 'abc', permission: 2 };
	replies = [json({ items: [link] }), json(link), json(link, 201)];
	expect(await send(options, 'shares.list', { project: 3 })).toEqual({
		items: [{ ...link, hash: '[set]' }],
	});
	expect(await send(options, 'shares.get', { project: 3, share: 2 })).toEqual({
		...link,
		hash: '[set]',
	});
	expect(
		await send(options, 'shares.create', { project: 3, permission: 2 }),
	).toEqual(link);
});

test('keeps every reaction under its own name', async () => {
	const all = Object.fromEntries(
		['👍', '$schema', 'error', 'errors', 'target_url', 'hash', 'success'].map(
			(name) => [name, [{ id: 1, username: 'sam' }]],
		),
	);
	replies = [json(all), json({ $schema: 'https://x', id: 5, reactions: all })];
	expect(
		await send(options, 'reactions.list', { entitykind: 'tasks', entityid: 5 }),
	).toEqual(all);
	expect(await send(options, 'tasks.get', { task: 5 })).toEqual({
		id: 5,
		reactions: all,
	});
});
