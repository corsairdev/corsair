import { execute } from './endpoints/execute';
import { googleadsense } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows nextPageToken when listing publisher accounts', async () => {
	const first = {
		accounts: [{ name: 'accounts/pub-123' }],
		nextPageToken: 'page-two',
	};
	const second = { accounts: [{ name: 'accounts/pub-456' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('accounts.list', ctx, { pageSize: 1 });
	expect(output).toEqual(first);
	expect(
		await execute('accounts.list', ctx, {
			pageSize: 1,
			pageToken: output?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://adsense.googleapis.com/v2/accounts?pageSize=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://adsense.googleapis.com/v2/accounts?pageSize=1&pageToken=page-two',
	);
});

it('keeps the Google quota reason and Retry-After', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 429,
					status: 'RESOURCE_EXHAUSTED',
					errors: [{ reason: 'dailyLimitExceeded' }],
				},
			},
			{ status: 429, headers: { 'Retry-After': '2' } },
		),
	);
	await expect(execute('accounts.list', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		status: 429,
		retryAfter: 2000,
		message: expect.stringContaining('dailyLimitExceeded'),
	});
	expectRequest(http, 0, 'GET', 'https://adsense.googleapis.com/v2/accounts');
});

it('reads a custom channel using its resource name', async () => {
	const name = 'accounts/pub-123/adclients/ca-pub-123/customchannels/789';
	const response = { name, displayName: 'Article placements' };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(await execute('customChannels.get', ctx, { name })).toEqual(response);
	expectRequest(
		http,
		0,
		'GET',
		'https://adsense.googleapis.com/v2/accounts/pub-123/adclients/ca-pub-123/customchannels/789',
	);
});

it('reads ad clients under the requested publisher account', async () => {
	const response = {
		adClients: [{ name: 'accounts/pub-123/adclients/ca-pub-123' }],
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('adClients.list', ctx, { parent: 'accounts/pub-123' }),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'GET',
		'https://adsense.googleapis.com/v2/accounts/pub-123/adclients',
	);
});

it('uses the AdSense scope and replaces the bearer token after a 401', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ accounts: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute('accounts.list', { ...ctx, _refreshAuth: refresh }, {}),
	).toEqual({ accounts: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(http, 0, 'GET', 'https://adsense.googleapis.com/v2/accounts');
	expectRequest(
		http,
		1,
		'GET',
		'https://adsense.googleapis.com/v2/accounts',
		undefined,
		'renewed-token',
	);
	expect(googleadsense().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/adsense.readonly',
	]);
});

it('validates metrics, custom dates, and separate JSON and CSV limits', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({ rows: [] }));
	const account = 'accounts/pub-123';
	const metrics = ['PAGE_VIEWS'] as const;
	await expect(
		execute('reports.generate', ctx, {
			account,
			dateRange: 'TODAY',
			metrics: [],
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		execute('reports.generate', ctx, {
			account,
			dateRange: 'TODAY',
			metrics: [...metrics],
			limit: 100001,
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		execute('savedReports.generate', ctx, {
			name: 'accounts/pub-123/reports/test',
			dateRange: 'CUSTOM',
		}),
	).rejects.toThrow('startDate');
	await expect(
		execute('reports.generate', ctx, {
			account,
			dateRange: 'REPORTING_DATE_RANGE_UNSPECIFIED',
			metrics: [...metrics],
		}),
	).rejects.toThrow('startDate');
	const dates = {
		'startDate.month': 2,
		'startDate.day': 29,
		'endDate.year': 2024,
		'endDate.month': 3,
		'endDate.day': 1,
	};
	await expect(
		execute('reports.generate', ctx, {
			account,
			metrics: [...metrics],
			...dates,
			'startDate.year': 2025,
		}),
	).rejects.toThrow('startDate');
	await expect(
		execute('reports.generate', ctx, {
			account,
			metrics: [...metrics],
			...dates,
			'startDate.year': 2024,
		}),
	).resolves.toEqual({ rows: [] });
	expectRequest(
		http,
		0,
		'GET',
		'https://adsense.googleapis.com/v2/accounts/pub-123/reports:generate?metrics=PAGE_VIEWS&startDate.year=2024&startDate.month=2&startDate.day=29&endDate.year=2024&endDate.month=3&endDate.day=1',
	);
});
