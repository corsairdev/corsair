import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createModMedOperation, MODMED_OPERATION_IDS } from './endpoints';
import { ModMedManifestSchema } from './endpoints/manifest';
import type { ModMedOperationId } from './endpoints/operation-types';
import type { ModMedContext } from './index';
import { modmed } from './index';
import manifest from './modmed-manifest.json';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import docs from './reference-fixtures.json';

const token = 'mock-modmed-bearer';
const apiKey = 'mock-modmed-api-key';
const ctx = {
	key: JSON.stringify(['sandbox', 'demo-firm', apiKey, token]),
} as ModMedContext;
const sandboxAuth =
	'https://ssoqa01-lb-01.m2qa.com/auth/realms/ema-fhir/protocol/openid-connect/token';
const tokenResponse = (value = token) =>
	Response.json({ access_token: value, expires_in: 900 });

it('matches the validated operation manifest with the vendor’s documented routes', () => {
	expect(ModMedManifestSchema.safeParse(manifest).success).toBe(true);
	expect(docs.map(({ id }) => id).sort()).toEqual(
		[...MODMED_OPERATION_IDS].sort(),
	);
});

it.each(docs)('sends the documented wire request for $id', async (fixture) => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(fixture.body, { status: fixture.status }),
		);
	const call = createModMedOperation(fixture.id as ModMedOperationId) as (
		ctx: ModMedContext,
		args: object,
	) => Promise<unknown>;
	await expect(call(ctx, fixture.args)).resolves.toEqual(fixture.body);
	const [url, init] = send.mock.calls[0] ?? [];
	const parsed = new URL(String(url));
	const headers = new Headers(init?.headers);
	expect(parsed.origin).toBe('https://stage.ema-api.com');
	expect(parsed.pathname).toBe(`/ema-dev/firm/demo-firm/ema${fixture.path}`);
	expect(Object.fromEntries(parsed.searchParams)).toEqual(
		Object.fromEntries(
			Object.entries(fixture.query).map(([name, value]) => [
				name,
				String(value),
			]),
		),
	);
	expect(init?.method).toBe(fixture.method);
	expect(init?.redirect).toBe('error');
	expect(headers.get('authorization')).toBe(`Bearer ${token}`);
	expect(headers.get('x-api-key')).toBe(apiKey);
	expect(headers.get('accept')).toBe('application/fhir+json');
	for (const [name, value] of Object.entries(fixture.header))
		expect(headers.get(name)).toBe(value);
	if ('resource' in fixture.args && fixture.args.resource) {
		expect(headers.get('content-type')).toBe('application/fhir+json');
		expect(JSON.parse(String(init?.body))).toEqual(fixture.args.resource);
	} else expect(init?.body).toBeUndefined();
});

it('preserves page links and the documented Content-flag request header', async () => {
	const next =
		'https://stage.ema-api.com/ema-dev/firm/demo-firm/ema/fhir/v2/Patient?page=2';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				resourceType: 'Bundle',
				total: 1,
				link: [{ relation: 'next', url: next }],
			}),
		)
		.mockResolvedValueOnce(Response.json({ resourceType: 'Bundle', total: 0 }));
	const call = createModMedOperation('patients.search');
	await expect(
		call(ctx, {
			page: 1,
			count: 1,
			contentFlag: 'Pagination_optimization_disabled',
		}),
	).resolves.toMatchObject({ link: [{ relation: 'next', url: next }] });
	await call(ctx, { page: 2, count: 1 });
	expect(
		new Headers(send.mock.calls[0]?.[1]?.headers).get('content-flag'),
	).toBe('Pagination_optimization_disabled');
	expect(
		new URL(String(send.mock.calls[1]?.[0])).searchParams.get('page'),
	).toBe('2');
});

it('does not send an update with conflicting FHIR resource and path identifiers', async () => {
	await expect(
		createModMedOperation('patients.update')(ctx, {
			id: 'fixture-101',
			resource: { resourceType: 'Patient', id: 'fixture-102' },
		}),
	).rejects.toThrow('FHIR resource.id must match');
});

it('keeps the FHIR diagnostic when ordinary and secret-named fields are blank', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				resourceType: 'OperationOutcome',
				issue: [
					{
						code: 'invalid',
						diagnostics:
							'Patient format rejected. Contact synapsys@modmed.com.',
					},
				],
			},
			{ status: 422 },
		),
	);
	await expect(
		createModMedOperation('patients.update')(ctx, {
			id: 'fixture-101',
			resource: { resourceType: 'Patient', description: '', password: '' },
		}),
	).rejects.toThrow('Patient format rejected. Contact synapsys@modmed.com.');
	const echoes: Echo[] = [];
	collectEcho({ password: '', description: '' }, {}, 'resource', echoes);
	expect(echoes).toEqual([]);
	expect(scrubText('Keep this intact.', [{ text: '', exact: false }])).toBe(
		'Keep this intact.',
	);
});

