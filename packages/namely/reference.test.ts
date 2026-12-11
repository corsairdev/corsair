import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createNamelyOperation, NAMELY_OPERATION_IDS } from './endpoints';
import { NamelyManifestSchema } from './endpoints/manifest';
import type { NamelyOperationId } from './endpoints/operation-types';
import type { NamelyContext } from './index';
import { namely } from './index';
import manifest from './namely-manifest.json';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import contracts from './reference-fixtures.json';

const token = 'mock-namely-access-token';
const ctx = { key: JSON.stringify(['clientname', token]) } as NamelyContext;
const id = 'a4d5783d-a447-4269-8724-b710d0267aa4';
const api = () =>
	createCorsair({ plugins: [namely({ key: token, company: 'clientname' })] })
		.namely.api;

it('validates the manifest and covers each operation once', () => {
	expect(NamelyManifestSchema.safeParse(manifest).success).toBe(true);
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...NAMELY_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the published Swagger request for $id',
	async (contract) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				contract.response === null
					? new Response(null, { status: contract.status })
					: Response.json(contract.response, { status: contract.status }),
			);
		const endpoint = createNamelyOperation(
			contract.id as NamelyOperationId,
		) as (context: NamelyContext, args: object) => Promise<unknown>;
		const output = await endpoint(ctx, contract.args);
		const [url, init] = fetcher.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.origin).toBe('https://clientname.namely.com');
		expect(parsed.pathname).toBe(contract.path);
		expect(Object.fromEntries(parsed.searchParams)).toEqual(contract.query);
		expect(init?.method).toBe(contract.method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			contract.id === 'company.get' ? null : `Bearer ${token}`,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			contract.body,
		);
		expect(output).toEqual(
			contract.response ?? { ok: true, status: contract.status },
		);
	},
);

it('uses Namely profile paging and preserves count metadata', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				profiles: [{ id, user_status: 'active' }],
				meta: { count: 20, total_count: 21 },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				profiles: [{ id, user_status: 'active' }],
				meta: { count: 1, total_count: 21 },
			}),
		);
	expect(
		await api().profiles.list({ page: 1, per_page: 20, userStatus: 'active' }),
	).toMatchObject({
		meta: { count: 20, total_count: 21 },
	});
	expect(
		await api().profiles.list({ page: 2, per_page: 20, userStatus: 'active' }),
	).toMatchObject({
		meta: { count: 1, total_count: 21 },
	});
	expect(
		send.mock.calls.map(([url, init]) => [init?.method, String(url)]),
	).toEqual([
		[
			'GET',
			'https://clientname.namely.com/api/v1/profiles.json?page=1&per_page=20&filter%5Buser_status%5D=active',
		],
		[
			'GET',
			'https://clientname.namely.com/api/v1/profiles.json?page=2&per_page=20&filter%5Buser_status%5D=active',
		],
	]);
});

it('puts the documented job-title object inside the profiles array', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ profiles: [{ id }] }));
	expect(
		await api().profiles.update({ id, profiles: [{ job_title: { id } }] }),
	).toEqual({ profiles: [{ id }] });
	const [url, init] = send.mock.calls[0] ?? [];
	expect(url).toBe(`https://clientname.namely.com/api/v1/profiles/${id}.json`);
	expect(init?.method).toBe('PUT');
	expect(JSON.parse(String(init?.body))).toEqual({
		profiles: [{ job_title: { id } }],
	});
});

it('deletes the folder using its ID and acknowledges an empty 200', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	expect(await api().folders.delete({ id })).toEqual({ ok: true, status: 200 });
	expect(send).toHaveBeenCalledWith(
		`https://clientname.namely.com/api/v1/folders/${id}.json`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('preserves the documented token error without echoing the bearer token', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Invalid access token provided.', detail: token },
				{ status: 401 },
			),
		);
	await expect(api().profiles.getCurrent({})).rejects.toMatchObject({
		status: 401,
		message: 'Namely HTTP 401: Invalid access token provided.: [REDACTED]',
	});
});

