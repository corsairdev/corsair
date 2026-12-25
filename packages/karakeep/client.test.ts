import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { karakeepEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://karakeep.example.org',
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
			url: String(url).replace('https://karakeep.example.org/api/v1/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ id: 'b1' });
	});
});
afterEach(() => jest.restoreAllMocks());

const sent = async (id: Id, args: object) => {
	calls = [];
	await send(options, id, { ...args });
	return calls[0]?.body;
};

test.each([
	['https://karakeep.example.org', 'https://karakeep.example.org'],
	['karakeep.example.org/', 'https://karakeep.example.org'],
	[
		'https://karakeep.example.org/dashboard/lists/abc?x=1#y',
		'https://karakeep.example.org',
	],
	[
		'https://karakeep.example.org/settings/api-keys',
		'https://karakeep.example.org',
	],
	['https://karakeep.example.org/api/v1', 'https://karakeep.example.org'],
	['https://example.org/my-api/', 'https://example.org/my-api'],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://karakeep.example.org',
	'https://user:pass@karakeep.example.org',
	'https://karakeep.example.org\\@evil.example',
	'ftp://karakeep.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

const zod = (path: string[], message: string) =>
	JSON.stringify({
		success: false,
		error: { name: 'ZodError', message: JSON.stringify([{ path, message }]) },
	});
test.each([
	[401, 'Unauthorized', 'credentials were not accepted'],
	[
		403,
		'API key is missing required scope: lists:readwrite',
		'without access to this',
	],
	[400, 'Tag name already exists for this user.', 'a tag with this name'],
	[400, 'private words', '400): the request was not accepted'],
	[400, zod(['url'], 'private words'), 'Check url.'],
	[
		400,
		zod(['query'], 'Smart lists cannot have unqualified terms (private)'),
		'no plain words. Check query.',
	],
	[
		400,
		JSON.stringify({
			code: 'INVALID_CURSOR',
			message: 'The cursor is invalid.',
		}),
		'the cursor does not fit',
	],
	[
		413,
		JSON.stringify({ error: 'Asset is too big' }),
		'larger than this server allows',
	],
])('explains a %i', async (status, body, words) => {
	replies = [new Response(body, { status })];
	const error = await failure(
		send(options, 'tags.rename', { tagId: 't1', name: 'x' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const add = { listId: 'l1', bookmarkId: 'b1' };
test('puts a bookmark on a list that is not public', async () => {
	replies = [
		json({ id: 'l1', public: false, userRole: 'owner' }),
		new Response(null, { status: 204 }),
	];
	await send(options, 'lists.addBookmark', add);
	expect(calls.map(({ method, url }) => [method, url])).toEqual([
		['GET', 'lists/l1'],
		['PUT', 'lists/l1/bookmarks/b1'],
	]);
});

test.each([
	[{ id: 'l1', public: true, userRole: 'owner' }],
	[{ id: 'l1', public: false, userRole: 'editor' }],
	[{ id: 'l1', public: false }],
	[{ id: 'l1', userRole: 'owner' }],
	[[]],
])('adds nothing when the list may be public: %j', async (list) => {
	replies = [json(list)];
	const error = await failure(send(options, 'lists.addBookmark', add));
	expect(error.message).toContain('nothing was added');
	expect(calls).toHaveLength(1);
});

test('adds nothing when the list cannot be read', async () => {
	replies = [new Response('List not found', { status: 404 })];
	await expect(
		failure(send(options, 'lists.addBookmark', add)),
	).resolves.toMatchObject({ status: 404 });
	expect(calls).toHaveLength(1);
});

test('a public list has its own operation', async () => {
	replies = [new Response(null, { status: 204 })];
	await send(options, 'lists.addBookmarkToPublicList', add);
	expect(calls.map(({ method }) => method)).toEqual(['PUT']);
	expect(
		inputs['lists.update'].safeParse({ listId: 'l1', public: true }).success,
	).toBe(false);
	expect(
		inputs['lists.update'].safeParse({ listId: 'l1', query: 'is:fav' }).success,
	).toBe(false);
	expect(
		inputs['lists.create'].safeParse({ name: 'a', icon: '📚', public: true })
			.success,
	).toBe(false);
});

test('tags go by name and id, without the # in front', async () => {
	expect(
		await sent('bookmarks.removeTags', {
			bookmarkId: 'b1',
			tagNames: ['#recipes', 'c#'],
			tagIds: ['t1'],
		}),
	).toEqual({
		tags: [{ tagName: 'recipes' }, { tagName: 'c#' }, { tagId: 't1' }],
	});
	for (const tags of [
		{},
		{ tagNames: [] },
		{ tagNames: ['#'] },
		{ tagIds: [''] },
	])
		expect(
			inputs['bookmarks.addTags'].safeParse({ bookmarkId: 'b1', ...tags })
				.success,
		).toBe(false);
});

test('a list with a search is a smart one', async () => {
	expect(await sent('lists.create', { name: 'a', icon: '📚' })).toEqual({
		name: 'a',
		icon: '📚',
		type: 'manual',
	});
	expect(
		await sent('lists.create', { name: 'a', icon: '📚', query: 'is:fav' }),
	).toMatchObject({ type: 'smart', query: 'is:fav' });
});

test('replaces the file that is named with the new one', async () => {
	replies = [new Response(null, { status: 204 })];
	expect(
		await sent('bookmarks.replaceFile', {
			bookmarkId: 'b1',
			assetId: 'old',
			newAssetId: 'new',
		}),
	).toEqual({ assetId: 'new' });
	expect(calls[0]?.url).toBe('bookmarks/b1/assets/old');
});

test('a highlight without a note says so', async () => {
	const mark = { bookmarkId: 'b1', startOffset: 0, endOffset: 4, text: 'Salt' };
	expect(await sent('highlights.create', mark)).toEqual({
		...mark,
		note: null,
	});
});

test('refuses what the server would skip or misread', () => {
	for (const text of ['', undefined])
		expect(
			inputs['bookmarks.update'].safeParse({ bookmarkId: 'b1', text }).success,
		).toBe(false);
	for (const url of ['example.org', 'javascript:alert(1)', ''])
		expect(inputs['bookmarks.findByUrl'].safeParse({ url }).success).toBe(
			false,
		);
	expect(inputs['tags.list'].safeParse({ sort: 'relevance' }).success).toBe(
		false,
	);
});
