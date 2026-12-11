import { ApiError } from 'corsair/http';
import { buddyworksEndpointsNested } from './endpoints/catalog';
import type { BuddyworksContext, BuddyworksKeyBuilderContext } from './index';
import { buddyworks } from './index';

const token = 'mock-buddy-access';
const project = { workspace_domain: 'my-company', project_name: 'my-project' };
const pipeline = { ...project, pipeline_id: 123 };
const runsRoute =
	'https://api.buddy.works/workspaces/my-company/projects/my-project/pipelines/123/executions';

function context(
	overrides: Partial<BuddyworksContext> = {},
): BuddyworksContext {
	return {
		key: token,
		options: {},
		$getAccountId: async () => 'mock-account',
		...overrides,
	} as BuddyworksContext;
}

function reply(
	body?: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		}),
	);
}

const api = buddyworksEndpointsNested;

test('reads page 2 of runs and retains the page count', async () => {
	const fetcher = reply({
		page: 2,
		page_size: 20,
		total_page_count: 3,
		total_element_count: 52,
		element_count: 20,
		executions: [{ id: 2, status: 'SUCCESSFUL' }],
	});
	const result = await api.runs.list(context(), {
		...pipeline,
		page: 2,
		per_page: 20,
	});
	expect(fetcher).toHaveBeenCalledWith(
		runsRoute + '?page=2&per_page=20',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(result).toMatchObject({
		page: 2,
		total_page_count: 3,
		executions: [{ id: 2 }],
	});
});

test('starts one run and sends the documented nested revision', async () => {
	const fetcher = reply({ id: 2, status: 'SUCCESSFUL' });
	const body = {
		to_revision: { revision: 'a3006ad167' },
		comment: 'Deploy hotfix to production',
	};
	await expect(
		api.runs.start(context(), { ...pipeline, ...body }),
	).resolves.toMatchObject({ id: 2 });
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledWith(
		runsRoute,
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify(body),
		}),
	);
});

