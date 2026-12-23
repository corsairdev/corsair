import { endpoints } from './endpoints';
import { ridewithgps } from './index';

it('keeps only fixed refusal codes and required field names', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error_code: 'membership_required',
				errors: ['name is required', 'private data'],
			},
			{ status: 422 },
		),
	);
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.users.current({ key: 'sample' } as never, {}),
	).rejects.toThrow(/membership_required name is required\)$/);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('revokes an OAuth grant only with its own client ID, secret and token', async () => {
	const app = ridewithgps({ authType: 'oauth_2' });
	const key = await app.keyBuilder!(
		{
			authType: 'oauth_2',
			tenantId: 'one',
			keys: {
				get_access_token: async () => 'access',
				get_refresh_token: async () => null,
				get_expires_at: async () => null,
				get_integration_credentials: async () => ({
					client_id: 'app',
					client_secret: 'fixture',
				}),
			},
			// The mock implements only the account methods used by the key builder.
		} as never,
		'endpoint',
	);
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const args = { signal: new AbortController().signal };
	expect(await app.revokeAccount!({ key, tenantId: 'two' }, args)).toBe(
		'failed',
	);
	expect(await app.revokeAccount!({ key, tenantId: 'one' }, args)).toBe(
		'revoked',
	);
	expect(spy).toHaveBeenCalledTimes(1);
	expect(spy.mock.calls[0]![0]).toBe(
		'https://ridewithgps.com/oauth/revoke.json',
	);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		client_id: 'app',
		client_secret: 'fixture',
		token: 'access',
	});
});

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['experiences.sendMessage'].description).toContain(
		'nly. Guests receive a push notification.',
	);

	expect(routes['experiences.buildPackage'].description).toContain(
		'akes the experience available to guests.',
	);

	expect(routes['experiences.deleteGuidePage'].description).toContain(
		'der also deletes all the pages under it.',
	);

	expect(routes['experiences.update'].description).toContain(
		'ng active to false hides the experience.',
	);

	expect(routes['clubMembers.update'].description).toContain(
		'y. Setting admin grants all permissions.',
	);

	expect(routes['collections.get'].riskLevel).toBe('read');
});
