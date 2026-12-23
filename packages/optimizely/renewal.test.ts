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
			Response.json(
				{ code: '403', message: 'Authentication failed' },
				{ status: 403 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ code: 'auth.revoked' }, { status: 401 }),
		);
	await expect(
		endpoints.attributes.create(ctx, {
			body: { key: 'subscriber_status', project_id: 17738411154 },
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
		endpoints.attributes.create(ctx, {
			body: { key: 'subscriber_status', project_id: 17738411154 },
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toMatchObject({ status: 403 });
	await expect(
		endpoints.attributes.create(ctx, {
			body: { key: 'subscriber_status', project_id: 17738411154 },
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
		} as never),
	).rejects.toThrow('Check the outcome');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(2);
});

it('sends repeated project filters and the specified CSV search fields', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'mock' } as never;
	await endpoints.projects.list(ctx, { filter: ['a', 'b'] });
	await endpoints.search.query(ctx, {
		query: 'test',
		project_id: [11, 22],
		project_type: ['fx', 'web'],
		expand: ['project_name', 'experiment_type'],
		status: ['running', 'paused'],
	});
	expect(spy.mock.calls.map(([u]) => new URL(String(u)).search)).toEqual([
		'?filter=a&filter=b',
		'?query=test&project_id=11&project_id=22&project_type=fx%2Cweb&expand=project_name%2Cexperiment_type&status=running%2Cpaused',
	]);
});
