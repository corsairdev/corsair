import { createCorsair } from 'corsair/core';
import { apiHost } from './client';
import { pcloud } from './index';

const hostname = 'eapi.pcloud.com';
const plugin = pcloud({ hostname, key: 'example' });
const ctx = {
	tenantId: 'default',
	hasExplicitAccount: false,
	keys: { get_api_key: async () => 'saved', get_hostname: async () => null },
};
const build = (args: object) => plugin.keyBuilder!(args as never, 'endpoint');
it('isolates regions and selected account credentials', async () => {
	expect(await build(ctx)).toContain('saved');
	for (const bad of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build({ ...ctx, ...bad })).rejects.toThrow();
	expect(apiHost('https://eapi.pcloud.com/userinfo?x=1')).toBe(hostname);
	expect(apiHost('2')).toBe(hostname);
	for (const bad of [
		'http://api.pcloud.com',
		'https://user@api.pcloud.com',
		'api.pcloud.com.example.org',
		'api.pcloud.com\\x',
	])
		expect(() => apiHost(bad)).toThrow();
});
it('handles HTTP 200 failures and file errors without exposing messages', async () => {
	const api = createCorsair({ plugins: [plugin] }).pcloud.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ result: 2009, error: 'private' }))
		.mockResolvedValueOnce(
			new Response('private', { headers: { 'X-Error': '2009' } }),
		);
	await expect(api.files.get({ fileid: 1 })).rejects.toThrow(/2009/);
	await expect(
		api.thumbnails.download({ fileid: 1, size: '32x32' }),
	).rejects.toThrow(/2009/);
	expect(String(spy.mock.calls[0]?.[0])).toBe(
		'https://eapi.pcloud.com/stat?fileid=1',
	);
});
it('sends overlapping uploads without overwriting names', async () => {
	const api = createCorsair({ plugins: [plugin] }).pcloud.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ result: 0, metadata: [{ fileid: 1 }, { fileid: 2 }] }),
		);
	await api.files.upload({
		folderid: 0,
		files: [{ base64: 'SGk=' }, { base64: 'SGk=' }],
	});
	const form = spy.mock.calls[0]?.[1]?.body as FormData;
	expect(form.getAll('file')).toHaveLength(2);
	expect(form.get('renameifexists')).toBe('1');
});
