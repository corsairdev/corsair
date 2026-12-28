import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	triliumEndpointInputSchemas as inputs,
	triliumEndpointOutputSchemas as outputs,
} from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://trilium.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
type Answer = Response | object | string | number | null | undefined;

/** What the server gives for each "METHOD /path". A list is used up in order, its last one stays. */
let answers: Record<string, Answer[]>;
// Each test checks its own body.
let calls: { at: string; query: Record<string, string>; body: Raw }[];
const said = () => calls.map(({ at }) => at);
const changes = () => said().filter((at) => !at.startsWith('GET'));
const error = (status: number, code: string, message = 'x') =>
	new Response(JSON.stringify({ status, code, message }), { status });
const run = async (id: Id, args: object) => {
	const result = await send(options, id, inputs[id].parse(args));
	expect(outputs[id].safeParse(result).error).toBeUndefined();
	return result;
};
const thrown = async (
	id: Id,
	args: object,
): Promise<Error & { status?: number; body?: Raw }> =>
	send(options, id, inputs[id].parse(args)).then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(reason) => reason,
	);
const failure = async (id: Id, args: object) =>
	(await thrown(id, args)).message;
/** Refused before anything was changed, and the error says so. */
const refused = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.message).toContain(why);
	expect(reason.body).toMatchObject({ message: expect.stringContaining(why) });
	expect([400, 404]).toContain(reason.status);
	expect(changes()).toEqual([]);
};
/** Something was changed, so the error has no status that says otherwise. */
const unclear = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.message).toContain(why);
	expect(reason.body).toMatchObject({ message: expect.stringContaining(why) });
	expect(reason.status).toBeUndefined();
	expect(changes()).not.toEqual([]);
};

const note = (noteId: string, more: object = {}) => ({
	noteId,
	title: `Note ${noteId}`,
	type: 'text',
	mime: 'text/html',
	isProtected: false,
	attributes: [],
	parentNoteIds: ['root'],
	parentBranchIds: [`root_${noteId}`],
	childNoteIds: [],
	childBranchIds: [],
	dateCreated: '2027-01-01 10:00:00.000+0100',
	dateModified: '2027-01-01 10:00:00.000+0100',
	...more,
});
const branch = (parentNoteId: string, noteId: string, more: object = {}) => ({
	branchId: `${parentNoteId}_${noteId}`,
	noteId,
	parentNoteId,
	prefix: null,
	notePosition: 10,
	isExpanded: false,
	...more,
});
const text = (body: string) =>
	new Response(body, {
		headers: {
			'Content-Type': 'text/html',
			'Content-Disposition': 'file; filename="note.html"',
		},
	});
const none = () => new Response(null, { status: 204 });
const shared = { 'GET /notes': [{ results: [] }] };
const PNG = {
	base64: 'iVBORw0KGgo=',
	filename: 'bed.png',
	contentType: 'image/png',
};
const TXT = {
	base64: Buffer.from('pH 7').toString('base64'),
	filename: 'soil.txt',
	contentType: 'text/plain',
};

beforeEach(() => {
	answers = {};
	calls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (address, init) => {
		const url = new URL(String(address));
		const at = `${init?.method} ${url.pathname.replace('/etapi', '')}`;
		const { body } = init ?? {};
		let read: Raw =
			body instanceof Uint8Array ? Buffer.from(body).toString() : body;
		if (typeof body === 'string') read = JSON.parse(body);
		const query = Object.fromEntries(url.searchParams);
		// Every operation asks which notes are hidden from AI. Without a word about it in a test, none are.
		const asks =
			at === 'GET /notes' &&
			/^#(notificationChannel|excludeFromLlm)$/.exec(query.search ?? '');
		if (asks)
			return new Response(
				JSON.stringify(answers[query.search!]?.[0] ?? { results: [] }),
			);
		calls.push({ at, query, body: read });
		const list = answers[at];
		// The note a label, a place or a file belongs to, and the version that was saved just now.
		if (!list && at === 'GET /notes/a') return Response.json(note('a'));
		if (!list && at === 'GET /notes/a/revisions')
			return Response.json([
				{
					revisionId: 'new',
					noteId: 'a',
					type: 'text',
					mime: 'text/html',
					title: 'x',
					...(calls.findLast((one) => one.at === 'POST /notes/a/revision')
						?.body as object),
				},
			]);
		if (!list) return error(404, 'NOTE_NOT_FOUND');
		const answer = list.length > 1 ? list.shift() : list[0];
		if (answer instanceof Response) return answer.clone();
		if (answer === undefined) throw new Error('offline');
		return new Response(JSON.stringify(answer));
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://trilium.example.org', ORIGIN],
	['trilium.example.org/', ORIGIN],
	['https://trilium.example.org/#root/evnnmvHTCgIn', ORIGIN],
	['https://trilium.example.org/?mobile#root', ORIGIN],
	['https://trilium.example.org/login', ORIGIN],
	['https://trilium.example.org/etapi/', ORIGIN],
	['https://trilium.example.org/share/evnnmvHTCgIn', ORIGIN],
	['https://example.org/notes/', 'https://example.org/notes'],
	['http://localhost:8080', 'http://localhost:8080'],
])('reads the server address %s', (raw, expected) =>
	expect(server(raw)).toBe(expected),
);

test.each([
	'http://trilium.example.org',
	'https://user:pass@trilium.example.org',
	'https://trilium.example.org\\@evil.example',
	'ftp://trilium.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('a wrong token is named, and never shown', async () => {
	answers['GET /app-info'] = [error(401, 'NOT_AUTHENTICATED', 'fixture')];
	const message = await failure('server.getInfo', {});
	expect(message).toContain('401 NOT_AUTHENTICATED');
	expect(message).toContain('ETAPI token');
	expect(message).not.toContain('fixture');
});

test('a refusal keeps the text of the note to itself', async () => {
	answers['GET /notes/a'] = [note('a')];
	answers['PATCH /notes/a'] = [
		error(
			400,
			'PROPERTY_VALIDATION_ERROR',
			"Validation failed on property 'title': 'my secret' is not a string.",
		),
	];
	const message = await failure('notes.update', { noteId: 'a', title: 'x' });
	expect(message).toContain('PROPERTY_VALIDATION_ERROR');
	expect(message).toContain('Check title');
	expect(message).not.toContain('secret');
});

describe('searching', () => {
	test('a search Trilium cannot read does not leave', async () => {
		await refused('notes.search', { search: 'note.foo = 1' }, 'does not know');
		expect(calls).toEqual([]);
	});
	test('asks for one more, to say whether there are more', async () => {
		answers['GET /notes'] = [{ results: [note('a'), note('b'), note('c')] }];
		expect(
			await run('notes.search', { search: 'plan', limit: 2 }),
		).toMatchObject({
			more: true,
			results: [{ noteId: 'a' }, { noteId: 'b' }],
		});
		expect(calls[0]!.query).toEqual({ search: 'plan', limit: '3' });
		answers['GET /notes'] = [{ results: [note('a')] }];
		expect(await run('notes.search', { search: 'plan' })).toMatchObject({
			more: false,
		});
		expect(calls[1]!.query.limit).toBe('51');
	});
	test('nothing below a note that does not exist is an error', async () => {
		answers['GET /notes'] = [{ results: [] }];
		expect(
			await failure('notes.search', { search: 'plan', ancestorNoteId: 'gone' }),
		).toContain('no such note');
		answers['GET /notes/there'] = [note('there')];
		expect(
			await run('notes.search', { search: 'plan', ancestorNoteId: 'there' }),
		).toEqual({ more: false, results: [] });
	});
	test.each(['title', 'dateModified', '#priority'])('orders by %s', (orderBy) =>
		expect(
			inputs['notes.search'].safeParse({ search: 'x', orderBy }).success,
		).toBe(true),
	);
	test.each(['titel', 'priority', '#', '#a b'])(
		'does not order by %s',
		(orderBy) =>
			expect(
				inputs['notes.search'].safeParse({ search: 'x', orderBy }).success,
			).toBe(false),
	);
});

describe('the text of a note', () => {
	test('any text comes back as it is, also one that looks like a refusal', async () => {
		for (const content of [
			'{"success":false,"error":"x"}',
			'',
			'<p>a</p>',
			'null',
		]) {
			answers['GET /notes/a'] = [note('a')];
			answers['GET /notes/a/content'] = [text(content)];
			expect(await run('notes.getContent', { noteId: 'a' })).toEqual({
				noteId: 'a',
				title: 'Note a',
				type: 'text',
				mime: 'text/html',
				length: content.length,
				from: 0,
				more: false,
				content,
			});
		}
	});
	test('a file is not read as text', async () => {
		answers['GET /notes/a'] = [note('a', { type: 'image', mime: 'image/png' })];
		await refused('notes.getContent', { noteId: 'a' }, 'notes.download');
		await refused(
			'notes.setContent',
			{ noteId: 'a', content: 'x' },
			'notes.replaceFile',
		);
	});
	test('the old text is kept before the new one goes in', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'POST /notes/a/revision': [none()],
			'PUT /notes/a/content': [none()],
		};
		expect(
			await run('notes.setContent', { noteId: 'a', content: '<p>é ✓</p>' }),
		).toBeNull();
		expect(changes()).toEqual([
			'POST /notes/a/revision',
			'PUT /notes/a/content',
		]);
		expect(calls.at(-1)!.body).toBe('<p>é ✓</p>');
	});
	test('a note can be emptied, and an empty version can come back', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'POST /notes/a/revision': [none()],
			'PUT /notes/a/content': [none()],
			'GET /revisions/r': [
				{
					revisionId: 'r',
					noteId: 'a',
					type: 'text',
					mime: 'text/html',
					title: 'x',
				},
			],
			'GET /revisions/r/content': [new Response('')],
		};
		await run('notes.setContent', { noteId: 'a', content: '' });
		await run('revisions.restore', { revisionId: 'r' });
		expect(
			calls
				.filter(({ at }) => at === 'PUT /notes/a/content')
				.map(({ body }) => body),
		).toEqual(['', '']);
	});
	test('no new text when the old one could not be kept', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'POST /notes/a/revision': [error(500, 'GENERIC')],
			'PUT /notes/a/content': [none()],
		};
		await failure('notes.setContent', { noteId: 'a', content: 'x' });
		expect(changes()).toEqual(['POST /notes/a/revision']);
	});
	test.each([
		[{}, undefined, '<p>old</p>', '<p>old</p><p>new</p>'],
		[{}, 'start', '<p>old</p>', '<p>new</p><p>old</p>'],
		[{ type: 'code', mime: 'text/x-python' }, undefined, 'a', 'a\n<p>new</p>'],
		[{ type: 'code', mime: 'text/x-python' }, 'start', 'a', '<p>new</p>\na'],
		[
			{ type: 'code', mime: 'text/x-python' },
			undefined,
			'a\n',
			'a\n<p>new</p>',
		],
		[{ type: 'mermaid' }, undefined, '', '<p>new</p>'],
	])('adds to a note %j at %s', async (more, position, old, now) => {
		answers = {
			'GET /notes/a': [note('a', more)],
			'GET /notes/a/content': [text(old)],
			'PUT /notes/a/content': [none()],
		};
		await run('notes.appendContent', {
			noteId: 'a',
			content: '<p>new</p>',
			position,
		});
		expect(calls.at(-1)!.body).toBe(now);
	});
	test('adding saves no version, since the old text stays', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'GET /notes/a/content': [text('<p>old</p>')],
			'PUT /notes/a/content': [none()],
		};
		await run('notes.appendContent', { noteId: 'a', content: '<p>new</p>' });
		expect(changes()).toEqual(['PUT /notes/a/content']);
	});
	test('two additions at once are both kept', async () => {
		let kept = 'a';
		answers = { 'GET /notes/a': [note('a')] };
		const before = jest.mocked(globalThis.fetch).getMockImplementation()!;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			if (!String(url).endsWith('/content')) return before(url, init);
			if (init?.method === 'GET') return text(kept);
			await new Promise((resolve) => setTimeout(resolve, 5));
			kept = Buffer.from(init?.body as Uint8Array).toString();
			return none();
		});
		await Promise.all(
			['b', 'c'].map((content) =>
				run('notes.appendContent', { noteId: 'a', content }),
			),
		);
		expect([...kept].sort()).toEqual(['a', 'b', 'c']);
	});
	test('a drawing keeps being one', async () => {
		answers['GET /notes/a'] = [
			note('a', { type: 'canvas', mime: 'application/json' }),
		];
		await refused(
			'notes.setContent',
			{ noteId: 'a', content: '<p>x</p>' },
			'not JSON',
		);
		await refused(
			'notes.setContent',
			{ noteId: 'a', content: '5' },
			'not JSON',
		);
		await refused(
			'notes.appendContent',
			{ noteId: 'a', content: '{}' },
			'nothing can be added',
		);
	});
	test('a protected note is left alone', async () => {
		answers['GET /notes/a'] = [note('a', { isProtected: true })];
		for (const [id, args] of [
			['notes.setContent', { content: 'x' }],
			['notes.appendContent', { content: 'x' }],
			['notes.update', { title: 'x' }],
			['notes.replaceFile', { file: TXT }],
			['attachments.create', { file: TXT }],
			['sharing.publish', {}],
			['branches.create', { parentNoteId: 'root' }],
		] as const)
			await refused(id, { noteId: 'a', ...args }, 'protected');
	});
});

