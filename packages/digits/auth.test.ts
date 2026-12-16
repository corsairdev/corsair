import { createCorsair } from 'corsair/core';
import { digits } from './index';

function queue(status: number, data: unknown) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(data, { status }));
}

it('exchanges service-account credentials as JSON, caches, and invalidates a token on a write 401', async () => {
	const corsair = createCorsair({
		plugins: [
			digits({ key: 'mock-service-secret', clientId: 'mock-service-client' }),
		],
	});
	queue(200, { access_token: 'mock-token-a', expires_in: 3600 });
	queue(200, { id: 'org_2025' });
	await corsair.digits.api.organization.get({});
	expect(globalThis.fetch).toHaveBeenNthCalledWith(
		1,
		'https://connect.digits.com/v1/oauth/token',
		expect.objectContaining({
			method: 'POST',
			body: '{"client_id":"mock-service-client","client_secret":"mock-service-secret","grant_type":"client_credentials"}',
			headers: expect.objectContaining({ 'Content-Type': 'application/json' }),
		}),
	);
	queue(401, { message: 'Token expired' });
	await expect(
		corsair.digits.api.organization.update({ name: 'Ledger imports' }),
	).rejects.toBeDefined();
	expect(globalThis.fetch).toHaveBeenCalledTimes(3);
	queue(200, { access_token: 'mock-token-b', expires_in: 3600 });
	queue(200, { id: 'org_2025' });
	await corsair.digits.api.organization.get({});
	expect(globalThis.fetch).toHaveBeenNthCalledWith(
		5,
		expect.any(URL),
		expect.objectContaining({
			headers: expect.objectContaining({
				Authorization: 'Bearer mock-token-b',
			}),
		}),
	);
});

it('refreshes an installed app token with the documented grant', async () => {
	const corsair = createCorsair({
		plugins: [
			digits({
				key: 'mock-installed-secret',
				clientId: 'mock-installed-client',
				refreshToken: 'mock-refresh',
			}),
		],
	});
	queue(200, { access_token: 'mock-installed-token', expires_in: 3600 });
	queue(200, { id: 'org_2025' });
	await corsair.digits.api.organization.get({});
	expect(globalThis.fetch).toHaveBeenNthCalledWith(
		1,
		'https://connect.digits.com/v1/oauth/token',
		expect.objectContaining({
			body: '{"client_id":"mock-installed-client","client_secret":"mock-installed-secret","grant_type":"refresh_token","refresh_token":"mock-refresh"}',
		}),
	);
});
