import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { memosEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://memos.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: decodeURIComponent(
				String(url).replace('https://memos.example.org/api/', ''),
			),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ name: 'memos/a' });
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://memos.example.org', 'https://memos.example.org'],
	['memos.example.org/', 'https://memos.example.org'],
	['https://memos.example.org/memos/abc?x=1#y', 'https://memos.example.org'],
	['https://memos.example.org/setting', 'https://memos.example.org'],
	['https://memos.example.org/api', 'https://memos.example.org'],
	['https://example.org/my-memos/', 'https://example.org/my-memos'],
	['http://localhost:5230', 'http://localhost:5230'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://memos.example.org',
	'https://user:pass@memos.example.org',
	'https://memos.example.org\\@evil.example',
	'ftp://memos.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[401, 'authentication required', 'credentials were not accepted'],
	[400, 'revoke active shares before using the SPACE audience', 'share links'],
	[400, 'invalid filter: private words', 'the filter or the order'],
	[400, 'private words', '400): the request was not accepted'],
])('explains a %i', async (status, message, words) => {
	replies = [json({ code: 3, message, details: [] }, status)];
	const call = send(options, 'memos.delete', { memo: 'memos/a' });
	await expect(call).rejects.toMatchObject({ status });
	await expect(call).rejects.toThrow(words);
	await expect(call).rejects.not.toThrow('private words');
});

test('changes a memo only when it is not public', async () => {
	const args = {
		memo: 'memos/a',
		content: 'Hi',
		location: null,
		createTime: '2026-12-20T10:00:00Z',
	};
	replies = [json({ name: 'memos/a', visibility: 'PROTECTED' })];
	await send(options, 'memos.update', args);
	expect(calls).toEqual([
		{ method: 'GET', url: 'memos/a', body: undefined },
		{
			method: 'PATCH',
			url: 'memos/a?updateMask=content,location,create_time',
			body: {
				content: 'Hi',
				location: null,
				createTime: '2026-12-20T10:00:00Z',
			},
		},
	]);
	for (const reply of [{ visibility: 'PUBLIC' }, {}, { visibility: 'NEW' }]) {
		calls = [];
		replies = [json(reply)];
		await expect(send(options, 'memos.update', args)).rejects.toThrow(
			'Use memos.updatePublic',
		);
		expect(calls).toHaveLength(1);
	}
});

test('uploads a file as text, and not to a public memo', async () => {
	const file = {
		base64: 'aGVsbG8=',
		filename: 'a.txt',
		contentType: 'text/plain',
	};
	await send(options, 'attachments.upload', { file });
	expect(calls).toEqual([
		{
			method: 'POST',
			url: 'attachments',
			body: { filename: 'a.txt', type: 'text/plain', content: 'aGVsbG8=' },
		},
	]);
	calls = [];
	replies = [json({ visibility: 'PUBLIC' })];
	await expect(
		send(options, 'attachments.upload', { file, memo: 'memos/a' }),
	).rejects.toThrow('Use memos.setAttachments');
	expect(calls).toHaveLength(1);
});

test('lists the comments of one memo', async () => {
	replies = [json({ memos: [] })];
	await send(options, 'comments.list', { memo: 'memos/a', pageSize: 5 });
	const url = new URLSearchParams(calls[0]!.url.split('?')[1]);
	expect(Object.fromEntries(url)).toEqual({
		filter: 'parent == "memos/a"',
		pageSize: '5',
	});
});

test('says which visibility a new memo has', async () => {
	await send(options, 'memos.create', { content: 'Hi' });
	expect(calls[0]!.body).toEqual({ content: 'Hi', visibility: 'PRIVATE' });
	expect(
		inputs['memos.create'].safeParse({ content: 'Hi', visibility: 'PUBLIC' })
			.success,
	).toBe(false);
	expect(
		inputs['memos.create'].safeParse({ content: 'Hi', visibility: 'SPACE' })
			.success,
	).toBe(false);
	expect(
		inputs['memos.update'].safeParse({ memo: 'memos/a', visibility: 'PUBLIC' })
			.success,
	).toBe(false);
});

test('takes only whole names', () => {
	const ok = (id: 'memos.get' | 'reactions.delete', args: object) =>
		inputs[id].safeParse(args).success;
	expect(ok('memos.get', { memo: 'memos/abc' })).toBe(true);
	expect(ok('reactions.delete', { reaction: 'memos/abc/reactions/3' })).toBe(
		true,
	);
	for (const memo of [
		'',
		'abc',
		'memos/',
		'memos/a/b',
		'users/abc',
		'memos/a" || true',
		'memos/a?b',
	])
		expect(ok('memos.get', { memo })).toBe(false);
	expect(ok('reactions.delete', { reaction: 'memos/abc' })).toBe(false);
});