describe('what Trilium could run', () => {
	const kinds: [string, string][] = [
		['code', 'application/javascript;env=backend'],
		['code', 'application/javascript;env=frontend'],
		['code', 'text/html'],
		['code', 'text/jsx'],
		['code', 'TEXT/HTML'],
		['file', 'text/html'],
		['file', 'application/javascript'],
		['file', 'text/ecmascript'],
		['render', 'text/html'],
		['webView', ''],
		['launcher', ''],
		['doc', ''],
	];
	test.each(kinds)(
		'the text of a note %s %s is not changed',
		async (type, mime) => {
			answers['GET /notes/a'] = [note('a', { type, mime })];
			answers['GET /revisions/r'] = [
				{ revisionId: 'r', noteId: 'a', type, mime, title: 'x' },
			];
			await refused(
				'notes.setContent',
				{ noteId: 'a', content: 'x' },
				'Nothing was changed',
			);
			await refused(
				'notes.appendContent',
				{ noteId: 'a', content: 'x' },
				'Nothing was changed',
			);
			await refused(
				'revisions.restore',
				{ revisionId: 'r' },
				'run this kind of note',
			);
		},
	);
	test.each(['application/javascript;env=backend', 'text/html', 'text/jsx'])(
		'no code note becomes %s',
		async (mime) => {
			answers['GET /notes/a'] = [
				note('a', { type: 'code', mime: 'text/plain' }),
			];
			await refused(
				'notes.update',
				{ noteId: 'a', mime },
				'run this kind of note',
			);
			await refused(
				'notes.create',
				{ parentNoteId: 'root', title: 'x', type: 'code', mime },
				'run this kind of note',
			);
		},
	);
	test('plain JavaScript without a place to run is text', async () => {
		answers = {
			...shared,
			'GET /notes/root': [note('root')],
			'POST /create-note': [
				{
					note: note('b', { type: 'code', mime: 'application/javascript' }),
					branch: branch('root', 'b'),
				},
			],
		};
		await run('notes.create', {
			parentNoteId: 'root',
			title: 'x',
			type: 'code',
			mime: 'application/javascript',
		});
		expect(calls.at(-1)!.body).toEqual({
			parentNoteId: 'root',
			title: 'x',
			type: 'code',
			mime: 'application/javascript',
			content: '',
		});
	});
	test.each([
		['page.html', 'application/octet-stream'],
		['x', 'text/html; charset=utf-8'],
		['x.js', 'text/plain'],
		['x.mjs', 'text/plain'],
		['x', 'application/x-javascript'],
		['x', 'application/xhtml+xml'],
	])(
		'the file %s of the kind %s is not taken as a note',
		async (filename, contentType) => {
			answers['GET /notes/a'] = [
				note('a', { type: 'file', mime: 'text/plain' }),
			];
			await refused(
				'notes.createFile',
				{ parentNoteId: 'root', file: { ...TXT, filename, contentType } },
				'run this kind of note',
			);
			await refused(
				'notes.replaceFile',
				{ noteId: 'a', file: { ...TXT, filename, contentType } },
				'run this kind of note',
			);
		},
	);
	test.each([
		...[
			'run',
			'Run',
			'customRequestHandler',
			'customResourceProvider',
			'notificationChannel',
			'widget',
			'shareRaw',
			'titleTemplate',
			'template:titleTemplate',
			'child:template:titleTemplate',
			'webViewSrc',
			'docUrl',
			'iconPack',
			'child:run',
			'disabled:run',
			'child:disabled:child:run',
		].map((name) => ['label', name]),
		...[
			'runOnNoteCreation',
			'runOnNoteTitleChange',
			'runOnNoteChange',
			'runOnNoteContentChange',
			'runOnNoteDeletion',
			'runOnBranchCreation',
			'runOnBranchChange',
			'runOnBranchDeletion',
			'runOnChildNoteCreation',
			'runOnAttributeCreation',
			'runOnAttributeChange',
			'renderNote',
			'searchScript',
			'script',
			'shareJs',
			'shareHtml',
			'shareTemplate',
			'child:runOnNoteChange',
		].map((name) => ['relation', name]),
	])('no %s %s', async (type, name) => {
		await refused(
			'attributes.create',
			{ noteId: 'a', type, name, value: 'b' },
			'run a script or load a page',
		);
		answers['GET /attributes/t'] = [
			{ attributeId: 't', noteId: 'a', type, name, value: 'b' },
		];
		await refused(
			'attributes.update',
			{ attributeId: 't', position: 5 },
			'run a script or load a page',
		);
	});
	test('a script does not come in through a template', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'GET /notes/b': [
				note('b', {
					attributes: [
						{
							attributeId: 't',
							noteId: 'b',
							type: 'relation',
							name: 'runOnNoteChange',
							value: 'c',
						},
					],
				}),
			],
			'GET /notes/c': [
				note('c', { type: 'code', mime: 'application/javascript;env=backend' }),
			],
		};
		for (const name of ['template', 'inherit', 'child:template'])
			for (const value of ['b', 'c'])
				await refused(
					'attributes.create',
					{ noteId: 'a', type: 'relation', name, value },
					'take over a script',
				);
	});
});

