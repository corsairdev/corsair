import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { constantcontact } from './index';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const contactId = '04fe9a-a579-43c5-bb1a-58ed29bf0a6a';
const api = () =>
	createCorsair({ plugins: [constantcontact({ key: 'fixture-access-token' })] })
		.constantcontact.api;

it('follows the cursor from the documented contacts next link', async () => {
	const cursor = 'bGltaXQ9NSZuZXh0PTImc3RhdHVzJTVCJTVEPWFsbA==';
	const next =
		'/v3/contacts?cursor=bGltaXQ9NSZuZXh0PTImc3RhdHVzJTVCJTVEPWFsbA==';
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json(
			urls.length === 1
				? { contacts: [], _links: { next: { href: next } } }
				: { contacts: [] },
		);
	});
	const list = api().contacts.list;
	const first = await list({ limit: 5 });
	expect(first).toEqual({ contacts: [], _links: { next: { href: next } } });
	await expect(list({ cursor })).resolves.toEqual({ contacts: [] });
	expect(urls).toEqual([
		'https://api.cc.email/v3/contacts?limit=5',
		'https://api.cc.email/v3/contacts?cursor=bGltaXQ9NSZuZXh0PTImc3RhdHVzJTVCJTVEPWFsbA%3D%3D',
	]);
});

it('preserves the documented array error and its reason', async () => {
	const body = [
		{
			error_key: 'contacts.api.not_found',
			error_message: 'contact_id is in an invalid format.',
		},
	];
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.cc.email/v3/contacts/not-a-contact',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 404 });
	});
	const failure: unknown = await api()
		.contacts.get({ contact_id: 'not-a-contact' })
		.catch((cause: unknown) => cause);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({
		status: 404,
		body,
		message: 'ConstantContact 404: contact_id is in an invalid format.',
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(failure as ApiError)).toBe(true);
});

it('creates a contact with the documented origin and email address object', async () => {
	const body = {
		create_source: 'Account',
		email_address: {
			address: 'dlang@example.com',
			permission_to_send: 'implicit',
		},
		first_name: 'Debora',
	};
	const result = { contact_id: contactId, ...body };
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.cc.email/v3/contacts');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual(body);
		return Response.json(result, { status: 201 });
	});
	await expect(api().contacts.create(body)).resolves.toEqual(result);
});

it('deletes one contact and accepts the empty 204 response', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.cc.email/v3/contacts/04fe9a-a579-43c5-bb1a-58ed29bf0a6a',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return new Response(null, { status: 204 });
	});
	await expect(
		api().contacts.delete({ contact_id: contactId }),
	).resolves.toEqual({ success: true });
	expect(constantcontact().endpointMeta?.['contacts.delete']?.riskLevel).toBe(
		'destructive',
	);
});

it('sends an access token as Bearer on standard-account endpoints', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.cc.email/v3/contacts');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-access-token',
		);
		return Response.json({ contacts: [] });
	});
	await expect(api().contacts.list({})).resolves.toEqual({ contacts: [] });
});

it('requests offline access and refreshes an expired token using HTTP Basic', async () => {
	const plugin = constantcontact();
	expect(plugin.oauthConfig?.scopes).toEqual([
		'contact_data',
		'campaign_data',
		'account_read',
		'account_update',
		'offline_access',
	]);
	expect(plugin.oauthConfig?.authUrl).toBe(
		'https://authz.constantcontact.com/oauth2/default/v1/authorize',
	);
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'client',
			client_secret: 'secret',
		}),
		get_access_token: async () => 'expired',
		get_expires_at: async () => '1',
		get_refresh_token: async () => 'previous-refresh',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
		set_refresh_token: jest.fn(),
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://authz.constantcontact.com/oauth2/default/v1/token',
		);
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Basic Y2xpZW50OnNlY3JldA==',
		);
		expect(String(init?.body)).toBe(
			'grant_type=refresh_token&refresh_token=previous-refresh',
		);
		return Response.json({
			access_token: 'fresh-access',
			refresh_token: 'rotated-refresh',
			expires_in: 86400,
		});
	});
	const buildKey = plugin.keyBuilder as unknown as (
		ctx: { authType: 'oauth_2'; tenantId: string; keys: typeof keys },
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		buildKey(
			{ authType: 'oauth_2', tenantId: 'test-tenant', keys },
			'endpoint',
		),
	).resolves.toBe('fresh-access');
	expect(keys.set_access_token).toHaveBeenCalledWith('fresh-access');
	expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated-refresh');
});
