import { createCorsair } from 'corsair/core';
import { serverRoot } from './client';
import { redmine } from './index';

const server = 'https://tracker.example.org/team';
const plugin = redmine({ server, key: 'unused' });
const ctx = {
	tenantId: 'default',
	hasExplicitAccount: false,
	keys: { get_api_key: async () => 'saved', get_server: async () => null },
};
const build = (args: object) => plugin.keyBuilder!(args as never, 'endpoint');
it('resolves the server separately for the default account', async () => {
	expect(await build(ctx)).toContain('saved');
	for (const bad of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build({ ...ctx, ...bad })).rejects.toThrow();
});
it('keeps context paths and rejects unsafe URLs', () => {
	for (const path of [
		'',
		'/my/account',
		'/projects/guide/issues?x',
		'/my/page#recent',
	])
		expect(serverRoot(server + path)).toBe(server);
	for (const bad of [
		'https://user@example.org',
		'http://example.org',
		'https://example.org\\x',
	])
		expect(() => serverRoot(bad)).toThrow();
});
it('round-trips custom values and note text', async () => {
	const description =
		'https://example.org/?token=abc your verification code is 123456';
	const custom_fields = ['secret', 'token', 'authorization', 'webhook_url'].map(
		(name, i) => ({ name, id: i + 1, value: description }),
	);
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ issue: { id: 1, description, custom_fields } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = createCorsair({ plugins: [plugin] }).redmine.api;
	const { issue } = await api.issues.get({ id: 1 });
	await api.issues.update({
		id: 1,
		issue: {
			description: issue.description,
			custom_fields: issue.custom_fields ?? undefined,
		},
	});
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		issue: { description, custom_fields },
	});
});

it('keeps route-like installation names and uses the attachment filename', async () => {
	for (const folder of ['projects', 'issues', 'login'])
		expect(serverRoot(server + '/' + folder)).toBe(server + '/' + folder);
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('Example', {
			headers: {
				'Content-Disposition':
					"attachment; filename*=UTF-8''Project%20Plan.txt",
			},
		}),
	);
	const api = createCorsair({ plugins: [plugin] }).redmine.api;
	expect(await api.attachments.download({ id: 1 })).toMatchObject({
		filename: 'Project Plan.txt',
		text: 'Example',
	});
});

it('treats an explicit trailing slash as the installation root', () => {
	expect(serverRoot(server + '/issues/123/')).toBe(server + '/issues/123');
	expect(serverRoot(server + '/issues/123')).toBe(server);
	expect(serverRoot(server + '/projects/guide/wiki/')).toBe(
		server + '/projects/guide/wiki',
	);
});