describe('labels and relations', () => {
	const made = {
		attributeId: 't',
		noteId: 'a',
		type: 'label',
		name: 'project',
		value: 'garden',
		position: 10,
		isInheritable: false,
	};
	test('a repeated request gives the label that is there', async () => {
		answers = {
			'GET /notes/a': [note('a'), note('a'), note('a', { attributes: [made] })],
			'POST /attributes': [made],
		};
		await run('attributes.create', {
			noteId: 'a',
			type: 'label',
			name: 'project',
			value: 'garden',
		});
		await run('attributes.create', {
			noteId: 'a',
			type: 'label',
			name: 'project',
			value: 'garden',
		});
		const [one, two] = calls
			.filter(({ at }) => at === 'POST /attributes')
			.map(({ body }) => body as { attributeId: string });
		expect(one!.attributeId).toMatch(/^[0-9a-f]{16}$/);
		expect(two).toEqual(one);
		calls = [];
		expect(
			await run('attributes.create', {
				noteId: 'a',
				type: 'label',
				name: 'project',
				value: 'garden',
			}),
		).toMatchObject({ attributeId: 't' });
		expect(changes()).toEqual([]);
	});
	test('a label from another note does not count as its own', async () => {
		answers = {
			'GET /notes/a': [note('a', { attributes: [{ ...made, noteId: 'z' }] })],
			'POST /attributes': [made],
		};
		await run('attributes.create', {
			noteId: 'a',
			type: 'label',
			name: 'project',
			value: 'garden',
		});
		expect(changes()).toEqual(['POST /attributes']);
	});
	test('a relation points to a note that exists', async () => {
		answers['GET /notes/a'] = [note('a')];
		await refused(
			'attributes.create',
			{ noteId: 'a', type: 'relation', name: 'author', value: 'gone' },
			'no such note',
		);
		expect(
			inputs['attributes.create'].safeParse({
				noteId: 'a',
				type: 'relation',
				name: 'author',
			}).success,
		).toBe(false);
	});
	test.each(['tomorrow', '16.03.2027', '2027-13-01', '2027-03-1', ''])(
		'no reminder at "%s", because it would never come',
		async (value) => {
			for (const name of ['reminder', 'due', 'child:reminder'])
				await refused(
					'attributes.create',
					{ noteId: 'a', type: 'label', name, value },
					'starts with a day',
				);
			answers['GET /attributes/t'] = [
				{ ...made, name: 'reminder', value: '2027-03-16' },
			];
			await refused(
				'attributes.update',
				{ attributeId: 't', value },
				'starts with a day',
			);
		},
	);
	test('the value of a relation and the password of a shared note stay', async () => {
		answers['GET /attributes/t'] = [
			{ ...made, type: 'relation', name: 'author', value: 'b' },
			{ ...made, name: 'shareCredentials', value: 'sam:secret' },
		];
		await refused(
			'attributes.update',
			{ attributeId: 't', value: 'c' },
			'cannot be pointed',
		);
		await refused(
			'attributes.update',
			{ attributeId: 't', value: 'c' },
			'password',
		);
		await refused('attributes.delete', { attributeId: 't' }, 'password');
		await refused(
			'attributes.create',
			{ noteId: 'a', type: 'label', name: 'shareCredentials', value: 'a:b' },
			'password',
		);
	});
	test.each(['my label', '#project', '~author', 'a-b', ''])(
		'no name "%s", which the server would change',
		(name) => {
			expect(
				inputs['attributes.create'].safeParse({
					noteId: 'a',
					type: 'label',
					name,
				}).success,
			).toBe(false);
		},
	);
});

describe('the tree', () => {
	const places = {
		...shared,
		'GET /notes/root': [note('root')],
		'GET /notes/p': [note('p')],
		'GET /notes/q': [note('q')],
	};
	const parts = (parents: string[]) => ({
		parentNoteIds: parents,
		parentBranchIds: parents.map((one) => `${one}_a`),
	});
	test('nothing new goes to a public or protected place', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'GET /notes/p': [note('p')],
			'GET /notes/s': [note('s', { isProtected: true })],
			'GET /notes': [{ results: [note('p')] }],
		};
		for (const [parentNoteId, why] of [
			['p', 'public at once'],
			['s', 'protected'],
			['_share', 'public'],
			['_hidden', 'part of Trilium'],
		] as const) {
			await refused(
				'notes.create',
				{ parentNoteId, title: 'x', type: 'text' },
				why,
			);
			await refused('notes.createFile', { parentNoteId, file: PNG }, why);
			await refused('branches.create', { noteId: 'a', parentNoteId }, why);
			await refused('notes.move', { noteId: 'a', parentNoteId }, why);
		}
	});
	test('an answer that says nothing about sharing stops the change', async () => {
		answers = { 'GET /notes/p': [note('p')], 'GET /notes': [{}] };
		await refused(
			'notes.create',
			{ parentNoteId: 'p', title: 'x', type: 'text' },
			'could not be read where',
		);
	});
	test('a second place is not written over the first', async () => {
		answers = { ...places, 'GET /notes/a': [note('a', parts(['p']))] };
		await refused(
			'branches.create',
			{ noteId: 'a', parentNoteId: 'p' },
			'already',
		);
	});
	test('an answer about another place is no success', async () => {
		answers = {
			...places,
			'GET /notes/a': [note('a')],
			'POST /branches': [branch('q', 'a')],
		};
		await unclear(
			'branches.create',
			{ noteId: 'a', parentNoteId: 'p' },
			'Check the outcome',
		);
	});
	test('a move adds the new place before it takes the old one away, and keeps the prefix', async () => {
		answers = {
			...places,
			'GET /notes/a': [note('a', parts(['p'])), note('a', parts(['q']))],
			'GET /branches/p_a': [branch('p', 'a', { prefix: '2027' })],
			'POST /branches': [branch('q', 'a')],
			'DELETE /branches/p_a': [none()],
		};
		await run('notes.move', { noteId: 'a', parentNoteId: 'q' });
		expect(changes()).toEqual(['POST /branches', 'DELETE /branches/p_a']);
		expect(calls.find(({ at }) => at === 'POST /branches')!.body).toEqual({
			noteId: 'a',
			parentNoteId: 'q',
			prefix: '2027',
		});
	});
	test('a move that fails half way says where the note is', async () => {
		answers = {
			...places,
			'GET /notes/a': [note('a', parts(['p']))],
			'GET /branches/p_a': [branch('p', 'a')],
			'POST /branches': [branch('q', 'a')],
			'DELETE /branches/p_a': [error(500, 'GENERIC')],
		};
		await unclear(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q' },
			'may be in both',
		);
		answers['DELETE /branches/p_a'] = [error(403, 'PERMISSION_DENIED')];
		await unclear(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q' },
			'may be in both',
		);
		answers['POST /branches'] = [error(400, 'GENERIC', 'would create cycle')];
		calls = [];
		const reason = await thrown('notes.move', {
			noteId: 'a',
			parentNoteId: 'q',
		});
		expect(reason.message).toContain('cannot go below itself');
		expect(reason.status).toBe(400);
		expect(changes()).toEqual(['POST /branches']);
	});
	test('a move from one of several places needs its name', async () => {
		answers = {
			...places,
			'GET /notes/a': [note('a', parts(['p', '_share', 'root']))],
		};
		await refused('notes.move', { noteId: 'a', parentNoteId: 'q' }, 'p, root');
		await refused(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q', fromParentNoteId: '_share' },
			'sharing.unpublish',
		);
		await refused(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q', fromParentNoteId: 'z' },
			'not under the one',
		);
	});
	test('the last place is not taken away, and a public one does not count', async () => {
		answers = {
			'GET /branches/p_a': [branch('p', 'a')],
			'GET /notes/a': [note('a', parts(['p', '_share', '_lbBookmarks']))],
		};
		await refused('branches.delete', { branchId: 'p_a' }, 'last place');
	});
	test('a place is gone only when it cannot be read any more', async () => {
		answers = {
			'GET /branches/p_a': [branch('p', 'a')],
			'GET /notes/a': [note('a', parts(['p', 'q']))],
			'DELETE /branches/p_a': [none()],
		};
		await unclear('branches.delete', { branchId: 'p_a' }, 'still there');
		answers['GET /branches/p_a'] = [
			branch('p', 'a'),
			branch('p', 'a'),
			error(404, 'BRANCH_NOT_FOUND'),
		];
		expect(await run('branches.delete', { branchId: 'p_a' })).toBeNull();
		answers['GET /branches/p_a'] = [
			branch('p', 'a'),
			branch('p', 'a'),
			error(500, 'GENERIC'),
		];
		await unclear(
			'branches.delete',
			{ branchId: 'p_a' },
			'could not be read whether it is gone',
		);
	});
	test('a new position is shown at once', async () => {
		answers = {
			'GET /branches/p_a': [branch('p', 'a')],
			'PATCH /branches/p_a': [branch('p', 'a', { notePosition: 5 })],
			'POST /refresh-note-ordering/p': [none()],
		};
		await run('branches.update', { branchId: 'p_a', notePosition: 5 });
		expect(changes()).toEqual([
			'PATCH /branches/p_a',
			'POST /refresh-note-ordering/p',
		]);
		calls = [];
		await run('branches.update', { branchId: 'p_a', prefix: null });
		expect(changes()).toEqual(['PATCH /branches/p_a']);
		expect(calls.at(-1)!.body).toEqual({ prefix: null });
	});
	test('the top and the parts of Trilium are not deleted, and neither is a note that is gone', async () => {
		await refused('notes.delete', { noteId: 'root' }, 'top of the whole tree');
		await refused('notes.delete', { noteId: '_hidden' }, 'part of Trilium');
		await refused('notes.delete', { noteId: 'gone' }, 'no such note');
	});
});

