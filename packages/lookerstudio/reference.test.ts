import { execute } from './endpoints/execute';
import { lookerstudio } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows the Data Studio assets search continuation', async () => {
	const first = {
		assets: [{ name: 'asset-1', title: 'Sales report', assetType: 'REPORT' }],
		nextPageToken: 'page-two',
	};
	const second = {
		assets: [{ name: 'asset-2' }],
		previousPageToken: 'page-one',
	};
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('assets.search', ctx, {
		assetTypes: ['REPORT'],
		title: 'Sales',
		pageSize: 1,
	});
	expect(output).toEqual(first);
	expect(
		await execute('assets.search', ctx, {
			assetTypes: ['REPORT'],
			title: 'Sales',
			pageSize: 1,
			pageToken: output?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://datastudio.googleapis.com/v1/assets:search?assetTypes=REPORT&title=Sales&pageSize=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://datastudio.googleapis.com/v1/assets:search?assetTypes=REPORT&title=Sales&pageSize=1&pageToken=page-two',
	);
});

it('keeps the role and member identifiers in the documented addMembers input', async () => {
	const body = {
		role: 'VIEWER' as const,
		members: ['user:viewer@example.test'],
	};
	const response = { permissions: { VIEWER: { members: body.members } } };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('permissions.addMembers', ctx, {
			assetName: 'report-id',
			body,
		}),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'POST',
		'https://datastudio.googleapis.com/v1/assets/report-id/permissions:addMembers',
		body,
	);
});

it('returns the soft-deleted asset', async () => {
	const response = { name: 'report-id', assetType: 'REPORT', trashed: true };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('assets.delete', ctx, { assetName: 'report-id' }),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'DELETE',
		'https://datastudio.googleapis.com/v1/assets/report-id',
	);
});

it('preserves the Data Studio permission error', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	await expect(
		execute('permissions.get', ctx, { assetName: 'report-id' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		body: undefined,
		request: expect.objectContaining({ url: '/' }),
		status: 403,
		message:
			'Google API request failed with HTTP 403: PERMISSION_DENIED: ACCESS_TOKEN_SCOPE_INSUFFICIENT: The service is temporarily unavailable.',
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://datastudio.googleapis.com/v1/assets/report-id/permissions',
	);
});

it('requests the Data Studio scope and refreshes its rejected bearer token', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ assets: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute(
			'assets.search',
			{ ...ctx, _refreshAuth: refresh },
			{ assetTypes: ['REPORT'] },
		),
	).toEqual({ assets: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://datastudio.googleapis.com/v1/assets:search?assetTypes=REPORT',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://datastudio.googleapis.com/v1/assets:search?assetTypes=REPORT',
		undefined,
		'renewed-token',
	);
	expect(lookerstudio().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/datastudio',
	]);
});

it('previews the purge without allowing a force override', async () => {
	const filter = 'name = "assets/report-id"';
	const response = {
		done: true,
		response: { purgeCount: 1, purgeSample: ['assets/report-id'] },
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	const previewBody = { filter, force: true };
	await expect(
		execute('assets.previewPurge', ctx, { body: previewBody }),
	).rejects.toThrow('Invalid input');
	expect(http).not.toHaveBeenCalled();
	expect(
		await execute('assets.previewPurge', ctx, { body: { filter } }),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'POST',
		'https://datastudio.googleapis.com/v1/assets:purge',
		{ filter },
	);
	expect(lookerstudio().endpointMeta?.['assets.previewPurge']?.riskLevel).toBe(
		'read',
	);
	expect(lookerstudio().endpointMeta?.['assets.purge']?.riskLevel).toBe(
		'destructive',
	);
});

it('forwards the etag when updating asset permissions', async () => {
	const body = {
		permissions: {
			permissions: { VIEWER: { members: ['user:viewer@example.test'] } },
			etag: 'fixture-etag',
		},
	};
	const http = mockHttp().mockResolvedValueOnce(
		Response.json(body.permissions),
	);
	await expect(
		execute('permissions.patch', ctx, { assetName: 'report-id', body }),
	).resolves.toEqual(body.permissions);
	expectRequest(
		http,
		0,
		'PATCH',
		'https://datastudio.googleapis.com/v1/assets/report-id/permissions',
		body,
	);
});