it('removes government identifiers in FHIR codings and disguised extensions', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			resourceType: 'Patient',
			id: 'fixture-101',
			identifier: [
				{ system: 'http://hl7.org/fhir/sid/us-ssn', value: 'gov-fixture' },
				{
					type: { coding: [{ code: 'DL', display: 'Driver licence' }] },
					value: 'licence-fixture',
				},
				{ type: { coding: [{ code: 'MR' }] }, value: 'patient-fixture' },
			],
			extension: [
				{
					url: 'https://example.com/StructureDefinition/passport-number',
					valueString: 'fixture-private',
				},
				{
					url: 'https://example.com/StructureDefinition/other',
					valueString: 'clinical-fixture',
				},
			],
			photo: [{ contentType: 'image/png', data: 'fixture' }],
			attachment: { contentType: 'application/pdf', data: 'fixture' },
		}),
	);
	await expect(
		createModMedOperation('patients.get')(ctx, { id: 'fixture-101' }),
	).resolves.toEqual({
		resourceType: 'Patient',
		id: 'fixture-101',
		identifier: [
			{ type: { coding: [{ code: 'MR' }] }, value: 'patient-fixture' },
		],
		extension: [
			{
				url: 'https://example.com/StructureDefinition/other',
				valueString: 'clinical-fixture',
			},
		],
		attachment: { contentType: 'application/pdf' },
	});
});

it('keeps a successful write result while masking credentials in its unexpected body', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			[
				{
					resourceType: 'Patient',
					x_api_key: apiKey,
					extra: `Bearer ${token}`,
				},
			],
			{ status: 201 },
		),
	);
	await expect(
		createModMedOperation('patients.create')(ctx, {
			resource: { resourceType: 'Patient', name: [{ family: 'Fixture' }] },
		}),
	).resolves.toEqual({
		ok: true,
		status: 201,
		body: [{ resourceType: 'Patient', extra: 'Bearer [REDACTED]' }],
	});
});

it('uses current client credentials, replaces a rejected token, and preserves the API key', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenResponse('mock-initial'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(tokenResponse('mock-reauthorized'))
		.mockResolvedValueOnce(
			Response.json({ resourceType: 'CapabilityStatement' }),
		);
	const api = createCorsair({
		plugins: [
			modmed({
				clientId: 'mock-client',
				clientSecret: 'mock-secret',
				key: apiKey,
				environment: 'training',
				firm: 'firm-1',
			}),
		],
	}).modmed.api;
	await expect(api.metadata.get({})).resolves.toEqual({
		resourceType: 'CapabilityStatement',
	});
	expect(String(send.mock.calls[0]?.[0])).toBe(sandboxAuth);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		grant_type: 'client_credentials',
		client_id: 'mock-client',
		client_secret: 'mock-secret',
	});
	expect(send.mock.calls[3]?.[0]).toBe(
		'https://stage.ema-api.com/ema-training/firm/firm-1/ema/fhir/v2/metadata',
	);
	const headers = new Headers(send.mock.calls[3]?.[1]?.headers);
	expect(headers.get('x-api-key')).toBe(apiKey);
	expect(headers.get('authorization')).toBe('Bearer mock-reauthorized');
});

it('prefers stored credentials, firm and environment and confines options to the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'modmed', 'default');
		const corsair = createCorsair({
			plugins: [
				modmed({
					clientId: 'mock-option',
					clientSecret: 'mock-option-secret',
					key: apiKey,
					environment: 'sandbox',
					firm: 'option-firm',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) =>
				String(url).endsWith('/token')
					? tokenResponse()
					: Response.json({ resourceType: 'CapabilityStatement' }),
			);
		const defaultTenant = corsair.withTenant('default').modmed;
		const other = corsair.withTenant('other').modmed;
		await defaultTenant.api.metadata.get({});
		await expect(other.api.metadata.get({})).rejects.toThrow();
		for (const [tenant, firm, environment] of [
			[defaultTenant, 'saved-default', 'training'],
			[other, 'saved-other', 'production'],
		] as const) {
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_client_id(`mock-${firm}`);
			await tenant.keys.set_client_secret(`mock-${firm}-secret`);
			await tenant.keys.set_api_key(`mock-${firm}-api-key`);
			await tenant.keys.set_environment(environment);
			await tenant.keys.set_firm(firm);
			await tenant.api.metadata.get({});
		}
		expect(send.mock.calls.map(([url]) => String(url))).toEqual([
			sandboxAuth,
			'https://stage.ema-api.com/ema-dev/firm/option-firm/ema/fhir/v2/metadata',
			sandboxAuth,
			'https://stage.ema-api.com/ema-training/firm/saved-default/ema/fhir/v2/metadata',
			'https://sso.ema.md/auth/realms/ema-fhir/protocol/openid-connect/token',
			'https://mmapi.ema-api.com/ema-prod/firm/saved-other/ema/fhir/v2/metadata',
		]);
		expect(new Headers(send.mock.calls[5]?.[1]?.headers).get('x-api-key')).toBe(
			'mock-saved-other-api-key',
		);
	} finally {
		db.cleanup();
	}
});
