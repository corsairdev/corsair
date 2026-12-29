// AvaTax specifics: HTTP Basic `accountId:licenseKey` on the account's environment, AvaTax's
// path-code escapes, its error bodies, and the answer masks. Sources: the AvaTax REST v2
// swagger, the official JS SDK (avadev/AvaTax-REST-V2-JS-SDK, lib/AvaTaxClient.ts: Basic
// credentials, X-Avalara-Client, `json.error` errors), the "Client Headers" page and the error
// pages under developer.avalara.com/avatax/errors/. Build-only batch: no AvaTax account was used.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	AVALARA_API_BASE,
	AVALARA_SANDBOX_BASE,
	avalaraCredentialOf,
	avalaraErrorReason,
	avalaraTimeoutMs,
	encodeAvalaraPathValue,
} from './client';
import { createAvalaraOperation, getAvalaraInputSchema } from './endpoints';
import { avalaraEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { AvalaraContext } from './index';
import { avalara } from './index';
import { withoutAnyLinkCredentials, withoutLinkCredentials } from './links';
import { AVALARA_UNPARSED_BODY, maskAvalaraAnswer } from './mask';

const KEY = 'A1B2C3D4E5F60718';
const ACCOUNT_ID = '2001234567';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers each call with the next reply ([status, JSON body]). */
function respond(replies: Array<[number, unknown]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
			200,
			{},
		];
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

/** The error a call fails with; a call that succeeds fails the test. */
async function failure(run: Promise<unknown>): Promise<Error> {
	try {
		await run;
	} catch (caught) {
		return caught as Error;
	}
	throw new Error('expected the call to fail');
}

function basic(accountId: string, key: string): string {
	return `Basic ${Buffer.from(`${accountId}:${key}`).toString('base64')}`;
}

function context(
	key: string,
	options: Record<string, string> = {},
	tenantId?: string,
): AvalaraContext {
	return {
		key,
		keys: {},
		options,
		db: {},
		...(tenantId ? { tenantId } : {}),
		$getAccountId: async () => '',
	} as unknown as AvalaraContext;
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function stored(values: Record<string, string | null>) {
	return Object.fromEntries(
		Object.entries(values).map(([name, value]) => [
			`get_${name}`,
			() => Promise.resolve(value),
		]),
	);
}

describe('credentials', () => {
	it('sends the account ID and license key as HTTP Basic, with the client header', async () => {
		respond([[200, { authenticated: true }]]);
		await createAvalaraOperation('utilities.ping')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{},
		);
		expect(sent[0]?.url).toBe(`${AVALARA_API_BASE}/api/v2/utilities/ping`);
		expect(sent[0]?.headers.get('authorization')).toBe(basic(ACCOUNT_ID, KEY));
		expect(sent[0]?.headers.get('x-avalara-client')).toBe(
			'Corsair; 0.1.0; @corsair-dev/avalara; 0.1.0',
		);
	});

	it('uses the sandbox host for a sandbox account', async () => {
		respond([[200, { authenticated: true }]]);
		await createAvalaraOperation('utilities.ping')(
			context(KEY, { accountId: ACCOUNT_ID, environment: 'sandbox' }),
			{},
		);
		expect(sent[0]?.url).toBe(`${AVALARA_SANDBOX_BASE}/api/v2/utilities/ping`);
	});

	it('refuses an environment other than sandbox or production', () => {
		expect(() =>
			avalaraCredentialOf({
				key: KEY,
				options: { accountId: ACCOUNT_ID, environment: 'staging' },
			}),
		).toThrow('Avalara environment must be "sandbox" or "production"');
	});

	it('refuses an account ID that is not numeric', () => {
		expect(() =>
			avalaraCredentialOf({ key: KEY, options: { accountId: 'DEFAULT' } }),
		).toThrow('Avalara account ID must be the numeric AvaTax account ID');
	});

	it('asks for a connection when no account ID is known', () => {
		expect(() => avalaraCredentialOf({ key: KEY, options: {} })).toThrow(
			AuthMissingError,
		);
	});

	it('refuses a stored key whose account ID differs from the option', () => {
		const key = JSON.stringify({ key: KEY, accountId: '2009999999' });
		expect(() =>
			avalaraCredentialOf({ key, options: { accountId: ACCOUNT_ID } }),
		).toThrow('Avalara license key belongs to a different account');
	});

	it('refuses a stored key whose environment differs from the option', () => {
		const key = JSON.stringify({
			key: KEY,
			accountId: ACCOUNT_ID,
			environment: 'sandbox',
		});
		expect(() =>
			avalaraCredentialOf({ key, options: { environment: 'production' } }),
		).toThrow('Avalara license key belongs to a different environment');
	});
});

describe('two tenants (Y23)', () => {
	it('sends each tenant its own account, key and host', async () => {
		const keyBuilder = avalara({ accountId: '2000000001' })
			.keyBuilder as unknown as KeyBuilder;
		const harbor = await keyBuilder(
			{
				tenantId: 'harbor',
				keys: stored({
					api_key: 'B7C9D1E3F5A70819',
					account_id: '2001234567',
					environment: 'sandbox',
				}),
			},
			'endpoint',
		);
		const northwind = await keyBuilder(
			{
				tenantId: 'northwind',
				keys: stored({
					api_key: 'C8D0E2F4A6B80920',
					account_id: '2007654321',
					environment: 'production',
				}),
			},
			'endpoint',
		);
		respond([[200, { authenticated: true }]]);
		const ping = createAvalaraOperation('utilities.ping');
		await ping(context(harbor, { accountId: '2000000001' }, 'harbor'), {});
		await ping(
			context(northwind, { accountId: '2000000001' }, 'northwind'),
			{},
		);
		expect(sent.map((call) => call.url)).toEqual([
			`${AVALARA_SANDBOX_BASE}/api/v2/utilities/ping`,
			`${AVALARA_API_BASE}/api/v2/utilities/ping`,
		]);
		expect(sent.map((call) => call.headers.get('authorization'))).toEqual([
			basic('2001234567', 'B7C9D1E3F5A70819'),
			basic('2007654321', 'C8D0E2F4A6B80920'),
		]);
	});

	it("doesn't lend the default tenant's account ID to another tenant (rule 13)", async () => {
		const keyBuilder = avalara({ accountId: ACCOUNT_ID })
			.keyBuilder as unknown as KeyBuilder;
		// The key builder asks harbor to connect, where core records the request.
		await expect(
			keyBuilder(
				{ tenantId: 'harbor', keys: stored({ api_key: 'B7C9D1E3F5A70819' }) },
				'endpoint',
			),
		).rejects.toThrow(AuthMissingError);
	});

	it('refuses a selected account whose stored key differs from the options key', async () => {
		const keyBuilder = avalara({ key: KEY, accountId: ACCOUNT_ID })
			.keyBuilder as unknown as KeyBuilder;
		await expect(
			keyBuilder(
				{ tenantId: 'default', keys: stored({ api_key: 'B7C9D1E3F5A70819' }) },
				'endpoint',
			),
		).rejects.toThrow('the selected account another');
		await expect(
			keyBuilder(
				{ tenantId: 'default', keys: stored({ api_key: KEY }) },
				'endpoint',
			),
		).resolves.toBe(KEY);
		await expect(
			keyBuilder({ tenantId: 'default', keys: stored({}) }, 'endpoint'),
		).resolves.toBe(KEY);
	});

	it("uses the default tenant's account ID option for a key stored without one", async () => {
		const keyBuilder = avalara({ accountId: ACCOUNT_ID })
			.keyBuilder as unknown as KeyBuilder;
		const key = await keyBuilder(
			{ tenantId: 'default', keys: stored({ api_key: 'B7C9D1E3F5A70819' }) },
			'endpoint',
		);
		expect(
			avalaraCredentialOf({ key, options: { accountId: ACCOUNT_ID } }),
		).toMatchObject({ key: 'B7C9D1E3F5A70819', accountId: ACCOUNT_ID });
	});
});

describe('items.aiSearch filters', () => {
	it("accepts AvaTax's documented string and list filter values", async () => {
		const answer = {
			intent: 'GET',
			filters: {
				createdDate: { value: 'from: 2025-09-12 to: 2025-09-19' },
				itemStatus: { value: ['Complete'] },
				itemCode: { value: { equals: 'CERMUG' } },
			},
		};
		respond([[200, answer]]);
		await expect(
			createAvalaraOperation('items.aiSearch')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{ companyId: 1, query: 'items created last week with status complete' },
			),
		).resolves.toEqual(answer);
	});
});

