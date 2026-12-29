import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type {
	LangfuseContext,
	LangfuseKeyBuilderContext,
	LangfusePluginOptions,
} from './index';
import { createLangfuseOperation, langfuse } from './index';

const ctx = {
	key: 'pk-test:sk-test',
	options: {},
	$getAccountId: async () => 'test-account',
} as LangfuseContext;
afterEach(() => jest.restoreAllMocks());

it('follows the prompt metadata cursor from the documented v3 list', async () => {
	const first = {
		data: [{ name: 'movie-critic', version: 3, labels: ['production'] }],
		meta: { cursor: 'prompt-next' },
	};
	const last = { data: [], meta: { cursor: null } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createLangfuseOperation('prompts.list');
	const result = await list(ctx, { limit: 1 });
	expect(result).toEqual(first);
	await expect(
		list(ctx, { limit: 1, cursor: result?.meta?.cursor ?? undefined }),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://cloud.langfuse.com/api/public/v3/prompts?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://cloud.langfuse.com/api/public/v3/prompts?cursor=prompt-next&limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the real 401 reason returned by the documented projects route', async () => {
	const body = {
		message:
			"Invalid credentials. Confirm that you've configured the correct host.",
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 401 }));
	const outcome = await createLangfuseOperation('projects.list')(ctx, {}).catch(
		(error: unknown) => error,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://cloud.langfuse.com/api/public/projects',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 401,
		message: `Langfuse 401: ${body.message}`,
	});
	expect(errorHandlers.AUTH_ERROR.match(outcome as Error)).toBe(true);
});

it('creates a text prompt using the documented version fields', async () => {
	const input = {
		name: 'movie-critic',
		prompt: 'Rate {{movie}} out of 10.',
		type: 'text',
		labels: ['staging'],
	} as const;
	const output = { ...input, version: 3, config: {} };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(output));
	await expect(
		createLangfuseOperation('prompts.create')(ctx, {
			...input,
			labels: ['staging'],
		}),
	).resolves.toEqual(output);
	expect(fetch).toHaveBeenCalledWith(
		'https://cloud.langfuse.com/api/public/v2/prompts',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('deletes a selected prompt version and accepts the documented empty 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createLangfuseOperation('prompts.delete')(ctx, {
			promptName: 'movie-critic',
			version: 3,
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://cloud.langfuse.com/api/public/v2/prompts/movie-critic?version=3',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('authenticates with the project public and secret key on the configured origin', async () => {
	const body = {
		data: [
			{
				id: 'clxxxx',
				name: 'My Project',
				organization: { id: 'clyyyy', name: 'My Org' },
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createLangfuseOperation('projects.list')(
			{ ...ctx, options: { instanceUrl: 'https://us.cloud.langfuse.com' } },
			{},
		),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://us.cloud.langfuse.com/api/public/projects',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Basic cGstdGVzdDpzay10ZXN0');
});

it('keeps a plugin option key on the default Cloud origin when the connected account has another host', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: [] }));
	const plugin = langfuse<LangfusePluginOptions>({ key: 'pk-app:sk-app' });
	const keys = {
		get_instance_url: async () => 'https://tenant-instance.example.com',
	};
	const key = await plugin.keyBuilder!(
		{ tenantId: 'default', keys } as LangfuseKeyBuilderContext,
		'endpoint',
	);
	await createLangfuseOperation('projects.list')(
		{ ...ctx, options: plugin.options, key, keys } as LangfuseContext,
		{},
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://cloud.langfuse.com/api/public/projects',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('recognizes empty 204 responses from both SCIM delete endpoints', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 204 }));
	await expect(
		createLangfuseOperation('scim.groups.delete')(ctx, { groupId: 'group-42' }),
	).resolves.toEqual({ success: true });
	await expect(
		createLangfuseOperation('scim.users.delete')(ctx, { userId: 'user-42' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://cloud.langfuse.com/api/public/scim/Groups/group-42',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://cloud.langfuse.com/api/public/scim/Users/user-42',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('returns a daily trace-deletion 429 without retrying', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ message: 'Daily trace deletion quota reached' },
				{ status: 429, headers: { 'Retry-After': '86400' } },
			),
		);
	await expect(
		createLangfuseOperation('traces.delete')(ctx, { traceId: 'trace-42' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 86_400_000 });
	expect(fetch).toHaveBeenCalledTimes(1);
});
