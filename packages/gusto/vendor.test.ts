// Literal requests and responses from Gusto's App Integrations reference
// (docs.gusto.com/app-integrations, API version 2026-12-01): methods, URLs,
// bodies and example payloads copied from the docs.
import { ApiError } from 'corsair/http';
import { resolveGustoEnvironment } from './auth';
import { createGustoOperation } from './endpoints';
import { gustoEndpointMeta } from './endpoints/catalog';
import type { GustoContext } from './index';

const KEY = 'gusto-test-token-5c1e9a';
const COMPANY = 'c44d66dc-c41b-4a60-9e25-5e93ff8583f2';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	extra: { tenantId?: string; options?: object; keys?: object } = {},
): GustoContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
		...extra,
	} as unknown as GustoContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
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

// GET /v1/companies/{company_id}/employees, example "success_status" (trimmed to the first job).
const EMPLOYEE = {
	uuid: 'd7282d99-ab6b-42f5-ba45-f4a670e886a8',
	first_name: 'Boaty',
	middle_initial: '',
	last_name: 'Koss',
	email: 'keena.feest@kiehn.co.uk',
	company_uuid: 'e904cc79-818a-4da8-9d37-0be0a86fdda8',
	manager_uuid: '',
	version: 'a5cec1f1c0135feb3e76ca6ea3c46176',
	current_employment_status: 'full_time',
	onboarding_status: 'onboarding_completed',
	preferred_first_name: '',
	department_uuid: '',
	employee_code: '46f036',
	payment_method: 'Direct Deposit',
	department: '',
	terminated: false,
	two_percent_shareholder: false,
	onboarded: true,
	historical: false,
	has_ssn: true,
	onboarding_documents_config: { uuid: '', i9_document: false },
	jobs: [
		{
			uuid: 'bc875f9d-adc5-40f6-99db-ed8470bda25f',
			version: '863bcd01c51fcfa2468d604cffec7413',
			employee_uuid: 'd7282d99-ab6b-42f5-ba45-f4a670e886a8',
			current_compensation_uuid: '2ec164d0-808b-446c-8120-8cfb500945d0',
			payment_unit: 'Year',
			primary: true,
			two_percent_shareholder: false,
			state_wc_covered: '',
			state_wc_class_code: '',
			title: '',
			compensations: [
				{
					uuid: '2ec164d0-808b-446c-8120-8cfb500945d0',
					employee_uuid: 'd7282d99-ab6b-42f5-ba45-f4a670e886a8',
					version: 'db7bfb49a4f0893432cb562311bfcad9',
					payment_unit: 'Year',
					flsa_status: 'Exempt',
					adjust_for_minimum_wage: false,
					minimum_wages: [],
					job_uuid: 'bc875f9d-adc5-40f6-99db-ed8470bda25f',
					effective_date: '2025-06-09',
					rate: '80000.00',
				},
			],
			rate: '80000.00',
			hire_date: '2024-06-09',
		},
	],
	eligible_paid_time_off: [],
	terminations: [],
	garnishments: [],
	date_of_birth: '2005-06-09',
	ssn: '',
	phone: '',
	work_email: '',
};

