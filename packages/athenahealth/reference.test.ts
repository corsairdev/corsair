import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import manifest from './athenahealth-manifest.json';
import {
	ATHENAHEALTH_OPERATION_IDS,
	createAthenahealthOperation,
} from './endpoints';
import { AthenahealthManifestSchema } from './endpoints/manifest';
import type { AthenahealthOperationId } from './endpoints/operation-types';
import type { AthenahealthContext } from './index';
import { athenahealth } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import reference from './reference-fixtures.json';

const token = 'mock-athenahealth-token';
const ctx = {
	key: JSON.stringify(['preview', 195900, token]),
	options: { webhookSecret: ' mock-webhook-key ' },
} as AthenahealthContext;
const preview = 'https://api.preview.platform.athenahealth.com';
const tokenResponse = (key = token) =>
	Response.json({ access_token: key, expires_in: 3600 });

it('covers every operation in the validated manifest', () => {
	expect(AthenahealthManifestSchema.safeParse(manifest).success).toBe(true);
	expect(reference.map(({ id }) => id).sort()).toEqual(
		[...ATHENAHEALTH_OPERATION_IDS].sort(),
	);
});

it.each(reference)(
	'calls the documented wire contract for $id',
	async (fixture) => {
		const sample = fixture.success[0];
		if (!sample) throw new Error('Missing public response contract');
		const [status, value] = sample;
		if (typeof status !== 'number') throw new Error('Missing response status');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				value === null
					? new Response(null, { status })
					: Response.json(value, { status }),
			);
		const handler = createAthenahealthOperation(
			fixture.id as AthenahealthOperationId,
		) as (ctx: AthenahealthContext, args: object) => Promise<unknown>;
		const answer = await handler(ctx, fixture.args);
		const [request, init] = fetch.mock.calls[0] ?? [];
		const url = new URL(String(request));
		const headers = new Headers(init?.headers);
		const fhir = fixture.path.startsWith('/fhir/');
		expect(url.origin).toBe(preview);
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
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(headers.get('accept')).toBe(
			fhir ? 'application/fhir+json' : 'application/json',
		);
		if (fixture.body && fhir) {
			expect(headers.get('x-hub-secret')).toBe('mock-webhook-key');
			expect(headers.get('content-type')).toBe('application/fhir+json');
			expect(JSON.parse(String(init?.body))).toEqual(fixture.body);
		} else if (fixture.body) {
			expect(headers.get('content-type')).toBe(
				'application/x-www-form-urlencoded',
			);
			const expected = Object.fromEntries(
				Object.entries(fixture.body).map(([key, value]) => [
					key,
					value && !Array.isArray(value) && typeof value === 'object'
						? JSON.stringify(value)
						: String(value ?? ''),
				]),
			);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(expected);
		} else {
			expect(init?.body).toBeUndefined();
		}
		expect(answer).toEqual(
			value === null ? { ok: true, status } : maskOutput(value, token),
		);
	},
);

