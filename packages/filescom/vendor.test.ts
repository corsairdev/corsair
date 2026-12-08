import { ApiError } from 'corsair/http';
import {
	filescomErrorMessage,
	retryAfterMs,
	withoutRequestData,
} from './client';
import { errorHandlers } from './error-handlers';
import type { FilesComContext } from './index';
import { createFilesComOperation, filescom } from './index';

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

it('redacts a decoded file path from a Files.com permission error', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error:
					'You do not have read permission for this path, Finance/Example Export.csv',
				type: 'not-authorized/read-permission-required',
			},
			{ status: 403 },
		),
	);
	const error = await createFilesComOperation('fileActions.metadata.get')(ctx, {
		path: 'Finance/Example Export.csv',
	}).catch((value: unknown) => value);
	expect(fetch).toHaveBeenCalledWith(
		'https://app.files.com/api/rest/v1/file_actions/metadata/Finance/Example%20Export.csv',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(JSON.stringify(error)).not.toContain('Example Export.csv');
	expect(error).toMatchObject({
		status: 403,
		message: expect.stringContaining('You do not have read permission'),
	});
});

it('handles malformed validation path values without hiding the API error', () => {
	expect(
		filescomErrorMessage(422, 'Unprocessable Entity', {
			detail: [{ loc: [{ toString: 1 }, 'email'], msg: 'invalid' }],
		}),
	).toBe('Files.com 422: email: invalid');
});

it('redacts one-character values of secret multipart fields', () => {
	const body = new FormData();
	body.append('smtp_password', 'x');
	const error = new ApiError(
		{ method: 'PATCH', url: '/api/rest/v1/site', body },
		{
			url: 'https://app.files.com/api/rest/v1/site',
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			body: { error: "Invalid password 'x'" },
		},
		'Bad Request',
	);
	const cleaned = withoutRequestData(
		error,
		'fixture-key',
		'https://app.files.com',
	);
	expect(cleaned.message).toBe("Files.com 400: Invalid password '[REDACTED]'");
});

it('reads delay-seconds and HTTP-date values from Retry-After', () => {
	jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-08T00:00:00Z'));
	expect(retryAfterMs('30')).toBe(30_000);
	expect(retryAfterMs('Tue, 08 Dec 2026 00:00:30 GMT')).toBe(30_000);
	expect(retryAfterMs('invalid')).toBeUndefined();
});

it('requires at least one recipient form before sharing a bundle', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createFilesComOperation('bundles.share.create')(ctx, { id: 1 }),
	).rejects.toThrow(/Invalid input/);
	expect(fetch).not.toHaveBeenCalled();
});

it('pairs multipart-upload ETags and part numbers in the SDK completion body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ path: 'test.txt' }));
	await createFilesComOperation('files.upload')(ctx, {
		path: 'test.txt',
		action: 'end',
		ref: 'put-fixture',
		size: 10,
		'etags[etag]': ['part-one', 'part-two'],
		'etags[part]': [1, 2],
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://app.files.com/api/rest/v1/files/test.txt',
		expect.objectContaining({ method: 'POST' }),
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(request?.body))).toEqual({
		action: 'end',
		ref: 'put-fixture',
		size: 10,
		etags: [
			{ etag: 'part-one', part: 1 },
			{ etag: 'part-two', part: 2 },
		],
	});
});

it('forwards optional folder activity hooks to the plugin', () => {
	const callback = { after: async () => undefined };
	expect(
		filescom({ webhookHooks: { folderActivity: callback } }).webhookHooks
			?.folderActivity,
	).toBe(callback);
});

it('uses the named tenant site and workspace when defaults belong to another site', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	const scoped = {
		...ctx,
		tenantId: 'finance',
		options: { subdomain: 'default-site', workspaceId: 5 },
		keys: {
			get_site_subdomain: async () => 'reports',
			get_workspace_id: async () => '17',
		},
	} as unknown as FilesComContext;
	await createFilesComOperation('workspaces.list')(scoped, {});
	expect(String(request.mock.calls[0]?.[0])).toBe(
		'https://reports.files.com/api/rest/v1/workspaces',
	);
	expect(
		new Headers(request.mock.calls[0]?.[1]?.headers).get(
			'x-files-workspace-id',
		),
	).toBe('17');
});
