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
			Response.json({ code: 'auth.revoked' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ code: 'auth.revoked' }, { status: 401 }),
		);
	await expect(
		endpoints.clubMembers.create(ctx, {
			body: {
				member: {
					email: 'alex@example.com',
					first_name: 'Alex',
					last_name: 'Rider',
					manages_routes: false,
					manages_members: false,
					manages_billing: false,
				},
				send_invite: false,
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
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
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'private' }, { status: 403 }),
		)
		.mockRejectedValueOnce(new Error('private'));
	await expect(
		endpoints.clubMembers.create(ctx, {
			body: {
				member: {
					email: 'alex@example.com',
					first_name: 'Alex',
					last_name: 'Rider',
					manages_routes: false,
					manages_members: false,
					manages_billing: false,
				},
				send_invite: false,
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.clubMembers.create(ctx, {
			body: {
				member: {
					email: 'alex@example.com',
					first_name: 'Alex',
					last_name: 'Rider',
					manages_routes: false,
					manages_members: false,
					manages_billing: false,
				},
				send_invite: false,
			},
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});
it('keeps route tags and sync asset lists comma separated', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 403 }));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'sample' } as never;
	await expect(
		endpoints.routes.list(ctx, { tags: 'gravel,road' }),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.sync.changes(ctx, {
			since: '2025-01-01',
			assets: 'routes,trips',
		}),
	).rejects.toMatchObject({ status: 403 });
	expect(spy.mock.calls.map(([u]) => new URL(String(u)).search)).toEqual([
		'?tags=gravel%2Croad',
		'?since=2025-01-01&assets=routes%2Ctrips',
	]);
});
