// Review-2 rules (BATCH-Y Y29-Y42) on Gusto's own routes. Bodies are Gusto's documented examples
// (the spec's x-examples, copied to __fixtures__/spec-response-examples.json by the generator) and
// the App Integrations guides: pagination, oauth2 (refreshing tokens), error-categories.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gustoErrorMessage } from './client';
import { createGustoOperation } from './endpoints';
import { gustoEndpointMeta } from './endpoints/catalog';
import { gustoOperationFor } from './endpoints/openapi-schema';
import type { GustoContext } from './index';
import { gusto } from './index';

const KEY = 'gusto-test-token-5c1e9a';
const COMPANY = '42b5333b-ee39-493a-bf7e-f41f2bd67848';
const EMPLOYEE = '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
const PAYROLL = '4428f108-e46e-4ab6-ba20-03cea031cfc0';
const VERSION = '56d00c178bc7393b2a206ed6a86afcb4';

// `unknown` because each documented example is the vendor's own JSON.
type Example = { status: number; body: unknown };
const examples = JSON.parse(
	readFileSync(
		join(__dirname, '__fixtures__', 'spec-response-examples.json'),
		'utf8',
	),
) as Record<string, Example[]>;

// `unknown` because a documented example's shape differs per operation.
function documented(id: string, index = 0): unknown {
	const example = examples[id]?.[index];
	if (!example) throw new Error(`no documented example ${id}[${index}]`);
	return structuredClone(example.body);
}

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	extra: { tenantId?: string; options?: object } = {},
): GustoContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
		...extra,
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GustoContext;
}

// `unknown` because each reply is its own documented JSON body.
function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: String(request?.url ?? input),
				method: String(init?.method ?? request?.method ?? 'GET'),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			const [status, body, headers = {}] = replies[
				Math.min(call++, replies.length - 1)
			] ?? [204, undefined];
			return body === undefined
				? new Response(null, { status, headers })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json', ...headers },
					});
		});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('strict inputs (Y36)', () => {
	it('refuses a key employees.update does not take, before any request', async () => {
		const fetchMock = respond([200, {}]);
		await expect(
			createGustoOperation('employees.update')(context(), {
				employee_id: EMPLOYEE,
				version: VERSION,
				first_name: 'Weezy',
				// @ts-expect-error employees.update takes no self_onboarding
				self_onboarding: true,
			}),
		).rejects.toThrow('Invalid input for gusto employees.update');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an unknown key inside a payrolls.update employee compensation', async () => {
		const fetchMock = respond([200, {}]);
		await expect(
			createGustoOperation('payrolls.update')(context(), {
				company_id: COMPANY,
				payroll_id: PAYROLL,
				employee_compensations: [
					{
						employee_uuid: EMPLOYEE,
						version: VERSION,
						// @ts-expect-error a compensation takes no bonus_note
						bonus_note: 'Q4',
					},
				],
			}),
		).rejects.toThrow('Invalid input for gusto payrolls.update');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends exactly the fields it was given when every key is known', async () => {
		respond([200, documented('employees.update')]);
		await createGustoOperation('employees.update')(context(), {
			employee_id: EMPLOYEE,
			version: VERSION,
			first_name: 'Weezy',
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(`https://api.gusto.com/v1/employees/${EMPLOYEE}`);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			version: VERSION,
			first_name: 'Weezy',
		});
	});
});

describe('"" in answers (Y35)', () => {
	it('reads "" as null where a garnishment field is no text (documented example)', async () => {
		respond([200, documented('garnishments.get')]);
		const garnishment = await createGustoOperation('garnishments.get')(
			context(),
			{ garnishment_id: '4c7841a2-1363-497e-bc0f-664703c7484f' },
		);
		// child_support is an object, sent as "" when there is none.
		expect(garnishment.child_support).toBeNull();
		// Text fields keep "".
		expect(garnishment.annual_maximum).toBe('');
		expect(garnishment.times).toBe(5);
	});

	it('reads partner_owned_disbursement "" as null on a payroll (documented example)', async () => {
		respond([200, documented('payrolls.get')]);
		const payroll = await createGustoOperation('payrolls.get')(context(), {
			company_id: COMPANY,
			payroll_id: PAYROLL,
		});
		expect(payroll.data.partner_owned_disbursement).toBeNull();
	});
});

