import { ApiError } from 'corsair/http';
import { createLookerKeyBuilder, invalidateLookerToken } from './auth';
import { createLookerOperation } from './endpoints';
import type { LookerContext } from './index';

const origin = 'https://northwind.looker.com';
const context = {
	key: 'mock-access-token',
	options: { instanceUrl: origin },
	$getAccountId: async () => 'test-account',
} as LookerContext;
const request = jest.spyOn(globalThis, 'fetch');
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
afterEach(() => request.mockReset());
afterAll(() => request.mockRestore());

it('uses the Looker search offset and limit parameters', async () => {
	const folder = { id: '5', name: 'Sales', is_shared_root: false };
	const search = createLookerOperation('folders.search');
	request.mockResolvedValueOnce(json([folder])).mockResolvedValueOnce(json([]));
	expect(await search(context, { name: 'Sales', limit: 1, offset: 0 })).toEqual(
		[folder],
	);
	expect(await search(context, { name: 'Sales', limit: 1, offset: 1 })).toEqual(
		[],
	);
	expect(request).toHaveBeenNthCalledWith(
		1,
		origin + '/api/4.0/folders/search?limit=1&offset=0&name=Sales',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(request).toHaveBeenNthCalledWith(
		2,
		origin + '/api/4.0/folders/search?limit=1&offset=1&name=Sales',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('uses form login, caches the token and pins it to the named tenant instance', async () => {
	request
		.mockResolvedValueOnce(
			json({
				access_token: 'mock-access-token',
				expires_in: 3600,
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(json({ id: '7' }));
	const resolve = createLookerKeyBuilder();
	const stored = {
		get_instance_url: async () => origin,
		get_api_key: async () => 'client-id:client-secret-fixture',
	};
	const key = await resolve(
		'northwind',
		{ instanceUrl: 'https://other.looker.com', key: 'unused:unused' },
		stored,
	);
	expect(await resolve('northwind', {}, stored)).toBe(key);
	expect(request).toHaveBeenCalledWith(
		origin + '/api/4.0/login',
		expect.objectContaining({
			method: 'POST',
			body: new URLSearchParams({
				client_id: 'client-id',
				client_secret: 'client-secret-fixture',
			}),
		}),
	);
	await createLookerOperation('users.me')(
		{ ...context, key, options: { instanceUrl: 'https://other.looker.com' } },
		{},
	);
	expect(request).toHaveBeenNthCalledWith(
		2,
		origin + '/api/4.0/user',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(request.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('token mock-access-token');
});

it('retains the API error reason', async () => {
	request.mockResolvedValueOnce(
		json(
			{
				message: 'Not Found',
				documentation_url:
					'https://docs.cloud.google.com/looker/docs/reference/looker-api/latest',
			},
			404,
		),
	);
	const result = await createLookerOperation('users.me')(context, {}).catch(
		(error: unknown) => error,
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 404,
		message: 'Looker 404: Not Found',
	});
});

it('exchanges a new token when the same client rotates its secret', async () => {
	const options = { instanceUrl: origin, key: 'client-id:before-rotation' };
	const resolve = createLookerKeyBuilder();
	request
		.mockResolvedValueOnce(
			json({ access_token: 'first-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			json({ access_token: 'new-token', expires_in: 3600 }),
		);
	const first = await resolve('default', options);
	options.key = 'client-id:after-rotation';
	const second = await resolve('default', options);
	expect(second).not.toBe(first);
	expect(await resolve('default', options)).toBe(second);
	expect(
		new URLSearchParams(String(request.mock.calls[1]?.[1]?.body)).get(
			'client_secret',
		),
	).toBe('after-rotation');
	expect(request).toHaveBeenCalledTimes(2);
});

it('never returns a rejected token when a secret rotation lands while a call waits', async () => {
	const tokenOf = (key: string) =>
		(JSON.parse(key.slice('looker:'.length)) as { accessToken: string })
			.accessToken;
	const before = { instanceUrl: origin, key: 'client-id:before-rotation' };
	const after = { instanceUrl: origin, key: 'client-id:after-rotation' };
	const resolve = createLookerKeyBuilder();
	request
		.mockResolvedValueOnce(
			json({ access_token: 'old-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			json({ access_token: 'new-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			json({ access_token: 'retry-token', expires_in: 3600 }),
		);
	const rejected = await resolve('default', before);
	// A call that read the old secret starts waiting on the cached login...
	const waiting = resolve('default', before);
	// ...Looker rejects that token, and a call with the rotated secret logs in.
	invalidateLookerToken(before, rejected);
	const rotated = resolve('default', after);
	expect(tokenOf(await waiting)).toBe('retry-token');
	expect(tokenOf(await rotated)).toBe('new-token');
	// The rotated secret keeps its cached token.
	expect(await resolve('default', after)).toBe(await rotated);
	expect(request).toHaveBeenCalledTimes(3);
});

it('renews a rejected token on the next call without replaying a write', async () => {
	const options = {
		instanceUrl: origin,
		key: 'client-id:client-secret-fixture',
	};
	const resolve = createLookerKeyBuilder();
	request
		.mockResolvedValueOnce(
			json({ access_token: 'first-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(json({ message: 'Unauthorized' }, 401))
		.mockResolvedValueOnce(
			json({ access_token: 'second-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(json({ message: 'Unauthorized' }, 401));
	const first = await resolve('default', options);
	const create = createLookerOperation('dashboards.create');
	await expect(
		create({ ...context, options, key: first }, { title: 'Sales Overview' }),
	).rejects.toMatchObject({ status: 401 });
	expect(request).toHaveBeenCalledTimes(2);
	const second = await resolve('default', options);
	expect(second).not.toBe(first);
	await expect(
		create({ ...context, options, key: first }, { title: 'Sales Overview' }),
	).rejects.toMatchObject({ status: 401 });
	expect(await resolve('default', options)).toBe(second);
	expect(request).toHaveBeenCalledTimes(4);
});

it('redacts a title that Looker echoes after trimming it', async () => {
	request.mockResolvedValueOnce(
		json({ message: 'Invalid title: Sales Overview' }, 400),
	);
	await expect(
		createLookerOperation('dashboards.create')(context, {
			title: '  Sales Overview  ',
		}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Looker 400: Invalid title: [REDACTED]',
		body: { message: 'Invalid title: [REDACTED]' },
	});
});

it('posts a dashboard title and its target folder', async () => {
	request.mockResolvedValueOnce(
		json({ id: '24', title: 'Sales Overview', folder_id: '5' }),
	);
	expect(
		await createLookerOperation('dashboards.create')(context, {
			title: 'Sales Overview',
			folder_id: '5',
		}),
	).toMatchObject({ id: '24' });
	expect(request).toHaveBeenCalledWith(
		origin + '/api/4.0/dashboards',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual({
		title: 'Sales Overview',
		folder_id: '5',
	});
});

it('deletes the dashboard using its ID and accepts HTTP 204', async () => {
	request.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createLookerOperation('dashboards.delete')(context, {
			dashboard_id: '24',
		}),
	).toEqual({ success: true });
	expect(request).toHaveBeenCalledWith(
		origin + '/api/4.0/dashboards/24',
		expect.objectContaining({ method: 'DELETE' }),
	);
});
