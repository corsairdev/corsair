import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { wikijsEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://wiki.example.org/en/recipes',
	key: 'fixture',
});
const siteId = '41a34e9a-7c9a-4ac1-aa75-7540575b2141';
const pageId = '5bbaebc4-148a-4005-88d8-28b921b3a93c';
const folderId = '0d6a5b1e-6c1f-4b7e-9a55-2f1f3c1c7a10';
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { call: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const saved = (page: object = {}) =>
	json({ ok: true, page: { id: pageId, ...page } });
const refused = (status: number, message: string) =>
	json({ ok: false, statusCode: status, message }, status);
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
			call: `${init?.method} ${String(url).replace(`https://wiki.example.org/_api/sites/${siteId}/`, '')}`,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ ok: true });
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://wiki.example.org', 'https://wiki.example.org'],
	['wiki.example.org/', 'https://wiki.example.org'],
	['https://wiki.example.org/en/recipes?x=1#y', 'https://wiki.example.org'],
	['https://wiki.example.org:8443/_profile', 'https://wiki.example.org:8443'],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://wiki.example.org',
	'https://user:pass@wiki.example.org',
	'https://wiki.example.org\\@evil.example',
	'ftp://wiki.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[401, 'Token is malformed.', 'the access token is wrong'],
	[
		403,
		'This personal access token does not have the pages:write scope.',
		'without the scope for this',
	],
	[423, 'This page is locked and cannot be edited.', 'the page is locked'],
	[409, 'A page already exists at this path.', 'a page at this path already'],
	[400, 'body/title must NOT have fewer than 1 characters', 'Check title.'],
	[400, 'private words', '400): the request was not accepted'],
	[
		409,
		'"private" is already used by the term "private".',
		'another term has this name',
	],
])('explains a %i: %s', async (status, message, words) => {
	replies = [refused(status, message)];
	const error = await failure(
		send(options, 'pages.publish', { siteId, pageId }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const text = { siteId, pageId, content: 'New' };
test('a new page is a draft, and its HTML is made', async () => {
	replies = [saved({ password: 'abc' }), json({ ok: true }, 202)];
	const reply = await send(options, 'pages.create', {
		siteId,
		path: 'recipes/pasta',
		title: 'Pasta',
		content: 'Boil',
	});
	expect(calls).toEqual([
		{
			call: 'POST pages',
			body: {
				editor: 'markdown',
				path: 'recipes/pasta',
				title: 'Pasta',
				content: 'Boil',
				publishState: 'draft',
			},
		},
		{ call: `POST pages/${pageId}/render`, body: undefined },
	]);
	expect(reply).toEqual({
		ok: true,
		page: { id: pageId, hasPassword: true },
		rendering: 'queued',
	});
	expect(
		inputs['pages.create'].safeParse({
			siteId,
			path: 'a',
			title: 'a',
			content: 'a',
			publishState: 'published',
		}).success,
	).toBe(false);
});

test('HTML that is given is saved as it is', async () => {
	replies = [saved()];
	await expect(
		send(options, 'pages.update', { ...text, html: '<p>New</p>' }),
	).resolves.toMatchObject({ rendering: 'given' });
	expect(calls).toEqual([
		{
			call: `PATCH pages/${pageId}`,
			body: { content: 'New', render: '<p>New</p>' },
		},
	]);
	expect(
		inputs['pages.update'].safeParse({ siteId, pageId, html: '<p>New</p>' })
			.success,
	).toBe(false);
});

test('a change that is saved is never reported as failed', async () => {
	for (const reply of [
		refused(503, 'Puppeteer is missing'),
		refused(429, 'slow'),
		json({}),
		json({ ok: false }),
	]) {
		replies = [saved(), reply];
		await expect(send(options, 'pages.update', text)).resolves.toMatchObject({
			page: { id: pageId },
			rendering: 'failed',
		});
	}
});

test('a change without text makes no HTML', async () => {
	replies = [saved()];
	const reply = await send(options, 'pages.update', {
		siteId,
		pageId,
		title: 'New',
	});
	expect(reply).not.toHaveProperty('rendering');
	expect(calls).toHaveLength(1);
});

test('a restored page gets its HTML back', async () => {
	replies = [saved()];
	await expect(
		send(options, 'pages.restore', { siteId, pageId, versionId: folderId }),
	).resolves.toMatchObject({ rendering: 'queued' });
	expect(calls.map(({ call }) => call)).toEqual([
		`POST pages/${pageId}/restore`,
		`POST pages/${pageId}/render`,
	]);
});

test('locks and unlocks a page', async () => {
	await send(options, 'pages.lock', { siteId, pageId });
	await send(options, 'pages.unlock', { siteId, pageId });
	expect(calls).toEqual(
		[true, false].map((isEditLocked) => ({
			call: `PUT pages/${pageId}/edit-lock`,
			body: { isEditLocked },
		})),
	);
});

test('changes a draft', async () => {
	replies = [
		json({ id: pageId, publishState: 'draft' }),
		saved({ publishState: 'draft' }),
	];
	const reply = await send(options, 'pages.updateDraft', text);
	expect(reply).not.toHaveProperty('warning');
	expect(calls.map(({ call }) => call)).toEqual([
		`GET pages/${pageId}`,
		`PATCH pages/${pageId}`,
		`POST pages/${pageId}/render`,
	]);
});

test.each([
	[{ publishState: 'published' }],
	[{ publishState: 'scheduled' }],
	[{}],
])(
	'tells when a draft was open to readers once it was saved: %j',
	async (page) => {
		replies = [json({ id: pageId, publishState: 'draft' }), saved(page)];
		await expect(
			send(options, 'pages.updateDraft', text),
		).resolves.toMatchObject({
			page: { id: pageId },
			warning: expect.stringContaining('its readers can see the change'),
		});
	},
);

test.each([
	[{ publishState: 'published' }],
	[{ publishState: 'scheduled' }],
	[{}],
	[[]],
])('changes nothing when the page may be open to readers: %j', async (page) => {
	replies = [json(page)];
	const error = await failure(send(options, 'pages.updateDraft', text));
	expect(error.message).toContain('nothing was changed');
	expect(calls).toHaveLength(1);
});

test('publishes now or between dates, and never leaves an old date behind', async () => {
	const publishEndDate = '2099-02-15T10:00:00Z';
	await send(options, 'pages.publish', { siteId, pageId });
	await send(options, 'pages.publish', { siteId, pageId, publishEndDate });
	await send(options, 'pages.unpublish', { siteId, pageId });
	expect(calls.map(({ body }) => body)).toEqual([
		{ publishState: 'published' },
		{ publishState: 'scheduled', publishStartDate: null, publishEndDate },
		{ publishState: 'draft' },
	]);
	expect(
		inputs['pages.publish'].safeParse({
			siteId,
			pageId,
			publishStartDate: '2099-03-01T00:00:00Z',
			publishEndDate,
		}).success,
	).toBe(false);
});

test('a folder id that does not exist does not list the top level', async () => {
	replies = [refused(404, 'This folder does not exist.')];
	await expect(
		failure(
			send(options, 'folders.listContents', { siteId, parentId: folderId }),
		),
	).resolves.toMatchObject({ status: 404 });
	expect(calls).toHaveLength(1);
	replies = [json({ id: folderId }), json([])];
	await expect(
		send(options, 'folders.listContents', { siteId, parentId: folderId }),
	).resolves.toEqual([]);
});

test('sends a file as it is, with its place in the address', async () => {
	const file = {
		base64: 'SGVsbG8=',
		filename: 'note.txt',
		contentType: 'text/plain',
	};
	await send(options, 'files.upload', {
		siteId,
		fileName: 'a b.txt',
		folderPath: 'recipes',
		file,
	});
	expect(calls[0]?.call).toBe(
		'POST assets?fileName=a+b.txt&folderPath=recipes',
	);
	expect(Buffer.from(calls[0]?.body as Uint8Array).toString()).toBe('Hello');
});

test('does not give the password in a version of a page', async () => {
	replies = [json({ id: pageId, meta: { icon: '', password: 'abc' } })];
	await expect(
		send(options, 'pages.getVersion', { siteId, pageId, versionId: pageId }),
	).resolves.toEqual({ id: pageId, meta: { icon: '', hasPassword: true } });
});

test('does not give the password of a page', async () => {
	replies = [json({ id: pageId, password: 'abc' })];
	await expect(send(options, 'pages.get', { siteId, pageId })).resolves.toEqual(
		{
			id: pageId,
			hasPassword: true,
		},
	);
	// Readers who may not edit the page do not get the field at all.
	replies = [json({ id: pageId })];
	await expect(send(options, 'pages.get', { siteId, pageId })).resolves.toEqual(
		{
			id: pageId,
		},
	);
});

test('refuses what the server would skip or read as everything', () => {
	const refuses: [Id, object][] = [
		['notifications.markRead', {}],
		['notifications.markRead', { ids: [] }],
		['notifications.markRead', { categories: ['private'] }],
		['pages.update', { pageId, reasonForChange: 'Only a reason' }],
		['pages.search', { tags: [] }],
		['pages.search', { tags: ['a,b'] }],
		['pages.search', { tags: ['a'.repeat(256)] }],
		// The title shows in menus, and an end in the past hides a live page.
		['pages.updateDraft', { pageId, title: 'New' }],
		['pages.publish', { pageId, publishEndDate: '2020-01-01T00:00:00Z' }],
		['pages.move', { pageId, path: '/', updateLinks: true }],
		['pages.move', { pageId, path: 'recipes' }],
		['blogs.listPosts', { path: 'news', month: 12 }],
		[
			'files.editImage',
			{ assetId: pageId, operations: [{ op: 'flip' }], mode: 'saveAs' },
		],
	];
	for (const [id, args] of refuses)
		expect([
			id,
			args,
			inputs[id].safeParse({ siteId, ...args }).success,
		]).toEqual([id, args, false]);
});
