import { createCorsair } from 'corsair/core';
import { daylite } from './index';

const info = {
	application_identifier: 'com.name.app',
	user: '/v1/users/1000',
	customer: 12345,
};
const build = async (
	keys: Record<string, () => Promise<string | null>>,
	extra: object = {},
	options: object = {},
) =>
	daylite(options).keyBuilder!(
		// The test supplies only what this handler reads from the context.
		{
			authType: 'api_key',
			tenantId: 'default',
			hasExplicitAccount: false,
			keys,
			...extra,
		} as never,
		'endpoint',
	);

it('turns a personal token into an access token and saves the next one', async () => {
	const saved: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'access',
			refresh_token: 'next',
			expires_in: 3600,
		}),
	);
	const key = await build({
		get_refresh_token: async () => 'first',
		set_refresh_token: async (value?: string) => {
			saved.push(String(value));
			return null;
		},
	} as never);
	expect(key).toBe('access');
	expect(saved).toEqual(['next']);
});
it('takes a current access token from the options for its own tenant only', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(info));
	const app = createCorsair({ plugins: [daylite({ key: 'current' })] });
	expect(await app.daylite.api.account.get({})).toEqual(info);
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('Authorization')).toBe(
		'Bearer current',
	);
	const none = {
		get_refresh_token: async () => null,
		get_api_key: async () => null,
	};
	expect(await build(none, {}, { key: 'current' })).toBe('current');
	await expect(
		build(none, { hasExplicitAccount: true }, { key: 'current' }),
	).rejects.toThrow('auth-missing');
	await expect(build(none)).rejects.toThrow('auth-missing');
});
it('refuses a token that can not stand in a header and does not show it', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const error = await build({
		get_refresh_token: async () => 'two words',
	}).catch((e) => e);
	expect(String(error)).not.toContain('two words');
	expect(error).toBeInstanceOf(Error);
	expect(spy).not.toHaveBeenCalled();
});
