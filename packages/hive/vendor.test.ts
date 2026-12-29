import { ApiError } from 'corsair/http';
import type { HiveContext } from './index';
import { createHiveOperation } from './index';

const ctx = {
	key: 'fixture-key',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as HiveContext;

afterEach(() => jest.restoreAllMocks());

it('lists workspace actions with a documented cursor query and returns the next cursor unchanged', async () => {
	const cursor = 'YWN0aW9uLTI=';
	const page = {
		edges: [{ cursor, node: { _id: 'action-2', title: 'Planning' } }],
		pageInfo: { endCursor: cursor, hasNextPage: true },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(
			Response.json({ edges: [], pageInfo: { hasNextPage: false } }),
		);
	const list = createHiveOperation('workspaces.actions.list');
	const first = await list(ctx, {
		workspaceId: 'workspace-1',
		first: 1,
		total_count: false,
	});
	expect(first).toEqual(page);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://app.hive.com/api/v2/workspaces/workspace-1/actions?first=1',
		expect.objectContaining({ method: 'GET' }),
	);
	if (!first?.pageInfo?.endCursor)
		throw new Error('Hive did not return the next page cursor');
	await list(ctx, {
		workspaceId: 'workspace-1',
		first: 1,
		after: first.pageInfo.endCursor,
	});
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://app.hive.com/api/v2/workspaces/workspace-1/actions?first=1&after=YWN0aW9uLTI%3D',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('serializes the documented bracketed action filters and the API key header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ edges: [] }));
	await createHiveOperation('workspaces.actions.list')(ctx, {
		workspaceId: 'workspace-1',
		filterArchived: false,
		customFieldFilters: { field1: 'Waiting' },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://app.hive.com/api/v2/workspaces/workspace-1/actions?filters%5Barchived%5D=false&filters%5BcustomField-field1%5D=Waiting',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('api_key')).toBe(
		'fixture-key',
	);
});

it('creates an action via a documented project section selector', async () => {
	const action = {
		_id: 'action-1',
		title: 'Review plan',
		projectSectionId: 'section-1',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(action));
	await expect(
		createHiveOperation('actions.create')(ctx, {
			title: 'Review plan',
			projectId: 'project-1',
			projectSectionId: 'section-1',
		}),
	).resolves.toEqual(action);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.hive.com/api/v2/actions',
		expect.objectContaining({
			method: 'POST',
			body: '{"title":"Review plan","projectId":"project-1","projectSectionId":"section-1"}',
		}),
	);
});

it('deletes an action and returns the documented success message', async () => {
	const response = { message: 'Action successfully deleted' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		createHiveOperation('actions.delete')(ctx, { actionId: 'action-1' }),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.hive.com/api/v2/actions/action-1',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('retains the Hive error reason without storing request data or the echoed email', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: 404,
				message: 'User not found',
				identity: 'person@example.test',
			},
			{ status: 404 },
		),
	);
	const error = await createHiveOperation('users.get')(ctx, {
		userId: 'user-1',
	}).catch((failure: unknown) => failure);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.hive.com/api/v2/users/user-1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Hive 404: User not found',
		body: { error: 404, message: 'User not found' },
	});
	expect(JSON.stringify(error)).not.toMatch(
		/person@example\.test|fixture-key|user-1/,
	);
});

it('rejects malformed keys without showing the key or sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createHiveOperation('workspaces.list')(
			{
				...ctx,
				key: 'malformed\nfixture-key',
			},
			{},
		),
	).rejects.toThrow(/^Hive API key contains invalid header characters$/);
	expect(fetch).not.toHaveBeenCalled();
});

it('writes table column values as a flat row without including the route IDs', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ capacity: 4 }));
	await expect(
		createHiveOperation('workspaces.tablesRecords.create')(ctx, {
			workspaceId: '6675ce0624f0c978e83c4dfa',
			tableId: '6675ce0624f0c978e83c4dfb',
			values: { capacity: 4 },
		}),
	).resolves.toEqual({ capacity: 4 });
	expect(fetch).toHaveBeenCalledWith(
		'https://app.hive.com/api/v2/workspaces/6675ce0624f0c978e83c4dfa/tables/6675ce0624f0c978e83c4dfb/records',
		expect.objectContaining({ method: 'POST', body: '{"capacity":4}' }),
	);
});

it('rejects conflicting cursor controls before sending the list request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createHiveOperation('workspaces.actions.list')(ctx, {
			workspaceId: '6675ce0624f0c978e83c4dfa',
			first: 1,
			last: 1,
		}),
	).rejects.toThrow(/Cannot be combined with first/);
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves nested provider diagnostics after scrubbing custom filter identifiers', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: { message: 'The project is archived' },
			},
			{ status: 400 },
		),
	);
	const result = await createHiveOperation('workspaces.actions.list')(ctx, {
		workspaceId: '6675ce0624f0c978e83c4dfa',
		customFieldFilters: { field139: 'Waiting' },
	}).catch((error: unknown) => error);
	expect(result).toMatchObject({
		status: 400,
		message: 'Hive 400: The project is archived',
	});
	expect(JSON.stringify(result)).not.toContain('field139');
});
