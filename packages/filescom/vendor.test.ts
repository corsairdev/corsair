import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { FilesComContext } from './index';
import { createFilesComOperation } from './index';

const ctx = {
	key: 'fixture-key',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as FilesComContext;
afterEach(() => jest.restoreAllMocks());

it('exposes the documented cursor header and uses it on the next list request', async () => {
	const project = { id: 1, name: 'Project Alpha' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([project], {
				headers: { 'X-Files-Cursor-Next': '2:opaque' },
			}),
		)
		.mockResolvedValueOnce(Response.json([]));
	const list = createFilesComOperation('workspaces.list');
	const page = await list(ctx, { per_page: 20 });
	expect(page).toEqual({ items: [project], nextCursor: '2:opaque' });
	if (!page?.nextCursor) throw new Error('The response cursor was lost');
	await expect(
		list(ctx, { per_page: 20, cursor: page.nextCursor }),
	).resolves.toEqual({ items: [], nextCursor: null });
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://app.files.com/api/rest/v1/workspaces?per_page=20',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://app.files.com/api/rest/v1/workspaces?cursor=2%3Aopaque&per_page=20',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the documented authentication error and maps the 401', async () => {
	const body = {
		error:
			'Unauthorized. The API key or Session token is either missing or invalid.',
		'http-code': 401,
		instance: 'a69f6b06-6ba9-4e71-8542-60d2ff3d96f2',
		title: 'Authentication Required',
		type: 'not-authorized/authentication-required',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 401 }));
	const error = await createFilesComOperation('workspaces.get')(ctx, {
		id: 1,
	}).catch((value: unknown) => value);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.files.com/api/rest/v1/workspaces/1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining(body.error),
		body: expect.objectContaining({ type: body.type }),
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
});

it('creates the workspace with the literal JSON body', async () => {
	const project = { id: 1, name: 'Project Alpha' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(project, { status: 201 }));
	await expect(
		createFilesComOperation('workspaces.create')(ctx, {
			name: 'Project Alpha',
		}),
	).resolves.toEqual(project);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.files.com/api/rest/v1/workspaces',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Project Alpha"}',
		}),
	);
});

it('accepts the documented bodyless workspace deletion', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createFilesComOperation('workspaces.delete')(ctx, { id: 1 }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://app.files.com/api/rest/v1/workspaces/1',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('scopes Basic authentication and the workspace selector to a Files.com site', async () => {
	const project = { id: 1, name: 'Project Alpha' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(project));
	await expect(
		createFilesComOperation('workspaces.get')(
			{ ...ctx, options: { subdomain: 'testsite', workspaceId: 0 } },
			{ id: 1 },
		),
	).resolves.toEqual(project);
	expect(fetch).toHaveBeenCalledWith(
		'https://testsite.files.com/api/rest/v1/workspaces/1',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Basic Zml4dHVyZS1rZXk6');
	expect(headers.get('x-files-workspace-id')).toBe('0');
});
