import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { statuspal } from './index';
import { smoke } from './smoke';

// A rejected promise can carry a non-Error value. Require an Error before
// checking its status or whether its message leaked request data.
function captureError(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	data: [
		{
			id: '12345678-1234-4123-8123-123456789012',
			name: 'Demo',
			subdomain: 'demo',
		},
	],
};
const api = createCorsair({ plugins: [statuspal({ key })] }).statuspal.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'statuspal');
			const plugin = statuspal({ key: 'configured' });
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { statuspal: 'statuspal-account' },
				connectLinks: false,
			}).statuspal;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.pages.list({ page: 1, per_page: 10 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.pages.list({ page: 1, per_page: 10 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = createKeyBuilder({ key });
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			build({ ...scope, hasExplicitAccount: false }, 'endpoint'),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [statuspal({ key: secret })] })
			.statuspal.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo, code: 'daily_limit_exceeded' },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.pages
			.list({ page: 1, per_page: 10 })
			.catch(captureError);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.pages.get({ subdomain: '..' })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.pages
		.list({ page: 1, per_page: 10 })
		.catch(captureError);
	expect(String(error)).toContain('API response');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toMatchObject(
		{ status: 302 },
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder({ key });
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('accepts an empty page and rejects an invalid item', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(Response.json({ data: [{}] }));
	await expect(api.notices.list({ subdomain: 'demo' })).resolves.toEqual({
		data: [],
	});
	await expect(api.notices.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
	expect(wire).toHaveBeenCalledTimes(2);
});

describe('rate limits on reads', () => {
	const read = () => api.pages.list({ page: 1, per_page: 10 });
	const throttled = (value?: string) =>
		new Response('too many requests', {
			status: 429,
			headers: value ? { 'Retry-After': value } : {},
		});
	beforeEach(() => {
		jest.useFakeTimers({ now: Date.UTC(2026, 0, 1) });
	});
	afterEach(() => {
		jest.useRealTimers();
	});
	it('honors seconds and an HTTP date before retrying the same GET', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(throttled('17'))
			.mockResolvedValueOnce(
				throttled(new Date(Date.now() + 20000).toUTCString()),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const result = read();
		await jest.advanceTimersByTimeAsync(16999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(3000);
		expect(wire).toHaveBeenCalledTimes(2);
		await jest.advanceTimersByTimeAsync(1);
		await expect(result).resolves.toMatchObject(fixture);
		expect(wire).toHaveBeenCalledTimes(3);
		for (const [url, options] of wire.mock.calls) {
			expect(String(url)).toBe(String(wire.mock.calls[0]![0]));
			expect(options).toMatchObject({ method: 'GET', redirect: 'manual' });
		}
	});
	it('backs off three times and preserves the final rate limit', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled('5'));
		const result = expect(read()).rejects.toMatchObject({
			status: 429,
			retryAfter: 5000,
		});
		await jest.advanceTimersByTimeAsync(6999);
		expect(wire).toHaveBeenCalledTimes(3);
		await jest.advanceTimersByTimeAsync(1);
		await result;
		expect(wire).toHaveBeenCalledTimes(4);
	});
	it('surfaces monthly quotas and long waits immediately', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('Monthly quota exhausted', { status: 429 }),
			)
			.mockResolvedValueOnce(throttled('3600'));
		await expect(read()).rejects.toMatchObject({ status: 429 });
		await expect(read()).rejects.toMatchObject({
			status: 429,
			retryAfter: 3600000,
		});
		expect(wire).toHaveBeenCalledTimes(2);
	});
});

it('preserves weekly and monthly rules in lists and individual schedules', async () => {
	const id = '12345678-1234-4123-8123-123456789012';
	const schedules = [
		{ id, rule: { unit: 'week', every: 2, weekdays: [1, 5] } },
		{ id, rule: { unit: 'month', every: 1, by: 'day', days: [1, 31] } },
		{
			id,
			rule: { unit: 'month', every: 3, by: 'weekday', ordinal: 5, weekday: 7 },
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: schedules }));
	await expect(api.maintenance.list({ subdomain: 'demo' })).resolves.toEqual({
		data: schedules,
	});
	for (const schedule of schedules) {
		wire.mockResolvedValueOnce(Response.json({ data: schedule }));
		await expect(
			api.maintenance.get({ subdomain: 'demo', recurring_maintenance_id: id }),
		).resolves.toEqual({ data: schedule });
	}
});
it.each([
	{ unit: 'week', every: 1, weekdays: [0] },
	{ unit: 'month', every: 1, by: 'day', days: [32] },
	{ unit: 'month', every: 1, by: 'weekday', ordinal: 6, weekday: 1 },
	{ unit: 'week', every: 100, weekdays: [5] },
])('rejects a malformed recurrence rule %#', async (rule) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [{ id: 'series', rule }] }));
	await expect(api.maintenance.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it.each(['oversize', 'interrupted'])(
	'does not replay after an %s throttle diagnostic',
	async (kind) => {
		const key = 'synthetic-secret-value';
		const body =
			kind === 'oversize'
				? 'monthly_quota_exhausted' + key.repeat(2000)
				: new ReadableStream({
						start(c) {
							c.error(new Error(key));
						},
					});
		const response = new Response(body, {
			status: 429,
			headers: { 'Retry-After': '0' },
		});
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response)
			.mockResolvedValueOnce(Response.json(fixture));
		const error = await api.pages
			.list({ page: 1, per_page: 10 })
			.catch(captureError);
		expect(error).toMatchObject({ status: 429, retryAfter: 0 });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(String(error) + JSON.stringify(error)).not.toContain(key);
	},
);