describe('paging headers (Y39)', () => {
	it('returns the X-Page, X-Per-Page, X-Total-Count and X-Total-Pages headers with the page', async () => {
		respond([
			200,
			documented('employees.list'),
			{
				'X-Page': '2',
				'X-Per-Page': '5',
				'X-Total-Count': '6',
				'X-Total-Pages': '2',
			},
		]);
		const page = await createGustoOperation('employees.list')(context(), {
			company_id: COMPANY,
			page: 2,
			per: 5,
		});
		expect(sent[0]?.url).toBe(
			`https://api.gusto.com/v1/companies/${COMPANY}/employees?page=2&per=5`,
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('x-gusto-api-version')).toBe('2026-12-01');
		expect(page).toMatchObject({
			page: 2,
			per_page: 5,
			total_count: 6,
			total_pages: 2,
		});
		expect(Array.isArray(page.data)).toBe(true);
	});

	it('gives null totals when Gusto sends no paging headers', async () => {
		respond([200, documented('locations.list')]);
		const page = await createGustoOperation('locations.list')(context(), {
			company_id: COMPANY,
		});
		expect(page).toMatchObject({
			page: null,
			per_page: null,
			total_count: null,
			total_pages: null,
		});
	});

	it('pages payrolls.prepare (PUT) with its JSON body', async () => {
		respond([
			200,
			documented('payrolls.prepare'),
			{ 'X-Page': '1', 'X-Total-Pages': '1' },
		]);
		const prepared = await createGustoOperation('payrolls.prepare')(context(), {
			company_id: COMPANY,
			payroll_id: PAYROLL,
			employee_uuids: [EMPLOYEE],
			page: 1,
			per: 25,
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(
			`https://api.gusto.com/v1/companies/${COMPANY}/payrolls/${PAYROLL}/prepare?page=1&per=25`,
		);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			employee_uuids: [EMPLOYEE],
		});
		expect(prepared.total_pages).toBe(1);
	});

	it("retries a 429 on a paged route and keeps Gusto's reason on a failure", async () => {
		respond(
			[
				429,
				{
					errors: [
						{
							error_key: 'base',
							category: 'rate_limit_exceeded',
							message:
								'Rate limit exceeded. Please wait a bit before trying again.',
						},
					],
				},
				{ 'Retry-After': '0' },
			],
			[
				404,
				{
					errors: [
						{
							error_key: 'company_uuid',
							category: 'not_found',
							message: 'Not Found',
						},
					],
				},
			],
		);
		await expect(
			createGustoOperation('employees.list')(context(), {
				company_id: COMPANY,
			}),
		).rejects.toThrow('Gusto 404: company_uuid: Not Found (not_found)');
		expect(sent).toHaveLength(2);
	});
});

describe('one environment for every tenant (Y37, Y41)', () => {
	it("signs in, calls, refreshes and links a named tenant on the option's environment", async () => {
		const plugin = gusto({ environment: 'demo' });
		expect(plugin.oauthConfig?.authUrl).toBe(
			'https://api.gusto-demo.com/oauth/authorize',
		);
		expect(plugin.oauthConfig?.tokenUrl).toBe(
			'https://api.gusto-demo.com/oauth/token',
		);

		respond([200, documented('tokenInfo.get')]);
		await createGustoOperation('tokenInfo.get')(
			context({ tenantId: 'acme', options: { environment: 'demo' } }),
			{},
		);
		expect(sent[0]?.url).toBe('https://api.gusto-demo.com/v1/token_info');

		// The refresh body from docs.gusto.com/app-integrations/docs/oauth2#refreshing-tokens.
		respond([
			200,
			{
				access_token:
					'de6780bc506a0446309bd9362820ba8aed28aa506c71eedbe1c5c4f9dd350e54',
				token_type: 'bearer',
				expires_in: 7200,
				refresh_token:
					'8257e65c97202ed1726cf9571600918f3bffb2544b26e00a61df9897668c33a1',
			},
		]);
		const keys = {
			get_integration_credentials: async () => ({
				client_id: 'gusto-client-id',
				client_secret: 'gusto-client-secret',
				redirect_url: 'https://example.com/callback',
			}),
			get_access_token: async () => 'expired-access',
			get_expires_at: async () => '1',
			get_refresh_token: async () => 'refresh-1',
			set_access_token: async () => {},
			set_expires_at: async () => {},
			set_refresh_token: async () => {},
			set_scope: async () => {},
		};
		// `unknown` because the key builder's context type is wider than this case builds.
		const keyBuilder = plugin.keyBuilder as unknown as (
			ctx: unknown,
			source: 'endpoint',
		) => Promise<string>;
		await keyBuilder({ tenantId: 'acme', keys }, 'endpoint');
		expect(sent[1]?.url).toBe('https://api.gusto-demo.com/oauth/token');
		expect(JSON.parse(String(sent[1]?.body))).toEqual({
			client_id: 'gusto-client-id',
			client_secret: 'gusto-client-secret',
			redirect_uri: 'https://example.com/callback',
			refresh_token: 'refresh-1',
			grant_type: 'refresh_token',
		});

		respond([200, documented('tokenInfo.get')]);
		await plugin.oauthWebhookTenantLinkResolver?.({
			access_token: 'fresh-access',
		} as never);
		expect(sent[2]?.url).toBe('https://api.gusto-demo.com/v1/token_info');
	});

	it('keeps the app environment off the integration (one source)', () => {
		expect(gusto().authConfig?.oauth_2.integration).toEqual(['webhook_secret']);
		expect(gusto().oauthConfig?.tokenUrl).toBe(
			'https://api.gusto.com/oauth/token',
		);
	});
});

