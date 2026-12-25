import { createCorsair } from 'corsair/core';
import { serverRoot } from './client';
import { nextcloud } from './index';

const server = 'https://cloud.example.org/team';
const options = { server, username: 'alice', key: 'example' };
const plugin = nextcloud(options);
const fallback = {
	tenantId: 'default',
	authType: 'api_key',
	hasExplicitAccount: false,
	keys: { get_server: async () => null, get_api_key: async () => 'saved' },
};
// The fixture deliberately omits fields to simulate partial accounts and older core versions.
const build = (ctx: object) => plugin.keyBuilder!(ctx as never, 'endpoint');
it('uses a saved password with default account fields', async () => {
	expect(await build(fallback)).toContain(
		Buffer.from('alice:saved').toString('base64'),
	);
	for (const ctx of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build({ ...fallback, ...ctx })).rejects.toThrow();
});
it('accepts pasted UI addresses and refuses unsafe origins', () => {
	for (const path of [
		'',
		'/index.php/settings/user/security?x=1',
		'/apps/files/files#hash',
		'/remote.php/dav/files/alice',
	])
		expect(serverRoot(server + path)).toBe(server);
	for (const bad of [
		'https://user@cloud.example',
		'https://cloud.example\\a',
		'http://cloud.example',
	])
		expect(() => serverRoot(bad)).toThrow();
});
it('preserves user content, encodes path segments and blocks traversal', async () => {
	const api = createCorsair({ plugins: [plugin] }).nextcloud.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				ocs: { meta: { status: 'ok', statuscode: 200 }, data: { id: 'alice' } },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	await api.files.createFolder({ path: 'one/two #?' });
	expect(String(spy.mock.calls[1]?.[0])).toBe(
		server + '/remote.php/dav/files/alice/one/two%20%23%3F',
	);
	for (const path of ['..', 'x//y', 'a/../b', 'a\\b'])
		await expect(api.files.delete({ path })).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(2);
	const content =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const data = {
		id: 1,
		content,
		secret: 1,
		token: 'a',
		authorization: 2,
		webhook_url: 'abc',
	};
	spy
		.mockResolvedValueOnce(Response.json(data))
		.mockResolvedValueOnce(Response.json(data));
	const note = await api.notes.get({ id: 1 });
	expect(note).toEqual(data);
	await api.notes.update({ id: note.id, content: note.content! });
	expect(JSON.parse(String(spy.mock.calls[3]?.[1]?.body))).toEqual({ content });
});
it('rejects OCS errors inside HTTP 200', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			ocs: {
				meta: { status: 'failure', statuscode: 403, message: 'private' },
			},
		}),
	);
	await expect(
		createCorsair({ plugins: [plugin] }).nextcloud.api.account.get({}),
	).rejects.toMatchObject({ status: 403 });
});

it('normalizes slash runs without a backtracking suffix match', () => {
	const source = require('node:fs').readFileSync(
		require('node:path').join(__dirname, 'client.ts'),
		'utf8',
	);
	expect(source).not.toContain(String.raw`/\/+$/`);
	expect(source).not.toContain(String.raw`|\/+$/`);
	expect(serverRoot(server + '/'.repeat(4096))).toBe(server);
});