describe('the Basic credential in errors', () => {
	it('scrubs the encoded credential when a proxy echoes it', async () => {
		const encoded = basic(ACCOUNT_ID, KEY).replace(/^Basic /, '');
		respond([
			[502, { message: `Upstream refused Authorization: Basic ${encoded}` }],
		]);
		const error = await createAvalaraOperation('utilities.ping')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		const { message, body } = error as ApiError;
		expect(`${message} ${JSON.stringify(body)}`).not.toContain(encoded);
	});

	it('scrubs it inside an avalara.com host too (Y117, CodeRabbit client.ts:925)', async () => {
		const encoded = basic(ACCOUNT_ID, KEY).replace(/^Basic /, '');
		respond([
			[
				502,
				{ message: `Upstream could not reach https://${encoded}.avalara.com/` },
			],
		]);
		const error = await createAvalaraOperation('utilities.ping')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		const { message, body } = error as ApiError;
		const text = `${message} ${JSON.stringify(body)}`;
		expect(text).not.toContain(encoded);
		expect(text).toContain('.avalara.com/');
	});
});

describe('path codes', () => {
	it("applies AvaTax's escapes to company and transaction codes", async () => {
		expect(encodeAvalaraPathValue('INV/2026+01?#5 A%')).toBe(
			'INV_-ava2f-_2026_-ava2b-_01_-ava3f-__-ava23-_5%20A_-ava25-_',
		);
		respond([[200, { id: 1, code: 'INV/2026' }]]);
		await createAvalaraOperation('transactions.getByCode')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{ companyCode: 'DEFAULT', transactionCode: 'INV/2026' } as never,
		);
		expect(sent[0]?.url).toBe(
			`${AVALARA_API_BASE}/api/v2/companies/DEFAULT/transactions/INV_-ava2f-_2026`,
		);
	});
});

