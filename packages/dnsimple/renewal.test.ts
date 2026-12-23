import { endpoints } from './endpoints';

const credential = (token: string) => token;
afterEach(() => jest.restoreAllMocks());
it('renews a rejected write once and surfaces the second refusal', async () => {
	const refresh = jest.fn(async () => credential('fresh'));
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ code: 'auth.revoked' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ code: 'auth.revoked' }, { status: 401 }),
		);
	await expect(
		endpoints.domains.create(ctx, {
			account: 1010,
			body: { name: 'example.com' },
		} as never),
	).rejects.toThrow('auth.revoked');
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
it('does not renew on a permission refusal or replay an uncertain write', async () => {
	const refresh = jest.fn(async () => credential('fresh'));
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'private' }, { status: 403 }),
		)
		.mockRejectedValueOnce(new Error('private'));
	await expect(
		endpoints.domains.create(ctx, {
			account: 1010,
			body: { name: 'example.com' },
		} as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.domains.create(ctx, {
			account: 1010,
			body: { name: 'example.com' },
		} as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});