describe('sharing', () => {
	test('no note goes into a place while that is being shared, and others do not wait for each other', async () => {
		let isShared = false;
		let running = 0;
		let most = 0;
		jest.mocked(globalThis.fetch).mockImplementation(async (address, init) => {
			const { pathname } = new URL(String(address));
			running += 1;
			most = Math.max(most, running);
			await new Promise((resolve) => setTimeout(resolve, 5));
			running -= 1;
			if (init?.method === 'GET' && pathname === '/etapi/notes')
				return Response.json({ results: isShared ? [note('p')] : [] });
			if (init?.method === 'GET')
				return Response.json(note(pathname.split('/').pop()!));
			if (pathname === '/etapi/create-note') {
				expect(isShared).toBe(false);
				return Response.json({ note: note('n'), branch: branch('p', 'n') });
			}
			isShared = true;
			return Response.json(branch('_share', 'p'));
		});
		const create = () =>
			run('notes.create', { parentNoteId: 'p', title: 'x', type: 'text' });
		await Promise.all([
			create(),
			create(),
			create(),
			run('sharing.publish', { noteId: 'p' }),
		]);
		expect(most).toBeGreaterThanOrEqual(3);
		isShared = false;
		const [publish, late] = await Promise.allSettled([
			run('sharing.publish', { noteId: 'p' }),
			create(),
		]);
		expect(publish.status).toBe('fulfilled');
		expect(late).toMatchObject({ status: 'rejected', reason: { status: 400 } });
	});
	test('a published note has its address', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'POST /branches': [branch('_share', 'a')],
		};
		expect(await run('sharing.publish', { noteId: 'a' })).toMatchObject({
			url: `${ORIGIN}/share/a`,
		});
		expect(calls.at(-1)!.body).toEqual({ noteId: 'a', parentNoteId: '_share' });
	});
	test('the top of the tree is not published, and a place that is not public is not one', async () => {
		answers = {
			...shared,
			'GET /notes/a': [note('a')],
			'GET /notes/root': [note('root')],
		};
		await refused('sharing.publish', { noteId: 'root' }, 'everything public');
		await refused(
			'sharing.publish',
			{ noteId: 'a', parentNoteId: 'root' },
			'not shared',
		);
	});
	test('a note that is nowhere else is not unpublished, because it would be deleted', async () => {
		answers = {
			'GET /notes/a': [
				note('a', {
					parentNoteIds: ['_share', '_lbBookmarks'],
					parentBranchIds: ['_share_a', '_lb_a'],
				}),
			],
		};
		await refused('sharing.unpublish', { noteId: 'a' }, 'nowhere else');
	});
	test('says when a note stays public through another one', async () => {
		const twice = note('a', {
			parentNoteIds: ['p', '_share'],
			parentBranchIds: ['p_a', '_share_a'],
		});
		answers = {
			'GET /notes/a': [twice],
			'DELETE /branches/_share_a': [none()],
			'GET /notes': [{ results: [note('a')] }],
		};
		expect(await run('sharing.unpublish', { noteId: 'a' })).toEqual({
			noteId: 'a',
			isPublic: true,
		});
		answers['GET /notes'] = [{ results: [note('ab')] }];
		expect(await run('sharing.unpublish', { noteId: 'a' })).toEqual({
			noteId: 'a',
			isPublic: false,
		});
		answers['GET /notes/a'] = [note('a')];
		calls = [];
		await refused('sharing.unpublish', { noteId: 'a' }, 'not shared');
	});
});

