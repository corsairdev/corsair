import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import manifest from './certn-manifest.json';
import {
	CERTN_OPERATION_IDS,
	createCertnOperation,
	getCertnOutputSchema,
} from './endpoints';
import { CertnManifestSchema } from './endpoints/manifest';
import type { CertnOperationId } from './endpoints/operation-types';
import type { CertnContext } from './index';
import { certn } from './index';
import { maskOutput, scrubText } from './privacy';
import reference from './reference-fixtures.json';

const token = 'mock-certn-api-token';
const ctx = { key: JSON.stringify(['sandbox-ca', token]) } as CertnContext;
const api = () =>
	createCorsair({ plugins: [certn({ key: token, region: 'sandbox-ca' })] })
		.certn.api;
const fixtureId = '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c';

it('exercises every operation in the validated manifest', () => {
	expect(CertnManifestSchema.safeParse(manifest).success).toBe(true);
	expect(reference.map(({ id }) => id).sort()).toEqual(
		[...CERTN_OPERATION_IDS].sort(),
	);
});

it.each(reference)(
	'calls the documented wire contract for $id',
	async (fixture) => {
		const sample = fixture.success[0];
		if (!sample) throw new Error('Missing documented response');
		const [status, value] = sample;
		if (typeof status !== 'number') throw new Error('Missing response status');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				value === null
					? new Response(null, { status })
					: Response.json(value, { status }),
			);
		const handler = createCertnOperation(fixture.id as CertnOperationId) as (
			ctx: CertnContext,
			args: object,
		) => Promise<unknown>;
		const result = await handler(ctx, fixture.args);
		const [request, init] = send.mock.calls[0] ?? [];
		const url = new URL(String(request));
		const headers = new Headers(init?.headers);
		expect(url.origin).toBe('https://api.sandbox.certn.co');
		expect(url.pathname).toBe(fixture.path);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(fixture.query).map(([key, value]) => [
					key,
					String(value),
				]),
			),
		);
		expect(init?.method).toBe(fixture.method);
		expect(init?.redirect).toBe('error');
		expect(headers.get('authorization')).toBe(`Api-Key ${token}`);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			fixture.body ? 'application/json' : null,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			fixture.body,
		);
		expect(result).toEqual(
			value === null ? { ok: true, status } : maskOutput(value, token),
		);
	},
);

it('parses both documented outcomes of attaching or creating a user', () => {
	const fixture = reference.find(({ id }) => id === 'users.create');
	expect(fixture?.success).toHaveLength(2);
	for (const [, value] of fixture?.success ?? []) {
		expect(getCertnOutputSchema('users.create').safeParse(value).success).toBe(
			true,
		);
	}
});

it('uses repeated list filters and comma-separated invoice filters', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ results: [] }));
	await api().cases.list({
		checkType: ['ADDRESS_VERIFICATION_1', 'ONE_ID_2'],
		overallStatus: ['IN_PROGRESS', 'COMPLETE'],
	});
	await api().invoices.list({ issueDateRange: ['2026-01-01', '2026-03-31'] });
	const cases = new URL(String(send.mock.calls[0]?.[0]));
	expect(cases.searchParams.getAll('check_type')).toEqual([
		'ADDRESS_VERIFICATION_1',
		'ONE_ID_2',
	]);
	expect(cases.searchParams.getAll('overall_status')).toEqual([
		'IN_PROGRESS',
		'COMPLETE',
	]);
	const invoices = new URL(String(send.mock.calls[1]?.[0]));
	expect(invoices.searchParams.getAll('issue_date__range')).toEqual([
		'2026-01-01,2026-03-31',
	]);
});

