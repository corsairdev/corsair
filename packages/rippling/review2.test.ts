// Review-2 rules (BATCH-Y Y29-Y42) on Rippling's own routes. Answers follow the reference's
// response schemas (required fields and types) and its documented examples; guides used:
// developer.rippling.com/documentation/rest-api/essentials (pagination, versioning,
// api-limits, troubleshooting).
import { RIPPLING_API_VERSION } from './client';
import { createRipplingOperation } from './endpoints';
import { ripplingEndpointMeta } from './endpoints/catalog';
import type { RipplingContext } from './index';

const KEY = 'rippling-test-token-3e8b1f';
const WORKER = '6a1b2c3d4e5f60718293a4b5';
const ENTITY = '674c17a6c3f93afc6971617e';
const SETTING = '67f8a2b3c4d5e6f7a8b9c0d1';
const STAMP = '2026-11-02T15:04:05Z';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(): RipplingContext {
	return {
		key: KEY,
		db: {},
		$getAccountId: async () => '',
		options: { authType: 'api_key' },
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as RipplingContext;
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

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('strict inputs (Y36)', () => {
	it('refuses a key departments.create does not take, before any request', async () => {
		const fetchMock = respond([200, {}]);
		await expect(
			createRipplingOperation('departments.create')(context(), {
				name: 'Platform Engineering',
				// @ts-expect-error departments.create takes no budget
				budget: 250_000,
			}),
		).rejects.toThrow('Invalid input for rippling departments.create');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends exactly the fields it was given, with the token and the pinned version', async () => {
		respond([
			201,
			{
				id: WORKER,
				created_at: STAMP,
				updated_at: STAMP,
				name: 'Platform Engineering',
			},
		]);
		await createRipplingOperation('departments.create')(context(), {
			name: 'Platform Engineering',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://rest.ripplingapis.com/departments/');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('rippling-api-version')).toBe('2024-08-01');
		expect(RIPPLING_API_VERSION).toBe('2024-08-01');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			name: 'Platform Engineering',
		});
	});
});

describe('"" in answers (Y35)', () => {
	it('reads "" as null where a department field is no text, and keeps "" in text fields', async () => {
		respond([
			200,
			{
				id: WORKER,
				created_at: STAMP,
				updated_at: STAMP,
				name: 'Platform Engineering',
				reference_code: '',
				has_pending_change: '',
			},
		]);
		const department = await createRipplingOperation('departments.get')(
			context(),
			{ id: WORKER },
		);
		expect(department.has_pending_change).toBeNull();
		expect(department.reference_code).toBe('');
	});
});

describe('paging (Y39)', () => {
	it("hands back next_link's cursor as next_cursor, then sends it as cursor", async () => {
		respond(
			[
				200,
				{
					results: [{ id: WORKER, created_at: STAMP, updated_at: STAMP }],
					next_link: `https://rest.ripplingapis.com/workers/?filter=status+eq+%27ACTIVE%27&cursor=eyJwYWdlIjoyfQ&limit=1`,
				},
			],
			[200, { results: [], next_link: null }],
		);
		const first = await createRipplingOperation('workers.list')(context(), {
			filter: "status eq 'ACTIVE'",
			limit: 1,
		});
		expect(first.next_cursor).toBe('eyJwYWdlIjoyfQ');
		const last = await createRipplingOperation('workers.list')(context(), {
			filter: "status eq 'ACTIVE'",
			limit: 1,
			cursor: first.next_cursor ?? undefined,
		});
		expect(new URL(sent[1]?.url ?? '').searchParams.get('cursor')).toBe(
			'eyJwYWdlIjoyfQ',
		);
		expect(new URL(sent[1]?.url ?? '').searchParams.get('filter')).toBe(
			"status eq 'ACTIVE'",
		);
		expect(last.next_cursor).toBeNull();
	});
});

describe('HR personal data (Y42, Y28, Y50)', () => {
	it("drops a worker's SSN, SIN and IRD number and keeps the rest", async () => {
		respond([
			200,
			{
				results: [
					{
						id: WORKER,
						created_at: STAMP,
						updated_at: STAMP,
						title: 'Payroll Specialist',
						date_of_birth: '1990-04-12',
						country_fields: {
							us: { ssn: '123-45-6789' },
							ca: { sin: '046 454 286' },
							nz: { ird_number: '49-091-850' },
						},
					},
				],
				next_link: null,
			},
		]);
		const page = await createRipplingOperation('workers.list')(context(), {});
		const text = JSON.stringify(page);
		for (const value of ['123-45-6789', '046 454 286', '49-091-850']) {
			expect(text).not.toContain(value);
		}
		expect(page.results?.[0]?.title).toBe('Payroll Specialist');
		expect(page.results?.[0]?.date_of_birth).toBe('1990-04-12');
	});

	it("drops a legal entity's tax identifier", async () => {
		respond([
			200,
			{
				id: ENTITY,
				created_at: STAMP,
				updated_at: STAMP,
				legal_name: 'Acme Robotics, Inc.',
				tax_identifier: '12-3456789',
			},
		]);
		const entity = await createRipplingOperation('legalEntities.get')(
			context(),
			{ id: ENTITY },
		);
		expect(JSON.stringify(entity)).not.toContain('12-3456789');
		expect(entity.legal_name).toBe('Acme Robotics, Inc.');
	});

	it("never returns a custom setting's secret value", async () => {
		respond([
			200,
			{
				id: SETTING,
				created_at: STAMP,
				updated_at: STAMP,
				display_name: 'Door system key',
				api_name: 'door_system_key',
				data_type: 'SECRET',
				secret_value: 'dsk_live_4f9a1c2e',
			},
		]);
		const setting = await createRipplingOperation('customSettings.get')(
			context(),
			{ id: SETTING },
		);
		expect(JSON.stringify(setting)).not.toContain('dsk_live_4f9a1c2e');
		expect(setting.display_name).toBe('Door system key');
	});
});

describe('risk levels (Y29, Y38, Y60, Y73)', () => {
	const risk = (id: string) =>
		ripplingEndpointMeta[id as keyof typeof ripplingEndpointMeta].riskLevel;

	it('rates pay, hours and leave writes destructive', () => {
		for (const id of [
			'jobAssignments.create',
			'jobAssignments.update',
			'jobCodes.update',
			'timeEntries.create',
			'timeEntries.update',
			'leaveRequests.create',
			'leaveRequests.update',
			'leaveAccruals.create',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('rates security controls, code and replacing updates destructive', () => {
		for (const id of [
			'supergroupInclusionMembers.update',
			'supergroupExclusionMembers.update',
			'customSettings.create',
			'kioskBadges.create',
			'softwareDeployments.create',
			'functions.create',
			'functionExecutions.create',
			'workflowExecutions.create',
			'bills.update',
			'reimbursements.update',
			'cardTransactions.update',
			'schedules.update',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('rates single and bulk record deletes alike', () => {
		expect(risk('customObjectRecords.delete')).toBe('destructive');
		expect(risk('customObjectRecords.bulkDelete')).toBe('destructive');
		expect(risk('customObjectRecords.update')).toBe(
			risk('customObjectRecords.bulkUpdate'),
		);
	});

	it('rates a search sent as POST a read', () => {
		expect(risk('customObjectRecords.query')).toBe('read');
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
			createRipplingOperation('companies.list')(context(), {}),
		).rejects.toThrow('Rippling 401: The access token expired (invalid_token)');
	});
});
