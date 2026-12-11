import { execute } from './endpoints/execute';
import { errorHandlers } from './error-handlers';
import { googletagmanager } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows nextPageToken from the accounts list', async () => {
	const first = {
		account: [{ accountId: '100', name: 'Demo account' }],
		nextPageToken: 'page-two',
	};
	const second = { account: [{ accountId: '200', name: 'Second account' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('accounts.list', ctx, {});
	expect(output).toEqual(first);
	expect(
		await execute('accounts.list', ctx, {
			pageToken: output?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts?pageToken=page-two',
	);
});

it('maps Google Tag Manager permission denial to an API error', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	await expect(execute('accounts.list', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		message: expect.stringContaining('ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts',
	);
});

it('creates a tag under its workspace, preserving the JSON body', async () => {
	const body = { name: 'Page view', type: 'gaawe' };
	const tag = { ...body, tagId: '4' };
	const http = mockHttp().mockResolvedValueOnce(Response.json(tag));
	expect(
		await execute('tags.create', ctx, {
			parent: 'accounts/1/containers/2/workspaces/3',
			body,
		}),
	).toEqual(tag);
	expectRequest(
		http,
		0,
		'POST',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts/1/containers/2/workspaces/3/tags',
		body,
	);
});

it('deletes a tag from the full GTM resource name', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		new Response(null, { status: 204 }),
	);
	expect(
		await execute('tags.delete', ctx, {
			path: 'accounts/1/containers/2/workspaces/3/tags/4',
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts/1/containers/2/workspaces/3/tags/4',
	);
});

it('requests offline access and retries a 401 with the refreshed token', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ account: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute('accounts.list', { ...ctx, _refreshAuth: refresh }, {}),
	).toEqual({ account: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts',
		undefined,
		'renewed-token',
	);
	expect(googletagmanager().oauthConfig).toMatchObject({
		tokenUrl: 'https://oauth2.googleapis.com/token',
		authParams: { access_type: 'offline' },
	});
});

it('rejects combined lookup selectors and routes a 403 quota error', async () => {
	const response = googleFailure(
		403,
		'PERMISSION_DENIED',
		'userRateLimitExceeded',
	);
	const http = mockHttp().mockResolvedValueOnce(response);
	await expect(
		execute('containers.lookup', ctx, {
			tagId: 'GTM-123',
			destinationId: 'AW-123',
		}),
	).rejects.toThrow('Invalid input');
	const request = execute('containers.lookup', ctx, { tagId: 'GTM-123' });
	await expect(request).rejects.toMatchObject({ status: 403 });
	await request.catch((error: unknown) => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(false);
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://tagmanager.googleapis.com/tagmanager/v2/accounts/containers:lookup?tagId=GTM-123',
	);
});
