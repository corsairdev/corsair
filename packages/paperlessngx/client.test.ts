import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { paperlessngxEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://paperless.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { url: string; accept: string | null; body: unknown }[];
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
			url: String(url).replace('https://paperless.example.org/api/', ''),
			accept: new Headers(init?.headers).get('Accept'),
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
	['https://paperless.example.org', 'https://paperless.example.org'],
	['paperless.example.org/', 'https://paperless.example.org'],
	['https://paperless.example.org/dashboard', 'https://paperless.example.org'],
	[
		'https://paperless.example.org/documents/5/details?x=1#y',
		'https://paperless.example.org',
	],
	['https://paperless.example.org/api/', 'https://paperless.example.org'],
	['https://example.org/paperless/', 'https://example.org/paperless'],
	['http://localhost:8000', 'http://localhost:8000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://paperless.example.org',
	'https://user:pass@paperless.example.org',
	'https://paperless.example.org\\@evil.example',
	'ftp://paperless.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('names the API version, except for files', async () => {
	await send(options, 'profile.get', {});
	replies = [
		new Response('file', { headers: { 'Content-Type': 'application/pdf' } }),
	];
	await send(options, 'documents.download', { id: 5 });
	expect(calls.map(({ accept }) => accept)).toEqual([
		'application/json; version=10',
		'*/*',
	]);
});

