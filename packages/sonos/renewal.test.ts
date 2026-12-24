import { endpoints } from './endpoints';

const credential = (token: string) => token;
afterEach(() => jest.restoreAllMocks());
it('renews a rejected write once and surfaces the second refusal', async () => {
	const refresh = jest.fn(async () => credential('fresh'));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errorCode: 'ERROR_INVALID_TOKEN' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ errorCode: 'ERROR_INVALID_TOKEN' }, { status: 401 }),
		);
	await expect(
		endpoints.audioClip.loadAudioClip(ctx, {
			playerId: 'RINCON_8HJLQE01RW4B21097',
			body: {
				name: 'Doorbell',
				appId: 'com.example.player',
				clipType: 'CHIME',
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toThrow('ERROR_INVALID_TOKEN');
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
it('does not renew on a permission refusal or replay an uncertain write', async () => {
	const refresh = jest.fn(async () => credential('fresh'));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'private' }, { status: 403 }),
		)
		.mockRejectedValueOnce(new Error('private'));
	await expect(
		endpoints.audioClip.loadAudioClip(ctx, {
			playerId: 'RINCON_8HJLQE01RW4B21097',
			body: {
				name: 'Doorbell',
				appId: 'com.example.player',
				clipType: 'CHIME',
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.audioClip.loadAudioClip(ctx, {
			playerId: 'RINCON_8HJLQE01RW4B21097',
			body: {
				name: 'Doorbell',
				appId: 'com.example.player',
				clipType: 'CHIME',
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});
