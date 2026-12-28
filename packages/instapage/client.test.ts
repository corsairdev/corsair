import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { instapage, instapageEndpointSchemas as schemas } from './index';

const api = createCorsair({
	plugins: [instapage({ key: 'fixture', permissions: { mode: 'open' } })],
}).instapage.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const page = { workspaceId: 7068, pageId: 9371 };
const mail = {
	...page,
	recipients: ['sam@example.org'],
	isBranded: true,
	fromName: 'Example',
	replyTo: 'sam@example.org',
	subject: 'New lead',
};
/** The page as pages.get gives it, and what pages.search finds. */
const now = (state: object) =>
	Response.json({
		data: {
			id: 9371,
			publishStatus: 'unpublished',
			isScheduled: false,
			...state,
		},
		meta: {},
	});
const found = (data: object[] | null, nextPage: number | null = null) =>
	Response.json({ data, meta: { pagination: { nextPage } } });
const failure = (work: Promise<object | string | null>) =>
	work.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);

it.each([
	[
		'a removed member',
		() =>
			api.teamMembers.remove({ workspaceId: 1, emails: ['sam@example.org'] }),
		'DELETE',
		[{ email: 'sam@example.org' }],
	],
	[
		'an invitation',
		() =>
			api.teamMembers.invite({
				workspaceId: 1,
				members: [{ email: 'sam@example.org', accessLevel: 'viewer' }],
			}),
		'POST',
		[{ email: 'sam@example.org', accessLevel: 'viewer' }],
	],
	[
		'a role',
		() =>
			api.teamMembers.update({
				workspaceId: 1,
				members: [
					{
						email: 'sam@example.org',
						targetAccessLevel: 'editor',
						inheritOwnerContextInPublicApi: false,
					},
				],
			}),
		'PUT',
		[
			{
				email: 'sam@example.org',
				targetAccessLevel: 'editor',
				inheritOwnerContextInPublicApi: false,
			},
		],
	],
	[
		'no group',
		() => api.pages.setGroup({ ...page, groupId: null }),
		'PATCH',
		{ groupId: null },
	],
	[
		'a cleared description',
		() => api.pages.updateSeo({ ...page, description: null }),
		'PATCH',
		{ description: null },
	],
	[
		'no recipients',
		() => api.leadNotifications.update({ ...page, recipients: [] }),
		'PUT',
		{ recipients: [] },
	],
] as const)('sends %s as Instapage wants it', async (_, call, method, body) => {
	mock.mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(call()).resolves.toBeNull();
	const [, init] = mock.mock.calls[0]!;
	expect(init?.method).toBe(method);
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it.each([
	[
		'a role change that says nothing about the plan',
		() =>
			schemas['teamMembers.update'].input.safeParse({
				workspaceId: 1,
				members: [{ email: 'sam@example.org', targetAccessLevel: 'editor' }],
			}),
	],
	[
		'the same person twice',
		() =>
			schemas['teamMembers.invite'].input.safeParse({
				workspaceId: 1,
				members: [
					{ email: 'sam@example.org', accessLevel: 'viewer' },
					{ email: 'Sam@example.org', accessLevel: 'editor' },
				],
			}),
	],
	[
		'an own domain without an address',
		() =>
			schemas['pages.publish'].input.safeParse({
				...page,
				publicationMethod: 'customDomain',
			}),
	],
	[
		'WordPress with an address',
		() =>
			schemas['pages.publish'].input.safeParse({
				...page,
				publicationMethod: 'wordpress',
				targetUrl: 'example.org',
			}),
	],
	[
		'milliseconds',
		() =>
			schemas['submissions.list'].input.safeParse({
				workspaceId: 1,
				timeframe: { start: 1_726_150_655_561 },
			}),
	],
	[
		'an end before its start',
		() =>
			schemas['analytics.get'].input.safeParse({
				workspaceId: 1,
				timeframe: { start: 20, end: 10 },
			}),
	],
	[
		'an empty SEO change',
		() => schemas['pages.updateSeo'].input.safeParse(page),
	],
	[
		'an empty change of the emails',
		() => schemas['leadNotifications.update'].input.safeParse(page),
	],
	[
		'a branded email without a subject',
		() =>
			schemas['leadNotifications.replace'].input.safeParse({
				...mail,
				subject: undefined,
			}),
	],
	[
		'a subject that Instapage would ignore',
		() =>
			schemas['leadNotifications.replace'].input.safeParse({
				...mail,
				isBranded: false,
			}),
	],
	[
		'16 recipients',
		() =>
			schemas['leadNotifications.addRecipients'].input.safeParse({
				...page,
				recipients: Array(16).fill('sam@example.org'),
			}),
	],
	[
		'an AMP page',
		() =>
			schemas['pages.updateContent'].input.safeParse({
				...page,
				content: [
					{
						id: 1,
						type: 1,
						variation_name: 'A',
						page_blocks: [],
						elements: [],
						is_amp: true,
					},
				],
			}),
	],
	...[
		'https://example.org',
		'example.org/',
		'example.org/a/',
		'example.org?a=1',
		'example',
		'example.org/a b',
	].map(
		(targetUrl) =>
			[
				`the address ${targetUrl}`,
				() =>
					schemas['pages.publish'].input.safeParse({
						...page,
						publicationMethod: 'customDomain',
						targetUrl,
					}),
			] as const,
	),
] as const)('refuses %s', (_, parse) => {
	expect(parse().success).toBe(false);
});

it('keeps everything in the content of a page', async () => {
	const content = [
		{
			id: 1,
			type: 1,
			variation_name: 'A',
			page_blocks: [{ id: 'b', more: { deep: [1] } }],
			elements: [],
			is_amp: null,
			other: { kept: true },
		},
	];
	mock.mockResolvedValueOnce(
		Response.json({ data: { content }, meta: { pageId: 9371 } }),
	);
	const read = await api.pages.getContent(page);
	expect(read.data.content).toEqual(content);
	mock.mockResolvedValueOnce(now({}));
	mock.mockResolvedValueOnce(
		Response.json({
			data: { pageId: 9371, versionId: 22, publishedVersionId: null },
			meta: {},
		}),
	);
	await api.pages.updateContent({ ...page, content });
	expect(JSON.parse(String(mock.mock.calls[2]![1]?.body))).toEqual({ content });
});

it('reads a workspace without submissions', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [], meta: { limit: 100, nextPageToken: null } }),
	);
	await expect(api.submissions.list({ workspaceId: 1 })).resolves.toMatchObject(
		{ data: [] },
	);
});