test.each([
	[401, { detail: 'Invalid token.' }, 'token was not accepted'],
	[
		406,
		{ detail: 'Invalid version in "Accept" header.' },
		'older than Paperless-ngx 3.0',
	],
	[403, 'Insufficient permissions', 'does not have the permission'],
	[400, 'AI is required for this feature', 'AI features'],
	[
		400,
		{ error: 'Object violates owner / name unique constraint' },
		'one like this already',
	],
	[
		400,
		{
			parameters: [
				"Some tags in add_tags don't exist or were specified twice.",
			],
		},
		'does not exist',
	],
	[400, { correspondent: ['private words'] }, 'Check correspondent.'],
	[
		500,
		'Error emailing documents, check logs for more detail.',
		'could not send the email',
	],
])('explains a %i', async (status, body, words) => {
	replies = [
		new Response(typeof body === 'string' ? body : JSON.stringify(body), {
			status,
		}),
	];
	const error = await failure(
		send(options, 'documents.email', { addresses: [] }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('says when a mail server cannot be reached', async () => {
	replies = [new Response('<h1>Server Error (500)</h1>', { status: 500 })];
	expect(
		(await failure(send(options, 'mailAccounts.test', {}))).message,
	).toContain('the mail server could not be reached');
});

test('sends ids as numbers and never takes a broken one for none', async () => {
	expect(
		await sent('documents.modifyTags', {
			documents: ['12', 13],
			add_tags: ['4'],
		}),
	).toEqual({
		documents: [12, 13],
		method: 'modify_tags',
		parameters: { add_tags: [4], remove_tags: [] },
	});
	expect(
		await sent('documents.setCorrespondent', {
			documents: [12],
			correspondent: null,
		}),
	).toMatchObject({ parameters: { correspondent: null } });
	calls = [];
	for (const correspondent of ['abc', '', '0', -1, 1.5])
		expect(
			(
				await failure(
					send(options, 'documents.setCorrespondent', {
						documents: [12],
						correspondent,
					}),
				)
			).message,
		).toBe('Invalid id');
	expect(calls).toEqual([]);
});

test('only sends the lists of people that were given', async () => {
	expect(
		await sent('documents.setPermissions', {
			documents: [12],
			owner: null,
			view_users: [],
			change_groups: ['1'],
			merge: false,
		}),
	).toEqual({
		documents: [12],
		method: 'set_permissions',
		parameters: {
			set_permissions: { view: { users: [] }, change: { groups: [1] } },
			owner: null,
			merge: false,
		},
	});
	// Without an owner the server would take the one there is away.
	const { success } = inputs['documents.setPermissions'].safeParse({
		documents: [12],
		view_users: [2],
		merge: false,
	});
	expect(success).toBe(false);
	expect(
		await sent('permissions.setForObjects', {
			object_type: 'tags',
			objects: [4],
			view_users: [2],
			merge: true,
		}),
	).toEqual({
		object_type: 'tags',
		objects: [4],
		operation: 'set_permissions',
		permissions: { view: { users: [2] } },
		merge: true,
	});
});

test('refuses a custom field that is given twice', async () => {
	const fields = [
		{ field: 2, value: 'a' },
		{ field: '2', value: 'b' },
	];
	expect(
		(
			await failure(
				send(options, 'documents.setCustomFields', { documents: [12], fields }),
			)
		).message,
	).toContain('given twice');
	expect(calls).toEqual([]);
});

test('sends a form with one entry for every tag', async () => {
	const body = await sent('documents.upload', {
		document: {
			base64: 'SGVsbG8=',
			filename: 'a.txt',
			contentType: 'text/plain',
		},
		tags: [4, 6],
		fields: [{ field: 2, value: 'EUR1.00' }],
	});
	expect([...(body as FormData)].slice(1)).toEqual([
		['tags', '4'],
		['tags', '6'],
		['custom_fields', '{"2":"EUR1.00"}'],
	]);
});

test('asks for short texts unless whole ones are wanted', async () => {
	await sent('documents.search', { text: 'invoice' });
	expect(calls[0]?.url).toBe('documents/?text=invoice&truncate_content=true');
	await sent('documents.search', { truncate_content: false });
	expect(calls[0]?.url).toBe('documents/?truncate_content=false');
});

test('keeps the originals where a second change would delete them', async () => {
	for (const id of ['documents.editPdf', 'documents.removePassword'] as const)
		expect(await sent(id, { documents: [12] })).toMatchObject({
			delete_original: false,
		});
	expect(await sent('documents.merge', { documents: [12, 13] })).toMatchObject({
		delete_originals: false,
	});
});

test('empties the whole trash only where it is asked for', async () => {
	expect(await sent('trash.empty', {})).toEqual({ action: 'empty' });
	expect(await sent('trash.delete', { documents: [12] })).toEqual({
		action: 'empty',
		documents: [12],
	});
	for (const args of [{}, { documents: [] }])
		for (const id of [
			'trash.delete',
			'trash.restore',
			'documents.delete',
		] as const)
			expect(inputs[id].safeParse(args).success).toBe(false);
});

test('refuses a filter the server would skip', () => {
	const search = inputs['documents.search'];
	for (const args of [
		{ tags__id__all: ['paid'] },
		{ tags__id__in: [] },
		{ text: '' },
		{ created__date__gte: '2026-02-30' },
		{ text: 'a', query: 'b' },
	])
		expect(search.safeParse(args).success).toBe(false);
	expect(search.safeParse({ tags__id__all: ['4', 6] }).success).toBe(true);
});

test('hides logins and refuses their marks', async () => {
	replies = [
		json({
			id: 1,
			email: 'sam@example.org',
			auth_token: 'private',
			password: '**',
		}),
	];
	expect(await send(options, 'profile.get', {})).toEqual({
		id: 1,
		email: 'sam@example.org',
	});
	replies = [json({ results: [{ id: 2, name: 'Bills', password: '****' }] })];
	expect(await send(options, 'mailAccounts.list', {})).toEqual({
		results: [{ id: 2, name: 'Bills' }],
	});
	calls = [];
	expect(
		(
			await failure(
				send(options, 'mailAccounts.update', { id: 2, password: '**********' }),
			)
		).message,
	).toContain('whole password');
	expect(calls).toEqual([]);
});

test('hides what a workflow sends to other services, and keeps the rest', async () => {
	const webhook = {
		url: 'https://user:pw@hooks.example.org/in?token=private',
		headers: { Authorization: 'private' },
		params: { key: 'private' },
		body: 'password: see the note',
	};
	const action = {
		id: 3,
		type: 4,
		webhook,
		passwords: ['private'],
		assign_title: 'password',
	};
	replies = [json({ id: 1, triggers: [], actions: [action] })];
	const shown = await send(options, 'workflows.get', { id: 1 });
	expect(shown).toEqual({
		id: 1,
		triggers: [],
		actions: [
			{
				...action,
				passwords: ['[set]'],
				webhook: {
					url: 'https://[set]@hooks.example.org/[set]',
					headers: { Authorization: '[set]' },
					params: { key: '[set]' },
					body: 'password: see the note',
				},
			},
		],
	});
	calls = [];
	const { actions } = Object(shown);
	expect(
		(await failure(send(options, 'workflows.update', { id: 1, actions })))
			.message,
	).toContain('[set] stands for a value');
	expect(calls).toEqual([]);
});

test('hides passwords an action holds as one text', async () => {
	replies = [
		json({
			id: 1,
			triggers: [],
			actions: [{ id: 3, type: 1, passwords: 'private' }],
		}),
	];
	const shown = await send(options, 'workflows.get', { id: 1 });
	expect(JSON.stringify(shown)).not.toContain('private');
});

test('asks for the id along with the chosen fields', async () => {
	await send(options, 'documents.get', { id: 12, fields: ['title'] });
	await send(options, 'documents.search', { fields: ['id', 'title'] });
	const asked = calls.map((one) =>
		new URL(one.url, 'https://x.example').searchParams.get('fields'),
	);
	expect(asked).toEqual(['id,title', 'id,title']);
});

test('never names the parts of another workflow', async () => {
	expect(
		await sent('workflows.create', {
			name: 'Mark',
			triggers: [{ id: 9, type: 5 }],
			actions: [{ id: 8, type: 3, email: { id: 7, subject: 'a' } }],
		}),
	).toEqual({
		name: 'Mark',
		triggers: [{ type: 5 }],
		actions: [{ type: 3, email: { subject: 'a' } }],
	});
});

test('says no when a note could not be saved', async () => {
	replies = [json({ error: 'Error saving note, check logs for more detail.' })];
	expect(
		(await failure(send(options, 'documents.addNote', { id: 12, note: 'a' })))
			.message,
	).toContain('the answer reports an error');
});
