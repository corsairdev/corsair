import { createCorsair } from 'corsair/core';
import { jamf } from './index';

it('exchanges client credentials and shares the resulting token across concurrent API calls', async () => {
	const api = createCorsair({
		plugins: [
			jamf({
				instanceUrl: 'https://sandbox.jamfcloud.com',
				clientId: 'mock-client-id',
				clientSecret: 'mock-client-secret',
			}),
		],
	}).jamf.api;
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-access-token',
				expires_in: 1200,
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json({ version: '10.9.0' }))
		.mockResolvedValueOnce(Response.json({ version: '10.9.0' }));
	expect(await Promise.all([api.version.get({}), api.version.get({})])).toEqual(
		[{ version: '10.9.0' }, { version: '10.9.0' }],
	);
	expect(send).toHaveBeenCalledTimes(3);
	const [target, request] = send.mock.calls[0] ?? [];
	expect(String(target)).toBe(
		'https://sandbox.jamfcloud.com/api/v1/oauth/token',
	);
	expect(request).toMatchObject({ method: 'POST', redirect: 'error' });
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(String(request?.body)).toBe(
		'grant_type=client_credentials&client_id=mock-client-id&client_secret=mock-client-secret',
	);
	for (const [url, init] of send.mock.calls.slice(1)) {
		expect(String(url)).toBe(
			'https://sandbox.jamfcloud.com/api/v1/jamf-pro-version',
		);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer mock-access-token',
		);
	}
});

it('retains the OAuth error and removes echoed credentials', async () => {
	const api = createCorsair({
		plugins: [
			jamf({
				instanceUrl: 'https://sandbox.jamfcloud.com',
				clientId: 'mock-client-id',
				clientSecret: 'mock-client-secret',
			}),
		],
	}).jamf.api;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_client',
				error_description: 'OAuth 2.0 Parameter: grant_type',
			},
			{ status: 400 },
		),
	);
	await expect(api.version.get({})).rejects.toThrow(
		'OAuth 2.0 Parameter: grant_type invalid_client',
	);
});

it('re-exchanges a rejected token and retries a read once', async () => {
	const corsair = createCorsair({
		plugins: [
			jamf({
				instanceUrl: 'https://sandbox.jamfcloud.com',
				clientId: 'mock-client-id',
				clientSecret: 'mock-client-secret',
			}),
		],
	});
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'mock-old-token', expires_in: 1200 }),
		)
		.mockResolvedValueOnce(
			Response.json({ message: 'Invalid token' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'mock-fresh-token', expires_in: 1200 }),
		)
		.mockResolvedValueOnce(Response.json({ version: '10.9.0' }));
	expect(await corsair.jamf.api.version.get({})).toEqual({ version: '10.9.0' });
	expect(send).toHaveBeenCalledTimes(4);
	expect(
		new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-old-token');
	expect(
		new Headers(send.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-fresh-token');
});

it('invalidates a rejected write token and only sends the write on an explicit retry', async () => {
	const corsair = createCorsair({
		plugins: [
			jamf({
				instanceUrl: 'https://sandbox.jamfcloud.com',
				clientId: 'mock-client-id',
				clientSecret: 'mock-client-secret',
			}),
		],
	});
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'mock-old-token', expires_in: 1200 }),
		)
		.mockResolvedValueOnce(
			Response.json({ message: 'Invalid token' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'mock-fresh-token', expires_in: 1200 }),
		)
		.mockResolvedValueOnce(Response.json({ id: '1' }, { status: 201 }));
	await expect(
		corsair.jamf.api.buildings.create({ name: 'Apple Park' }),
	).rejects.toMatchObject({ status: 401 });
	expect(send).toHaveBeenCalledTimes(2);
	expect(
		await corsair.jamf.api.buildings.create({ name: 'Apple Park' }),
	).toEqual({ id: '1' });
	expect(send).toHaveBeenCalledTimes(4);
});
