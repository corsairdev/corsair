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
			Response.json({ error: [200, 'invalid token'] }, { status: 403 }),
		)
		.mockResolvedValueOnce(Response.json({ error_code: 200 }, { status: 401 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.users.updateProfile(ctx, { name: 'User' } as never),
	).rejects.toThrow('200');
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
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.users.updateProfile(ctx, { name: 'User' } as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.users.updateProfile(ctx, { name: 'User' } as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});
it('recognizes embedded token rejection without replaying permission failures', async () => {
	const refresh = jest.fn(async () => 'fresh');
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'old', _refreshAuth: refresh } as never;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error_code: 200 }))
		.mockResolvedValueOnce(Response.json({ error_code: 109 }, { status: 403 }));
	await expect(
		endpoints.users.updateProfile(ctx, { name: 'sample' }),
	).rejects.toThrow('403 109');
	expect(refresh).toHaveBeenCalledTimes(1);
});
it('passes a single JSON array per list in search, inbox, thread and membership queries', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 403 }));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'sample' } as never;
	for (const request of [
		() =>
			endpoints.search.all(ctx, {
				workspace_id: 1,
				query: 'sample',
				conversation_ids: [2, 3],
				channel_ids: [4, 5],
			}),
		() =>
			endpoints.inbox.list(ctx, {
				workspace_id: 1,
				exclude_thread_ids: [2, 3],
			}),
		() =>
			endpoints.threads.list(ctx, {
				channel_id: 1,
				exclude_thread_ids: [2, 3],
			}),
		() => endpoints.conversations.removeUsers(ctx, { id: 1, user_ids: [2, 3] }),
	])
		await expect(request()).rejects.toMatchObject({ status: 403 });
	expect(spy.mock.calls.map(([u]) => new URL(String(u)).search)).toEqual([
		'?workspace_id=1&query=sample&conversation_ids=%5B2%2C3%5D&channel_ids=%5B4%2C5%5D',
		'?workspace_id=1&exclude_thread_ids=%5B2%2C3%5D',
		'?channel_id=1&exclude_thread_ids=%5B2%2C3%5D',
		'?id=1&user_ids=%5B2%2C3%5D',
	]);
});
