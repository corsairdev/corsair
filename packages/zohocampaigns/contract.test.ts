import { zohocampaignsEndpointsNested as endpoints } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoCampaignsContext } from './index';
import { zohocampaigns } from './index';

const ctx = {
	key: 'mock-access-token',
	$getAccountId: async () => 'mock-account',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoCampaignsContext;
const firstPage = {
	status: 'success',
	code: '0',
	uri: '/api/v1.1/getmailinglists',
	version: '1.1',
	requestdetails: { sort: 'Ascending Order', range: 2, fromindex: 1 },
	list_of_details: [
		{ listname: '1', listkey: '3c20ad524dfa4af86216a5be13e238ed' },
		{ listname: '111', listkey: 'second-test-list' },
	],
};

afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/campaigns/help/developers/get-mailing-lists.html
it('advances fromindex by the number of returned mailing lists', async () => {
	const nextPage = {
		...firstPage,
		requestdetails: { ...firstPage.requestdetails, fromindex: 3 },
		list_of_details: [],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(firstPage))
		.mockResolvedValueOnce(Response.json(nextPage));
	const result = await endpoints.lists.list(ctx, {
		sort: 'asc',
		fromindex: 1,
		range: 2,
	});
	expect(result).toEqual(firstPage);
	const { requestdetails, list_of_details } = result as typeof firstPage;
	await expect(
		endpoints.lists.list(ctx, {
			sort: 'asc',
			fromindex: requestdetails.fromindex + list_of_details.length,
			range: 2,
		}),
	).resolves.toEqual(nextPage);
	for (const [index, offset] of [1, 3].entries()) {
		const [location, request] = fetch.mock.calls[index] ?? [];
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe(
			'https://campaigns.zoho.com/api/v1.1/getmailinglists',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			sort: 'asc',
			fromindex: String(offset),
			range: '2',
			resfmt: 'JSON',
		});
		expect(request?.method).toBe('GET');
		expect(request?.body).toBeUndefined();
	}
});

// https://www.zoho.com/campaigns/help/developers/error-codes.html
it('maps a provider authorization error sent in HTTP 200 to the auth handler', async () => {
	const body = { status: 'error', code: '1007', message: 'Unauthorized key.' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	const error = await endpoints.lists
		.list(ctx, {})
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 401,
		body,
		message: expect.stringContaining('Unauthorized key.'),
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://campaigns.zoho.com/api/v1.1/getmailinglists?resfmt=JSON',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/campaigns/help/developers/create-custom-field.html
it('writes a custom field using the documented form fields', async () => {
	const body = {
		response: {
			message: 'Success',
			fieldtype: 'Text',
			mandatory_check: 'success',
			scope: 'CampaignsAPI',
			code: '200',
			type: 'json',
			uri: '/api/v1.1/custom/add',
			fieldname: 'FIELDNAME1',
			fieldlength: '10',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.fields.create(ctx, {
			fieldname: 'FIELDNAME1',
			fieldtype: 'Text',
			fieldlength: 10,
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://campaigns.zoho.com/api/v1.1/custom/add');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({
		type: 'json',
		fieldname: 'FIELDNAME1',
		fieldtype: 'Text',
		fieldlength: '10',
	});
});

// https://www.zoho.com/campaigns/help/developers/delete-list.html
it('deletes a mailing list via the documented GET with deletecontacts off', async () => {
	const body = {
		message: 'List(s) are deleted successfully!',
		status: 'success',
		code: '0',
		uri: '/api/v1.1/deletemailinglist',
		version: '1.1',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.lists.delete(ctx, { listkey: 'listkey', deletecontacts: 'off' }),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://campaigns.zoho.com/api/v1.1/deletemailinglist?listkey=listkey&deletecontacts=off&resfmt=JSON',
	);
	expect(request?.method).toBe('GET');
	expect(request?.body).toBeUndefined();
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
});

it('refreshes in the account data center and sends the Zoho-oauthtoken header', async () => {
	const keys = {
		get_api_domain: async () => 'https://www.zohoapis.in',
		get_integration_credentials: async () => ({
			client_id: 'mock-client',
			client_secret: 'mock-secret',
		}),
		get_access_token: async () => 'mock-expired',
		get_refresh_token: async () => 'mock-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://www.zohoapis.in',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(firstPage));
	const buildKey = zohocampaigns({}).keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-in',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		endpoints.lists.list(
			{ ...ctx, key, keys: keys as unknown as ZohoCampaignsContext['keys'] },
			{},
		),
	).resolves.toEqual(firstPage);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zoho.in/oauth/v2/token');
	expect(refreshRequest?.method).toBe('POST');
	expect(
		Object.fromEntries(new URLSearchParams(String(refreshRequest?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'mock-client',
		client_secret: 'mock-secret',
		refresh_token: 'mock-refresh',
	});
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://campaigns.zoho.in/api/v1.1/getmailinglists?resfmt=JSON',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('passes isschedule only for a scheduled send', async () => {
	const payload = {
		message: 'Success',
		campaign_status: 'ScheduledAfterReviewed',
		code: '200',
		uri: '/api/v1.1/sendcampaign',
		version: '1.1',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(payload));
	await expect(
		endpoints.campaigns.send(ctx, {
			campaignkey: 'mock-campaign',
			scheduledate: '01/19/2027',
			schedulehour: 12,
			scheduleminute: 15,
			am_pm: 'pm',
		}),
	).resolves.toEqual(payload);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://campaigns.zoho.com/api/v1.1/sendcampaign?isschedule=true',
	);
	expect(request?.method).toBe('POST');
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({
		campaignkey: 'mock-campaign',
		scheduledate: '01/19/2027',
		schedulehour: '12',
		scheduleminute: '15',
		am_pm: 'pm',
		resfmt: 'JSON',
	});
});

it('creates a campaign for a segment without requiring an account-wide topic ID', async () => {
	const payload = {
		message: 'Campaign created successfully',
		campaignKey: '10234695',
		code: '200',
		uri: '/api/v1.1/createCampaign',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(payload));
	await expect(
		endpoints.campaigns.create(ctx, {
			campaignname: 'Newsletter',
			from_email: 'sender@example.test',
			subject: 'Festive offer',
			segments: ['4000000023018'],
		}),
	).resolves.toEqual(payload);
	const body = new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body));
	expect(body.get('segments')).toBe('["4000000023018"]');
	expect(body.has('list_details')).toBe(false);
	expect(body.has('topicId')).toBe(false);
});

it('uses the configured data center for custom OAuth with stale provider data', async () => {
	const { resolveZohoCampaignsRegion } = await import('./auth');
	const keys = { get_api_domain: async () => 'https://www.zohoapis.com' };
	await expect(
		resolveZohoCampaignsRegion({
			options: { authType: 'oauth_2', region: 'eu' },
			keys,
		}),
	).resolves.toBe('eu');
	await expect(
		resolveZohoCampaignsRegion({
			options: { authType: 'managed', region: 'eu' },
			keys,
		}),
	).resolves.toBe('us');
});