test('removes a project with DELETE and accepts a 204', async () => {
	const fetcher = reply(undefined, 204);
	await expect(api.projects.delete(context(), project)).resolves.toEqual({
		success: true,
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.buddy.works/workspaces/my-company/projects/my-project',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

test.each(['', ' ', '-'])(
	'keeps the documented 401 when request strings are %j',
	async (value) => {
		const fetcher = reply(
			{ errors: [{ message: 'Wrong authentication data' }] },
			401,
		);
		const result = api.projects.create(context(), {
			workspace_domain: project.workspace_domain,
			display_name: value,
			custom_repo_pass: value,
		});
		await expect(result).rejects.toThrow(
			'Buddyworks 401: Wrong authentication data',
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

test('rejects an unknown nested revision field before sending', async () => {
	const input = {
		...pipeline,
		to_revision: { revision: 'a3006ad167', typo: true },
	};
	await expect(api.runs.start(context(), input)).rejects.toThrow(/to_revision/);
});

test('removes resolved variables from pipeline and action loop responses', async () => {
	const variables = [
		{ key: 'FIXTURE', value: 'mock-private-loop-value', encrypted: true },
	];
	reply({
		id: 123,
		status: 'SUCCESSFUL',
		loop_details: { status: 'OK', resolved_variables: variables },
		action_executions: [
			{
				id: 321,
				loop_details: { status: 'RESOLVED', resolved_variables: variables },
			},
		],
	});
	const result = await api.runs.get(context(), { ...pipeline, id: 123 });
	expect(result).toMatchObject({
		loop_details: { status: 'OK' },
		action_executions: [{ id: 321, loop_details: { status: 'RESOLVED' } }],
	});
	expect(JSON.stringify(result)).not.toContain('mock-private-loop-value');
	expect(JSON.stringify(result)).not.toContain('resolved_variables');
});

test('removes webhook secrets and callback URLs even when the vendor adds fields', async () => {
	reply({
		id: 244,
		name: 'my webhook',
		events: ['PUSH'],
		secret_key: 'mock-secret',
		target_url: 'https://receiver.invalid/path',
		requests: [{ response_status: 200, body: '{"secret_key":"mock-secret"}' }],
	});
	const result = await api.webhooks.get(context(), {
		workspace_domain: 'my-company',
		id: 244,
	});
	expect(result).toEqual({ id: 244, name: 'my webhook', events: ['PUSH'] });
});

test.each([
	['default', null, null, 'https://api.asia.buddy.works', 'configured-token'],
	[
		'default',
		'stored-token',
		null,
		'https://api.asia.buddy.works',
		'stored-token',
	],
	[
		'team-eu',
		'stored-token',
		'https://api.eu.buddy.works',
		'https://api.eu.buddy.works',
		'stored-token',
	],
])(
	'resolves stored credentials and origin for %s',
	async (
		tenantId,
		storedToken,
		storedOrigin,
		expectedOrigin,
		expectedToken,
	) => {
		const plugin = buddyworks({
			key: 'configured-token',
			baseUrl: 'https://api.asia.buddy.works',
		});
		const keys = {
			get_api_key: async () => storedToken,
			get_api_origin: async () => storedOrigin,
		} as BuddyworksContext['keys'];
		const keyBuilder = plugin.keyBuilder as
			| ((
					ctx: BuddyworksKeyBuilderContext,
					source: 'endpoint',
			  ) => Promise<string>)
			| undefined;
		const wireKey = await keyBuilder?.(
			{
				authType: 'api_key',
				keys,
				tenantId,
			} as unknown as BuddyworksKeyBuilderContext,
			'endpoint',
		);
		const fetcher = reply({ workspaces: [] });
		await api.workspaces.list(
			context({ key: wireKey, options: plugin.options, keys, tenantId }),
			{},
		);
		const call = fetcher.mock.calls[0];
		expect(call?.[0]).toBe(expectedOrigin + '/workspaces');
		expect(new Headers(call?.[1]?.headers).get('Authorization')).toBe(
			'Bearer ' + expectedToken,
		);
	},
);

test('preserves the rate limit metadata and bounds long waits', async () => {
	const fetcher = reply(
		{ errors: [{ message: 'API rate limit exceeded' }] },
		429,
		{
			'Retry-After': '70',
			'X-Rate-Limit-Limit': '3000',
			'X-Rate-Limit-Remaining': '0',
			'X-Rate-Limit-Reset': String(Math.floor(Date.now() / 1000) + 5),
		},
	);
	const error = await api.workspaces
		.list(context(), {})
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		retryAfter: 70_000,
		rateLimitLimit: 3000,
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test('hides even short encrypted run values from provider error messages', async () => {
	reply(
		{
			errors: [
				{
					message: 'Invalid encrypted value Q7',
					loc: ['body', { toString: null }],
				},
			],
		},
		422,
	);
	await expect(
		api.runs.start(context(), {
			...pipeline,
			variables: [{ key: 'PIPELINE_VALUE', value: 'Q7', encrypted: true }],
		}),
	).rejects.toMatchObject({
		status: 422,
		message: expect.not.stringContaining('Q7'),
	});
});

test('rejects an integrated project without an integration before sending it', async () => {
	const fetcher = reply({});
	await expect(
		api.projects.create(context(), {
			workspace_domain: 'my-company',
			display_name: 'Test project',
			external_project_id: 'company/repository',
		}),
	).rejects.toThrow('both external_project_id and integration');
	expect(fetcher).not.toHaveBeenCalled();
});

test('distinguishes a broken read from an accepted write with an unexpected response', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('{', { status: 200 }))
		.mockResolvedValueOnce(
			new Response(JSON.stringify({ id: 'unexpected', token: 'test-token' }), {
				status: 200,
			}),
		);
	await expect(api.workspaces.list(context(), {})).rejects.toThrow(
		/documented schema/,
	);
	await expect(api.runs.start(context(), pipeline)).resolves.toEqual({
		ok: true,
		status: 200,
		response: { id: 'unexpected' },
	});
	expect(fetcher).toHaveBeenCalledTimes(2);
});

test('detects exhausted quota before masking a matching workspace name', async () => {
	const fetcher = reply({ message: 'Daily quota exceeded' }, 429);
	await expect(
		api.projects.list(context(), { workspace_domain: 'Daily' }),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('[REDACTED]'),
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
});
