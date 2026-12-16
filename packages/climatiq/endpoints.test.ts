import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { climatiq } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { latest_release: '39' };
const api = createCorsair({ plugins: [climatiq({ key })] }).climatiq.api;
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
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'climatiq');
			const plugin = climatiq({ key: 'configured' });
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
				accounts: { climatiq: 'climatiq-account' },
				connectLinks: false,
			}).climatiq;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.versions.get({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.versions.get({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = climatiq({ key }).keyBuilder!;
		type Context = Parameters<typeof build>[0];
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(
				build(ctx as unknown as Context, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		await expect(
			build(
				{ ...scope, hasExplicitAccount: false } as unknown as Context,
				'endpoint',
			),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [climatiq({ key: secret })] }).climatiq
			.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.versions.get({}).catch((e: unknown) => e);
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
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				key: '',
				note: '',
				error: 'bad_request',
				error_code: 'invalid_unit_type_supplied',
				message:
					'Unable to find any emission factors compatible with the Unit Type provided.',
			},
			{ status: 400 },
		),
	);
	await expect(api.versions.get({})).rejects.toThrow(
		'invalid_unit_type_supplied',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.versions.get({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.versions.get({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.versions.get({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.factors.search({ data_version: '39', page: 0 }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('pages without losing filters or numeric totals', async () => {
	const client = createCorsair({ plugins: [climatiq({ key: '2' })] });
	const page = { current_page: 1, last_page: 2, total_results: 2, results: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(Response.json({ ...page, current_page: 2 }));
	const filters = { data_version: '39', region: 'US', results_per_page: 1 };
	const first = await client.climatiq.api.factors.search(filters);
	expect(first.total_results).toBe(2);
	const last = await client.climatiq.api.factors.search({
		...filters,
		page: first.current_page + 1,
	});
	expect(last.current_page).toBe(last.last_page);
	expect(
		Object.fromEntries(new URL(String(wire.mock.calls[1]?.[0])).searchParams),
	).toEqual({
		data_version: '39',
		region: 'US',
		results_per_page: '1',
		page: '2',
	});
});
it('never replays an ambiguous estimate', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.emissions.estimate({
			emission_factor: {
				activity_id: 'metals-type_steel_section',
				data_version: '^33',
			},
			parameters: { weight: 100, weight_unit: 'kg' },
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('retries a temporary rate limit once and keeps quota exhaustion terminal', async () => {
	const limited = (error_code: string) =>
		Response.json(
			{ error_code },
			{ status: 429, headers: { 'Retry-After': '1' } },
		);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(limited('temporarily_rate_limited'))
		.mockResolvedValueOnce(Response.json(fixture));
	await expect(api.versions.get({})).resolves.toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	wire.mockResolvedValueOnce(limited('quota_exceeded'));
	await expect(api.versions.get({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 1000,
	});
	expect(wire).toHaveBeenCalledTimes(3);
	wire
		.mockResolvedValueOnce(limited('temporarily_rate_limited'))
		.mockResolvedValueOnce(limited('temporarily_rate_limited'));
	await expect(api.versions.get({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 1000,
	});
	expect(wire).toHaveBeenCalledTimes(5);
});
it('uses MMBTU discovered by units.list for an energy estimate', async () => {
	const units = {
		unit_types: [{ unit_type: 'Energy', units: { energy_unit: ['MMBTU'] } }],
	};
	const result = {
		co2e: 55,
		co2e_unit: 'kg',
		emission_factor: { activity_id: 'gas', name: 'Gas' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(units))
		.mockResolvedValueOnce(Response.json(result));
	const [energy] = (await api.units.list({})).unit_types;
	const unit = energy?.units.energy_unit?.[0];
	if (unit !== 'MMBTU') throw new Error('Missing energy unit');
	const parameters = { energy: 1, energy_unit: unit } as const;
	await expect(
		api.emissions.estimate({
			emission_factor: { activity_id: 'gas', data_version: '^33' },
			parameters,
		}),
	).resolves.toEqual(result);
	expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toMatchObject({
		parameters,
	});
});