describe('error reasons (Y10, Y30)', () => {
	it("reads AvaTax's error object, as the SDK does (`json.error`)", async () => {
		// developer.avalara.com/avatax/errors/EntityNotFoundError, inside the `error` key the
		// SDK reads, with the page's -0-/-1-/-2- placeholders filled in.
		respond([
			[
				404,
				{
					error: {
						code: 'EntityNotFoundError',
						message: 'Transaction not found.',
						target: 'Unknown',
						details: [
							{
								code: 'EntityNotFoundError',
								number: 4,
								message: 'Transaction not found.',
								description:
									"The Transaction with code 'INV-1042' was not found.",
								faultCode: 'Client',
								helpLink:
									'http://developer.avalara.com/avatax/errors/EntityNotFoundError',
								severity: 'Error',
							},
						],
					},
				},
			],
		]);
		const error = await failure(
			createAvalaraOperation('transactions.getByCode')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{ companyCode: 'DEFAULT', transactionCode: 'INV-1042' } as never,
			),
		);
		expect(error).toBeInstanceOf(ApiError);
		const message = error.message;
		expect(message).toContain('EntityNotFoundError: Transaction not found.');
		expect(message).toContain('was not found');
		expect(message).not.toContain('INV-1042');
		expect(message).not.toContain(KEY);
		expect(message).not.toContain(ACCOUNT_ID);
	});

	it('reads the top-level shape the error pages print', () => {
		expect(
			avalaraErrorReason({
				code: 'RateLimitExceededError',
				target: 'Unknown',
				details: [
					{
						code: 'RateLimitExceededError',
						number: 1723,
						message:
							'The request has exceeded the maximum number of concurrent transactions.',
					},
				],
			}),
		).toBe(
			'RateLimitExceededError: The request has exceeded the maximum number of concurrent transactions.',
		);
	});

	it('keeps the field at fault and whose fault it is (Y51)', () => {
		// developer.avalara.com/avatax/errors/ValueRequiredError, -0- filled in.
		expect(
			avalaraErrorReason({
				error: {
					code: 'ValueRequiredError',
					message: 'Field Amount is required.',
					target: 'IncorrectData',
					details: [
						{
							code: 'ValueRequiredError',
							number: 5,
							message: 'Field Amount is required.',
							description: 'Please provide a value for Amount.',
							refersTo: 'Lines[0].Amount',
							severity: 'Error',
						},
					],
				},
			}),
		).toBe(
			'ValueRequiredError: Field Amount is required. (target IncorrectData); Please provide a value for Amount.; refers to Lines[0].Amount',
		);
	});

	it('reads problem details with field errors', () => {
		expect(
			avalaraErrorReason({
				type: 'https://tools.ietf.org/html/rfc7231#section-6.5.1',
				title: 'One or more validation errors occurred.',
				status: 400,
				errors: { companyId: ['The value is not valid.'] },
			}),
		).toBe(
			'One or more validation errors occurred.; companyId: The value is not valid.',
		);
	});

	it('reads an OAuth-style error', () => {
		expect(
			avalaraErrorReason({
				error: 'invalid_token',
				error_description: 'The access token expired',
			}),
		).toBe('invalid_token: The access token expired');
	});

	it('keeps the enum values the caller sent in the reason (Y49)', async () => {
		respond([
			[
				400,
				{
					error: {
						code: 'InvalidDocumentTypeToFetch',
						message:
							"Document type 'SalesOrder' cannot be fetched for customer DEFAULT.",
						target: 'IncorrectData',
					},
				},
			],
		]);
		const error = await failure(
			createAvalaraOperation('transactions.getByCodeAndType')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{
					companyCode: 'DEFAULT',
					transactionCode: 'INV-1042',
					documentType: 'SalesOrder',
				} as never,
			),
		);
		const message = error.message;
		expect(message).toContain("Document type 'SalesOrder' cannot be fetched");
		expect(message).not.toContain('DEFAULT');
	});

	it('keeps every word of the reason except the company code it sent (Y79)', async () => {
		// `SalesOrder` is sent and is a word of AvaTax's sentence (an enum value, kept, Y49);
		// only the company code may go.
		respond([
			[
				400,
				{
					error: {
						code: 'InvalidDocumentTypeToFetch',
						message:
							"Document type 'SalesOrder' cannot be fetched for company DEFAULT.",
						target: 'IncorrectData',
					},
				},
			],
		]);
		const error = await failure(
			createAvalaraOperation('transactions.getByCodeAndType')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{
					companyCode: 'DEFAULT',
					transactionCode: 'INV-1042',
					documentType: 'SalesOrder',
				} as never,
			),
		);
		expect(error.message).toBe(
			"Avalara 400: InvalidDocumentTypeToFetch: Document type 'SalesOrder' cannot be fetched for company [REDACTED]. (target IncorrectData)",
		);
	});
});