describe('child-support numbers in lists (Y42, Y28)', () => {
	it('leaves case, order and remittance numbers out of garnishments.list, description too', async () => {
		respond([200, documented('garnishments.list')]);
		const page = await createGustoOperation('garnishments.list')(context(), {
			employee_id: EMPLOYEE,
		});
		const support = page.data[1];
		expect(support?.child_support).toEqual({
			state: 'AZ',
			payment_period: 'Monthly',
			fips_code: '04000',
		});
		expect(support?.description).toBe('Child support - [REDACTED]');
		expect(JSON.stringify(page)).not.toContain('AZ28319');
	});

	it('keeps them in garnishments.get', async () => {
		respond([200, documented('garnishments.get', 1)]);
		const garnishment = await createGustoOperation('garnishments.get')(
			context(),
			{ garnishment_id: '4c7841a2-1363-497e-bc0f-664703c7481a' },
		);
		expect(garnishment.child_support?.case_number).toBe('AZ28319');
	});

	it('leaves them out of the garnishments inside employees.list', async () => {
		const [employee] = documented('employees.list') as Array<
			Record<string, unknown>
		>;
		respond([
			200,
			[
				{
					...employee,
					garnishments: [(documented('garnishments.list') as unknown[])[1]],
				},
			],
		]);
		const page = await createGustoOperation('employees.list')(context(), {
			company_id: COMPANY,
		});
		expect(JSON.stringify(page)).not.toContain('AZ28319');
		expect(page.data[0]?.garnishments?.[0]?.child_support?.state).toBe('AZ');
	});
});

describe('risk levels (Y29, Y38)', () => {
	it('needs approval for one-way company settings, payroll preparation and tax addresses', () => {
		expect(gustoEndpointMeta['companies.update']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		for (const id of [
			'payrolls.prepare',
			'homeAddresses.create',
			'homeAddresses.update',
			'workAddresses.create',
			'workAddresses.update',
			'locations.create',
			'locations.update',
			'timeOffPolicies.addEmployees',
			'companyBenefits.update',
			'earningTypes.update',
			'employees.update',
			'payrollSyncs.create',
		] as const) {
			expect(gustoEndpointMeta[id].riskLevel).toBe('destructive');
		}
	});

	it('needs approval for a batch that can approve time sheets (X43); single time sheets take no status', () => {
		expect(gustoEndpointMeta['timeSheetBatches.create'].riskLevel).toBe(
			'destructive',
		);
		for (const id of ['timeSheets.create', 'timeSheets.update'] as const) {
			expect(gustoEndpointMeta[id].riskLevel).toBe('write');
			const properties = gustoOperationFor(id).input.properties ?? {};
			expect(Object.keys(properties)).not.toContain('status');
		}
	});

	it('names inputs employees.update really takes as the reason', () => {
		const text = gustoEndpointMeta['employees.update'].description ?? '';
		expect(text).toContain('`email`');
		expect(text).toContain('`date_of_birth`');
		expect(text).not.toContain('self_onboarding');
	});
});

describe('OAuth-style error bodies (Y30)', () => {
	it('keeps error_description and the code (RFC 6749 5.2 form)', () => {
		expect(
			gustoErrorMessage(401, 'Unauthorized', {
				error: 'invalid_token',
				error_description: 'The access token is invalid',
			}),
		).toBe('Gusto 401: The access token is invalid (invalid_token)');
	});

	it('keeps the status text for a 401 with no body (error-categories: invalid_token)', () => {
		expect(gustoErrorMessage(401, 'Unauthorized', undefined)).toBe(
			'Gusto 401: Unauthorized',
		);
	});
});
