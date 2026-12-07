import { execute } from './endpoints/execute';
import { googlebusinessprofile } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows the account continuation token on the Account Management host', async () => {
	const first = {
		accounts: [{ name: 'accounts/123', accountName: 'Sample account' }],
		nextPageToken: 'page-two',
	};
	const second = { accounts: [{ name: 'accounts/456' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const response = await execute('accounts.list', ctx, { pageSize: 1 });
	expect(response).toEqual(first);
	expect(
		await execute('accounts.list', ctx, {
			pageSize: 1,
			pageToken: response?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://mybusinessaccountmanagement.googleapis.com/v1/accounts?pageSize=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://mybusinessaccountmanagement.googleapis.com/v1/accounts?pageSize=1&pageToken=page-two',
	);
});

it('reports Google Cloud access denial for an unapproved project', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'SERVICE_DISABLED'),
	);
	await expect(execute('accounts.list', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		message: expect.stringContaining('SERVICE_DISABLED'),
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://mybusinessaccountmanagement.googleapis.com/v1/accounts',
	);
});

it('sets the Pub/Sub topic using the Notifications host and field mask', async () => {
	const body = {
		name: 'accounts/123/notificationSetting',
		pubsubTopic: 'projects/project-1/topics/business-events',
		notificationTypes: ['NEW_REVIEW' as const],
	};
	const response = body;
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('notificationSettings.update', ctx, {
			name: 'accounts/123/notificationSetting',
			updateMask: 'pubsubTopic,notificationTypes',
			body,
		}),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'PATCH',
		'https://mybusinessnotifications.googleapis.com/v1/accounts/123/notificationSetting?updateMask=pubsubTopic%2CnotificationTypes',
		body,
	);
});

it('deletes a location on the Business Information host with no body', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(
		await execute('locations.delete', ctx, { name: 'locations/456' }),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://mybusinessbusinessinformation.googleapis.com/v1/locations/456',
	);
});

it('requests business.manage and refreshes the bearer token', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ locations: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute(
			'locations.list',
			{ ...ctx, _refreshAuth: refresh },
			{ parent: 'accounts/123', readMask: 'name,title' },
		),
	).toEqual({ locations: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://mybusinessbusinessinformation.googleapis.com/v1/accounts/123/locations?readMask=name%2Ctitle',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://mybusinessbusinessinformation.googleapis.com/v1/accounts/123/locations?readMask=name%2Ctitle',
		undefined,
		'renewed-token',
	);
	expect(googlebusinessprofile().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/business.manage',
	]);
});

it('accepts a title-free validate-only location patch and a selector-based attributes list', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json({ attributes: [] }));
	const body = { websiteUri: 'https://example.test' };
	await expect(
		execute('locations.patch', ctx, {
			name: 'locations/123',
			updateMask: 'websiteUri',
			validateOnly: true,
			body,
		}),
	).resolves.toEqual({});
	expectRequest(
		http,
		0,
		'PATCH',
		'https://mybusinessbusinessinformation.googleapis.com/v1/locations/123?updateMask=websiteUri&validateOnly=true',
		body,
	);
	await expect(
		execute('attributes.list', ctx, { showAll: true, regionCode: 'US' }),
	).rejects.toThrow('Invalid input');
	await expect(
		execute('attributes.list', ctx, { parent: 'locations/123' }),
	).resolves.toEqual({ attributes: [] });
	expectRequest(
		http,
		1,
		'GET',
		'https://mybusinessbusinessinformation.googleapis.com/v1/attributes?parent=locations/123',
	);
});