describe('input errors keep zod reasons (Y47)', () => {
	it('names the expected type', async () => {
		const error = await failure(
			createAvalaraOperation('companies.get')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{ id: 'DEFAULT' } as never,
			),
		);
		expect(error.message).toContain('Invalid input for avalara companies.get');
		expect(error.message).toContain('id: Invalid input: expected number');
		expect(error.message).not.toContain('DEFAULT');
		expect(sent).toHaveLength(0);
	});

	it('names the fields a nested object takes when a key is unknown', async () => {
		const error = await failure(
			createAvalaraOperation('transactions.create')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{
					...{ type: 'SalesOrder', companyCode: 'DEFAULT', date: '2026-12-10' },
					customerCode: 'ABC',
					lines: [{ amount: 15, secretNote: 'Dana Okafor' }],
				} as never,
			),
		);
		expect(error.message).toContain(
			'lines.0: 1 unknown field; this object takes',
		);
		expect(error.message).toContain('amount');
		expect(error.message).not.toContain('secretNote');
		expect(error.message).not.toContain('Dana Okafor');
	});
});

describe('fetch guard (Y43)', () => {
	it('fails closed when a test sends a call it did not queue', async () => {
		const error = await failure(
			createAvalaraOperation('utilities.ping')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{},
			),
		);
		expect(error.message).toContain('unmocked fetch');
	});
});

