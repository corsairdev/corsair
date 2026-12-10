import { execute } from './endpoints/execute';
import { googlesiteverification } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('lists verified resources without pagination parameters', async () => {
	const response = {
		items: [
			{
				id: 'proof-1',
				site: { type: 'INET_DOMAIN', identifier: 'example.test' },
			},
		],
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(await execute('webResource.list', ctx, {})).toEqual(response);
	expectRequest(
		http,
		0,
		'GET',
		'https://www.googleapis.com/siteVerification/v1/webResource',
	);
});

it('returns the documented verification token response', async () => {
	const body = {
		site: { type: 'INET_DOMAIN' as const, identifier: 'example.test' },
		verificationMethod: 'DNS_TXT' as const,
	};
	const response = { method: 'DNS_TXT', token: 'fixture-dns-proof' };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(await execute('webResource.getToken', ctx, { body })).toEqual(
		response,
	);
	expectRequest(
		http,
		0,
		'POST',
		'https://www.googleapis.com/siteVerification/v1/token',
		body,
	);
});

it('confirms ownership using verificationMethod in the query', async () => {
	const body = {
		site: { type: 'INET_DOMAIN' as const, identifier: 'example.test' },
	};
	const response = { id: 'proof-1', ...body };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('webResource.create', ctx, {
			verificationMethod: 'DNS_TXT',
			body,
		}),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'POST',
		'https://www.googleapis.com/siteVerification/v1/webResource?verificationMethod=DNS_TXT',
		body,
	);
});

it('encodes an opaque site identifier when removing ownership', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		new Response(null, { status: 204 }),
	);
	expect(
		await execute('webResource.delete', ctx, { id: 'domain:example.test' }),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://www.googleapis.com/siteVerification/v1/webResource/domain%3Aexample.test',
	);
});

it('preserves the Google permission error and requests the site verification scope', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	await expect(execute('webResource.list', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		message: expect.stringContaining('ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://www.googleapis.com/siteVerification/v1/webResource',
	);
	expect(googlesiteverification().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/siteverification',
	]);
});

it('refreshes an expired Site Verification bearer token once', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ items: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute('webResource.list', { ...ctx, _refreshAuth: refresh }, {}),
	).toEqual({ items: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://www.googleapis.com/siteVerification/v1/webResource',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://www.googleapis.com/siteVerification/v1/webResource',
		undefined,
		'renewed-token',
	);
});

it('accepts a resource ID in the documented update body', async () => {
	const body = {
		id: 'example.test',
		site: { type: 'INET_DOMAIN' as const, identifier: 'example.test' },
		owners: ['owner@example.test'],
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(body));
	await expect(
		execute('webResource.update', ctx, { id: 'example.test', body }),
	).resolves.toEqual(body);
	expectRequest(
		http,
		0,
		'PUT',
		'https://www.googleapis.com/siteVerification/v1/webResource/example.test',
		body,
	);
});
