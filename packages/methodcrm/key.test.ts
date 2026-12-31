import { createCorsair } from 'corsair/core';
import { methodcrm } from './index';

const headerOf = (spy: jest.SpiedFunction<typeof fetch>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends a pasted key as an API key', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ userId: 4 }));
	const app = createCorsair({
		plugins: [methodcrm({ key: 'eyJhbGciOi.pasted' })],
	});
	await app.methodcrm.api.account.get({});
	expect(headerOf(spy)).toBe('APIKey eyJhbGciOi.pasted');
});
it('takes the saved key before the option, and the option only for its own tenant', async () => {
	const plugin = methodcrm({ key: 'option' });
	const build = (saved: string | null, explicit = false) =>
		plugin.keyBuilder!(
			{
				authType: 'api_key',
				tenantId: 'default',
				hasExplicitAccount: explicit,
				keys: { get_api_key: async () => saved },
				// The test supplies only what this handler reads from the context.
			} as never,
			'endpoint',
		);
	expect(await build('stored')).toBe('APIKey:stored');
	expect(await build(null)).toBe('APIKey:option');
	await expect(build(null, true)).rejects.toThrow('auth-missing');
});
it('refuses a key with a space or a line break and does not show it', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const key of ['two words', 'line\nbreak', 'clé']) {
		const app = createCorsair({ plugins: [methodcrm({ key })] });
		const error = await app.methodcrm.api.account.get({}).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		expect(String(error)).not.toContain(key);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('reports a wrong key as a failed sign-in', async () => {
	// Method answers a wrong key with 401 and an empty body.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response('', { status: 401 }));
	const app = createCorsair({ plugins: [methodcrm({ key: 'wrong' })] });
	await expect(app.methodcrm.api.account.get({})).rejects.toMatchObject({
		status: 401,
	});
});