describe('answer masks (rule 15, Y44, Y50)', () => {
	it('masks taxpayer IDs on every operation', async () => {
		respond([
			[
				200,
				{
					id: 9,
					companyId: 12345,
					customerCode: 'ABC',
					taxpayerIdNumber: '12-3456789',
					vendors: [{ id: 3, taxPayerIdNumber: '98-7654321' }],
				},
			],
		]);
		const customer = await createAvalaraOperation('customers.get')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{ companyId: 12345, customerCode: 'ABC' },
		);
		expect(JSON.stringify(customer)).not.toContain('3456789');
		expect(customer.taxpayerIdNumber).toBe('****6789');
	});

	it('drops CertExpress request links from reads and from the create answer', async () => {
		const invitation = {
			id: 41,
			recipient: 'bob@example.org',
			requestLink: 'https://app.certexpress.com/?a=XYZ&token=abc',
			deliveryMethod: 'Email',
		};
		expect(
			maskAvalaraAnswer('certExpressInvites.get', invitation),
		).not.toHaveProperty('requestLink');
		const created = maskAvalaraAnswer('certExpressInvites.create', [
			{ invitation },
		]) as Array<{ invitation: Record<string, unknown> }>;
		expect(created[0]?.invitation).not.toHaveProperty('requestLink');
		expect(created[0]?.invitation.deliveryMethod).toBe('Email');
	});

	it('strips signing parameters and user info from every link', () => {
		expect(
			withoutLinkCredentials(
				'https://avatax-images.blob.core.windows.net/items/1.png?sv=2024-11-04&se=2026-12-11&sp=r&sig=Zm9v&size=large',
			),
		).toBe(
			'https://avatax-images.blob.core.windows.net/items/1.png?size=large',
		);
		expect(
			withoutLinkCredentials(
				'https://bucket.s3.amazonaws.com/a.pdf?X-Amz-Signature=abc&X-Amz-Credential=def',
			),
		).toBe('https://bucket.s3.amazonaws.com/a.pdf');
		expect(
			withoutLinkCredentials(
				'https://hook:pa55@example.org/avalara?access_key=k1',
			),
		).toBe('https://example.org/avalara');
		expect(withoutLinkCredentials('/api/v2/companies?$top=10&$skip=10')).toBe(
			'/api/v2/companies?$top=10&$skip=10',
		);
		const image = withoutAnyLinkCredentials({
			itemImageId: 'img-1',
			imageUrl: 'https://files.avalara.com/i/1.png?token=t0k3n',
		});
		expect(image).toEqual({
			itemImageId: 'img-1',
			imageUrl: 'https://files.avalara.com/i/1.png',
		});
	});

	it('strips link credentials from an operation answer', async () => {
		respond([
			[
				200,
				{
					id: 9001,
					accountId: 2000134479,
					category: 'Filing',
					message: 'A filing calendar needs your review.',
					actionLink:
						'https://files.avalara.com/notice/9001.pdf?sv=2024-11-04&se=2026-12-11&sig=Zm9v',
				},
			],
		]);
		const notification = await createAvalaraOperation('notifications.get')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{ id: 9001 },
		);
		expect(notification.actionLink).toBe(
			'https://files.avalara.com/notice/9001.pdf',
		);
	});

	it("keeps an item image's link whole, behind approval (Y54)", async () => {
		const imageUrl =
			'https://avatax-items.blob.core.windows.net/i/1.png?sv=2024-11-04&sig=Zm9v';
		respond([[200, { itemImageId: 'img-1', itemId: 56789, imageUrl }]]);
		const image = await createAvalaraOperation('items.getProductImage')(
			context(KEY, { accountId: ACCOUNT_ID }),
			{ companyId: 12345, itemId: 56789, imageId: 'img-1' },
		);
		expect(image.imageUrl).toBe(imageUrl);
		expect(avalaraEndpointMeta['items.getProductImage'].riskLevel).toBe(
			'destructive',
		);
	});

	it('drops bodies of audited password and license key calls', () => {
		const audit = maskAvalaraAnswer('accounts.audit', {
			value: [
				{
					requestUrl: '/api/v2/accounts/2001234567/users/7/changepassword',
					requestBody: '{"oldPassword":"x","newPassword":"y"}',
					responseBody: '{"error":{}}',
					referenceAuthorization: 'internal',
				},
				{
					requestUrl: '/api/v2/transactions/create',
					requestBody: '{"code":"INV-1042"}',
					responseBody: '{"error":{}}',
				},
			],
		}) as { value: Array<Record<string, unknown>> };
		expect(audit.value[0]).toEqual({
			requestUrl: '/api/v2/accounts/2001234567/users/7/changepassword',
		});
		expect(audit.value[1]?.requestBody).toBe('{"code":"INV-1042"}');
	});

	it('masks the JSON that audited calls carry as strings (Y66)', () => {
		// AuditModel: "The entire response body ... returned as a string regardless of whether
		// it's JSON". A CertExpress invitation answer holds the `requestLink`; a customer body
		// holds the full taxpayer ID.
		const invite = JSON.stringify({
			status: 'Ready',
			invitation: {
				id: 41,
				companyId: 12345,
				recipient: 'ap@paperlessband.org',
				customerCode: 'CUST-1042',
				requestLink: 'https://app.certexpress.com/?s=6a3f9e1c2b7d',
			},
		});
		const customer = JSON.stringify({
			customerCode: 'CUST-1042',
			name: 'Paperless Band',
			taxpayerIdNumber: '12-3456789',
		});
		const audit = maskAvalaraAnswer('accounts.audit', {
			value: [
				{
					requestUrl:
						'/api/v2/companies/12345/customers/CUST-1042/certexpressinvites',
					requestBody: '{"recipient":"ap@paperlessband.org"}',
					responseBody: `[${invite}]`,
				},
				{
					requestUrl: '/api/v2/companies/12345/customers',
					requestBody: `[${customer}]`,
					responseBody: '{"customerCode": "CUST-1042", "taxpayerIdNum',
				},
				{ requestUrl: '/api/v2/utilities/ping', responseBody: 'OK' },
			],
		}) as { value: Array<Record<string, string>> };
		const [inviteRow, customerRow, pingRow] = audit.value;
		expect(JSON.parse(inviteRow?.responseBody ?? '')).toEqual([
			{
				status: 'Ready',
				invitation: {
					id: 41,
					companyId: 12345,
					recipient: 'ap@paperlessband.org',
					customerCode: 'CUST-1042',
				},
			},
		]);
		expect(JSON.parse(customerRow?.requestBody ?? '')).toEqual([
			{
				customerCode: 'CUST-1042',
				name: 'Paperless Band',
				taxpayerIdNumber: '****6789',
			},
		]);
		// Cut short, so it can't be masked: left out rather than returned whole.
		expect(customerRow?.responseBody).toBe(AVALARA_UNPARSED_BODY);
		expect(pingRow?.responseBody).toBe('OK');
	});
});

