import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { HighLevelContext, HighLevelKeyBuilderContext } from './index';
import { createHighLevelOperation, highlevel } from './index';

const ctx = {
	key: 'bound-private-token',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as HighLevelContext;

afterEach(() => jest.restoreAllMocks());

it('sends the last contact searchAfter cursor on the next page', async () => {
	const first = {
		contacts: [
			{
				id: '102goXVW3lIExEQPOnd3',
				searchAfter: [1234, '102goXVW3lIExEQPOnd3'],
			},
		],
		total: 120,
	};
	const last = { contacts: [], total: 120 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const search = createHighLevelOperation('contacts.search');
	const page = await search(ctx, {
		locationId: '5DP41231LkQsiKESj6rh',
		pageLimit: 20,
	});
	expect(page).toEqual(first);
	const searchAfter = page?.contacts?.at(-1)?.searchAfter;
	if (!searchAfter) throw new Error('Search response lost its cursor');
	await expect(
		search(ctx, {
			locationId: '5DP41231LkQsiKESj6rh',
			pageLimit: 20,
			searchAfter,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://services.leadconnectorhq.com/contacts/search',
		expect.objectContaining({
			method: 'POST',
			body: '{"locationId":"5DP41231LkQsiKESj6rh","pageLimit":20}',
		}),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://services.leadconnectorhq.com/contacts/search',
		expect.objectContaining({
			method: 'POST',
			body: '{"locationId":"5DP41231LkQsiKESj6rh","pageLimit":20,"searchAfter":[1234,"102goXVW3lIExEQPOnd3"]}',
		}),
	);
});

it('preserves the documented scope error and maps the 401', async () => {
	const body = {
		statusCode: 401,
		message: 'The token is not authorized for this scope.',
		error: 'Unauthorized',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 401 }));
	const result = await createHighLevelOperation('contacts.delete')(ctx, {
		contactId: 'seD4PfOuKoVMLkEZqohJ',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://services.leadconnectorhq.com/contacts/seD4PfOuKoVMLkEZqohJ',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 401,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.AUTH_ERROR.match(result as Error)).toBe(true);
});

it('posts the documented contact values without moving fields into the query', async () => {
	const body = {
		contact: {
			id: 'seD4PfOuKoVMLkEZqohJ',
			firstName: 'Rosan',
			lastName: 'Deo',
			locationId: 've9EPM428h8vShlRW1KT',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 201 }));
	await expect(
		createHighLevelOperation('contacts.create')(ctx, {
			firstName: 'Rosan',
			lastName: 'Deo',
			locationId: 've9EPM428h8vShlRW1KT',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://services.leadconnectorhq.com/contacts/',
		expect.objectContaining({
			method: 'POST',
			body: '{"firstName":"Rosan","lastName":"Deo","locationId":"ve9EPM428h8vShlRW1KT"}',
		}),
	);
});

it('deletes a contact with no request body and returns the success acknowledgment', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ succeeded: true }));
	await expect(
		createHighLevelOperation('contacts.delete')(ctx, {
			contactId: 'seD4PfOuKoVMLkEZqohJ',
		}),
	).resolves.toEqual({ succeeded: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://services.leadconnectorhq.com/contacts/seD4PfOuKoVMLkEZqohJ',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('uses the per-call bearer token and prescribed Version header', async () => {
	const body = {
		contact: {
			id: 'seD4PfOuKoVMLkEZqohJ',
			firstName: 'Rosan',
			lastName: 'Deo',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createHighLevelOperation('contacts.get')(ctx, {
			contactId: 'seD4PfOuKoVMLkEZqohJ',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://services.leadconnectorhq.com/contacts/seD4PfOuKoVMLkEZqohJ',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('Authorization')).toBe('Bearer bound-private-token');
	expect(headers.get('Version')).toBe('2021-07-28');
});

it('refreshes an expired OAuth token with form credentials and stores the rotating refresh token', async () => {
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'fixture-client',
			client_secret: 'fixture-secret',
		}),
		get_access_token: async () => 'expired-access',
		get_refresh_token: async () => 'fixture-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn().mockResolvedValue(undefined),
		set_expires_at: jest.fn().mockResolvedValue(undefined),
		set_refresh_token: jest.fn().mockResolvedValue(undefined),
		set_scope: jest.fn().mockResolvedValue(undefined),
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'fresh-access',
			token_type: 'Bearer',
			expires_in: 86399,
			refresh_token: 'rotated-refresh',
			scope: 'contacts.readonly',
			userType: 'Location',
		}),
	);
	const plugin = highlevel({ authType: 'oauth_2' });
	if (!plugin.keyBuilder)
		throw new Error('HighLevel OAuth key builder is unavailable');
	await expect(
		plugin.keyBuilder(
			{
				keys,
				tenantId: 'fixture-tenant',
				authType: 'oauth_2',
			} as unknown as Parameters<typeof plugin.keyBuilder>[0],
			'endpoint',
		),
	).resolves.toBe('fresh-access');
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://services.leadconnectorhq.com/oauth/token',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(
		Object.fromEntries(
			new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'fixture-client',
		client_secret: 'fixture-secret',
		refresh_token: 'fixture-refresh',
	});
	expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated-refresh');
	expect(keys.set_access_token).toHaveBeenCalledWith('fresh-access');
});

it('does not retry a 429 for the exhausted daily account quota', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				statusCode: 429,
				message: 'Rate limit exceeded.',
				error: 'Too Many Requests',
			},
			{
				status: 429,
				headers: { 'X-RateLimit-Daily-Remaining': '0', 'Retry-After': '86400' },
			},
		),
	);
	await expect(
		createHighLevelOperation('contacts.get')(ctx, {
			contactId: 'seD4PfOuKoVMLkEZqohJ',
		}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 86_400_000,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('retries a burst 429 after the provider delay', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					statusCode: 429,
					message: 'Rate limit exceeded.',
					error: 'Too Many Requests',
				},
				{
					status: 429,
					headers: { 'X-RateLimit-Daily-Remaining': '499', 'Retry-After': '0' },
				},
			),
		)
		.mockResolvedValueOnce(
			Response.json({ contact: { id: 'seD4PfOuKoVMLkEZqohJ' } }),
		);
	await expect(
		createHighLevelOperation('contacts.get')(ctx, {
			contactId: 'seD4PfOuKoVMLkEZqohJ',
		}),
	).resolves.toEqual({
		contact: { id: 'seD4PfOuKoVMLkEZqohJ' },
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('requires approval for appointment writes because notifications are on by default', () => {
	const metadata = highlevel().endpointMeta;
	expect(metadata?.['calendars.eventsAppointments.create']?.riskLevel).toBe(
		'destructive',
	);
	expect(metadata?.['calendars.eventsAppointments.update']?.riskLevel).toBe(
		'destructive',
	);
});