it.each([
	[401, () => api.workspaces.list({}), 'wrong, expired or revoked'],
	[
		400,
		() => api.groups.delete({ workspaceId: 1, groupId: 2 }),
		'still has pages',
	],
	[409, () => api.workspaces.create({ name: 'Example' }), 'this name is taken'],
	[422, () => api.pages.preview(page), 'could not be turned into HTML'],
])('explains a %i', async (status, call, words) => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				title: 'ExampleException',
				details: 'private sam@example.org',
				meta: {},
			},
			{ status },
		),
	);
	const error = await failure(call());
	expect(error).toBeInstanceOf(ApiError);
	expect(error.message).toContain(`(${status} ExampleException)`);
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const own = {
	...page,
	publicationMethod: 'customDomain' as const,
	targetUrl: 'offer.example.com',
};
const content = [
	{ id: 1, type: 1, variation_name: 'A', page_blocks: [], elements: [] },
];

it('explains why a live page could not move', async () => {
	mock.mockResolvedValueOnce(found([]));
	mock.mockResolvedValueOnce(
		Response.json({ title: 'ExampleException' }, { status: 403 }),
	);
	const error = await failure(api.pages.changeUrl(own));
	expect(error.message).toContain('has a running experiment');
	expect(error).toHaveProperty(
		'body.message',
		expect.stringContaining('(ExampleException)'),
	);
});

it.each([
	[
		'a page that is live',
		() => api.pages.publish(own),
		[now({ publishStatus: 'published' })],
		'pages.changeUrl',
	],
	[
		'a live page with changes',
		() => api.pages.publish(own),
		[now({ publishStatus: 'publishedHasChanges' })],
		'pages.changeUrl',
	],
	[
		'an address in use',
		() => api.pages.publish(own),
		[now({}), found([{ id: 5, url: 'Offer.example.com' }])],
		'Another page is live at this address',
	],
	[
		'a new address in use',
		() => api.pages.changeUrl(own),
		[
			found([
				{ id: 9371, url: 'offer.example.com' },
				{ id: 5, url: 'https://offer.example.com/' },
			]),
		],
		'Another page is live at this address',
	],
	[
		'an address in use on a later page of results',
		() => api.pages.changeUrl(own),
		[
			found([{ id: 4, url: 'offer.example.com/a' }], 2),
			found([{ id: 5, url: 'offer.example.com' }]),
		],
		'Another page is live at this address',
	],
	[
		'a search that gives no list',
		() => api.pages.changeUrl(own),
		[found(null)],
		'could not be read',
	],
	[
		'a result without its page',
		() => api.pages.changeUrl(own),
		[found([{}])],
		'could not be read',
	],
	[
		'another page without its address',
		() => api.pages.changeUrl(own),
		[found([{ id: 5 }])],
		'could not be read',
	],
	[
		'a page without its state',
		() => api.pages.publish(own),
		[now({ publishStatus: undefined })],
		'could not be read',
	],
	[
		'a page that could be planned',
		() => api.pages.updateContent({ ...page, content }),
		[now({ isScheduled: undefined })],
		'could not be read',
	],
	[
		'another page than asked for',
		() => api.pages.updateContent({ ...page, content }),
		[now({ id: 5 })],
		'could not be read',
	],
	[
		'a search that fails',
		() => api.pages.changeUrl(own),
		[new Response('busy', { status: 503 })],
		'Nothing was changed.',
	],
	[
		'new content while a publishing is planned',
		() => api.pages.updateContent({ ...page, content }),
		[now({ isScheduled: true })],
		'is planned',
	],
] as const)(
	'stops before the change for %s',
	async (_, call, answers, words) => {
		for (const answer of answers) mock.mockResolvedValueOnce(answer.clone());
		const error = await failure(call());
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toHaveProperty('status', 400);
		expect(error.message).toContain(words);
		expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual(
			answers.map(() => 'GET'),
		);
	},
);