test('leaves a name inside its place in the address', async () => {
	await expect(
		send(options, 'spaceMembers.get', { member: 'spaces/../members/sam' }),
	).rejects.toThrow('Invalid member');
	expect(calls).toHaveLength(0);
});

test('shows no secret of a webhook and refuses the mark', async () => {
	const name = 'users/robin/webhooks/9a1b';
	replies = [
		json({ name, url: 'https://hooks.example.org/t/abc', signingSecret: 'x' }),
	];
	await expect(
		send(options, 'webhooks.update', { webhook: name, displayName: 'New' }),
	).resolves.toEqual({ name, url: 'https://hooks.example.org/[set]' });
	await expect(
		send(options, 'webhooks.update', {
			webhook: name,
			url: 'https://hooks.example.org/[set]',
		}),
	).rejects.toThrow('stands for a value');
});

test('does not call a memo private while a link opens it', async () => {
	const args = { memo: 'memos/a', visibility: 'PRIVATE' };
	for (const reply of [
		{ memoShares: [{ name: 'memos/a/shares/x' }] },
		{
			memoShares: [
				{ name: 'memos/a/shares/x', expireTime: '2999-01-01T00:00:00Z' },
			],
		},
		{},
	]) {
		calls = [];
		replies = [json(reply)];
		await expect(send(options, 'memos.setVisibility', args)).rejects.toThrow(
			'nothing was changed',
		);
		expect(calls).toEqual([
			{ method: 'GET', url: 'memos/a/shares', body: undefined },
		]);
	}
	calls = [];
	replies = [
		json({
			memoShares: [
				{ name: 'memos/a/shares/x', expireTime: '2020-01-01T00:00:00Z' },
			],
		}),
	];
	await send(options, 'memos.setVisibility', args);
	expect(calls.at(-1)).toMatchObject({
		method: 'PATCH',
		body: { visibility: 'PRIVATE' },
	});
	calls = [];
	await send(options, 'memos.setVisibility', { ...args, visibility: 'PUBLIC' });
	expect(calls).toHaveLength(1);
});

test('asks for the end of a link, and for one icon', () => {
	expect(inputs['shares.create'].safeParse({ memo: 'memos/a' }).success).toBe(
		false,
	);
	expect(
		inputs['shares.create'].safeParse({ memo: 'memos/a', expireTime: null })
			.success,
	).toBe(true);
	expect(
		inputs['spaces.create'].safeParse({
			title: 'A',
			icon: { emoji: '🚀', lucide: 'leaf' },
		}).success,
	).toBe(false);
	expect(
		inputs['spaces.create'].safeParse({ title: 'A', icon: {} }).success,
	).toBe(false);
});

test('tells nobody about a memo without being asked to', async () => {
	const create = (content: string) =>
		send(options, 'memos.create', { content });
	for (const content of [
		'@sam',
		'Hi @sam!',
		'Hi\n@sam',
		'(@sam)',
		'_@sam',
		'ü@7',
	]) {
		await expect(create(content)).rejects.toThrow(
			'Use memos.createWithMention',
		);
		await expect(
			send(options, 'memos.update', { memo: 'memos/a', content }),
		).rejects.toThrow('Use memos.updatePublic');
	}
	expect(calls).toEqual([]);
	for (const content of ['sam@example.org', 'at 5 @ the office', '@', 'a-@sam'])
		await create(content);
	expect(calls).toHaveLength(4);
	await send(options, 'memos.createWithMention', {
		content: '@sam',
		visibility: 'PROTECTED',
	});
	expect(calls[4]!.body).toEqual({ content: '@sam', visibility: 'PROTECTED' });
});

test.each([
	['attachment; filename="report;draft.json"', 'report;draft.json'],
	['attachment; filename="a \\"b\\".txt"; size=3', 'a "b".txt'],
	['attachment; filename=plain.txt; size=3', 'plain.txt'],
	[
		Buffer.from('attachment; filename="grün;x.txt"').toString('latin1'),
		'grün;x.txt',
	],
	['attachment; filename="gr\xfcn.txt"', 'grün.txt'],
	['attachment; filename="..\\\\x.txt"', undefined],
])('keeps the whole name of a file: %s', async (header, filename) => {
	replies = [
		new Response('hello', { headers: { 'Content-Disposition': header } }),
	];
	const file = await send(options, 'attachments.download', {
		attachment: 'attachments/a',
		filename: 'x',
	});
	expect(Object(file).filename).toBe(filename);
});
