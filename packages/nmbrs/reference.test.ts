import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	createNmbrsOperation,
	getNmbrsOutputSchema,
	NMBRS_OPERATION_IDS,
} from './endpoints';
import { NmbrsManifestSchema } from './endpoints/manifest';
import type { NmbrsOperationId } from './endpoints/operation-types';
import type { NmbrsContext } from './index';
import { nmbrs } from './index';
import manifest from './nmbrs-manifest.json';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import contracts from './reference-fixtures.json';

const token = 'mock-nmbrs-access';
const subscription = 'mock-nmbrs-subscription';
const host = 'https://api.nmbrsapp.com';
const employeeId = '5b6a77c7-6abe-4f31-93dc-2692169e3ea4';
const ctx = { key: JSON.stringify([token, subscription]) } as NmbrsContext;
const api = () =>
	createCorsair({
		plugins: [nmbrs({ accessToken: token, subscriptionKey: subscription })],
	}).nmbrs.api;

it('validates the manifest and tests the documented request for each operation', () => {
	expect(NmbrsManifestSchema.safeParse(manifest).success).toBe(true);
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...NMBRS_OPERATION_IDS].sort(),
	);
});

it.each(contracts)('sends the OpenAPI request for $id', async (contract) => {
	const example = contract.responses[0];
	expect(example).toBeDefined();
	if (!example) throw new Error('A contract requires a success response');
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			example.value === null
				? new Response(null, { status: example.status })
				: Response.json(example.value, { status: example.status }),
		);
	const execute = createNmbrsOperation(contract.id as NmbrsOperationId) as (
		context: NmbrsContext,
		args: object,
	) => Promise<unknown>;
	const output = await execute(ctx, contract.args);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	const parsed = new URL(String(url));
	expect(parsed.origin).toBe(host);
	expect(parsed.pathname).toBe(contract.path);
	for (const [field, value] of Object.entries(contract.query)) {
		const observed = parsed.searchParams.getAll(field);
		expect(observed.flatMap((item) => item.split(','))).toEqual(
			(Array.isArray(value) ? value : [value]).map(String),
		);
	}
	expect([...new Set(parsed.searchParams.keys())]).toHaveLength(
		Object.keys(contract.query).length,
	);
	expect(init?.method).toBe(contract.method);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		`Bearer ${token}`,
	);
	expect(new Headers(init?.headers).get('X-Subscription-Key')).toBe(
		subscription,
	);
	if (contract.id === 'documents.upload') {
		expect(init?.body).toBeInstanceOf(FormData);
	} else {
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			contract.body,
		);
	}
	expect(output).toEqual(
		example.value === null
			? { ok: true, status: example.status }
			: maskOutput(example.value, [token, subscription]),
	);
});

it('parses every published 2xx JSON example with the response schema', () => {
	const failed = contracts.flatMap(({ id, responses }) =>
		responses.flatMap(({ value, fromSpec }) => {
			if (!fromSpec) return [];
			const result = getNmbrsOutputSchema(id).safeParse(value);
			return result.success
				? []
				: [{ id, firstIssue: result.error.issues[0]?.path }];
		}),
	);
	expect(failed).toEqual([]);
});

it('requests pages with the documented pageNumber and pageSize parameters', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				pagination: {
					pageNumber: 1,
					pageSize: 20,
					totalPages: 2,
					totalRecords: 21,
				},
				data: [{ companyId: employeeId, name: 'Nmbrs BV', number: '1' }],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				pagination: {
					pageNumber: 2,
					pageSize: 20,
					totalPages: 2,
					totalRecords: 21,
				},
				data: [],
			}),
		);
	expect(
		await api().companies.list({ pageNumber: 1, pageSize: 20 }),
	).toMatchObject({
		pagination: { totalPages: 2, totalRecords: 21 },
	});
	await api().companies.list({ pageNumber: 2, pageSize: 20 });
	expect(send.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		[`${host}/api/companies?pageNumber=1&pageSize=20`, 'GET'],
		[`${host}/api/companies?pageNumber=2&pageSize=20`, 'GET'],
	]);
});

it('uploads a document with the advertised multipart file and metadata fields', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ documentId: employeeId }, { status: 201 }),
		);
	await api().documents.upload({
		employeeId,
		file: {
			base64: 'T2ZmZXIgbGV0dGVy',
			filename: 'offer.txt',
			contentType: 'text/plain',
		},
		fileName: 'offer',
		fileExtension: 'txt',
		isVisibleForEmployee: false,
	});
	const [url, init] = send.mock.calls[0] ?? [];
	expect(url).toBe(`${host}/api/employees/${employeeId}/documents`);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const form = init?.body as FormData;
	expect(form.get('fileName')).toBe('offer');
	expect(form.get('fileExtension')).toBe('txt');
	expect(form.get('isVisibleForEmployee')).toBe('false');
	const file = form.get('file') as File;
	expect(file.name).toBe('offer.txt');
	expect(await file.text()).toBe('Offer letter');
});

