// WHOOP's refresh request names the `offline` scope next to the client id and
// secret (developer.whoop.com/docs/developing/oauth, "Sample POST Request
// Payload"), so the key builder passes it through (Y41).
const getOAuthAccessToken = jest
	.fn()
	.mockResolvedValue('refreshed-access-token');
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	getOAuthAccessToken: (...args: unknown[]) => getOAuthAccessToken(...args),
}));

import { WHOOP_TOKEN_URL, whoop } from './index';

it('refreshes at the token URL with the body method and scope=offline', async () => {
	const keyBuilder = whoop().keyBuilder as (
		ctx: unknown,
		source: string,
	) => Promise<string>;
	await expect(
		keyBuilder(
			{ tenantId: 'acme', keys: { get_access_token: jest.fn() } },
			'endpoint',
		),
	).resolves.toBe('refreshed-access-token');
	expect(getOAuthAccessToken).toHaveBeenCalledWith(expect.anything(), {
		plugin: 'whoop',
		tokenUrl: WHOOP_TOKEN_URL,
		tokenAuthMethod: 'body',
		extraParams: { scope: 'offline' },
	});
});
