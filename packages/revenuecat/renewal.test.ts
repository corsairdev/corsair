import { endpoints } from './endpoints/index.js';

const credential = (token: string) => token;
afterEach(() => jest.restoreAllMocks());
it('renews a rejected write once and surfaces the second refusal', async () => {
	const refresh = jest.fn(async () => credential('fresh'));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: credential('stale'), _refreshAuth: refresh } as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ type: 'auth.revoked' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({ type: 'auth.revoked' }, { status: 401 }),
		);
	await expect(
		endpoints.apps.update(ctx, {
			project_id: 'proj1ab2c3d4',
			app_id: 'app1ab2c3d4',
			body: { name: 'New App name' },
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
		endpoints.apps.update(ctx, {
			project_id: 'proj1ab2c3d4',
			app_id: 'app1ab2c3d4',
			body: { name: 'New App name' },
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.apps.update(ctx, {
			project_id: 'proj1ab2c3d4',
			app_id: 'app1ab2c3d4',
			body: { name: 'New App name' },
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});
it('sends comma-separated aggregates and repeated expansion, field and locale filters', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 403 }));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'sample' } as never;
	const project_id = 'proj123';
	for (const request of [
		() =>
			endpoints.charts.getData(ctx, {
				project_id,
				chart_name: 'revenue',
				aggregate: ['average', 'total'],
			}),
		() =>
			endpoints.audiences.get(ctx, {
				project_id,
				audience_id: 'aud123',
				expand: ['stats', 'used_by'],
			}),
		() =>
			endpoints.audiences.getFilterOptions(ctx, {
				project_id,
				fields: ['campaign', 'ad'],
			}),
		() =>
			endpoints.projects.getCustomerCenter(ctx, {
				project_id,
				locales: ['es', 'fr'],
			}),
	])
		await expect(request()).rejects.toMatchObject({ status: 403 });
	expect(spy.mock.calls.map(([u]) => new URL(String(u)).search)).toEqual([
		'?aggregate=average%2Ctotal',
		'?expand=stats&expand=used_by',
		'?fields=campaign&fields=ad',
		'?locales=es&locales=fr',
	]);
});