describe('files', () => {
	const made = {
		note: note('n', { type: 'image', mime: 'image/png' }),
		branch: branch('root', 'n'),
	};
	test('a file goes in after its note', async () => {
		answers = {
			...shared,
			'GET /notes/root': [note('root')],
			'POST /create-note': [made],
			'PUT /notes/n/content': [none()],
		};
		await run('notes.createFile', {
			parentNoteId: 'root',
			file: PNG,
			notePosition: 5,
		});
		expect(calls.find(({ at }) => at === 'POST /create-note')!.body).toEqual({
			parentNoteId: 'root',
			title: 'bed.png',
			type: 'image',
			mime: 'image/png',
			content: '',
			notePosition: 5,
		});
		answers['PUT /notes/n/content'] = [error(500, 'GENERIC')];
		await unclear(
			'notes.createFile',
			{ parentNoteId: 'root', file: PNG },
			'the note n was made',
		);
	});
	test('a picture note keeps a picture, and a file note a file', async () => {
		answers = {
			'GET /notes/a': [
				note('a', { type: 'image', mime: 'image/png' }),
				note('a', { type: 'file', mime: 'text/plain' }),
				note('a'),
			],
		};
		await refused(
			'notes.replaceFile',
			{ noteId: 'a', file: TXT },
			'the file is not one',
		);
		await refused(
			'notes.replaceFile',
			{ noteId: 'a', file: PNG },
			'needs a picture note',
		);
		await refused(
			'notes.replaceFile',
			{ noteId: 'a', file: TXT },
			'notes.setContent',
		);
	});
	test('a file of another kind changes the kind of the note', async () => {
		answers = {
			'GET /notes/a': [note('a', { type: 'file', mime: 'text/csv' })],
			'POST /notes/a/revision': [none()],
			'PUT /notes/a/content': [none()],
			'PATCH /notes/a': [note('a', { mime: 'text/plain' })],
		};
		await run('notes.replaceFile', { noteId: 'a', file: TXT });
		expect(changes()).toEqual([
			'POST /notes/a/revision',
			'PUT /notes/a/content',
			'PATCH /notes/a',
		]);
		expect(calls.at(-1)!.body).toEqual({ mime: 'text/plain' });
		answers['PATCH /notes/a'] = [note('a', { mime: 'text/csv' })];
		await unclear(
			'notes.replaceFile',
			{ noteId: 'a', file: TXT },
			'could not be set',
		);
		answers['PUT /notes/a/content'] = [error(403, 'PERMISSION_DENIED')];
		await unclear(
			'notes.replaceFile',
			{ noteId: 'a', file: TXT },
			'something was changed already',
		);
	});
	test('a file that cannot be read is refused before anything is sent', async () => {
		answers = {
			...shared,
			'GET /notes/a': [note('a', { type: 'file', mime: 'text/plain' })],
			'GET /notes/root': [note('root')],
		};
		await refused(
			'notes.replaceFile',
			{ noteId: 'a', file: { ...TXT, base64: '*' } },
			'Nothing was changed',
		);
		await refused(
			'notes.createFile',
			{ parentNoteId: 'root', file: { ...TXT, base64: '*' } },
			'Nothing was changed',
		);
	});
	test('an empty file is one too', async () => {
		answers['GET /notes/a/content'] = [
			new Response('', {
				headers: {
					'Content-Type': 'text/plain',
					'Content-Disposition': 'file; filename="soil.txt"',
				},
			}),
		];
		expect(await run('notes.download', { noteId: 'a' })).toMatchObject({
			text: '',
			filename: 'soil.txt',
		});
	});
	test('an attachment comes with the HTML that shows it, and its name breaks nothing', async () => {
		answers = {
			'GET /notes/a': [note('a')],
			'POST /attachments': [
				{
					attachmentId: 'f',
					ownerId: 'a',
					role: 'image',
					mime: 'image/png',
					title: 'a"><b>.png',
					position: 0,
				},
				{
					attachmentId: 'g',
					ownerId: 'a',
					role: 'file',
					mime: 'text/plain',
					title: 'a"><b>.txt',
					position: 0,
				},
			],
			'PUT /attachments/f/content': [none()],
			'PUT /attachments/g/content': [none()],
		};
		expect(
			await run('attachments.create', {
				noteId: 'a',
				file: PNG,
				title: 'a"><b>.png',
			}),
		).toMatchObject({
			html: '<img src="api/attachments/f/image/a%22%3E%3Cb%3E.png">',
		});
		expect(calls.find(({ at }) => at === 'POST /attachments')!.body).toEqual({
			ownerId: 'a',
			role: 'image',
			mime: 'image/png',
			title: 'a"><b>.png',
		});
		expect(
			await run('attachments.create', {
				noteId: 'a',
				file: TXT,
				title: 'a"><b>.txt',
			}),
		).toMatchObject({
			html: '<a class="reference-link" href="#root/a?viewMode=attachments&amp;attachmentId=g">a&#34;&#62;&#60;b&#62;.txt</a>',
		});
		answers['PUT /attachments/g/content'] = [error(500, 'GENERIC')];
		await unclear(
			'attachments.create',
			{ noteId: 'a', file: TXT },
			'the attachment g was made',
		);
	});
	test('an older version goes back byte by byte', async () => {
		const bytes = Buffer.from([0, 255, 128, 10]);
		answers = {
			'GET /revisions/r': [
				{
					revisionId: 'r',
					noteId: 'a',
					type: 'image',
					mime: 'image/png',
					title: 'x',
				},
			],
			'GET /notes/a': [note('a', { type: 'image', mime: 'image/png' })],
			'GET /revisions/r/content': [new Response(bytes)],
			'POST /notes/a/revision': [none()],
			'PUT /notes/a/content': [none()],
		};
		await run('revisions.restore', { revisionId: 'r' });
		expect(calls.at(-1)!.body).toBe(bytes.toString());
		answers['GET /notes/a'] = [note('a')];
		calls = [];
		await refused('revisions.restore', { revisionId: 'r' }, 'of another kind');
	});
	test('an older file of another kind gets its kind back', async () => {
		answers = {
			'GET /revisions/r': [
				{
					revisionId: 'r',
					noteId: 'a',
					type: 'file',
					mime: 'text/csv',
					title: 'x',
				},
			],
			'GET /notes/a': [note('a', { type: 'file', mime: 'text/plain' })],
			'GET /revisions/r/content': [new Response('a,b')],
			'POST /notes/a/revision': [none()],
			'PUT /notes/a/content': [none()],
			'PATCH /notes/a': [note('a', { type: 'file', mime: 'text/csv' })],
		};
		await run('revisions.restore', { revisionId: 'r' });
		expect(changes()).toEqual([
			'POST /notes/a/revision',
			'PUT /notes/a/content',
			'PATCH /notes/a',
		]);
		expect(calls.at(-1)!.body).toEqual({ mime: 'text/csv' });
		answers['PATCH /notes/a'] = [error(403, 'PERMISSION_DENIED')];
		await unclear(
			'revisions.restore',
			{ revisionId: 'r' },
			'something was changed already',
		);
		answers['GET /revisions/r'] = [
			{
				revisionId: 'r',
				noteId: 'a',
				type: 'file',
				mime: 'text/html',
				title: 'x',
			},
		];
		calls = [];
		await refused(
			'revisions.restore',
			{ revisionId: 'r' },
			'run this kind of note',
		);
	});
});

describe('an older version of a note', () => {
	const old = {
		revisionId: 'r',
		noteId: 'a',
		type: 'text',
		mime: 'text/html',
		title: 'x',
	};
	const saves = {
		'POST /notes/a/revision': [none()],
		'PUT /notes/a/content': [none()],
	};
	const file = (
		attachmentId: string,
		ownerId: string,
		blobId: string,
		title = 'soil.txt',
	) => ({
		attachmentId,
		ownerId,
		blobId,
		title,
		role: 'file',
		mime: 'text/plain',
	});
	const link = (id: string) =>
		`<p>Plan</p><a class="reference-link" href="api/attachments/${id}/download">soil.txt</a>`;
	test('one that holds only some blocks does not take the place of the note', async () => {
		answers = {
			...saves,
			'GET /revisions/r': [{ ...old, source: 'fragment' }],
			'GET /revisions/r/content': [text('<p>only this block</p>')],
		};
		await refused('revisions.restore', { revisionId: 'r' }, 'only some blocks');
	});
	test('a drawing is left to Trilium, which has its pictures', async () => {
		answers = {
			...saves,
			'GET /notes/a': [note('a', { type: 'canvas', mime: 'application/json' })],
			'GET /revisions/r': [
				{ ...old, type: 'canvas', mime: 'application/json' },
			],
			'GET /revisions/r/content': [text('{}')],
		};
		await refused(
			'revisions.restore',
			{ revisionId: 'r' },
			'keeps its pictures apart',
		);
	});
	test('its links lead to the files of the note again', async () => {
		answers = {
			...saves,
			'GET /revisions/r': [old],
			'GET /revisions/r/content': [
				text(
					`${link('copy')}${link('other')}<img src="api/attachments/pic/image/bed.png">`,
				),
			],
			'GET /attachments/copy': [file('copy', 'r', 'B1')],
			'GET /attachments/other': [file('other', 'z', 'B9')],
			'GET /notes/a/attachments': [
				[
					file('f0', 'a', 'B1', 'twin.txt'),
					file('f1', 'a', 'B1'),
					file('f2', 'a', 'B2'),
				],
			],
		};
		expect(await run('revisions.restore', { revisionId: 'r' })).toBeNull();
		expect(calls.at(-1)!.body).toBe(
			`<p>Plan</p><a class="reference-link" href="#root/a?viewMode=attachments&amp;attachmentId=f1">soil.txt</a>${link('other')}<img src="api/attachments/pic/image/bed.png">`,
		);
	});
	test.each([
		[
			'the file changed since',
			[file('f1', 'a', 'B2')],
			file('copy', 'r', 'B1'),
		],
		['the file is gone', [], file('copy', 'r', 'B1')],
		[
			'the copy is gone',
			[file('f1', 'a', 'B1')],
			error(404, 'ATTACHMENT_NOT_FOUND'),
		],
	])(
		'a version with a link is left to Trilium when %s',
		async (_, files, copy) => {
			answers = {
				...saves,
				'GET /revisions/r': [old],
				'GET /revisions/r/content': [text(link('copy'))],
				'GET /attachments/copy': [copy],
				'GET /notes/a/attachments': [files],
			};
			await refused(
				'revisions.restore',
				{ revisionId: 'r' },
				'a file that the note no longer has',
			);
		},
	);
	test('no new text on a server that keeps no older versions', async () => {
		answers = { ...saves, 'GET /notes/a/revisions': [[]] };
		const reason = await thrown('notes.setContent', {
			noteId: 'a',
			content: 'x',
		});
		expect(reason).toMatchObject({
			status: 400,
			message: expect.stringContaining('Nothing was changed'),
		});
		expect(changes()).toEqual(['POST /notes/a/revision']);
	});
	test.each([
		[[{ ...old, description: 'Before the big change' }]],
		[{ revisions: [] }],
	])(
		'no new text when it is not sure that the old one was saved (%j)',
		async (versions) => {
			answers = { ...saves, 'GET /notes/a/revisions': [versions] };
			await unclear(
				'notes.setContent',
				{ noteId: 'a', content: 'x' },
				'the text is as it was, but a revision of it may have been saved',
			);
			expect(
				(await thrown('notes.setContent', { noteId: 'a', content: 'x' }))
					.message,
			).not.toContain('Nothing was changed');
			expect(changes()).toEqual([
				'POST /notes/a/revision',
				'POST /notes/a/revision',
			]);
		},
	);
});

