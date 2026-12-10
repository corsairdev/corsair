// Literal requests and responses for the Sage Intacct REST API. Routes and bodies follow the
// API reference (developer.sage.com/intacct/apis/intacct/1/intacct-openapi; the response bodies
// below are Sage's own samples), OAuth 2.0 authorization, HTTP headers and error handling pages.
// No Intacct company was used (build-only batch).
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isSecretKey } from './client';
import { sageintacctEndpointsNested } from './endpoints/catalog';
import type { SageIntacctOperationId } from './endpoints/operation-types';
import type { SageIntacctContext } from './index';
import { sageintacct } from './index';

const API = 'https://api.intacct.com/ia/api/v1';
// Not real credentials: shaped like the values Sage's console shows.
const CLIENT_ID = 'b5974b6c5d6f2f1edb84.app.sage.com';
const CLIENT_SECRET = 'a55a58f1aeaf09116cbe1bf28025c183e778268c';
const USERNAME = 'api_user@demoCompany|Central Region';
const TOKEN =
	'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRJZCI6ImI1OTc0YjZjNWQ2ZjJmMWVkYjg0LmFwcC5zYWdlLmNvbSIsImNueUlkIjoiR2FyZGVyIFN1cHBsaWVzIn0.c2ln';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const reply = replies[call++];
		if (!reply) throw new Error('more calls than the test expected');
		const [status, body, headers] = reply;
		if (body === undefined) return new Response(null, { status, headers });
		if (body instanceof Uint8Array || typeof body === 'string') {
			return new Response(body, { status, headers });
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type': 'application/json; charset=utf-8',
				...headers,
			},
		});
	});
}

beforeEach(() => {
	sent = [];
});

function context(): SageIntacctContext {
	return {
		key: TOKEN,
		tenantId: 'default',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as SageIntacctContext;
}

/** Calls an operation through the plugin's own endpoint tree. */
async function run<Id extends SageIntacctOperationId>(id: Id, input: unknown) {
	const [group, action] = id.split('.') as [string, string];
	// `unknown` because the tree is indexed by a runtime id; each endpoint checks its own input.
	const endpoint = (
		sageintacctEndpointsNested as unknown as Record<
			string,
			Record<string, (ctx: unknown, input: unknown) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!endpoint) throw new Error(`no endpoint ${id}`);
	return endpoint(context(), input);
}

function jsonBody(index = 0): unknown {
	const body = sent[index]?.body;
	return typeof body === 'string' ? JSON.parse(body) : body;
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof sageintacct>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

type Stored = Partial<
	Record<'api_key' | 'client_id' | 'username' | 'webhook_signature', string>
>;

function stored(values: Stored, tenantId: string) {
	const get = (name: keyof Stored) => async () => values[name] ?? null;
	return {
		authType: 'api_key',
		tenantId,
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_username: get('username'),
			get_webhook_signature: get('webhook_signature'),
		},
	};
}

describe('client credentials sign-in', () => {
	it('asks for a token as the web services user, then reuses it', async () => {
		respond([
			[200, { token_type: 'Bearer', access_token: TOKEN, expires_in: 43200 }],
		]);
		const build = keyBuilderOf(sageintacct());
		const ctx = stored(
			{ api_key: CLIENT_SECRET, client_id: CLIENT_ID, username: USERNAME },
			'harbor',
		);
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent[0]?.url).toBe(`${API}/oauth2/token`);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(jsonBody(0)).toEqual({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			username: USERNAME,
		});
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent).toHaveLength(1);
	});

	it("keeps Intacct's code and message when the sign-in is refused (Y75)", async () => {
		respond([
			[
				401,
				{
					'ia::result': {
						'ia::error': {
							code: 'invalidGrant',
							message: `Sender ID for client ${CLIENT_ID} is not authorized for company demoCompany`,
							errorId: 'REST-1101',
						},
					},
				},
			],
		]);
		const error = await keyBuilderOf(sageintacct())(
			stored(
				{ api_key: CLIENT_SECRET, client_id: CLIENT_ID, username: USERNAME },
				'harbor',
			),
			'endpoint',
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as Error).message).toContain(
			'invalidGrant Sender ID for client [client id] is not authorized for company demoCompany REST-1101',
		);
		expect((error as Error).message).not.toContain(CLIENT_ID);
	});

	it("uses a named tenant's stored app and user, never the plugin options (X19)", async () => {
		respond([[200, { access_token: TOKEN, expires_in: 43200 }]]);
		await keyBuilderOf(
			sageintacct({
				clientId: 'options-client',
				clientSecret: 'options-secret',
				username: 'options@company',
				key: 'default-tenant-token',
			}),
		)(
			stored(
				{ api_key: CLIENT_SECRET, client_id: CLIENT_ID, username: USERNAME },
				'northwind',
			),
			'endpoint',
		);
		expect((jsonBody(0) as { client_id: string }).client_id).toBe(CLIENT_ID);
	});

	it('asks the account to connect when a value is missing, and refuses a malformed username', async () => {
		const build = keyBuilderOf(sageintacct());
		await expect(
			build(
				stored({ client_id: CLIENT_ID, username: USERNAME }, 'harbor'),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			build(
				stored(
					{
						api_key: CLIENT_SECRET,
						client_id: CLIENT_ID,
						username: 'api_user',
					},
					'harbor',
				),
				'endpoint',
			),
		).rejects.toThrow('userId@companyId');
		expect(sent).toHaveLength(0);
	});

	it('signs users in with offline_access', () => {
		expect(sageintacct().oauthConfig?.scopes).toEqual(['offline_access']);
	});
});

