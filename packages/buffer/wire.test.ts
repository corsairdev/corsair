import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { BufferOperationId } from './index';
import { buffer, bufferEndpointSchemas } from './index';
import cases from './wire-cases.json';

const key = 'buffer-fake-key';
const api = () => createCorsair({ plugins: [buffer({ key })] }).buffer.api;
function response(field: string, value: unknown) {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ data: { [field]: value } }));
}
function wire() {
	const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(url).toBe('https://api.buffer.com/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('authorization')).toBe(`Bearer ${key}`);
	return JSON.parse(String(init?.body));
}

it('requests only the public account and organization fields', async () => {
	const payload = {
		id: 'account_1',
		name: 'Demo User',
		timezone: null,
		organizations: [{ id: 'org_1', name: 'Demo', channelCount: 0 }],
	};
	response('account', { ...payload, backupEmail: 'private@example.test' });
	await expect(api().account.get({})).resolves.toEqual(payload);
	expect(wire()).toEqual({
		operationName: 'Account',
		query:
			'query Account { account { id name timezone organizations { id name channelCount } } }',
		variables: {},
	});
});
it('uses the vendor cursor and a nested organization filter', async () => {
	response('posts', {
		edges: [],
		pageInfo: {
			startCursor: null,
			endCursor: 'next',
			hasNextPage: true,
			hasPreviousPage: false,
		},
	});
	await expect(
		api().posts.list({
			input: { organizationId: 'org_1', filter: { channelIds: ['channel_1'] } },
			first: 2,
			after: 'prev',
		}),
	).resolves.toHaveProperty('pageInfo.endCursor', 'next');
	expect(wire()).toMatchObject({
		operationName: 'Posts',
		query: expect.stringContaining(
			'posts(after: $after, first: $first, input: $input)',
		),
		variables: {
			first: 2,
			after: 'prev',
			input: { organizationId: 'org_1', filter: { channelIds: ['channel_1'] } },
		},
	});
});
it('passes named scheduling variables without interpolating user text in the mutation', async () => {
	const input = {
		channelId: 'channel_1',
		text: 'Post with "quotes", $ and a new\nline',
		schedulingType: 'automatic' as const,
		mode: 'customScheduled' as const,
		dueAt: '2027-02-01T09:00:00Z',
		needsApproval: false,
		assets: [],
	};
	response('createPost', {
		__typename: 'LimitReachedError',
		message: 'Channel limit reached',
	});
	await expect(api().posts.create({ input })).resolves.toEqual({
		__typename: 'LimitReachedError',
		message: 'Channel limit reached',
	});
	const body = wire();
	expect(body.query).toContain(
		'mutation CreatePost($input: CreatePostInput!) { createPost(input: $input)',
	);
	expect(body.query).toContain('... on LimitReachedError { message }');
	expect(body.query).not.toContain(input.text);
	expect(body.variables).toEqual({ input });
});
it('deletes by post ID and selects both possible response variants', async () => {
	response('deletePost', { __typename: 'DeletePostSuccess', id: 'post_1' });
	await expect(
		api().posts.delete({ input: { id: 'post_1' } }),
	).resolves.toEqual({ __typename: 'DeletePostSuccess', id: 'post_1' });
	expect(wire()).toEqual({
		operationName: 'DeletePost',
		query:
			'mutation DeletePost($input: DeletePostInput!) { deletePost(input: $input) { __typename ... on DeletePostSuccess { id } ... on VoidMutationError { message } } }',
		variables: { input: { id: 'post_1' } },
	});
});
it('reads a documented tagged union error and redacts input and credential echoes', async () => {
	response('createIdea', {
		__typename: 'InvalidInputError',
		message: `A title is required. Debug ${key} sensitive-title example@private.test Contact support@buffer.com.`,
	});
	await expect(
		api().ideas.create({
			input: { organizationId: 'org_1', content: { title: 'sensitive-title' } },
		}),
	).resolves.toEqual({
		__typename: 'InvalidInputError',
		message:
			'A title is required. Debug [REDACTED] [REDACTED] [REDACTED] Contact support@buffer.com.',
	});
	expect(wire().query).toContain('createIdea(input: $input)');
});
it.each(['', ' ', '-'])(
	'preserves Buffer validation for title %j',
	async (title) => {
		response('createIdea', {
			__typename: 'InvalidInputError',
			message: 'A title is required. Contact support@buffer.com.',
		});
		await expect(
			api().ideas.create({
				input: { organizationId: 'org_1', content: { title } },
			}),
		).resolves.toHaveProperty(
			'message',
			'A title is required. Contact support@buffer.com.',
		);
		expect(wire().variables).toEqual({
			input: { organizationId: 'org_1', content: { title } },
		});
	},
);
it('fails with GraphQL errors when HTTP succeeds, even with partial data', async () => {
	const partial = {
		data: { account: null },
		errors: [
			{
				message: `Not authorized. ${key}`,
				extensions: { code: 'UNAUTHORIZED' },
			},
		],
	};
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(partial));
	await expect(api().account.get({})).rejects.toThrow(
		'Buffer GraphQL: UNAUTHORIZED Not authorized. [REDACTED]',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('does not retry a mutation when its outcome is unknown', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'Service unavailable' }, { status: 503 }),
		);
	await expect(api().posts.delete({ input: { id: 'post_1' } })).rejects.toThrow(
		'Buffer HTTP 503: Service unavailable',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('rejects unknown parameters before sending', async () => {
	await expect(
		api().channels.get({ input: { id: 'channel_1', apiKey: '' } } as never),
	).rejects.toThrow('Unknown variable fields.');
	expect(fetch).not.toHaveBeenCalled();
});
it('does not use the default key on an unconnected tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'buffer', 'other');
		const tenant = createCorsair({
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [buffer({ key })],
		}).withTenant('other');
		await expect(tenant.buffer.api.account.get({})).rejects.toThrow(
			/auth|key/i,
		);
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		await db.cleanup();
	}
});