describe('notes hidden from AI', () => {
	const tag = (
		noteId: string,
		name: string,
		value = '',
		more: object = {},
	) => ({
		attributeId: `${noteId}-${name}`,
		noteId,
		type: 'label',
		name,
		value,
		position: 10,
		isInheritable: true,
		...more,
	});
	const hidden = note('a', { attributes: [tag('p', 'excludeFromLlm')] });
	const all: [Id, object][] = [
		['notes.get', { noteId: 'a' }],
		['notes.getContent', { noteId: 'a' }],
		['notes.download', { noteId: 'a' }],
		['notes.export', { noteId: 'a' }],
		['notes.update', { noteId: 'a', title: 'x' }],
		['notes.setContent', { noteId: 'a', content: 'x' }],
		['notes.appendContent', { noteId: 'a', content: 'x' }],
		['notes.move', { noteId: 'a', parentNoteId: 'root' }],
		['notes.delete', { noteId: 'a' }],
		['notes.create', { parentNoteId: 'a', title: 'x', type: 'text' }],
		['revisions.list', { noteId: 'a' }],
		['revisions.get', { revisionId: 'r' }],
		['revisions.getContent', { revisionId: 'r' }],
		['revisions.restore', { revisionId: 'r' }],
		['branches.get', { branchId: 'p_a' }],
		['branches.delete', { branchId: 'p_a' }],
		['attributes.get', { attributeId: 't' }],
		['attributes.delete', { attributeId: 't' }],
		[
			'attributes.create',
			{ noteId: 'q', type: 'relation', name: 'author', value: 'a' },
		],
		['attachments.list', { noteId: 'a' }],
		['attachments.get', { attachmentId: 'f' }],
		['attachments.download', { attachmentId: 'f' }],
		['attachments.delete', { attachmentId: 'f' }],
		// The copy that belongs to an older version.
		['attachments.get', { attachmentId: 'g' }],
		['sharing.publish', { noteId: 'a' }],
	];
	const parts = {
		'GET /notes/q': [note('q')],
		'GET /revisions/r': [
			{
				revisionId: 'r',
				noteId: 'a',
				type: 'text',
				mime: 'text/html',
				title: 'x',
			},
		],
		'GET /branches/p_a': [branch('p', 'a')],
		'GET /attributes/t': [tag('a', 'project', 'x', { attributeId: 't' })],
		'GET /attachments/f': [
			{
				attachmentId: 'f',
				ownerId: 'a',
				role: 'file',
				mime: 'text/plain',
				title: 'x',
			},
		],
		'GET /attachments/g': [
			{
				attachmentId: 'g',
				ownerId: 'r',
				role: 'file',
				mime: 'text/plain',
				title: 'x',
			},
		],
	};
	test.each(all)(
		'%s %j answers as if there was no such note',
		async (id, args) => {
			answers = { ...parts, 'GET /notes/a': [hidden] };
			await refused(id, args, 'there is no such note, or it is hidden from AI');
			const { status, message } = await thrown(id, args);
			answers = { ...parts, 'GET /notes/a': [error(404, 'NOTE_NOT_FOUND')] };
			if (JSON.stringify(args).includes('"a"'))
				expect(await thrown(id, args)).toMatchObject({ status, message });
		},
	);
	test.each([
		['branches.delete', { branchId: 'p_a' }],
		['branches.update', { branchId: 'p_a', prefix: 'x' }],
		['revisions.restore', { revisionId: 'r' }],
	] as const)(
		'%s leaves a note alone that was hidden while it waited for its turn',
		async (id, args) => {
			answers = {
				...parts,
				'GET /notes/a': [note('a', { parentNoteIds: ['p', 'q'] })],
				'GET /revisions/r/content': [text('<p>old</p>')],
				'POST /notes/a/revision': [none()],
				'PUT /notes/a/content': [none()],
				'DELETE /branches/p_a': [none()],
				'PATCH /branches/p_a': [branch('p', 'a', { prefix: 'x' })],
			};
			const before = jest.mocked(globalThis.fetch).getMockImplementation()!;
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (init?.method !== 'POST' || !String(url).endsWith('/attributes'))
					return before(url, init);
				// The other change has looked at the note by the time this is through.
				await new Promise((resolve) => setTimeout(resolve, 20));
				answers['GET /notes/a'] = [hidden];
				return Response.json(
					tag('a', 'excludeFromLlm', '', { attributeId: 't' }),
				);
			});
			const hides = run('attributes.create', {
				noteId: 'a',
				type: 'label',
				name: 'excludeFromLlm',
			});
			await refused(id, args, 'there is no such note, or it is hidden from AI');
			await hides;
		},
	);
	test('a note can be taken out of a hidden part again', async () => {
		answers = {
			'GET /notes/a': [
				note('a', {
					attributes: [
						tag('a', 'excludeFromLlm', 'false'),
						tag('p', 'excludeFromLlm'),
					],
				}),
			],
		};
		expect(await run('notes.get', { noteId: 'a' })).toMatchObject({
			noteId: 'a',
		});
	});
	const channel = note('s', {
		attributes: [
			tag('s', 'notificationChannel'),
			{ ...tag('s', 'configWidget', 'w'), type: 'relation' },
		],
	});
	test('so are the notes of a notification channel', async () => {
		answers = {
			'#notificationChannel': [{ results: [channel] }],
			'GET /notes': [{ results: [] }, { results: [note('a')] }],
		};
		await refused('notes.getContent', { noteId: 'a' }, 'hidden from AI');
		expect(
			calls
				.filter(({ at }) => at === 'GET /notes')
				.map(({ query }) => query.ancestorNoteId),
		).toEqual(['s', 'w']);
	});
	test('lists leave them out, and still give as many as were asked for', async () => {
		const found = [
			note('a', { attributes: [tag('p', 'excludeFromLlm')] }),
			note('b'),
			note('c'),
			note('d'),
		];
		answers = {
			'#excludeFromLlm': [
				{
					results: [
						found[0]!,
						note('b', { attributes: [tag('b', 'excludeFromLlm', 'false')] }),
					],
				},
			],
			'GET /notes': [{ results: found }],
		};
		expect(await run('notes.search', { search: 'x', limit: 2 })).toMatchObject({
			more: true,
			results: [{ noteId: 'b' }, { noteId: 'c' }],
		});
		expect(calls[0]!.query.limit).toBe('4');
		expect(await run('sharing.list', {})).toMatchObject({
			total: 3,
			results: [{ noteId: 'b' }, { noteId: 'c' }, { noteId: 'd' }],
		});
		answers['GET /notes/history'] = [
			found.map(({ noteId }) => ({
				noteId,
				current_title: noteId,
				title: noteId,
				date: '2027-01-01 10:00:00.000+0100',
				current_isDeleted: 0,
			})),
		];
		expect(await run('notes.listChanges', { limit: 1 })).toMatchObject([
			{ noteId: 'b' },
		]);
		answers['GET /reminders'] = [
			{
				results: found.map(({ noteId }) => ({
					noteId,
					definition: 'x',
					description: noteId,
					startDate: '2027-01-01',
					occurrence: { date: '2027-01-01' },
				})),
			},
		];
		expect(
			await run('reminders.list', { range: 'TODAY', limit: 2 }),
		).toMatchObject({ results: [{ noteId: 'b' }, { noteId: 'c' }] });
		expect(calls.at(-1)!.query.limit).toBe('3');
		const bell = ({ noteId }: { noteId: string }) => ({
			id: noteId,
			noteId,
			state: 'pending',
			title: noteId,
			category: 'general',
			type: 'standard',
		});
		answers['GET /notifications'] = [{ notifications: found.map(bell) }];
		expect(
			((await run('notifications.list', {})) as { notifications: object[] })
				.notifications,
		).toHaveLength(3);
		answers['GET /notifications/a'] = [bell({ noteId: 'a' })];
		await refused('notifications.get', { id: 'a' }, 'hidden from AI');
	});
	test.each(['notes.export', 'notes.delete', 'sharing.publish'] as const)(
		'%s leaves a note alone that has a hidden one below it',
		async (id) => {
			answers = {
				'#excludeFromLlm': [
					{
						results: [note('b', { attributes: [tag('b', 'excludeFromLlm')] })],
					},
				],
			};
			await refused(
				id,
				{ noteId: 'a' },
				'a note below this one is hidden from AI',
			);
		},
	);
});