describe('Gusto App Integrations API, literal docs examples', () => {
	it('sends the company token as a Bearer token and pins the API version', async () => {
		respond([
			200,
			{
				scope: 'companies:read public',
				resource: {
					type: 'Company',
					uuid: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
				},
				resource_owner: {
					type: 'CompanyAdmin',
					uuid: '8fdc31f0-a8a7-4872-a9f1-dcb5e6f876e3',
				},
			},
		]);
		const info = await createGustoOperation('tokenInfo.get')(context(), {});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe('https://api.gusto.com/v1/token_info');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('x-gusto-api-version')).toBe('2026-12-01');
		expect(info.resource?.uuid).toBe('7b1d0df1-6403-4a06-8768-c1dd7d24d27a');
	});

	it('pages employees with page and per (the docs: ?page=2&per=5)', async () => {
		respond(
			[200, [EMPLOYEE], { 'x-page': '2', 'x-total-pages': '3' }],
			[200, [], { 'x-page': '3', 'x-total-pages': '3' }],
		);
		const employees = createGustoOperation('employees.list');
		const second = await employees(context(), {
			company_id: COMPANY,
			page: 2,
			per: 5,
		});
		const third = await employees(context(), {
			company_id: COMPANY,
			page: 3,
			per: 5,
		});
		expect(sent.map((call) => call.url)).toEqual([
			`https://api.gusto.com/v1/companies/${COMPANY}/employees?page=2&per=5`,
			`https://api.gusto.com/v1/companies/${COMPANY}/employees?page=3&per=5`,
		]);
		expect(second).toHaveLength(1);
		expect(second[0]?.jobs?.[0]?.rate).toBe('80000.00');
		expect(third).toEqual([]);
	});

	it('creates a department with its exact body (docs example_created)', async () => {
		respond([
			201,
			{
				uuid: '56260b3d-c375-415c-b77a-75d99f717193',
				company_uuid: '7087a288-8349-4632-b92e-bc94fb79f29e',
				title: 'Stage Hand',
				version: 'd90440dd464601d1c8f4e9e240dfb7a6',
				employees: [],
				contractors: [],
			},
		]);
		const department = await createGustoOperation('departments.create')(
			context(),
			{
				company_uuid: '7087a288-8349-4632-b92e-bc94fb79f29e',
				title: 'Stage Hand',
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://api.gusto.com/v1/companies/7087a288-8349-4632-b92e-bc94fb79f29e/departments',
		);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({ title: 'Stage Hand' });
		expect(department.uuid).toBe('56260b3d-c375-415c-b77a-75d99f717193');
		expect(gustoEndpointMeta['departments.create'].riskLevel).toBe('write');
	});

	it('deletes a department (204, no body) and needs approval to do it', async () => {
		respond([204, undefined]);
		const result = await createGustoOperation('departments.delete')(context(), {
			department_uuid: '56260b3d-c375-415c-b77a-75d99f717193',
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://api.gusto.com/v1/departments/56260b3d-c375-415c-b77a-75d99f717193',
		);
		expect(result).toEqual({ success: true });
		expect(gustoEndpointMeta['departments.delete'].riskLevel).toBe(
			'destructive',
		);
	});

	it('keeps the error key, category and message of a documented 422', async () => {
		respond([
			422,
			{
				errors: [
					{
						error_key: 'base',
						category: 'invalid_operation',
						message:
							'You cannot delete a department that has active team members. Please remove them first.',
					},
				],
			},
		]);
		const error = await createGustoOperation('departments.delete')(context(), {
			department_uuid: '56260b3d-c375-415c-b77a-75d99f717193',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(422);
		expect((error as ApiError).message).toBe(
			'Gusto 422: You cannot delete a department that has active team members. Please remove them first. (invalid_operation)',
		);
	});

	it('names the field of a field error (docs: department_duplicate_title)', async () => {
		respond([
			422,
			{
				errors: [
					{
						error_key: 'title',
						category: 'invalid_attribute_value',
						message: 'Department name has already been taken.',
					},
				],
			},
		]);
		const error = await createGustoOperation('departments.create')(context(), {
			company_uuid: COMPANY,
			title: 'Stage Hand',
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).message).toBe(
			'Gusto 422: title: Department name has already been taken. (invalid_attribute_value)',
		);
	});

	it('drops the company EIN from companies.get and keeps the rest', async () => {
		respond([
			200,
			{
				uuid: 'c7a07c73-a703-4462-9343-1b181182b6e0',
				name: 'Shoppe Studios LLC',
				trade_name: 'Record Shoppe',
				is_partner_managed: true,
				tier: 'complete',
				ein: '00-0000001',
				entity_type: 'C-Corporation',
				company_status: 'Approved',
			},
		]);
		const company = await createGustoOperation('companies.get')(context(), {
			company_id: 'c7a07c73-a703-4462-9343-1b181182b6e0',
		});
		expect(company).not.toHaveProperty('ein');
		expect(company.name).toBe('Shoppe Studios LLC');
		expect(JSON.stringify(company)).not.toContain('00-0000001');
	});

	it('sends payroll updates only after approval (destructive)', () => {
		for (const id of [
			'payrolls.update',
			'compensations.create',
			'compensations.update',
			'garnishments.create',
			'recurringReimbursements.create',
			'terminations.create',
			'payrollSyncs.create',
			'employees.create',
		] as const) {
			expect(gustoEndpointMeta[id].riskLevel).toBe('destructive');
		}
		expect(gustoEndpointMeta['payrolls.list'].riskLevel).toBe('read');
	});
});

describe('Gusto environments', () => {
	it('uses the demo host when the default tenant sets environment: demo', async () => {
		respond([200, { scope: 'public', resource: null, resource_owner: null }]);
		await createGustoOperation('tokenInfo.get')(
			context({ options: { environment: 'demo' } }),
			{},
		);
		expect(sent[0]?.url).toBe('https://api.gusto-demo.com/v1/token_info');
	});

	it("a named tenant's stored environment beats the factory option", async () => {
		const keys = {
			get_integration_credentials: async () => ({ environment: 'demo' }),
		};
		respond([200, { scope: 'public', resource: null, resource_owner: null }]);
		await createGustoOperation('tokenInfo.get')(
			context({
				tenantId: 'acme',
				options: { environment: 'production' },
				keys,
			}),
			{},
		);
		expect(sent[0]?.url).toBe('https://api.gusto-demo.com/v1/token_info');
		// Without a stored value a named tenant gets production, never the option.
		await expect(
			resolveGustoEnvironment({
				tenantId: 'acme',
				options: { environment: 'demo' },
				keys: { get_integration_credentials: async () => ({}) },
			}),
		).resolves.toBe('production');
	});

	it('refuses an environment that is neither demo nor production', async () => {
		await expect(
			resolveGustoEnvironment({ options: { environment: 'staging' } }),
		).rejects.toThrow('Gusto environment must be "production" or "demo"');
	});
});
