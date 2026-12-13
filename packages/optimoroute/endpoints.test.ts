import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './auth';
import { optimoroute } from './index';
import { smoke } from './smoke';

// Promise rejection values can be arbitrary. Assert the public error shape
// in each test before relying on its fields.
function rejection(reason: unknown) {
	return reason;
}
const key = 'stored+/?&';
const fixture = {
	success: true,
	date: '2026-01-02',
	live: true,
	routes: { state: 'sent' },
};
const api = createCorsair({ plugins: [optimoroute({ key })] }).optimoroute.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'optimoroute');
			const plugin = optimoroute({ key: 'configured' });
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
				accounts: { optimoroute: 'optimoroute-account' },
				connectLinks: false,
			}).optimoroute;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.dispatch.get({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.dispatch.get({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('key')).toEqual([key]);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = createKeyBuilder(key);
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
	'keeps status and Retry-After without echoing the URL or request details (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [optimoroute({ key: secret })] })
			.optimoroute.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '61' } },
				),
			);
		const error = await api.dispatch.get({}).catch(rejection);
		expect(error).toMatchObject({ status: 429, retryAfter: 61000 });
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
	await expect(api.dispatch.get({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.dispatch.get({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.dispatch.get({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.dispatch.get({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.routes.list({ date: '2026-02-30' })).rejects.toThrow(
		/Invalid/,
	);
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
	const error = await api.dispatch.get({}).catch(rejection);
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
	await expect(api.dispatch.get({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder(key);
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
it('rejects an inverted search window before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.orders.search({ dateRange: { from: '2026-10-02', to: '2026-10-01' } }),
	).rejects.toThrow('Invalid');
	expect(wire).not.toHaveBeenCalled();
});

it('honors a transient rate limit before retrying the read', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '2' } }),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const pending = expect(api.dispatch.get({})).resolves.toEqual(fixture);
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await pending;
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});
it('caps retries of refused requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(api.dispatch.get({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(wire).toHaveBeenCalledTimes(4);
});

it('accepts an empty dispatch with no date', async () => {
	const result = { ...fixture, date: null, live: false };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	expect(await api.dispatch.get({})).toEqual(result);
});
it('retains a live estimate and the requested order data', async () => {
	const scheduleInformation = {
		driverSerial: 'D1',
		scheduledAt: '10:00',
		stopNumber: 3,
		liveEstimate: { arrivalTimeDt: null, startTimeDt: '2026-01-02 10:15:00' },
	};
	const data = {
		id: 'o1',
		notes: 'Example',
		email: 'user@example.org',
		phone: '',
		load1: 0,
		customField2: 'Blue',
		location: { latitude: 37.1, longitude: -79.2, valid: true },
		skills: ['A'],
		vehicleFeatures: [],
	};
	const result = {
		success: true,
		orders: [{ id: 'o1', data, scheduleInformation }],
	};
	const other = {
		success: true,
		orderScheduled: true,
		scheduleInformation: { ...scheduleInformation, liveEstimate: null },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result))
		.mockResolvedValueOnce(Response.json(other));
	expect(
		await api.orders.search({
			orders: [{ id: 'o1' }],
			includeOrderData: true,
			includeScheduleInformation: true,
		}),
	).toEqual(result);
	expect(await api.orders.getSchedule({ id: 'o1' })).toEqual(other);
});
it('preserves id on position events', async () => {
	const result = {
		success: true,
		events: [
			{
				event: 'position',
				id: 'o1',
				unixTimestamp: 123,
				utcTime: '10:15',
				localTime: '11:15',
			},
		],
		tag: 'next',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	expect(await api.events.list({})).toEqual(result);
});

it('retains planned route times and order event positions', async () => {
	const time = {
		unixTimestamp: 1704103200,
		utcTime: '2024-01-01T10:00:00',
		localTime: '2024-01-01T11:00:00',
	};
	const position = {
		timestamp: 1704103200,
		latitude: 0,
		longitude: -1.3,
		distanceToLocation: 2.75,
		accuracy: 0.1,
		speed: 0,
		heading: 45,
	};
	const payload = {
		success: true,
		tag: 'cursor',
		events: [
			{ ...time, event: 'start_time_changed', plannedStartTime: time },
			{ ...time, event: 'order_success', orderNo: '42', position },
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(payload));
	expect(await api.events.list({})).toEqual(payload);
});
