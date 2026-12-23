import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { envoy } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'unit-envoy-key';
const api = (credential = key) =>
	createCorsair({ plugins: [envoy({ key: credential })] }).envoy.api;
const mockFetch = () => jest.mocked(fetch);

it.each(fixtures)('uses the published route for $name', async (row) => {
	const [group, name] = row.name.split('.');
	const bound = api() as unknown as Record<
		string,
		Record<string, (args: unknown) => Promise<unknown>>
	>;
	const call = bound[group!]?.[name!];
	expect(call).toBeDefined();
	mockFetch().mockResolvedValueOnce(
		row.status === 204
			? new Response(null, { status: 204 })
			: Response.json(row.response, { status: row.status }),
	);
	const result = await call!(row.args);
	if (row.status === 204) expect(result).toEqual({ ok: true, status: 204 });
	else expect(result).toEqual(cleanVendorOutput(row.response));
	const [url, request] = mockFetch().mock.lastCall!;
	const sent = new URL(String(url));
	expect(sent.origin).toBe('https://api.envoy.com');
	expect(sent.pathname).toBe(row.path);
	for (const [name, target] of Object.entries(row.query)) {
		expect(sent.searchParams.getAll(name)).toEqual(
			Array.isArray(target) ? target : [target],
		);
	}
	expect([...new Set(sent.searchParams.keys())].sort()).toEqual(
		Object.keys(row.query).sort(),
	);
	expect(request?.method).toBe(row.method);
	expect(request?.redirect).toBe('manual');
	const headers = new Headers(request?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	if ('body' in row.args)
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	else expect(request?.body).toBeUndefined();
});

it('passes a comma-separated employee ID filter and encodes names', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({ data: [], meta: { total: 0 } }),
	);
	await expect(
		api().employees.list({ ids: ['23', '42'], name: 'Jamie Example', page: 2 }),
	).resolves.toEqual({
		data: [],
		meta: { total: 0 },
	});
	expect(String(mockFetch().mock.lastCall?.[0])).toBe(
		'https://api.envoy.com/v1/employees?ids=23%2C42&name=Jamie+Example&page=2',
	);
});

it('rejects invalid reservation fields and blocklist scopes before sending a write', async () => {
	await expect(
		api().reservations.create({
			body: {
				reservation: {
					locationId: null,
					spaceType: null,
					userEmail: null,
					startTime: null,
				},
			},
		} as never),
	).rejects.toThrow('Invalid Envoy input');
	await expect(
		api().blocklists.create({ body: { blocklist: false } } as never),
	).rejects.toThrow('Invalid Envoy input');
	await expect(
		api().blocklists.create({
			body: {
				blocklist: {
					emails: [],
					reason: 'Example',
					allLocations: true,
					locationIds: ['23'],
				},
			},
		}),
	).rejects.toThrow('Invalid Envoy input');
	expect(fetch).not.toHaveBeenCalled();
});

it('redacts a two-character employee name filter from a vendor error', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({ error: 'Employee Al not found' }, { status: 404 }),
	);
	await expect(api().employees.list({ name: 'Al' })).rejects.toThrow(
		'Employee [REDACTED] not found',
	);
});

it('constructs the documented visitor body and marks visitor sign-in for approval', async () => {
	const entry = {
		locationId: '23',
		flowId: '45',
		fullName: 'Jamie Example',
		notifyHost: true,
	};
	mockFetch().mockResolvedValueOnce(Response.json({ data: { id: '7' } }));
	await expect(api().entries.create({ body: { entry } })).resolves.toEqual({
		data: { id: '7' },
	});
	expect(JSON.parse(String(mockFetch().mock.lastCall?.[1]?.body))).toEqual({
		entry,
	});
	expect(envoy().endpointMeta?.['entries.create']?.riskLevel).toBe(
		'destructive',
	);
});

it.each(['23', '+!#'])(
	'masks a digit or punctuation only key in either vendor error format',
	async (credential) => {
		const message = `Key ${credential} rejected`;
		mockFetch()
			.mockResolvedValueOnce(
				Response.json({ meta: { message }, errors: [] }, { status: 401 }),
			)
			.mockResolvedValueOnce(
				Response.json({ error: message }, { status: 401 }),
			);
		await expect(api(credential).employees.list({})).rejects.toThrow(
			'Key [REDACTED] rejected',
		);
		await expect(api(credential).employees.list({})).rejects.toThrow(
			'Key [REDACTED] rejected',
		);
	},
);

it('retains numeric output equal to the key and rejects an empty read', async () => {
	mockFetch()
		.mockResolvedValueOnce(Response.json({ data: [], meta: { total: 23 } }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api('23').employees.list({})).resolves.toEqual({
		data: [],
		meta: { total: 23 },
	});
	await expect(api('23').employees.list({})).rejects.toThrow(
		'empty response for a read',
	);
});

it('preserves a provider error reason with empty normal and secret fields', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({ meta: { message: 'Employee not found' } }, { status: 404 }),
	);
	await expect(api().employees.list({ name: '' })).rejects.toThrow(
		'Employee not found',
	);
	expect(
		errorRedactor([''], { password: '', name: '' })('Employee not found'),
	).toBe('Employee not found');
});

it('scans 80,000 characters without an email separator within budget', () => {
	const long = 'a'.repeat(80_000);
	const before = performance.now();
	expect(errorRedactor([], {})(long)).toBe(long);
	expect(performance.now() - before).toBeLessThan(1_000);
});

it('prefers the stored Client API Key and falls back to the default option', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'envoy', 'default');
		const app = createCorsair({
			plugins: [envoy({ key })],
			database: db,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.envoy.issue_new_dek();
		mockFetch().mockImplementation(async () => Response.json({ data: [] }));
		await app.envoy.api.companies.list({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('X-API-Key'),
		).toBe(key);
		await app.envoy.keys.issue_new_dek();
		await app.envoy.keys.set_api_key('unit-stored-key');
		await app.envoy.api.companies.list({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('X-API-Key'),
		).toBe('unit-stored-key');
	} finally {
		cleanup();
	}
});

it('redacts a complete credential before truncating the vendor error text', async () => {
	const credential = 'unit-redaction-boundary-key-1234567890';
	const message = 'a'.repeat(4_065) + ' ' + credential;
	mockFetch().mockResolvedValueOnce(
		Response.json({ meta: { message } }, { status: 400 }),
	);
	await expect(api(credential).employees.list({})).rejects.toThrow(
		'[REDACTED]',
	);
});