describe('the password of a shared note', () => {
	const lock = (noteId: string, more: object = {}) => ({
		attributeId: `lock-${noteId}`,
		noteId,
		type: 'label',
		name: 'shareCredentials',
		value: 'bob:hush',
		position: 10,
		isInheritable: true,
		...more,
	});
	const under = (parents: string[], attributes: object[] = []) =>
		note('a', {
			attributes,
			parentNoteIds: parents,
			parentBranchIds: parents.map((one) => `${one}_a`),
		});
	const safe = note('p', { attributes: [lock('p')] });
	/** `open` is what is public at or below the note, `ways` whether the place it goes to is public. */
	const tree = (a: object, open: object[]) => ({
		'GET /notes/a': [a],
		'GET /notes/p': [safe],
		'GET /notes/q': [note('q')],
		'GET /notes/_share': [note('_share')],
		'GET /branches/p_a': [branch('p', 'a')],
		'GET /notes': [{ results: [] }, { results: open }, { results: [] }],
	});
	test('a public note does not lose the one of a note above it', async () => {
		const a = under(['p', '_share'], [lock('p')]);
		answers = tree(a, [a]);
		await refused(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q' },
			'Everyone could read it without one',
		);
		const b = under(['p', 'q', '_share'], [lock('p')]);
		answers = { ...tree(b, [b]), 'GET /notes': [{ results: [b] }] };
		await refused(
			'branches.delete',
			{ branchId: 'p_a' },
			'Everyone could read it without one',
		);
		await refused(
			'notes.delete',
			{ noteId: 'p' },
			'Everyone could read it without one',
		);
	});
	test('neither does a public note below the one that moves', async () => {
		answers = tree(under(['p'], [lock('p')]), [
			note('b', { attributes: [lock('p')], parentNoteIds: ['a', '_share'] }),
		]);
		await refused(
			'notes.move',
			{ noteId: 'a', parentNoteId: 'q' },
			'Everyone could read it without one',
		);
	});
	test.each([
		[
			'it is private afterwards',
			under(['p'], [lock('p')]),
			[under(['p'], [lock('p')])],
			note('q'),
		],
		[
			'it has its own',
			under(['p', '_share'], [lock('a'), lock('p')]),
			[under(['p', '_share'], [lock('a'), lock('p')])],
			note('q'),
		],
		[
			'the new place has the same',
			under(['p', '_share'], [lock('p')]),
			[under(['p', '_share'], [lock('p')])],
			note('q', { attributes: [lock('p')] }),
		],
		['nothing is public', under(['p'], [lock('p')]), [], note('q')],
	])('a note moves when %s', async (_, a, open, q) => {
		const moved = under([
			'q',
			...(a as { parentNoteIds: string[] }).parentNoteIds.slice(1),
		]);
		answers = {
			...tree(a, open),
			'GET /notes/a': [a, moved],
			'GET /notes/q': [q],
			'POST /branches': [branch('q', 'a')],
			'DELETE /branches/p_a': [none()],
		};
		await run('notes.move', { noteId: 'a', parentNoteId: 'q' });
		expect(changes()).toEqual(['POST /branches', 'DELETE /branches/p_a']);
	});
	test('a shared note goes with its last other place', async () => {
		answers = {
			'GET /notes/p': [safe, error(404, 'NOTE_NOT_FOUND')],
			'GET /notes': [{ results: [under(['p', '_share'], [lock('p')])] }],
			'DELETE /notes/p': [none()],
		};
		expect(await run('notes.delete', { noteId: 'p' })).toBeNull();
	});
	test.each([
		'#shareCredentials =* "bob:h"',
		'#sharecredentials',
		'#!shareCredentials',
		'plan #child:shareCredentials',
		'# not(#shareCredentials)',
		'#a OR (#b AND note.labels.shareCredentials *=* h)',
		'note.parents.labels."shareCredentials" = x',
		'~author.labels.shareCredentials = x',
	])('is not found out by %s', async (search) => {
		await refused('notes.search', { search }, 'cannot ask for the password');
		expect(calls).toEqual([]);
	});
	test('nor by the order of the notes', async () => {
		await refused(
			'notes.search',
			{ search: 'x', orderBy: '#ShareCredentials' },
			'cannot ask for the password',
		);
		expect(calls).toEqual([]);
	});
	test('is not in an export', async () => {
		answers = {
			'GET /notes': [{ results: [note('b', { attributes: [lock('b')] })] }],
		};
		await refused('notes.export', { noteId: 'a' }, 'would show the password');
		// One from above is not in the file.
		answers = {
			'GET /notes': [{ results: [note('b', { attributes: [lock('p')] })] }],
			'GET /notes/a/export': [
				new Response('PK', {
					headers: {
						'Content-Type': 'application/zip',
						'Content-Disposition': 'attachment; filename="a.zip"',
					},
				}),
			],
		};
		expect(await run('notes.export', { noteId: 'a' })).toMatchObject({
			filename: 'a.zip',
		});
	});
});

describe('what has an effect elsewhere', () => {
	test.each([
		'single,inverse=runOnNoteChange',
		'promoted, inverse = render-Note ',
		'inverse=child:shareJs',
		'inverse=template',
		'inverse=INHERIT',
	])('no second relation by %s', async (value) => {
		for (const name of ['relation:watches', 'child:relation:watches'])
			await refused(
				'attributes.create',
				{ noteId: 'a', type: 'label', name, value },
				'on the other note',
			);
		answers['GET /attributes/t'] = [
			{
				attributeId: 't',
				noteId: 'a',
				type: 'label',
				name: 'Relation:watches',
				value: 'single',
			},
		];
		await refused(
			'attributes.update',
			{ attributeId: 't', value },
			'on the other note',
		);
	});
	test('other definitions are fine', async () => {
		for (const [name, value] of [
			['relation:friend', 'multi,inverse=friendOf'],
			['label:run', 'single,text'],
			['project', 'inverse=run'],
		]) {
			answers['POST /attributes'] = [
				{
					attributeId: 't',
					noteId: 'a',
					type: 'label',
					name: name!,
					value: value!,
					position: 10,
					isInheritable: false,
				},
			];
			await run('attributes.create', {
				noteId: 'a',
				type: 'label',
				name,
				value,
			});
		}
	});
	test.each(['shareIndex', 'child:shareindex'])(
		'%s does not show all shared notes to visitors',
		async (name) => {
			await refused(
				'attributes.create',
				{ noteId: 'a', type: 'label', name },
				'shows all shared notes',
			);
		},
	);
	test('a restored note says whether it is public', async () => {
		answers = {
			'POST /notes/a/undelete': [{ success: true }],
			'GET /notes': [{ results: [note('a')] }, { results: [] }],
		};
		expect(await run('notes.restore', { noteId: 'a' })).toMatchObject({
			noteId: 'a',
			isPublic: true,
		});
		expect(await run('notes.restore', { noteId: 'a' })).toMatchObject({
			noteId: 'a',
			isPublic: false,
		});
	});
	const made = {
		attributeId: 't',
		noteId: 'a',
		type: 'label',
		name: 'project',
		value: 'garden',
		position: 10,
		isInheritable: false,
	};
	test('a label for one note is not given back as one for all below it', async () => {
		answers['GET /notes/a'] = [note('a', { attributes: [made] })];
		await refused(
			'attributes.create',
			{
				noteId: 'a',
				type: 'label',
				name: 'project',
				value: 'garden',
				isInheritable: true,
			},
			'does not count for the notes below',
		);
		expect(
			await run('attributes.create', {
				noteId: 'a',
				type: 'label',
				name: 'project',
				value: 'garden',
				isInheritable: false,
			}),
		).toMatchObject({ attributeId: 't' });
	});
	test('a value that was changed can be added again', async () => {
		answers['POST /attributes'] = [made];
		await run('attributes.create', {
			noteId: 'a',
			type: 'label',
			name: 'project',
			value: 'garden',
		});
		const { attributeId } = calls.at(-1)!.body as { attributeId: string };
		answers['GET /notes/a'] = [
			note('a', { attributes: [{ ...made, attributeId, value: 'orchard' }] }),
		];
		await run('attributes.create', {
			noteId: 'a',
			type: 'label',
			name: 'project',
			value: 'garden',
		});
		const again = (calls.at(-1)!.body as { attributeId: string }).attributeId;
		expect(again).toMatch(/^[0-9a-f]{16}$/);
		expect(again).not.toBe(attributeId);
	});
	test('says why the position of a relation stays right after a start', async () => {
		answers = {
			'GET /attributes/t': [
				{ ...made, type: 'relation', name: 'author', value: 'b' },
			],
			'PATCH /attributes/t': [error(404, 'NOTE_NOT_FOUND')],
		};
		const reason = await thrown('attributes.update', {
			attributeId: 't',
			position: 5,
		});
		expect(reason).toMatchObject({
			status: 400,
			message: expect.stringContaining('since the server started'),
		});
	});
	test('an inbox without a journal is the top of the tree', async () => {
		answers['GET /inbox/2027-01-08'] = [note('root')];
		expect(
			await run('calendar.openInbox', { date: '2027-01-08' }),
		).toMatchObject({ noteId: 'root' });
	});
});

