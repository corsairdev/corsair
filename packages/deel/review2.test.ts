// Review-2 rules (BATCH-Y Y29-Y42) on Deel's own routes. Deel's spec documents no 2xx example,
// so answers are built from its response schemas (required fields and types); guides used:
// developer.deel.com/api/oauth, /api/sandbox, /api/best-practices, /api/idempotency.
import { createDeelOperation } from './endpoints';
import { deelEndpointMeta } from './endpoints/catalog';
import type { DeelContext } from './index';
import { deel } from './index';

const KEY = 'deel-test-token-8f2c71';
const WORKER = '7fb93ed5-f710-5d85-baad-c9b587c6078a';
const CONTRACT = '3kx9m2p';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	extra: {
		tenantId?: string;
		options?: Record<string, unknown>;
		keys?: Record<string, unknown>;
	} = {},
): DeelContext {
	return {
		key: KEY,
		db: {},
		$getAccountId: async () => '',
		...extra,
		options: { authType: 'api_key', ...extra.options },
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because each reply is its own JSON body.
function respond(...replies: Array<[number, unknown]>) {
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
			const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
				204,
				undefined,
			];
			return body === undefined
				? new Response(null, { status })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json' },
					});
		});
}

function contractItem(extra: Record<string, unknown> = {}) {
	return {
		id: CONTRACT,
		type: 'pay_as_you_go_time_based',
		title: 'Product Designer',
		client: {},
		status: 'in_progress',
		created_at: '2026-03-02T10:00:00.000Z',
		signatures: {},
		invitations: {},
		is_archived: false,
		is_shielded: false,
		termination_date: null,
		...extra,
	};
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('strict inputs (Y36)', () => {
	it('refuses a key people.updatePersonal does not take, before any request', async () => {
		const fetchMock = respond([200, {}]);
		await expect(
			createDeelOperation('people.updatePersonal')(context(), {
				worker_id: WORKER,
				data: {
					preferred_name: 'Sam',
					// @ts-expect-error people.updatePersonal takes no tax_id
					tax_id: '123-45-6789',
				},
			}),
		).rejects.toThrow('Invalid input for deel people.updatePersonal');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an unknown top-level key too', async () => {
		const fetchMock = respond([200, {}]);
		await expect(
			createDeelOperation('contracts.get')(context(), {
				contract_id: CONTRACT,
				// @ts-expect-error contracts.get takes no include_ssn
				include_ssn: true,
			}),
		).rejects.toThrow('Invalid input for deel contracts.get');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends exactly the fields it was given when every key is known', async () => {
		respond([200, { data: { id: WORKER } }]);
		await createDeelOperation('people.updatePersonal')(context(), {
			worker_id: WORKER,
			data: { preferred_name: 'Sam' },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`https://api.letsdeel.com/rest/people/${WORKER}/personal`,
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			data: { preferred_name: 'Sam' },
		});
	});
});

describe('"" in answers (Y35)', () => {
	it('reads "" as null where a contract field is no text, and keeps "" in text fields', async () => {
		respond([
			200,
			{
				data: [contractItem({ fte_percentage: '', division: '' })],
				page: { cursor: '', total_rows: 1 },
			},
		]);
		const page = await createDeelOperation('contracts.list')(context(), {});
		expect(page.data?.[0]?.fte_percentage).toBeNull();
		expect(page.data?.[0]?.division).toBe('');
	});
});

describe('paging totals (Y39)', () => {
	it('returns the totals Deel sends in the body (no paging headers are documented)', async () => {
		respond([
			200,
			{
				data: [contractItem()],
				page: { cursor: 'eyJpZCI6M30', total_rows: 41 },
			},
		]);
		const page = await createDeelOperation('contracts.list')(context(), {
			limit: '1',
		});
		expect(sent[0]?.url).toBe(
			'https://api.letsdeel.com/rest/contracts?limit=1',
		);
		expect(page.page).toEqual({ cursor: 'eyJpZCI6M30', total_rows: 41 });
	});
});

describe('one environment and one client id for every tenant (Y37, Y41)', () => {
	it('calls the sandbox host for the default and a named tenant when the option says so', async () => {
		respond([200, { data: [] }], [200, { data: [] }]);
		await createDeelOperation('organizations.get')(
			context({ options: { environment: 'sandbox' } }),
			{},
		);
		await createDeelOperation('organizations.get')(
			context({ tenantId: 'acme', options: { environment: 'sandbox' } }),
			{},
		);
		expect(sent.map((call) => call.url)).toEqual([
			'https://api-staging.letsdeel.com/rest/organizations',
			'https://api-staging.letsdeel.com/rest/organizations',
		]);
	});

	it('refuses a sandbox OAuth setup instead of signing in on one host and calling another', () => {
		expect(() => deel({ authType: 'oauth_2', environment: 'sandbox' })).toThrow(
			'Deel documents OAuth for production only',
		);
	});

	it("sends the app's client id from the option, else the integration, and refuses two that differ", async () => {
		const integration = (clientId: string | null) => ({
			get_integration_credentials: async () => ({
				client_id: clientId,
				client_secret: 'secret',
			}),
		});
		respond([200, { data: [] }]);
		await createDeelOperation('organizations.get')(
			context({
				options: { authType: 'oauth_2' },
				keys: integration('app-123'),
			}),
			{},
		);
		expect(sent[0]?.headers.get('x-client-id')).toBe('app-123');
		await createDeelOperation('organizations.get')(
			context({
				options: { authType: 'oauth_2', clientId: 'app-123' },
				keys: integration('app-123'),
			}),
			{},
		);
		expect(sent[1]?.headers.get('x-client-id')).toBe('app-123');
		await expect(
			createDeelOperation('organizations.get')(
				context({
					options: { authType: 'oauth_2', clientId: 'app-999' },
					keys: integration('app-123'),
				}),
				{},
			),
		).rejects.toThrow(
			"Deel clientId option and the integration's client id differ",
		);
		expect(sent).toHaveLength(2);
	});

	it('sends no client id with an API token', async () => {
		respond([200, { data: [] }]);
		await createDeelOperation('organizations.get')(context(), {});
		expect(sent[0]?.headers.get('x-client-id')).toBeNull();
	});
});

describe('HR personal data (Y42, Y28)', () => {
	it("drops a worker's IBAN, RIB and tax id from gpWorkers.listBanks and keeps the rest", async () => {
		respond([
			200,
			{
				data: [
					{
						id: 'bank_1',
						created_at: '2026-01-05T09:00:00.000Z',
						updated_at: '2026-01-05T09:00:00.000Z',
						full_name: 'Lena Vogel',
						bank_name: 'Commerzbank',
						currency_code: 'EUR',
						iban: 'DE89370400440532013000',
						rib_number: '30004000031234567890143',
						tax_id: 'DE123456789',
						account_number: '0532013000',
						swift_bic: 'COBADEFFXXX',
					},
				],
			},
		]);
		const banks = await createDeelOperation('gpWorkers.listBanks')(context(), {
			worker_id: WORKER,
		});
		expect(banks.data?.[0]).toEqual({
			id: 'bank_1',
			created_at: '2026-01-05T09:00:00.000Z',
			updated_at: '2026-01-05T09:00:00.000Z',
			full_name: 'Lena Vogel',
			bank_name: 'Commerzbank',
			currency_code: 'EUR',
		});
	});

	it("keeps Deel's own collection account on a payment statement (where the organization pays)", async () => {
		const beneficiary = {
			name: 'Deel Inc.',
			iban: 'GB33BUKB20201555555555',
			swift: 'BUKBGB22',
			account_number: '55555555',
			sort_code: '202015',
		};
		respond([
			200,
			{
				data: {
					id: 'ps_1',
					amount: '1200.00',
					status: 'pending',
					invoices: [],
					amount_due: '1200.00',
					payment_currency: 'GBP',
					beneficiary_details: beneficiary,
				},
			},
		]);
		const statement = await createDeelOperation('payments.getStatement')(
			context(),
			{ payment_statement_id: 'ps_1' },
		);
		expect(statement.data?.beneficiary_details).toMatchObject({
			iban: 'GB33BUKB20201555555555',
			sort_code: '202015',
		});
	});
});

describe('risk levels (Y29, Y38)', () => {
	const risk = (id: string) =>
		deelEndpointMeta[id as keyof typeof deelEndpointMeta].riskLevel;

	it('needs approval for every time-off write (a cash-valued balance; create approves by default)', () => {
		for (const id of [
			'timeOffs.create',
			'timeOffs.update',
			'timeOffs.review',
			'timeOffs.cancel',
			'timeOffs.syncFromHris',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('rates tax-jurisdiction, pay and filing writes destructive, single and batch alike', () => {
		for (const id of [
			'gpWorkers.updateAddress',
			'people.setWorkingLocation',
			'people.updatePersonal',
			'people.updatePersonalByExternalId',
			'gpWorkers.updateCompensation',
			'offCyclePayments.create',
			'onDemandPayrolls.submit',
			'costCenters.sync',
			'registrationDocuments.submit',
			'registrationDocuments.replaceFiles',
			'registrationDocuments.addFiles',
			'timesheets.review',
			'timesheets.reviewMany',
			'tasks.review',
			'tasks.reviewMany',
			'shifts.delete',
			'shifts.deleteMany',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});
});

describe('OAuth-style error bodies (Y30)', () => {
	it('keeps error_description and the code (RFC 6749 5.2 form)', async () => {
		respond([
			401,
			{
				error: 'invalid_token',
				error_description: 'The access token expired',
			},
		]);
		await expect(
			createDeelOperation('organizations.get')(context(), {}),
		).rejects.toThrow('Deel 401: The access token expired (invalid_token)');
	});
});
