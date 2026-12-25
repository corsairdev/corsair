import { serverRoot } from './client';
import { bookstack } from './index';

const server = 'https://docs.example.org/wiki';
const plugin = bookstack({ server, tokenId: 'client', key: 'unused' });
const ctx = {
	tenantId: 'default',
	hasExplicitAccount: false,
	keys: { get_api_key: async () => 'saved', get_server: async () => null },
};
const build = (args: object) => plugin.keyBuilder!(args as never, 'endpoint');
it('resolves each field independently for the default scope', async () => {
	expect(await build(ctx)).toContain('client:saved');
	for (const bad of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build({ ...ctx, ...bad })).rejects.toThrow();
});
it('preserves an installation directory', () => {
	for (const path of [
		'',
		'/api/docs',
		'/books/guide/page?test',
		'/my-account/api-tokens#new',
	])
		expect(serverRoot(server + path)).toBe(server);
	for (const folder of ['books', 'shelves', 'api', 'login', 'my-account'])
		expect(serverRoot(server + '/' + folder)).toBe(server + '/' + folder);
	for (const bad of [
		'https://user@example.org',
		'http://example.org',
		'https://example.org\\x',
	])
		expect(() => serverRoot(bad)).toThrow();
});

it('allows an installation under a route-like prefix', () => {
	for (const folder of ['books/guide', 'api/docs', 'shelves/reference'])
		expect(serverRoot(server + '/' + folder + '/')).toBe(server + '/' + folder);
	expect(serverRoot(server + '/books/guide')).toBe(server + '/books/guide');
});