describe('objects, workflows and services', () => {
	it("creates a bill with Sage's documented body and returns the new reference (201)", async () => {
		respond([
			[
				201,
				{
					'ia::result': {
						key: '26',
						id: '26',
						href: '/objects/accounts-payable/bill/26',
					},
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		const bill = {
			billNumber: 'INV-20261210',
			vendor: { id: 'GK183' },
			createdDate: '2026-12-10',
			dueDate: '2027-01-09',
			lines: [{ glAccount: { id: '6000' }, txnAmount: '1250.00' }],
		};
		await expect(run('accountsPayable.createBill', bill)).resolves.toEqual({
			'ia::result': {
				key: '26',
				id: '26',
				href: '/objects/accounts-payable/bill/26',
			},
			'ia::meta': { totalCount: 1 },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/objects/accounts-payable/bill`);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(jsonBody()).toEqual(bill);
	});

	it('updates a bill by key, deleting a line with ia::operation and leaving out server-set fields', async () => {
		respond([
			[
				200,
				{
					'ia::result': {
						key: '1288',
						id: '1288',
						href: '/objects/accounts-payable/bill/1288',
					},
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		await run('accountsPayable.updateBill', {
			key: '1288',
			href: '/objects/accounts-payable/bill/1288',
			description: 'Corrected',
			lines: [{ key: '7', 'ia::operation': 'delete' }],
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/objects/accounts-payable/bill/1288`);
		expect(jsonBody()).toEqual({
			description: 'Corrected',
			lines: [{ key: '7', 'ia::operation': 'delete' }],
		});
	});

	it('sends a named document type in the path', async () => {
		respond([[200, { 'ia::result': [], 'ia::meta': { totalCount: 0 } }]]);
		await run('orderEntry.listNamedDocuments', { documentName: 'Sales Order' });
		expect(sent[0]?.url).toBe(
			`${API}/objects/order-entry/document::Sales%20Order`,
		);
	});

	it('approves a payment through its workflow', async () => {
		respond([
			[200, { 'ia::result': { key: '41' }, 'ia::meta': { totalCount: 1 } }],
		]);
		await run('accountsPayable.approvePayment', {
			key: '41',
			notes: 'OK to pay',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/workflows/accounts-payable/payment/approve`,
		);
	});

	it('queries with the query service', async () => {
		const query = {
			object: 'accounts-payable/vendor',
			fields: ['id', 'name', 'status'],
			filters: [{ $eq: { status: 'active' } }],
			orderBy: [{ id: 'asc' }],
			start: 101,
			size: 100,
		};
		respond([
			[
				200,
				{
					'ia::result': [
						{ id: 'GK183', name: 'Gardener Supplies', status: 'active' },
					],
					'ia::meta': { totalCount: 1, start: 101, pageSize: 100 },
				},
			],
		]);
		await run('core.query', query);
		expect(sent[0]?.url).toBe(`${API}/services/core/query`);
		expect(jsonBody()).toEqual(query);
	});

	it("returns a report's reference and when to poll for it (202, Retry-After as an HTTP date, Y72)", async () => {
		const when = new Date(Date.now() + 45_000).toUTCString();
		respond([
			[
				202,
				{
					'ia::result': {
						reportId: '120',
						status: 'submitted',
						outputType: 'html',
						outputLocation: 'intacct',
						href: '/services/reports/status?reportId=120&outputType=html&outputLocation=intacct',
					},
					'ia::meta': { totalCount: 1, totalSuccess: 1, totalError: 0 },
				},
				{ 'retry-after': when },
			],
		]);
		const report = (await run('reports.generalLedgerTrialBalance', {
			reportName: 'GL Trial Balance Report - March 2026 (Accrual)',
			outputType: 'html',
			outputLocation: 'intacct',
			parameters: {
				timePeriod: {
					periodToDate: {
						reportingPeriod: { id: 'March 2026' },
						asOfDate: '2026-03-31',
					},
				},
			},
		})) as { 'ia::result': { reportId: string }; retryAfterSeconds?: number };
		expect(report['ia::result'].reportId).toBe('120');
		expect(report.retryAfterSeconds).toBeGreaterThanOrEqual(43);
		expect(report.retryAfterSeconds).toBeLessThanOrEqual(46);
	});

	it('reports a write that landed with an unexpected answer as done (Y90), and fails a read', async () => {
		respond([
			[200, '<html><body>OK</body></html>', { 'content-type': 'text/html' }],
		]);
		await expect(
			run('accountsPayable.deleteBill', { key: '26' }),
		).resolves.toEqual({
			success: true,
			status: 200,
			note: 'Intacct accountsPayable.deleteBill answered with a body; the route is documented without one',
			body: '<html><body>OK</body></html>',
		});
		respond([
			[
				200,
				'<html><body>Sign in</body></html>',
				{ 'content-type': 'text/html' },
			],
		]);
		await expect(run('accountsPayable.getBill', { key: '26' })).rejects.toThrow(
			'accountsPayable.getBill',
		);
	});
});

describe('identifiers and credentials in answers (Y84, Y100)', () => {
	it("leaves a vendor's tax id and ACH bank details out of a get, keeping its GL account numbers", async () => {
		respond([
			[
				200,
				{
					'ia::result': {
						key: '45',
						id: 'GK183',
						name: 'Gardener Supplies',
						taxId: '12-3456789',
						ach: {
							isACHEnabled: true,
							routingNumber: '021000021',
							accountNumber: '000123456789',
							accountType: 'checkingAccount',
						},
						contacts: {
							default: { id: 'Gardener', tax: { taxId: '98-7654321' } },
						},
					},
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		const vendor = (await run('accountsPayable.getVendor', { key: '45' })) as {
			'ia::result': Record<string, unknown>;
		};
		expect(vendor['ia::result']).toEqual({
			key: '45',
			id: 'GK183',
			name: 'Gardener Supplies',
			ach: { isACHEnabled: true, accountType: 'checkingAccount' },
			contacts: { default: { id: 'Gardener', tax: {} } },
		});
	});

	it("leaves an employee's SSN out of query results, whatever fields were asked for", async () => {
		respond([
			[
				200,
				{
					'ia::result': [
						{
							id: 'E100',
							name: 'Alex Kim',
							SSN: '123456789',
							'contact.taxId': '55-0000000',
						},
					],
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		const rows = (await run('core.query', {
			object: 'company-config/employee',
			fields: ['id', 'name', 'SSN', 'contact.taxId'],
		})) as { 'ia::result': unknown[] };
		expect(rows['ia::result']).toEqual([{ id: 'E100', name: 'Alex Kim' }]);
	});

	it('leaves bank and card numbers out of query rows, by path and nested (review 7)', async () => {
		respond([
			[
				200,
				{
					'ia::result': [
						{
							id: 'V-0045',
							name: 'Gardener Supplies',
							'ach.accountNumber': '000123456789',
							'ach.accountType': 'checking',
							'bankAccountDetails.accountNumber': '987654321',
							'accountDetails.number': '4111111111111111',
							accountCardName: 'Corporate Visa',
							'glAccount.accountNumber': '6000',
							documentNumber: 'INV-1042',
						},
					],
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		const rows = (await run('core.query', {
			object: 'accounts-payable/vendor',
			fields: ['id', 'name'],
		})) as { 'ia::result': unknown[] };
		expect(rows['ia::result']).toEqual([
			{
				id: 'V-0045',
				name: 'Gardener Supplies',
				'ach.accountType': 'checking',
				'glAccount.accountNumber': '6000',
				documentNumber: 'INV-1042',
			},
		]);
		respond([
			[
				200,
				{
					'ia::result': [
						{
							id: 'V-0046',
							ach: {
								accountNumber: '000123456789',
								routingNumber: '021000021',
							},
							bankAccountDetails: {
								accountNumber: '987654321',
								bankName: 'First Bank',
							},
						},
					],
				},
			],
		]);
		const nested = (await run('core.query', {
			object: 'accounts-payable/vendor',
			fields: ['id'],
		})) as { 'ia::result': unknown[] };
		expect(nested['ia::result']).toEqual([
			{ id: 'V-0046', ach: {}, bankAccountDetails: { bankName: 'First Bank' } },
		]);
	});

	it('returns an export as the file Sage answers with (review 7)', async () => {
		respond([
			[200, '%PDF-1.4 vendor list', { 'content-type': 'application/pdf' }],
		]);
		const file = (await run('core.export', {
			fileType: 'pdf',
			query: { object: 'accounts-payable/vendor', fields: ['id', 'name'] },
		})) as { contentType: string; byteLength: number };
		expect(file.contentType).toBe('application/pdf');
		expect(file.byteLength).toBe(20);
	});

	it("masks a cloud storage delivery's password and signed address", async () => {
		respond([
			[
				200,
				{
					'ia::result': {
						key: '3',
						id: 'Reports bucket',
						storageType: 'http',
						httpStorage: {
							addressOrURL:
								'https://intacctdev1.blob.core.windows.net/?sv=2022-11-02&sig=abc',
							userName: 'Admin',
							password: 'P@ssw0rd!',
						},
					},
					'ia::meta': { totalCount: 1 },
				},
			],
		]);
		const storage = (await run('companyConfig.getCloudStorage', {
			key: '3',
		})) as {
			'ia::result': { httpStorage: Record<string, unknown> };
		};
		expect(storage['ia::result'].httpStorage).toEqual({
			addressOrURL: '[REDACTED]',
			userName: 'Admin',
			password: '[REDACTED]',
		});
	});
});

describe('errors', () => {
	it("keeps Intacct's code, message, details and support id", async () => {
		respond([
			[
				422,
				{
					'ia::result': {
						'ia::error': {
							code: 'operationFailed',
							message: 'Operation create object HQemployee failed',
							supportId: 'sojLj%7EX2vg0DE3Vop0PJU6UeQVxQAAAEw',
							details: [
								{
									code: 'BL01001973',
									message: 'Employee E100 already exists',
									errorId: 'BL01001973',
								},
							],
						},
					},
					'ia::meta': { totalCount: 1, totalSuccess: 0, totalError: 1 },
				},
			],
		]);
		const error = (await run('companyConfig.createEmployee', {
			id: 'E100',
			name: 'Alex Kim',
			startDate: '2026-12-01',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'Intacct 422: operationFailed Operation create object HQemployee failed (BL01001973 Employee E100 already exists; support id sojLj%7EX2vg0DE3Vop0PJU6UeQVxQAAAEw)',
		);
		expect(error.url).toBe(
			`https://api.intacct.com/ia/api/v1/objects/company-config/employee`,
		);
		expect(error.request.body).toBe('[REDACTED]');
	});

	it('keeps every word of the reason except the name it sent, even words the call also sent (Y79)', async () => {
		respond([
			[
				400,
				{
					'ia::error': {
						code: 'invalidRequest',
						message:
							"Vendor 'Gardener Supplies' in US is inactive; Supplies cannot be billed",
						supportId: 'Kxi78%7EZuyXBDEGVHD2UmO1phYXDQAAAAo',
					},
				},
			],
		]);
		const error = (await run('accountsPayable.createVendor', {
			id: 'GS1',
			name: 'Gardener Supplies',
			vendorAccountNumber: 'US',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Intacct 400: invalidRequest Vendor '[REDACTED]' in US is inactive; Supplies cannot be billed (support id Kxi78%7EZuyXBDEGVHD2UmO1phYXDQAAAAo)",
		);
	});

	it("keeps Sage's own address even when the call sent it, and finishes on empty values (Y91, Y97)", async () => {
		respond([
			[
				400,
				{
					'ia::error': {
						code: 'invalidRequest',
						message:
							"Contact 'Pat Lee' email sage.com is reserved; write to support@sage.com",
					},
				},
			],
		]);
		const error = (await run('companyConfig.createContact', {
			id: 'Pat Lee',
			printAs: 'Pat Lee',
			email1: 'sage.com',
			phone1: '',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Intacct 400: invalidRequest Contact '[REDACTED]' email sage.com is reserved; write to support@sage.com",
		);
	});

	it("retries a 429 after Intacct's throttle header, and returns an hourly limit at once (Y64, Y72)", async () => {
		const throttled = {
			'ia::error': {
				code: 'GW-0429',
				message: 'Too many requests',
				details: { requestId: 'AC47C2BE:D9EE_63EBC07F.59' },
			},
		};
		respond([
			[429, throttled, { 'x-ia-throttle-limit-retry-after': '1' }],
			[200, { 'ia::result': [], 'ia::meta': { totalCount: 0 } }],
		]);
		await run('accountsPayable.listVendors', {});
		expect(sent).toHaveLength(2);

		sent = [];
		respond([[429, throttled, { 'x-ia-hour-rate-limit-retry-after': '1800' }]]);
		const started = Date.now();
		const error = (await run('accountsPayable.listVendors', {}).catch(
			(caught: unknown) => caught,
		)) as ApiError;
		expect(Date.now() - started).toBeLessThan(1000);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(1_800_000);
		expect(error.message).toBe(
			'Intacct 429: GW-0429 Too many requests (support id AC47C2BE:D9EE_63EBC07F.59)',
		);
	}, 10_000);

	it('matches secret keys on whole key words only (Y78)', () => {
		for (const key of ['password', 'clientSecret', 'access_token', 'apiKey']) {
			expect([key, isSecretKey(key)]).toEqual([key, true]);
		}
		for (const key of [
			'passwordSettings_type',
			'tokenEndpoint',
			'keyword',
			'pageNumber',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, false]);
		}
	});
});

describe('review 6 rules (Y63, Y101, Y103, Y105, Y106)', () => {
	it('masks a secret-named field, a signed link and an Authorization header in an answer (Y101)', async () => {
		respond([
			[
				200,
				{
					'ia::result': {
						key: '45',
						id: 'V-0045',
						name: 'Gardener Supplies',
						integrationApiKey: 'k3y-7d1c9e2a0b4f',
						portalUrl:
							'https://portal.example.com/v/45?token=Xk29fQpL7mZ0aWv3&lang=en',
						webhookHeaders: {
							Authorization: 'Bearer eyJhbGciOi.e30.c2ln',
							Accept: 'application/json',
						},
					},
				},
			],
		]);
		const vendor = (await run('accountsPayable.getVendor', { key: '45' })) as {
			'ia::result': Record<string, unknown>;
		};
		expect(vendor['ia::result']).toEqual({
			key: '45',
			id: 'V-0045',
			name: 'Gardener Supplies',
			integrationApiKey: '[REDACTED]',
			portalUrl: 'https://portal.example.com/v/45?token=[REDACTED]&lang=en',
			webhookHeaders: {
				Authorization: '[REDACTED]',
				Accept: 'application/json',
			},
		});
	});

	it('reports an empty 2xx as success, on a read and on a write (Y105)', async () => {
		respond([[200, undefined]]);
		await expect(
			run('accountsPayable.getVendor', { key: '45' }),
		).resolves.toEqual({
			success: true,
			status: 200,
		});
		respond([[200, undefined]]);
		await expect(
			run('accountsPayable.updateVendor', {
				key: '45',
				name: 'Gardener Supplies',
			}),
		).resolves.toEqual({ success: true, status: 200 });
	});

	it("checks the spec's date format before anything is sent (Y103)", async () => {
		respond([]);
		await expect(
			run('accountsPayable.createBill', {
				vendor: { id: 'V-0045' },
				createdDate: '12/01/2025',
				dueDate: '2025-12-31',
			}),
		).rejects.toThrow('createdDate: Expected a date (YYYY-MM-DD)');
		expect(sent).toHaveLength(0);
	});

	it('leaves the reason whole when a sent value has no letter or digit (Y106)', async () => {
		const message =
			"Vendor name ' - ' is not valid - id '   ' unknown (tier 2 - 3)";
		respond([
			[
				400,
				{
					'ia::result': {
						'ia::error': {
							code: 'invalidRequest',
							message,
							errorId: 'REST-1028',
						},
					},
				},
			],
		]);
		const error = (await run('accountsPayable.updateVendor', {
			key: '45',
			name: ' - ',
			id: '   ',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			`Intacct 400: invalidRequest ${message} (REST-1028)`,
		);
	});

	it('drops the cached token after a 401, and gives core a refresh that mints a new one (Y63)', async () => {
		const build = keyBuilderOf(sageintacct());
		const ctx: Record<string, unknown> = stored(
			{ api_key: CLIENT_SECRET, client_id: CLIENT_ID, username: USERNAME },
			'harbor',
		);
		respond([
			[
				200,
				{
					token_type: 'Bearer',
					access_token: 'first-token-aaaa',
					expires_in: 43200,
				},
			],
			[
				401,
				{
					'ia::result': {
						'ia::error': {
							code: 'invalidToken',
							message: 'Token is not valid.',
						},
					},
				},
			],
			[
				200,
				{
					token_type: 'Bearer',
					access_token: 'second-token-bbbb',
					expires_in: 43200,
				},
			],
			[
				200,
				{
					token_type: 'Bearer',
					access_token: 'third-token-cccc',
					expires_in: 43200,
				},
			],
		]);
		const first = await build(ctx, 'endpoint');
		expect(first).toBe('first-token-aaaa');
		const endpoint = (
			sageintacctEndpointsNested as unknown as Record<
				string,
				Record<string, (ctx: unknown, input: unknown) => Promise<unknown>>
			>
		).accountsPayable?.getVendor;
		await expect(
			endpoint?.({ ...context(), key: first }, { key: '45' }),
		).rejects.toThrow('Intacct 401');
		await expect(build(ctx, 'endpoint')).resolves.toBe('second-token-bbbb');
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('third-token-cccc');
	});
});
