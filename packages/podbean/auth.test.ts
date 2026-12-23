import { createCorsair } from 'corsair/core';
import { podbean } from './index';

it('shares a grant, renews invalid_token once, and preserves the selected podcast', async () => {
	const plugin = podbean({
		clientId: 'example',
		key: 'sample',
		podcastId: '123',
	});
	const api = createCorsair({ plugins: [plugin] }).podbean.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'old', expires_in: 600 }),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_token', error_description: 'private' },
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'new', expires_in: 600 }),
		)
		.mockResolvedValueOnce(Response.json({ podcast: { title: 'Show' } }));
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: {
			get_api_key: async () => 'sample',
			get_client_id: async () => null,
		},
	};
	const build = (c: object) => plugin.keyBuilder!(c as never, 'endpoint');
	expect(await Promise.all([build(ctx), build(ctx)])).toEqual(['old', 'old']);
	expect(spy).toHaveBeenCalledTimes(1);
	const init = spy.mock.calls[0]?.[1];
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('example:sample').toString('base64'),
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'client_credentials',
		podcast_id: '123',
	});
	await api.podcast.get({});
	expect(spy).toHaveBeenCalledTimes(4);
	expect(
		new URL(String(spy.mock.calls[3]?.[0])).searchParams.get('access_token'),
	).toBe('new');
	for (const overrides of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
		{ keys: { get_api_key: async () => 'bad\nkey' } },
	])
		await expect(build({ ...ctx, ...overrides })).rejects.toThrow();
});

it('renews the client grant once on an explicit invalid_token refusal', async () => {
	const api = createCorsair({
		plugins: [podbean({ clientId: 'example', key: 'sample' })],
	}).podbean.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'old', expires_in: 600 }),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_token', error_description: 'private' },
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'new', expires_in: 600 }),
		)
		.mockResolvedValueOnce(Response.json({ podcast: { title: 'Show' } }));

	await api.podcast.update({ title: 'Show' });
	expect(spy).toHaveBeenCalledTimes(4);
	expect(String(spy.mock.calls[2]?.[0])).toBe(
		'https://api.podbean.com/v1/oauth/token',
	);
	expect(
		new URLSearchParams(String(spy.mock.calls[3]?.[1]?.body)).get(
			'access_token',
		),
	).toBe('new');
});

it('stops after a second refusal and never replays a storage failure', async () => {
	const api = createCorsair({
		plugins: [podbean({ clientId: 'example', key: 'sample' })],
	}).podbean.api;
	const refused = () =>
		Response.json({ error: 'invalid_token' }, { status: 401 });
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'one', expires_in: 600 }),
		)
		.mockResolvedValueOnce(refused())
		.mockResolvedValueOnce(
			Response.json({ access_token: 'two', expires_in: 600 }),
		)
		.mockResolvedValueOnce(refused());
	await expect(api.podcast.update({ title: 'Demo' })).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(4);
	spy
		.mockResolvedValueOnce(
			Response.json({
				file_key: 'abc',
				presigned_url: 'https://s3.amazonaws.com/example/abc',
			}),
		)
		.mockResolvedValueOnce(refused());
	await expect(
		api.files.upload({ file: { filename: 'abc.mp3', base64: 'SGk=' } }),
	).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(6);
});
