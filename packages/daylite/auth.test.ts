import { createCorsair } from 'corsair/core';
import { daylite } from './index';

const info = {
	application_identifier: 'com.name.app',
	user: '/v1/users/1000',
	customer: 12345,
};
const build = async (
	keys: Record<string, (value?: string) => Promise<string | null>>,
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

it('turns a personal token into an access token and saves the next one with it', async () => {
	const saved: Record<string, string | null> = { refresh_token: 'first' };
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'access',
			refresh_token: 'next',
			expires_in: 3600,
		}),
	);
	const order: string[] = [];
	const keys = Object.fromEntries(
		['refresh_token', 'api_key', 'expires_at'].flatMap((name) => [
			['get_' + name, async () => saved[name] ?? null],
			[
				'set_' + name,
				async (value?: string) => {
					order.push(name);
					saved[name] = value ?? null;
					return null;
				},
			],
		]),
	);
	expect(await build(keys)).toBe('access');
	expect(saved).toMatchObject({ refresh_token: 'next', api_key: 'access' });
	// The refresh token is the one that can not be had again.
	expect(order[0]).toBe('refresh_token');
	// Another process has nothing but what is saved.
	expect(await build(keys)).toBe('access');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('keeps the account when only the access token can not be saved', async () => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'access',
			refresh_token: 'next',
			expires_in: 3600,
		}),
	);
	let refresh = 'first';
	const key = await build({
		get_refresh_token: async () => refresh,
		set_refresh_token: async (value?: string) => {
			refresh = String(value);
			return null;
		},
		set_api_key: async () => {
			throw new Error('database is down');
		},
	});
	expect(key).toBe('access');
	expect(refresh).toBe('next');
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