describe('notes with a date', () => {
	test.each([
		[
			'2026-11-02T09:30:00+01:00',
			'2026-11-02 09:30:00.000+0100',
			'2026-11-02 08:30:00.000Z',
		],
		[
			'2026-11-02T09:30:00Z',
			'2026-11-02 09:30:00.000+0000',
			'2026-11-02 09:30:00.000Z',
		],
		[
			'2026-11-02T22:30:00.500-05:30',
			'2026-11-02 22:30:00.500-0530',
			'2026-11-03 04:00:00.500Z',
		],
	])(
		'writes %s the way the server keeps it',
		async (createdAt, dateCreated, utcDateCreated) => {
			answers = { 'GET /notes/a': [note('a')], 'PATCH /notes/a': [note('a')] };
			await run('notes.update', { noteId: 'a', createdAt });
			expect(calls.at(-1)!.body).toEqual({ dateCreated, utcDateCreated });
		},
	);
	test.each([
		['calendar.openMonth', { month: '2027-13' }],
		['calendar.openWeek', { week: '2027-W54' }],
		['calendar.openYear', { year: '27' }],
		['calendar.openDay', { date: '2027-02-30' }],
	] as const)(
		'%s refuses %j, for which the server would make a note',
		(id, args) => {
			expect(inputs[id].safeParse(args).success).toBe(false);
		},
	);
});

describe('notifications', () => {
	const one = {
		id: 'job',
		state: 'pending',
		title: 'x',
		category: 'general',
		type: 'standard',
	};
	test('the mark and the filter by mark are two things', async () => {
		answers['PATCH /notifications'] = [{ marked: 2 }];
		expect(
			await run('notifications.markMany', { markAs: 'read', state: 'pending' }),
		).toEqual({ marked: 2 });
		expect(calls[0]).toEqual({
			at: 'PATCH /notifications',
			query: { state: 'pending' },
			body: { state: 'read' },
		});
	});
	test('all of them only when that was said', () => {
		expect(inputs['notifications.deleteMany'].safeParse({}).success).toBe(
			false,
		);
		expect(
			inputs['notifications.markMany'].safeParse({ markAs: 'read' }).success,
		).toBe(false);
		expect(
			inputs['notifications.deleteMany'].safeParse({ all: true }).success,
		).toBe(true);
	});
	test('one that is not there is not deleted', async () => {
		answers['GET /notifications/job'] = [error(404, 'NOTIFICATION_NOT_FOUND')];
		await refused(
			'notifications.delete',
			{ id: 'job' },
			'no notification with this id',
		);
	});
	test('one is read before it changes, so that a hidden note stays hidden', async () => {
		const tag = {
			attributeId: 't',
			noteId: 'a',
			type: 'label',
			name: 'excludeFromLlm',
			value: '',
			position: 10,
			isInheritable: false,
		};
		answers = {
			'#excludeFromLlm': [{ results: [note('a', { attributes: [tag] })] }],
			'GET /notifications/job': [{ ...one, noteId: 'a' }],
			'PATCH /notifications/job': [{ ...one, noteId: 'a', state: 'read' }],
		};
		await refused(
			'notifications.update',
			{ id: 'job', state: 'read' },
			'hidden from AI',
		);
		await refused('notifications.delete', { id: 'job' }, 'hidden from AI');
		answers['GET /notifications/job'] = [{ ...one, noteId: 'b' }];
		answers['PATCH /notifications/job'] = [
			{ ...one, noteId: 'b', state: 'read' },
		];
		expect(
			await run('notifications.update', { id: 'job', state: 'read' }),
		).toMatchObject({ state: 'read' });
		expect(calls.at(-1)).toMatchObject({
			at: 'PATCH /notifications/job',
			body: { state: 'read' },
		});
	});
	test('one that is not there is not changed', async () => {
		answers['GET /notifications/job'] = [error(404, 'NOTIFICATION_NOT_FOUND')];
		await refused(
			'notifications.update',
			{ id: 'job', state: 'read' },
			'no notification with this id',
		);
		answers['GET /notifications/job'] = [{ ...one, id: 'other' }];
		await refused(
			'notifications.update',
			{ id: 'job', state: 'read' },
			'the notification could not be read',
		);
	});
	test('gives as many as were asked for', async () => {
		answers['GET /notifications'] = [
			{ version: 'v', notifications: [one, { ...one, id: 'two' }] },
		];
		expect(await run('notifications.list', { limit: 1 })).toEqual({
			notifications: [one],
		});
		expect(calls[0]!.query).toEqual({});
	});
	test('a reminder is answered with the time the server knows', async () => {
		answers['POST /notifications/trilium%3Areminders%3Aa/dismiss'] = [
			{ answer: 'dismissed', occurrence: '2026-12-14' },
		];
		for (const raisedAt of [
			'2026-12-14 07:00:00.000Z',
			'2026-12-14T07:00:00.000Z',
		])
			await run('notifications.dismissReminder', {
				id: 'trilium:reminders:a',
				raisedAt,
			});
		expect(calls.map(({ body }) => body)).toEqual([
			{ raisedAt: '2026-12-14 07:00:00.000Z' },
			{ raisedAt: '2026-12-14 07:00:00.000Z' },
		]);
		expect(
			inputs['notifications.dismissReminder'].safeParse({
				id: 'trilium:reminders:a',
				raisedAt: '2026-12-14',
			}).success,
		).toBe(false);
	});
	test.each(['.', '..', 'a/b', 'a b', ''])('no id "%s"', (id) =>
		expect(inputs['notifications.get'].safeParse({ id }).success).toBe(false),
	);
});

test('a backup never takes the place of an older one', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2027-01-08T10:20:30Z'));
	answers['PUT /backup/before-cleanup-20270108-102030'] = [none()];
	expect(await run('backups.create', { backupName: 'before-cleanup' })).toEqual(
		{ name: 'backup-before-cleanup-20270108-102030' },
	);
});

test.each([
	['notes.setContent', { noteId: 'a', content: 'x' }, 'PUT /notes/a/content'],
	['revisions.create', { noteId: 'a' }, 'POST /notes/a/revision'],
] as const)(
	'%s: an answer that is not the documented one is not a success',
	async (id, args, at) => {
		for (const answer of [
			false,
			0,
			'Failed',
			{ status: 'rejected' },
			{ message: 'Not saved' },
		] as Answer[]) {
			answers = {
				'GET /notes/a': [note('a')],
				'POST /notes/a/revision': [none()],
				'PUT /notes/a/content': [none()],
				[at]: [new Response(JSON.stringify(answer))],
			};
			expect(await failure(id, args)).toMatch(/Check the outcome/);
		}
		for (const body of [
			'<html></html>',
			'{"id":',
			'"Failed"',
			'true',
			'["done"]',
		]) {
			answers = {
				'GET /notes/a': [note('a')],
				'POST /notes/a/revision': [none()],
				'PUT /notes/a/content': [none()],
				[at]: [new Response(body)],
			};
			expect(await failure(id, args)).toMatch(/Check the outcome/);
		}
		for (const body of ['', ' \n', '{}', 'null']) {
			answers = {
				'GET /notes/a': [note('a')],
				'POST /notes/a/revision': [none()],
				'PUT /notes/a/content': [none()],
				[at]: [new Response(body)],
			};
			expect(await run(id, args)).toBeNull();
		}
	},
);

test.each(['a/b', '..', 'a%2Fb', 'a?b', 'a#b', 'a b', ''])(
	'no note has the id "%s"',
	(noteId) => {
		for (const id of [
			'notes.get',
			'notes.delete',
			'revisions.list',
			'sharing.publish',
		] as const)
			expect(inputs[id].safeParse({ noteId }).success).toBe(false);
	},
);

test('declares what the text of an older version comes with', async () => {
	answers = {
		'GET /revisions/r': [
			{
				revisionId: 'r',
				noteId: 'a',
				type: 'text',
				mime: 'text/html',
				title: 'Plan',
			},
		],
		'GET /revisions/r/content': [text('<p>old</p>')],
	};
	const { content, length, from, more } = outputs['revisions.getContent'].parse(
		await run('revisions.getContent', { revisionId: 'r', maxLength: 6 }),
	);
	const shown: (string | number | boolean | null | undefined)[] = [
		content,
		length,
		from,
		more,
	];
	expect(shown).toEqual(['<p>old', 10, 0, true]);
	expect(
		outputs['revisions.getContent'].safeParse({ content: ['x'] }).success,
	).toBe(false);
});