describe('descriptions an agent acts on (CodeRabbit #3301 docs threads)', () => {
	it("names the inputs, never AvaTax's `$` query names", () => {
		for (const [id, meta] of Object.entries(avalaraEndpointMeta)) {
			const text = String(meta.description ?? '');
			expect([id, /\$(top|skip|filter|orderby|include)\b/i.test(text)]).toEqual(
				[id, false],
			);
		}
		expect(avalaraEndpointMeta['batches.list'].description).toContain('`top`');
	});

	it('names the read-only fields a replace refuses, and the input refuses them', () => {
		const note = String(avalaraEndpointMeta['certificates.update'].description);
		expect(note).toContain('`originalFilename`');
		expect(note).toContain('`verified`');
		const issues = getAvalaraInputSchema('certificates.update').safeParse({
			companyId: 12345,
			id: 1,
			originalFilename: 'resale-certificate-2026.pdf',
			verified: true,
		});
		expect(issues.success).toBe(false);
		expect(JSON.stringify(issues.error?.issues)).toContain('originalFilename');
		const contact = String(avalaraEndpointMeta['contacts.update'].description);
		expect(contact).toContain('`createdDate`');
		expect(contact).not.toContain('`companyId`');
	});
});

describe('risk levels', () => {
	it.each([
		['fundingRequests.getWidget', 'destructive'],
		['transactions.create', 'destructive'],
		['transactions.commit', 'destructive'],
		['transactions.void', 'destructive'],
		['certExpressInvites.create', 'destructive'],
		['companies.delete', 'destructive'],
		['taxContent.getRatesByAddress', 'read'],
		['addresses.resolveMany', 'read'],
	] as const)('%s is %s', (id, risk) => {
		expect(avalaraEndpointMeta[id].riskLevel).toBe(risk);
	});
});

