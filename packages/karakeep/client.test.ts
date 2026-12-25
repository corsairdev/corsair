import { send, server } from './client';
import { routes } from './endpoints/routes';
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
const failure = async <T>(call: Promise<T>): Promise<Error> =>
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
		send(options, 'highlights.delete', { highlightId: 'h1' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const add = { listId: 'l1', bookmarkId: 'b1' };
test('puts a bookmark on a list that is not public', async () => {
	replies = [
		json({ id: 'l1', name: 'To read', public: false, userRole: 'owner' }),
		json({ lists: [] }),
		new Response(null, { status: 204 }),
	];
	await send(options, 'lists.addBookmark', add);
	expect(calls.map(({ method, url }) => [method, url])).toEqual([
		['GET', 'lists/l1'],
		['GET', 'lists'],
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
			tagNames: ['# #recipes', 'c#'],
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
	const args = { bookmarkId: 'b1', assetId: 'old', newAssetId: 'new' };
	replies = [
		json({ id: 'b1', assets: [{ id: 'old' }] }),
		new Response(null, { status: 204 }),
	];
	await sent('bookmarks.replaceFile', args);
	expect(calls[1]).toEqual({
		method: 'PUT',
		url: 'bookmarks/b1/assets/old',
		body: { assetId: 'new' },
	});
	// The server would delete a file of another bookmark too.
	replies = [json({ id: 'b1', assets: [{ id: 'other' }] })];
	calls = [];
	const error = await failure(send(options, 'bookmarks.replaceFile', args));
	expect(error.message).toContain('nothing was replaced');
	expect(calls).toHaveLength(1);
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

const smart = (query: string, open = true, name = 'Smart') => ({
	id: 's1',
	name,
	query,
	public: open,
});
const tag = { id: 't1', name: 'Private' };
const plainList = {
	id: 'l1',
	name: 'To read',
	public: false,
	userRole: 'owner',
};
const feed = { id: 'f1', name: 'News' };
test.each([
	[
		'tags.rename',
		{ tagId: 't1', name: 'personal' },
		tag,
		[smart('is:fav -#private')],
	],
	[
		'tags.rename',
		{ tagId: 't1', name: '#Recipes' },
		tag,
		[smart('(tag:"recipes" or is:fav)')],
	],
	['tags.delete', { tagId: 't1' }, tag, [smart('-tag:private')]],
	['tags.delete', { tagId: 't1' }, tag, [smart('-is:tagged')]],
	[
		'feeds.update',
		{ feedId: 'f1', name: 'Other' },
		feed,
		[smart('-feed:News')],
	],
	['feeds.delete', { feedId: 'f1' }, feed, [smart('-feed:"News"')]],
	[
		'lists.update',
		{ listId: 'l1', name: 'Shown' },
		plainList,
		[smart('list:Shown')],
	],
	['lists.addBookmark', add, plainList, [smart('list:"To read"')]],
	['lists.addBookmark', add, plainList, [smart('is:inlist')]],
	// The public list names a private one, and the search of that one names the tag.
	[
		'tags.delete',
		{ tagId: 't1' },
		tag,
		[smart('list:Inner'), smart('-#private', false, 'Inner')],
	],
] as const)(
	'%s stops when it could make bookmarks public: %j',
	async (id, args, record, lists) => {
		replies = [json(record), json({ lists })];
		const error = await failure(send(options, id, { ...args }));
		expect(error.message).toContain('public list s1');
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	},
);

test('a name no public list looks for can change', async () => {
	for (const lists of [
		[],
		[smart('#private', false)],
		[smart('#other list:Gone')],
	]) {
		calls = [];
		replies = [json(tag), json({ lists })];
		await send(options, 'tags.rename', { tagId: 't1', name: '#personal' });
		expect(calls.at(-1)).toEqual({
			method: 'PATCH',
			url: 'tags/t1',
			body: { name: 'personal' },
		});
	}
	calls = [];
	await send(options, 'lists.update', { listId: 'l1', icon: '📚' });
	expect(calls).toHaveLength(1);
	for (const odd of [
		{},
		{ lists: [{ id: 's1', query: '#private' }] },
		{ lists: null },
	]) {
		calls = [];
		replies = [json(tag), json(odd)];
		const error = await failure(send(options, 'tags.delete', { tagId: 't1' }));
		expect(error.message).toContain('nothing was changed');
		expect(calls).toHaveLength(2);
	}
});

test('shows no key of a feed and refuses the mark', async () => {
	const url = 'https://bob:pw@example.org/feed.xml?token=abc';
	const shown = 'https://[set]@example.org/feed.xml?[set]';
	replies = [json({ feeds: [{ id: 'f1', url }] }), json({ id: 'f1', url })];
	expect(await send(options, 'feeds.list', {})).toEqual({
		feeds: [{ id: 'f1', url: shown }],
	});
	expect(await send(options, 'feeds.get', { feedId: 'f1' })).toEqual({
		id: 'f1',
		url: shown,
	});
	const error = await failure(
		send(options, 'feeds.update', { feedId: 'f1', url: shown }),
	);
	expect(error.message).toContain('does not show');
});

test('only feeds.enable switches a feed on', async () => {
	const update = inputs['feeds.update'];
	expect(update.safeParse({ feedId: 'f1', enabled: false }).success).toBe(true);
	const on = update.safeParse({ feedId: 'f1', enabled: true });
	expect(on.error?.issues[0]?.message).toContain('feeds.enable');
	replies = [json({ id: 'f1', enabled: true })];
	await send(options, 'feeds.enable', { feedId: 'f1' });
	expect(calls).toHaveLength(1);
	expect(calls[0]).toMatchObject({ method: 'PATCH', body: { enabled: true } });
	for (const id of ['feeds.create', 'feeds.enable', 'feeds.fetch'] as const)
		expect(routes[id].riskLevel).toBe('destructive');
});

test('a file is not replaced with itself', async () => {
	const same = { bookmarkId: 'b1', assetId: 'a1', newAssetId: 'a1' };
	expect(inputs['bookmarks.replaceFile'].safeParse(same).success).toBe(false);
	expect(
		inputs['bookmarks.replaceFile'].safeParse({ ...same, newAssetId: 'a2' })
			.success,
	).toBe(true);
	const error = await failure(send(options, 'bookmarks.replaceFile', same));
	expect(error.message).toContain('same file');
	expect(calls).toHaveLength(0);
});

test('checks a key that is limited to some areas', async () => {
	const said = (text: string, status: number) => new Response(text, { status });
	replies = [
		json({ id: 'u1', name: 'Sam' }),
		said('API key is missing required scope: users:read', 403),
		said('Unauthorized', 401),
		said('Forbidden', 403),
		said('Bad gateway', 502),
	];
	const check = () => send(options, 'user.checkKey', {});
	expect(await check()).toEqual({ accepted: true, id: 'u1', name: 'Sam' });
	expect(await check()).toEqual({ accepted: true });
	for (const status of [401, 403, 502])
		expect(await failure(check())).toMatchObject({ status });
	replies = [json(null)];
	expect((await failure(check())).message).toContain('not known');
});