it('deletes an employee contract by its path ID and handles a bodyless 204', async () => {
	const contractId = 'a405f980-1c4c-42c1-8ddb-2d90c58da0b1';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api().contracts.delete({ employeeId, contractId })).toEqual({
		ok: true,
		status: 204,
	});
	expect(send).toHaveBeenCalledWith(
		`${host}/api/employees/${employeeId}/contracts/${contractId}`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('keeps the documented quota code, detail and docs URL without retrying', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				type: 'throttlingError',
				httpStatus: 429,
				code: 42909,
				title: 'Quota_Exceeded',
				detail: 'Out of call volume quota.',
				docUrl: 'https://developer.nmbrs.com/api/docs/errors',
			},
			{ status: 429 },
		),
	);
	await expect(api().companies.list({})).rejects.toMatchObject({
		status: 429,
		message:
			'Nmbrs HTTP 429: Quota_Exceeded | (42909) | Out of call volume quota. | https://developer.nmbrs.com/api/docs/errors',
	});
	expect(send).toHaveBeenCalledTimes(1);
});

it.each(['', ' '])(
	'omits empty and blank credential or ordinary echo entries (%p)',
	(text) => {
		const values: Echo[] = [];
		collectEcho(text, {}, 'subscriptionKey', values);
		collectEcho(text, {}, 'comment', values);
		expect(values).toEqual([]);
		expect(
			scrubText('The parameter is invalid.', [{ text, exact: false }]),
		).toBe('The parameter is invalid.');
	},
);

it('masks bank numbers while retaining bank record IDs and names', async () => {
	const companyId = employeeId;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [
				{
					employeeId,
					bankAccounts: [
						{
							bankAccountId: employeeId,
							number: '1234567',
							IBAN: 'NL98INGB0003856625',
							name: 'Payroll account',
						},
					],
				},
			],
		}),
	);
	expect(await api().bankAccounts.listEmployees({ companyId })).toEqual({
		data: [
			{
				employeeId,
				bankAccounts: [{ bankAccountId: employeeId, name: 'Payroll account' }],
			},
		],
	});
});

it('chooses saved OAuth and subscription values over the default options', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nmbrs');
		const corsair = createCorsair({
			plugins: [nmbrs({ accessToken: token, subscriptionKey: subscription })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const current = corsair.withTenant('default').nmbrs;
		await current.keys.issue_new_dek();
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await current.api.companies.list({});
		await current.keys.set_access_token('stored-bearer');
		await current.api.companies.list({});
		await current.keys.set_subscription_key('stored-subscription');
		await current.api.companies.list({});
		const other = corsair.withTenant('isolated').nmbrs;
		await other.keys.issue_new_dek();
		await expect(other.api.companies.list({})).rejects.toThrow(
			'subscription key',
		);
		expect(
			send.mock.calls.map(([, init]) => {
				const headers = new Headers(init?.headers);
				return [
					headers.get('Authorization'),
					headers.get('X-Subscription-Key'),
				];
			}),
		).toEqual([
			[`Bearer ${token}`, subscription],
			['Bearer stored-bearer', subscription],
			['Bearer stored-bearer', 'stored-subscription'],
		]);
	} finally {
		db.cleanup();
	}
});

it('refreshes a named account after a 401 and reuses its subscription key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nmbrs', 'payroll');
		const corsair = createCorsair({
			plugins: [nmbrs({ accessToken: token, subscriptionKey: subscription })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const app = corsair.keys.nmbrs;
		await app.issue_new_dek();
		await app.set_client_id('mock-nmbrs-client');
		await app.set_client_secret('mock-nmbrs-client-secret');
		const payroll = corsair.withTenant('payroll').nmbrs;
		await payroll.keys.issue_new_dek();
		await payroll.keys.set_access_token('mock-prior-access');
		await payroll.keys.set_refresh_token('mock-prior-refresh');
		await payroll.keys.set_expires_at(
			String(Math.floor(Date.now() / 1_000) + 3_600),
		);
		await payroll.keys.set_subscription_key('mock-payroll-subscription');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{
						type: 'authenticationError',
						httpStatus: 401,
						code: 40102,
						title: 'Invalid_Token',
						detail: 'Invalid token',
					},
					{ status: 401 },
				),
			)
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-fresh-access',
					refresh_token: 'mock-fresh-refresh',
					expires_in: 3600,
					token_type: 'Bearer',
				}),
			)
			.mockResolvedValueOnce(Response.json({ data: [] }));
		expect(await payroll.api.companies.list({})).toEqual({ data: [] });
		expect(send.mock.calls.map(([url]) => String(url))).toEqual([
			'https://api.nmbrsapp.com/api/companies',
			'https://identityservice.nmbrs.com/connect/token',
			'https://api.nmbrsapp.com/api/companies',
		]);
		const refresh = new URLSearchParams(String(send.mock.calls[1]?.[1]?.body));
		expect(Object.fromEntries(refresh)).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'mock-prior-refresh',
			client_id: 'mock-nmbrs-client',
			client_secret: 'mock-nmbrs-client-secret',
		});
		const replay = new Headers(send.mock.calls[2]?.[1]?.headers);
		expect(replay.get('Authorization')).toBe('Bearer mock-fresh-access');
		expect(replay.get('X-Subscription-Key')).toBe('mock-payroll-subscription');
	} finally {
		db.cleanup();
	}
});
