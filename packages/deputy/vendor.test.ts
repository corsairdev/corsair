// Literal requests and responses for Deputy's API: routes, bodies and payloads from
// developer.deputy.com's reference pages and guides, and, where the live API answered
// differently (12-08 trial account), the real response trimmed to the fields the test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { createDeputyOperation } from './endpoints';
import { getDeputyInputSchema } from './endpoints/openapi-schema';
import type { DeputyContext } from './index';
import { deputy } from './index';

const KEY = 'deputy-test-token-7e21c4';
const HOST = 'northwind.na.deputy.com';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: Record<string, string> = { host: HOST },
	key = KEY,
	tenantId?: string,
): DeputyContext {
	return {
		key,
		options,
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as DeputyContext;
}

function respond(...replies: Array<[number, unknown]>) {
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
			204,
			undefined,
		];
		if (body === undefined) return new Response(null, { status });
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

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

// The Employee record from the Resource API reference, trimmed.
const EMPLOYEE = {
	Id: 1,
	Company: 1,
	FirstName: 'Jane',
	LastName: 'Doe',
	DisplayName: 'Jane Doe',
	Active: true,
	StartDate: '2026-01-05T00:00:00+11:00',
	Role: 50,
	Creator: 1,
	Created: '2026-01-05T09:12:44+11:00',
	Modified: '2026-01-05T09:12:44+11:00',
};

describe('Deputy API, literal docs examples', () => {
	it('sends the stored token as a Bearer token to the stored host', async () => {
		const keyBuilder = deputy().keyBuilder as unknown as KeyBuilder;
		const bound = await keyBuilder(
			{
				keys: {
					get_api_key: async () => KEY,
					get_host: async () => 'acme.au.deputy.com',
				},
			},
			'endpoint',
		);
		respond([200, EMPLOYEE]);
		const employee = await createDeputyOperation('resource.employee.get')(
			context({}, bound),
			{ id: 1 },
		);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://acme.au.deputy.com/api/v1/resource/Employee/1',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(employee).toMatchObject({ Id: 1, DisplayName: 'Jane Doe' });
	});

	it('uses the host option only for the default tenant', async () => {
		respond([200, []]);
		await createDeputyOperation('resource.employee.list')(
			context({ host: 'https://Northwind.na.deputy.com/#roster' }),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://northwind.na.deputy.com/api/v1/resource/Employee',
		);
		await expect(
			createDeputyOperation('resource.employee.list')(
				context({ host: HOST }, KEY, 'tenant-7'),
				{},
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		const stored = JSON.stringify({ key: KEY, host: 'acme.au.deputy.com' });
		await expect(
			createDeputyOperation('resource.employee.list')(
				context({ host: HOST }, stored),
				{},
			),
		).rejects.toThrow('Deputy credential belongs to a different account');
		await expect(
			createDeputyOperation('resource.employee.list')(
				context({ host: 'deputy.com.evil.io' }),
				{},
			),
		).rejects.toThrow('Invalid Deputy host');
		expect(sent).toHaveLength(1);
	});

	it("sends a named tenant's calls to its stored host, whatever the host option says", async () => {
		respond([200, []]);
		const stored = JSON.stringify({ key: KEY, host: 'acme.au.deputy.com' });
		await createDeputyOperation('resource.employee.list')(
			context({ host: HOST }, stored, 'acme'),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://acme.au.deputy.com/api/v1/resource/Employee',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
	});

	it('searches a resource with the documented QUERY body', async () => {
		respond([200, [EMPLOYEE]]);
		const found = await createDeputyOperation('resource.employee.search')(
			context(),
			{
				search: { s1: { field: 'Id', data: 1, type: 'eq' } },
				start: 0,
				max: 50,
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`https://${HOST}/api/v1/resource/Employee/QUERY`);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			search: { s1: { field: 'Id', data: 1, type: 'eq' } },
			start: 0,
			max: 50,
		});
		expect(found).toEqual([EMPLOYEE]);
	});

	it('refuses a search clause with an operator Deputy does not document', async () => {
		respond([200, []]);
		await expect(
			createDeputyOperation('resource.employee.search')(context(), {
				search: { s1: { field: 'Id', data: 1, type: 'like' } },
			} as never),
		).rejects.toThrow('Invalid input for deputy resource.employee.search');
		expect(sent).toHaveLength(0);
	});

	it('wraps a BULK array in records and sends the array itself', async () => {
		respond([200, [{ Id: 9, Name: 'Weekend' }]]);
		await createDeputyOperation('resource.team.bulkUpsert')(context(), {
			records: [{ Name: 'Weekend' }],
		});
		expect(sent[0]?.url).toBe(`https://${HOST}/api/v1/resource/Team/BULK`);
		expect(JSON.parse(String(sent[0]?.body))).toEqual([{ Name: 'Weekend' }]);
	});

	it('clocks an employee on with the guide body (POST /supervise/timesheet/start)', async () => {
		respond([200, { Id: 7, Employee: 1, IsInProgress: true }]);
		await createDeputyOperation('supervise.timesheets.start')(context(), {
			intEmployeeId: 1,
			intOpunitId: 3,
		});
		expect(sent[0]?.url).toBe(
			`https://${HOST}/api/v1/supervise/timesheet/start`,
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			intEmployeeId: 1,
			intOpunitId: 3,
		});
	});

	it('keeps the colon of a V2 custom method in the route', async () => {
		respond([200, { success: true }]);
		await createDeputyOperation('timesheetApproval.approve')(context(), {
			id: 7,
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`https://${HOST}/api/tsa/v2/timesheets/7:approve`,
		);
	});

	it('reads a delete answer, a sentence naming the record (live shape)', async () => {
		const sentence =
			'Deleted 2 Jane Doe from Wed 12/09/26 10:00 AM to 02:00 PM @ [Northwind Cafe] Full Time Staff';
		respond([200, sentence]);
		const deleted = await createDeputyOperation('resource.roster.delete')(
			context(),
			{ id: 2 },
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(`https://${HOST}/api/v1/resource/Roster/2`);
		expect(deleted).toBe(sentence);
	});

	it('reads the guide list routes as lists of records (live shape)', async () => {
		respond([
			200,
			[{ Id: 1, CompanyName: 'Northwind Cafe', Active: true, Portfolio: null }],
		]);
		const locations = await createDeputyOperation('my.locations.list')(
			context(),
			{},
		);
		expect(sent[0]?.url).toBe(`https://${HOST}/api/v1/my/location`);
		expect(locations).toEqual([
			expect.objectContaining({ Id: 1, CompanyName: 'Northwind Cafe' }),
		]);
	});

	it("keeps Deputy's error message and code (live 404 shape)", async () => {
		respond([
			404,
			{ error: { code: 404, message: 'No method for supervise found' } },
		]);
		const error = await createDeputyOperation('resource.employee.get')(
			context(),
			{ id: 1 },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toContain(
			'No method for supervise found',
		);
	});

	it('drops a small number from the body when Deputy quotes it back', async () => {
		respond([
			400,
			{
				error: {
					code: 400,
					message: 'Cost 7500 is above the shift limit',
					value: 7500,
				},
			},
		]);
		const error = await createDeputyOperation('resource.roster.create')(
			context(),
			{ StartTime: 1775700000, EndTime: 1775728800, Cost: 7500 },
		).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toContain('Cost [REDACTED] is above');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('7500');
	});

	it("replaces an email address in Deputy's error text, even one the call never sent", async () => {
		respond([
			400,
			{
				error: {
					code: 400,
					message:
						'jane.doe@northwindlabs.co is already the email of another employee',
				},
			},
		]);
		const error = await createDeputyOperation('resource.employee.update')(
			context(),
			{ id: 1, FirstName: 'Jane' },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'[email] is already the email of another employee',
		);
		expect((error as ApiError).message).not.toContain('jane.doe');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('jane.doe');
	});

	it('drops the server-set fields of a record read back before a BULK write', async () => {
		respond([200, [{ Id: 3 }]]);
		// An address as resource.address.get returns it, with its server-set fields.
		const readBack = {
			Id: 3,
			Street1: '200 Park Ave',
			Creator: 1,
			Created: '2026-01-05T09:12:44+11:00',
			Modified: '2026-01-05T09:12:44+11:00',
		};
		await createDeputyOperation('resource.address.bulkUpsert')(context(), {
			records: [readBack],
		});
		expect(JSON.parse(String(sent[0]?.body))).toEqual([
			{ Id: 3, Street1: '200 Park Ave' },
		]);
	});

	it('lists the server-set fields as optional inputs', () => {
		const schema = getDeputyInputSchema('resource.address.bulkUpsert');
		const json = z.toJSONSchema(schema, {
			io: 'input',
			unrepresentable: 'any',
		}) as unknown as {
			properties: {
				records: { items: { required?: string[]; properties: object } };
			};
		};
		const record = json.properties.records.items;
		expect(Object.keys(record.properties)).toEqual(
			expect.arrayContaining(['Creator', 'Created', 'Modified']),
		);
		expect(record.required ?? []).not.toEqual(
			expect.arrayContaining(['Creator']),
		);
		expect(
			schema.safeParse({ records: [{ Street1: '200 Park Ave' }] }).success,
		).toBe(true);
	});

	it('needs approval for pay, publishing and the sibling routes that act like them', () => {
		const meta = deputy().endpointMeta as Record<string, { riskLevel: string }>;
		for (const id of [
			// Publishing (X45).
			'shifts.updateMany',
			'scheduleAgent.upsertShifts',
			// Pay (X43): approving, marking paid, exporting, pay rates.
			'timesheets.export',
			'timesheetApproval.approve',
			'timesheetApproval.approveMany',
			'timesheetApproval.markPaidMany',
			'timesheetApproval.unapprovePayMany',
			// The single-timesheet versions of the *Many pay routes (review 6).
			'timesheetApproval.approveTime',
			'timesheetApproval.approveTimeSync',
			'timesheetApproval.approveTimeRoster',
			'timesheetApproval.approveTimeRosterSync',
			'timesheetApproval.unapprovePay',
			'timesheetApproval.unapproveTime',
			'timesheetApproval.markPaid',
			'timesheetApproval.markUnpaid',
			'resource.timesheet.create',
			'resource.timesheet.update',
			'resource.employeeAgreement.create',
			'resource.employeeAgreement.update',
			'resource.payRules.create',
			'resource.payRules.update',
			'compliance.updateEmployeeRates',
			// Siblings of destructive routes (X46).
			'resource.leave.create',
			'resource.leave.update',
			'supervise.employees.reactivate',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
		for (const id of ['resource.employee.predict', 'resource.roster.search']) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
		}
		// Only a Roster's Published publishes a shift; CustomField has its own Published flag.
		const described = meta as Record<
			string,
			{ riskLevel: string; description: string }
		>;
		expect(described['resource.roster.create']?.description).toContain(
			'A roster saved with Published true is published',
		);
		for (const id of [
			'resource.customField.create',
			'resource.customField.update',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'write']);
			expect(described[id]?.description).not.toContain('roster');
		}
		// The PUT twins of create and update are folded into them.
		expect(meta['resource.roster.createOrReplace']).toBeUndefined();
		expect(meta['resource.roster.replace']).toBeUndefined();
	});

	it("names the status itself, never the provider's status line", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 404,
				statusText: 'No employee jane.doe@acme.com',
			}),
		);
		const error = await createDeputyOperation('resource.employee.get')(
			context(),
			{ id: 1 },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Not Found');
		expect((error as ApiError).message).not.toContain('jane.doe');
	});
});
