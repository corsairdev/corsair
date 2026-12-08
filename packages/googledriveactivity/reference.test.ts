import { execute } from './endpoints/execute';
import { googledriveactivity } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('passes nextPageToken in the JSON request body', async () => {
	const body = { ancestorName: 'items/root', pageSize: 1 };
	const first = {
		activities: [{ timestamp: '2020-02-01T00:00:00Z' }],
		nextPageToken: 'page-two',
	};
	const second = { activities: [{ timestamp: '2020-02-02T00:00:00Z' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('activity.query', ctx, { body });
	expect(output).toEqual(first);
	expect(
		await execute('activity.query', ctx, {
			body: { ...body, pageToken: output?.nextPageToken ?? undefined },
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{ ancestorName: 'items/root', pageSize: 1 },
	);
	expectRequest(
		http,
		1,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{ ancestorName: 'items/root', pageSize: 1, pageToken: 'page-two' },
	);
});

it('passes the documented item, time filter, and consolidation strategy', async () => {
	const body = {
		itemName: 'items/item-1',
		filter: 'time > "2020-02-01T00:00:00Z"',
		consolidationStrategy: { legacy: {} },
	};
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ activities: [] }),
	);
	expect(await execute('activity.query', ctx, { body })).toEqual({
		activities: [],
	});
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		body,
	);
});

it('uses Drive root when the request has no selectors', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(await execute('activity.query', ctx, {})).toEqual({});
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{},
	);
	expect(
		googledriveactivity().endpointMeta?.['activity.query']?.riskLevel,
	).toBe('read');
});

it('preserves Google permission errors for restricted Drive activity', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	await expect(execute('activity.query', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		message: expect.stringContaining('ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	});
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{},
	);
});

it('refreshes a rejected token and uses the Drive Activity read-only scope', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({}));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute('activity.query', { ...ctx, _refreshAuth: refresh }, {}),
	).toEqual({});
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{},
	);
	expectRequest(
		http,
		1,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		{},
		'renewed-token',
	);
	expect(googledriveactivity().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/drive.activity.readonly',
	]);
});

it('rejects null input and extra consolidation marker fields before dispatch', async () => {
	const http = mockHttp();
	await expect(execute('activity.query', ctx, null as never)).rejects.toThrow(
		'Invalid input',
	);
	await expect(
		execute('activity.query', ctx, {
			body: { consolidationStrategy: { none: { extra: true } } },
		} as never),
	).rejects.toThrow('Invalid input');
	expect(http).not.toHaveBeenCalled();
});

it('accepts an empty consolidation strategy and rejects both markers together', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ activities: [] }),
	);
	const body = { consolidationStrategy: {} };
	await expect(execute('activity.query', ctx, { body })).resolves.toEqual({
		activities: [],
	});
	expectRequest(
		http,
		0,
		'POST',
		'https://driveactivity.googleapis.com/v2/activity:query',
		body,
	);
	await expect(
		execute('activity.query', ctx, {
			body: { consolidationStrategy: { none: {}, legacy: {} } },
		}),
	).rejects.toThrow('Invalid input');
	expect(http).toHaveBeenCalledTimes(1);
});