it('uses the documented Basic token request, shares it, and rejoins a rejected token once', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenResponse('mock-first'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(tokenResponse('mock-second'))
		.mockResolvedValueOnce(Response.json({ departments: [] }))
		.mockResolvedValueOnce(Response.json({ departments: [] }));
	const api = createCorsair({
		plugins: [
			athenahealth({
				clientId: 'mock-client',
				clientSecret: 'mock-secret',
				environment: 'preview',
				practiceId: 195900,
			}),
		],
	}).athenahealth.api;
	await api.departments.list({});
	await api.departments.list({ offset: 1 });
	expect(send).toHaveBeenCalledTimes(5);
	expect(String(send.mock.calls[0]?.[0])).toBe(`${preview}/oauth2/v1/token`);
	expect(
		new Headers(send.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Basic ${Buffer.from('mock-client:mock-secret').toString('base64')}`);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		grant_type: 'client_credentials',
		scope: 'athena/service/Athenanet.MDP.*',
	});
	expect(
		new Headers(send.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-second');
	expect(String(send.mock.calls[4]?.[0])).toBe(
		`${preview}/v1/195900/departments?offset=1`,
	);
});

it('keeps a configured scope and coalesces concurrent initial exchanges', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url) =>
			String(url).endsWith('/oauth2/v1/token')
				? tokenResponse()
				: Response.json({ departments: [] }),
		);
	const api = createCorsair({
		plugins: [
			athenahealth({
				clientId: 'mock-client',
				clientSecret: 'mock-secret',
				environment: 'preview',
				practiceId: 195900,
				scope: 'athena/service/Athenanet.MDP.* system/Subscription.read',
			}),
		],
	}).athenahealth.api;
	await Promise.all([
		api.departments.list({}),
		api.departments.list({ offset: 1 }),
	]);
	expect(
		send.mock.calls.filter(([url]) => String(url).endsWith('/oauth2/v1/token')),
	).toHaveLength(1);
	expect(
		new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)).get('scope'),
	).toBe('athena/service/Athenanet.MDP.* system/Subscription.read');
});

it('prefers saved credentials and connection settings and never gives them to another tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'athenahealth', 'default');
		const corsair = createCorsair({
			plugins: [
				athenahealth({
					clientId: 'mock-default',
					clientSecret: 'mock-local',
					environment: 'preview',
					practiceId: 195900,
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) =>
				String(url).endsWith('/oauth2/v1/token')
					? tokenResponse()
					: Response.json({ departments: [] }),
			);
		const defaultTenant = corsair.withTenant('default').athenahealth;
		const other = corsair.withTenant('other').athenahealth;
		await defaultTenant.api.departments.list({});
		await expect(other.api.departments.list({})).rejects.toThrow();
		for (const [tenant, id, practice] of [
			[defaultTenant, 'mock-default-saved', '1128700'],
			[other, 'mock-other', '52902'],
		] as const) {
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_client_id(id);
			await tenant.keys.set_client_secret('mock-saved-secret');
			await tenant.keys.set_environment('production');
			await tenant.keys.set_practice_id(practice);
			await tenant.keys.set_scope(
				'athena/service/Athenanet.MDP.* system/Subscription.read',
			);
			await tenant.api.departments.list({});
		}
		expect(send.mock.calls.map(([url]) => String(url))).toEqual([
			`${preview}/oauth2/v1/token`,
			`${preview}/v1/195900/departments`,
			'https://api.platform.athenahealth.com/oauth2/v1/token',
			'https://api.platform.athenahealth.com/v1/1128700/departments',
			'https://api.platform.athenahealth.com/oauth2/v1/token',
			'https://api.platform.athenahealth.com/v1/52902/departments',
		]);
		expect(
			new Headers(send.mock.calls[4]?.[1]?.headers).get('authorization'),
		).toBe(
			`Basic ${Buffer.from('mock-other:mock-saved-secret').toString('base64')}`,
		);
	} finally {
		db.cleanup();
	}
});

it('preserves an error message when both an optional form field and secret-named field are blank', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'Schedule change rejected. Contact support@athenahealth.com.',
			},
			{ status: 400 },
		),
	);
	const call = createAthenahealthOperation('appointments.book');
	await expect(
		call(ctx, { appointmentId: 20, patientid: 21, bookingnote: '' }),
	).rejects.toThrow(
		'Schedule change rejected. Contact support@athenahealth.com.',
	);
	const echoes: Echo[] = [];
	collectEcho({ value: '', password: '' }, {}, 'fixture', echoes);
	expect(echoes).toEqual([]);
	expect(scrubText('Keep this intact.', [{ text: '', exact: false }])).toBe(
		'Keep this intact.',
	);
});

it('masks nested security identifiers and the raw successful fallback', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([
				{
					patientid: '201',
					ssn: 'fixture-ssn',
					nested: {
						guarantorssn: 'fixture-guarantor',
						insurancepolicyholderssn: '000000000',
						insurancepolicyholderlastname: 'Fixture',
					},
				},
			]),
		)
		.mockResolvedValueOnce(
			Response.json([{ password: 'fixture-password', appointmentid: '101' }], {
				status: 201,
			}),
		);
	await expect(
		createAthenahealthOperation('patients.get')(ctx, { patientId: 201 }),
	).resolves.toEqual([
		{ patientid: '201', nested: { insurancepolicyholderlastname: 'Fixture' } },
	]);
	await expect(
		createAthenahealthOperation('appointments.book')(ctx, {
			appointmentId: 101,
			patientid: 201,
		}),
	).resolves.toEqual({
		ok: true,
		status: 201,
		body: [{ appointmentid: '101' }],
	});
});