it('publishes to WordPress without an address', async () => {
	mock.mockResolvedValueOnce(now({}));
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.pages.publish({ ...page, publicationMethod: 'wordpress' }),
	).resolves.toBeNull();
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		publicationMethod: 'wordpress',
		targetUrl: null,
	});
});

it.each([
	{ data: 'Failed' },
	{ data: false },
	{ data: { success: false } },
	{ data: { error: 'private' } },
])('does not take %j for a change that worked', async (answer) => {
	mock.mockResolvedValueOnce(Response.json(answer));
	const error = await failure(api.pages.unpublish(page));
	expect(error.message).toContain('Check the outcome before retrying.');
	expect(error).not.toHaveProperty('status');
});

it('does not take an error beside data for a new group', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			status: 'error',
			message: 'private',
			data: { id: 1, name: 'Example' },
		}),
	);
	const error = await failure(
		api.groups.create({ workspaceId: 1, name: 'Example' }),
	);
	expect(error.message).toContain('Check the outcome before retrying.');
	expect(error.message).not.toContain('private');
});

it('refuses an empty preview', async () => {
	mock.mockResolvedValueOnce(new Response(''));
	expect((await failure(api.pages.preview(page))).message).toContain(
		'is empty',
	);
});

it('names the fields of a page that were not accepted', async () => {
	mock.mockResolvedValueOnce(now({}));
	mock.mockResolvedValueOnce(
		Response.json(
			{
				title: 'Invalid content data',
				errors: [
					'Property "id" must be an int, got string',
					'Property "type" must exist',
					'private',
				],
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		api.pages.updateContent({
			...page,
			content: [
				{ id: 1, type: 1, variation_name: 'A', page_blocks: [], elements: [] },
			],
		}),
	);
	expect(error.message).toContain('Check id, type.');
	expect(error.message).not.toContain('private');
});

it('changes how the emails look only on a page with branded emails', async () => {
	const change = () =>
		api.leadNotifications.update({ ...page, subject: 'New lead' });
	mock.mockClear();
	for (const setup of [{ isBranded: false }, [], null]) {
		mock.mockResolvedValueOnce(
			Response.json({ data: { recipients: [], setup }, meta: {} }),
		);
		const error = await failure(change());
		expect(error.message).toContain('ignores these values');
		expect(error).toHaveProperty('status', 400);
	}
	mock.mockResolvedValueOnce(new Response('busy', { status: 503 }));
	expect((await failure(change())).message).toContain('Nothing was changed.');
	expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
		'GET',
		'GET',
	]);
	mock.mockResolvedValueOnce(
		Response.json({
			data: { recipients: [], setup: { isBranded: true } },
			meta: {},
		}),
	);
	mock.mockResolvedValueOnce(new Response(null));
	await change();
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://api.instapage.com/v1/workspaces/7068/pages/9371/lead-notifications',
	);
	expect([init?.method, JSON.parse(String(init?.body))]).toEqual([
		'PUT',
		{ subject: 'New lead' },
	]);
});

it('takes an error with a good status for no success', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ title: 'ExampleException', details: 'private' }),
	);
	const error = await failure(api.pages.unpublish(page));
	expect(error.message).toContain('Check the outcome before retrying.');
	expect(error.message).not.toContain('private');
	mock.mockResolvedValueOnce(
		Response.json({ title: 'ExampleException', details: 'private' }),
	);
	const preview = await failure(api.pages.preview(page));
	expect(preview.message).toContain('the answer reports an error');
	expect(preview.message).not.toContain('private');
});

it.each([
	[
		'https://127.0.0.7/private/offer.png',
		'The file could not be read. Give a public https address',
	],
	[
		'http://private.example.org/offer.png',
		'The file could not be read. Give a public https address',
	],
	[
		{ base64: 'A'.repeat(4) + 'private!' },
		'The file could not be read. Give a public https address',
	],
])(
	'sends nothing for a file it cannot read, whose address is not repeated',
	async (file, words) => {
		const error = await failure(
			api.images.upload({ workspaceId: 7068, folderId: 'upload', image: file }),
		);
		expect(error.message).toContain(words);
		expect(error.message).toContain('Nothing was changed.');
		expect(error.message).not.toMatch(/private|127/);
		expect(error).toHaveProperty('status', 400);
		expect(mock).not.toHaveBeenCalled();
	},
);