it.each(['', ' '])(
	'keeps normal and credential blank values out of error masking (%p)',
	async (blank) => {
		const echoes: Echo[] = [];
		collectEcho(blank, {}, 'api_key', echoes);
		collectEcho(blank, {}, 'first_name', echoes);
		expect(echoes).toEqual([]);
		expect(
			scrubText('Invalid access token provided.', [
				{ text: blank, exact: false },
			]),
		).toBe('Invalid access token provided.');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ errors: { address2: ['Address could not be validated.'] } },
					{ status: 422 },
				),
			);
		await expect(
			api().profiles.update({
				id,
				profiles: [
					{
						home: {
							address1: '195 Broadway',
							address2: blank,
							city: 'New York',
							state_id: 'NY',
							country_id: 'US',
							zip: '10007',
						},
					},
				],
			}),
		).rejects.toThrow('address2: Address could not be validated.');
	},
);

it('filters payroll identifiers and tenant-defined attributes in profile reads', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			profiles: [
				{
					id,
					ssn: '900-00-0000',
					nationalId: 'private-id',
					corporate_card_member: 'synthetic-card',
					custom_employee_record: 'custom-private-value',
				},
			],
		}),
	);
	expect(await api().profiles.get({ id })).toEqual({ profiles: [{ id }] });
});

it('filters credentials from a successful write with an unexpected response shape', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				[
					{
						api_key: token,
						corporateCardMember: 'synthetic-card',
						status: 'updated',
					},
				],
				{ status: 201 },
			),
		);
	expect(
		await api().folders.create({ folders: [{ title: 'Company Resources' }] }),
	).toEqual({
		ok: true,
		status: 201,
		body: [{ status: 'updated' }],
	});
});

it('rejects a nested unknown write field before the transport runs', async () => {
	const invalid = { title: 'Company Resources', visibility: 'public' };
	await expect(api().folders.create({ folders: [invalid] })).rejects.toThrow(
		'folders.0: unrecognized input fields',
	);
});

it('accepts an empty read and returns long Retry-After without retrying', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too Many Requests' },
				{ status: 429, headers: { 'Retry-After': '120' } },
			),
		);
	expect(await api().groups.list({})).toEqual({ ok: true, status: 204 });
	await expect(api().groups.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	expect(send).toHaveBeenCalledTimes(2);
});

it('resolves a stored key and company before default options and isolates named tenants', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'namely', 'default');
		const corsair = createCorsair({
			plugins: [namely({ key: token, company: 'clientname' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const defaultTenant = corsair.withTenant('default').namely;
		const keys = defaultTenant.keys;
		await keys.issue_new_dek();
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ groups: [] }))
			.mockResolvedValueOnce(Response.json({ groups: [] }))
			.mockResolvedValueOnce(Response.json({ groups: [] }))
			.mockResolvedValueOnce(Response.json({ groups: [] }));
		await defaultTenant.api.groups.list({});
		await keys.set_api_key('mock-saved-primary');
		await defaultTenant.api.groups.list({});
		await keys.set_company('stored-company');
		await defaultTenant.api.groups.list({});

		const other = corsair.withTenant('other').namely;
		await other.keys.issue_new_dek();
		await expect(other.api.groups.list({})).rejects.toThrow();
		await other.keys.set_api_key('mock-saved-other');
		await other.keys.set_company('other-company');
		await other.api.groups.list({});

		expect(
			send.mock.calls.map(([url, init]) => [
				new URL(String(url)).hostname,
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			['clientname.namely.com', `Bearer ${token}`],
			['clientname.namely.com', 'Bearer mock-saved-primary'],
			['stored-company.namely.com', 'Bearer mock-saved-primary'],
			['other-company.namely.com', 'Bearer mock-saved-other'],
		]);
	} finally {
		db.cleanup();
	}
});