it.each(cases)(
	'maps the documented $field response to $name',
	async ({ name, field, args, value }) => {
		response(field, value);
		const [group, action] = name.split('.') as [string, string];
		const endpoints = api() as unknown as Record<
			string,
			Record<string, (input: unknown) => Promise<unknown>>
		>;
		expect(
			bufferEndpointSchemas[name as BufferOperationId].input.safeParse(args)
				.success,
		).toBe(true);
		await expect(endpoints[group]?.[action]?.(args)).resolves.toEqual(value);
		expect(wire().variables).toEqual(args);
	},
);

it('accepts an empty successful query and mutation response', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api().account.get({})).resolves.toEqual({
		ok: true,
		status: 204,
	});
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(
		api().posts.delete({ input: { id: 'post_1' } }),
	).resolves.toEqual({ ok: true, status: 201 });
});
it('preserves the result of an accepted mutation with unexpected JSON while masking secrets', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ data: { deletePost: { token: key, status: 'accepted' } } },
				{ status: 202 },
			),
		);
	await expect(
		api().posts.delete({ input: { id: 'post_1' } }),
	).resolves.toEqual({
		ok: true,
		status: 202,
		body: { data: { deletePost: { status: 'accepted' } } },
	});
});

it('requires destructive permission for each operation that can publish immediately', () => {
	expect(buffer({ key }).endpointMeta).toMatchObject({
		'posts.create': { riskLevel: 'destructive' },
		'posts.update': { riskLevel: 'destructive' },
		'posts.publishNow': { riskLevel: 'destructive' },
	});
});
it('rejects public template visibility before sending a write', async () => {
	await expect(
		api().templates.create({
			input: {
				organizationId: 'org_1',
				title: 'Example',
				body: 'Example',
				description: 'Reusable campaign announcement',
				visibility: 'public',
			},
		} as never),
	).rejects.toThrow('Invalid Buffer input.');
	expect(fetch).not.toHaveBeenCalled();
});

it('reports when a mutation response body is unavailable without retrying', async () => {
	const stream = new ReadableStream({
		start: (controller) => controller.error(new Error('Disconnected')),
	});
	jest.mocked(fetch).mockResolvedValueOnce(new Response(stream));
	await expect(
		api().posts.delete({ input: { id: 'post_1' } }),
	).resolves.toEqual({
		ok: true,
		status: 200,
		bodyUnavailable: true,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('omits oversized error text before redaction', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response('x'.repeat(8192), { status: 400 }));
	await expect(api().account.get({})).rejects.toThrow(
		/^Buffer HTTP 400 request failed\.$/,
	);
});

it('scrubs publishing errors in post results while preserving post text', async () => {
	const post = cases.find(({ name }) => name === 'posts.get')?.value;
	const text = 'Contact writer@example.test';
	response('post', {
		...post,
		text,
		error: {
			message: 'Cannot publish to customer@example.test',
			supportUrl: null,
		},
	});
	await expect(
		api().posts.get({ input: { id: 'post-1' } }),
	).resolves.toMatchObject({
		text,
		error: { message: 'Cannot publish to [REDACTED]', supportUrl: null },
	});
});

it('rejects ambiguous media and link attachments before sending', async () => {
	const id = 'post_1';
	const image = { url: 'https://example.com/image.png' };
	const postMetadata = {
		bluesky: { linkAttachment: { url: 'https://example.com/post' } },
	};
	await expect(
		api().posts.update({ input: { id, assets: [{}] } }),
	).rejects.toThrow('exactly one asset variant');
	await expect(
		api().posts.update({
			input: {
				id,
				assets: [{ image, video: { url: 'https://example.com/video.mp4' } }],
			},
		}),
	).rejects.toThrow('exactly one asset variant');
	await expect(
		api().posts.update({
			input: { id, assets: [{ image }], metadata: postMetadata },
		}),
	).rejects.toThrow('cannot be combined with media assets');
	expect(fetch).not.toHaveBeenCalled();
});

it('rejects an empty template description before sending', async () => {
	await expect(
		api().templates.create({
			input: {
				organizationId: 'org_1',
				body: 'Example',
				title: 'Example',
				description: '',
			},
		}),
	).rejects.toThrow('description');
	expect(fetch).not.toHaveBeenCalled();
});