it('blocks a quickscreen without consent and sends documented claims when present', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: fixtureId }, { status: 201 }));
	const input = {
		email_address: 'applicant@example.com',
		send_invite_email: false,
		check_types_with_arguments: { ADDRESS_VERIFICATION_1: {} },
	};
	await expect(api().cases.order(input)).rejects.toThrow(
		'Quickscreen requires the applicant',
	);
	await expect(
		api().cases.order({ ...input, return_invite_link: true }),
	).rejects.toThrow('Certn invitation orders require send_invite_email');
	expect(send).not.toHaveBeenCalled();
	const claims = {
		is_general_authorization_accepted: true,
		are_consents_and_disclosures_accepted: true,
		name: { given_name: 'Fixture Applicant' },
	};
	await expect(
		api().cases.order({ ...input, input_claims: claims }),
	).resolves.toEqual({ id: fixtureId });
	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual({
		...input,
		input_claims: claims,
	});
	expect(send).toHaveBeenCalledTimes(1);
});

it('redacts a short full name from a user update diagnostic', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					errors: [
						{
							attr: 'full_name',
							code: 'invalid',
							detail: 'Name Li is invalid',
						},
					],
				},
				{ status: 400 },
			),
		);
	await expect(
		api().users.update({ id: fixtureId, full_name: 'Li' }),
	).rejects.toThrow('full_name: invalid: Name [REDACTED] is invalid');
});

it('keeps vendor diagnostics when empty normal and secret claims are supplied', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						attr: 'input_claims',
						code: 'invalid',
						detail: 'Check claims and contact apisupport@certn.co.',
					},
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		api().cases.order({
			email_address: 'applicant@example.com',
			send_invite_email: true,
			check_types_with_arguments: { ADDRESS_VERIFICATION_1: {} },
			input_claims: { passport_number: '' },
			message: '',
		}),
	).rejects.toThrow(
		'input_claims: invalid: Check claims and contact apisupport@certn.co.',
	);
	expect(scrubText('Keep this intact.', [{ text: '', exact: false }])).toBe(
		'Keep this intact.',
	);
});

it('omits raw claim sets and credentials in case data and successful write fallbacks', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				id: fixtureId,
				input_claims: { passport: 'fixture' },
				checks: [
					{ status: 'COMPLETE', output_claims: { passport_number: 'fixture' } },
				],
				extra: '{"bank_account_number":"fixture-bank","status":"ready"}',
			}),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					id: [fixtureId],
					invite_link: 'https://example.com/private',
					content: {
						pdf_url: 'https://example.com/file?signature=mock',
						status: 'ongoing',
					},
				},
				{ status: 201 },
			),
		);
	await expect(api().cases.get({ id: fixtureId })).resolves.toEqual({
		id: fixtureId,
		checks: [{ status: 'COMPLETE' }],
		extra: '{"status":"ready"}',
	});
	await expect(
		api().cases.orderPackage({
			email_address: 'applicant@example.com',
			package: fixtureId,
		}),
	).resolves.toEqual({
		ok: true,
		status: 201,
		body: { id: [fixtureId], content: { status: 'ongoing' } },
	});
});

it('does not retry Certn rate locks or an order with an uncertain outcome', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '3600' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(api().cases.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3600000,
	});
	await expect(
		api().cases.orderPackage({
			email_address: 'applicant@example.com',
			package: fixtureId,
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(send).toHaveBeenCalledTimes(2);
});

it('prefers saved API keys and regions and restricts option fallback to the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'certn', 'default');
		const corsair = createCorsair({
			plugins: [certn({ key: token, region: 'sandbox-ca' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ results: [] }));
		const defaultTenant = corsair.withTenant('default').certn;
		const other = corsair.withTenant('other').certn;
		await defaultTenant.api.cases.list({});
		await expect(other.api.cases.list({})).rejects.toThrow();
		for (const [tenant, key, region] of [
			[defaultTenant, 'mock-default', 'sandbox-uk'],
			[other, 'mock-other', 'au'],
		] as const) {
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_api_key(key);
			await tenant.keys.set_region(region);
			await tenant.api.cases.list({});
		}
		expect(
			send.mock.calls.map(([url, request]) => [
				new URL(String(url)).origin,
				new Headers(request?.headers).get('authorization'),
			]),
		).toEqual([
			['https://api.sandbox.certn.co', `Api-Key ${token}`],
			['https://api-uk.sandbox.certn.co', 'Api-Key mock-default'],
			['https://api.au.certn.co', 'Api-Key mock-other'],
		]);
	} finally {
		db.cleanup();
	}
});