describe('retries (Y61, Y64, Y67)', () => {
	// Only the status and the route matter to the handler.
	const serverError = (method: string, url: string) =>
		new ApiError(
			{ method: method as 'GET', url },
			{
				url: `https://sandbox-rest.avatax.com${url}`,
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: undefined,
			},
			'Service Unavailable',
		);

	it('resends a 5xx only on GETs and on lookups listed as retry-safe', async () => {
		const retries = async (method: string, url: string) =>
			(await errorHandlers.SERVER_ERROR.handler(serverError(method, url)))
				.maxRetries;
		expect(await retries('GET', '/api/v2/companies/{id}')).toBe(2);
		expect(
			await retries(
				'POST',
				'/api/v2/companies/{companyId}/customrules/validate',
			),
		).toBe(2);
		// Rated read, but an outside lookup that may count as usage, or a build: sent once.
		for (const url of [
			'/api/v2/addresses/resolve',
			'/api/v2/companies/{companyId}/vatnumbers/validate',
			'/api/v2/pointofsaledata/build',
			'/api/v2/companies/{companyCode}/variance',
		]) {
			expect([url, await retries('POST', url)]).toEqual([url, 0]);
		}
		expect(await retries('POST', '/api/v2/transactions/create')).toBe(0);
	});

	it('gives up once the retries would wait more than 60 s in all (Y64)', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		try {
			let calls = 0;
			jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
				calls += 1;
				return new Response(
					JSON.stringify({
						error: {
							code: 'RateLimitExceededError',
							message:
								'The request has exceeded the maximum number of concurrent transactions.',
							target: 'Unknown',
						},
					}),
					{
						status: 429,
						headers: {
							'content-type': 'application/json',
							'retry-after': '40',
						},
					},
				);
			});
			const failure = createAvalaraOperation('companies.get')(
				context(KEY, { accountId: ACCOUNT_ID }),
				{ id: 12345 } as never,
			);
			failure.catch(() => undefined);
			await jest.advanceTimersByTimeAsync(40_000);
			await expect(failure).rejects.toThrow('RateLimitExceededError');
			// 40 s waited once; a second 40 s wait would pass 60 s in all.
			expect(calls).toBe(2);
		} finally {
			jest.useRealTimers();
		}
	});
});

describe('timeouts (Y46)', () => {
	it("gives billed calculations and file builds the SDK's 20-minute wait", () => {
		expect(avalaraTimeoutMs('transactions.create')).toBe(1_200_000);
		expect(avalaraTimeoutMs('multiDocument.create')).toBe(1_200_000);
		expect(avalaraTimeoutMs('taxContent.downloadRatesByZipCode')).toBe(
			1_200_000,
		);
		expect(avalaraTimeoutMs('utilities.ping')).toBe(60_000);
		expect(avalaraTimeoutMs('companies.list')).toBe(60_000);
	});
});
