import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { planday, plandayEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof plandayEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture-token', appId: 'fixture-app' };
const plugin = planday({ ...options, permissions: { mode: 'open' } });
const { api } = createCorsair({ plugins: [plugin] }).planday;
// The cases name operations as text and their arguments differ, so each is looked up by name.
const call = async (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	const operation = Reflect.get(Reflect.get(api, group!), verb!);
	if (typeof operation !== 'function') throw new Error(`No operation ${id}`);
	return operation(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The plugin gets a token once and keeps it, so the tests below see only their own request.
beforeAll(async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ access_token: 'session-token', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(Response.json({ data: {} }));
	await call('portal.get', {});
	const [address, init] = mock.mock.calls[0]!;
	expect(String(address)).toBe('https://id.planday.com/connect/token');
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		client_id: 'fixture-app',
		grant_type: 'refresh_token',
		refresh_token: 'fixture-token',
	});
});
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://openapi.planday.com${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer session-token',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('sends no argument that is undefined', async () => {
	for (const c of wire) {
		const inputs = Object.keys(
			(plandayEndpointSchemas[c.id].input as { shape?: object }).shape ?? {},
		);
		const optional = Object.fromEntries(
			inputs.filter((n) => !(n in c.args)).map((n) => [n, undefined]),
		);
		mock.mockReset().mockImplementation(async () => Response.json(c.response));
		// Only the request counts here.
		await call(c.id, { ...optional, ...c.args }).catch(() => undefined);
		const [address, init] = mock.mock.calls[0]!;
		expect(decodeURIComponent(String(address))).not.toContain('undefined');
		if (init?.body instanceof URLSearchParams || typeof init?.body === 'string')
			expect(String(init.body)).not.toContain('undefined');
	}
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(plandayEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = plandayEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes only a blank answer for a finished change where nothing is documented', async () => {
	const quiet = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			(routes[c.id] as Route).empty &&
			plandayEndpointSchemas[c.id].output.safeParse(null).success,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeNull();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['false', 'a shape this operation does not know'],
			['0', 'a shape this operation does not know'],
			['"Failed"', 'a shape this operation does not know'],
			['[]', 'a shape this operation does not know'],
			// Not documented, so it is no plain success. The change may well be made.
			['{"unknown":1}', 'a shape this operation does not know'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockClear().mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
		expect(mock).toHaveBeenCalledTimes(1);
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_api_key: async () => 'stored',
			get_app_id: async () => 'app',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'absenceRecords.decline': ['id'],
	'absenceRequests.approve': ['id'],
	'absenceRequests.deny': ['id'],
	'absenceAccounts.getBalance': ['id'],
	'absenceAccountTypes.getAccrued': ['id'],
	'absenceAccountTypes.updateAccrued': ['id'],
	'absenceAccountTypes.delete': ['id'],
	'absenceAccounts.listAdjustments': ['accountId'],
	'absenceAccounts.adjust': ['accountId'],
	'absenceAccounts.listTransactions': ['accountId'],
	'absenceAccounts.addTransaction': ['accountId'],
	'contractRules.get': ['contractRuleId'],
	'contractRules.getForEmployee': ['employeeId'],
	'contractRules.assign': ['employeeId'],
	'dataSets.listValues': ['id'],
	'dataSets.replaceValues': ['id'],
	'dataSets.setValues': ['id'],
	'metrics.getValues': ['id'],
	'employeeImages.get': ['employeeId', 'customPropertyName'],
	'employeeImages.create': ['employeeId', 'customPropertyName'],
	'employeeImages.update': ['employeeId', 'customPropertyName'],
	'employeeImages.delete': ['employeeId', 'customPropertyName'],
	'departments.get': ['id'],
	'departments.update': ['id'],
	'departments.delete': ['id'],
	'departments.listEmployees': ['id'],
	'employees.reactivate': ['employeeId'],
	'employees.get': ['employeeId'],
	'employees.update': ['employeeId'],
	'employees.updateEmployment': ['employeeId'],
	'employees.deactivate': ['employeeId'],
	'employees.invite': ['employeeId'],
	'employees.changeUsername': ['employeeId'],
	'employees.sendPasswordReset': ['employeeId'],
	'employeeGroups.get': ['id'],
	'employeeGroups.update': ['id'],
	'employeeGroups.delete': ['id'],
	'employeeGroups.listEmployees': ['id'],
	'employees.getHistory': ['employeeId'],
	'salaryAllocations.get': ['employeeId'],
	'salaryAllocations.listHistory': ['employeeId'],
	'salaryAllocations.turnOff': ['employeeId'],
	'salaryAllocations.setMonthlySalary': ['employeeId'],
	'salaryAllocations.setScheduledHours': ['employeeId'],
	'salaryAllocations.setBusinessDays': ['employeeId'],
	'payRates.getDefault': ['employeeGroupId'],
	'payRates.setDefault': ['employeeGroupId'],
	'salaries.listHistory': ['employeeId'],
	'salaries.get': ['employeeId'],
	'salaries.set': ['employeeId'],
	'payRates.get': ['employeeGroupId', 'employeeId'],
	'payRates.listHistory': ['employeeGroupId', 'employeeId'],
	'payRates.set': ['employeeGroupId'],
	'payRates.listForEmployee': ['employeeId'],
	'salaryIdentifiers.get': ['employeeId'],
	'salaryIdentifiers.set': ['employeeId'],
	'salaryIdentifiers.getForDepartment': ['employeeId', 'departmentId'],
	'salaryIdentifiers.setForDepartment': ['employeeId', 'departmentId'],
	'punchClock.listBreaks': ['punchClockShiftId'],
	'punchClock.startBreak': ['punchClockShiftId'],
	'punchClock.endBreak': ['punchClockShiftId'],
	'punchClock.getBreakAccess': ['punchClockShiftId'],
	'punchClock.getByShift': ['shiftId'],
	'punchClock.punchInEmployee': ['employeeId'],
	'punchClock.punchOutEmployee': ['employeeId'],
	'revenueUnits.update': ['id'],
	'revenueUnits.listForDepartment': ['departmentId'],
	'availabilities.listForEmployee': ['employeeId'],
	'availabilities.create': ['employeeId'],
	'availabilities.update': ['employeeId', 'availabilityId'],
	'availabilities.delete': ['employeeId', 'availabilityId'],
	'positions.get': ['positionId'],
	'positions.update': ['positionId'],
	'positions.delete': ['positionId'],
	'shifts.getHistory': ['shiftId'],
	'shifts.approveRequest': ['shiftId', 'employeeId'],
	'shifts.declineRequest': ['shiftId', 'employeeId'],
	'shifts.get': ['shiftId'],
	'shifts.update': ['shiftId'],
	'shifts.delete': ['shiftId'],
	'shifts.approve': ['shiftId'],
	'shifts.assign': ['shiftId'],
	'shifts.approveSwap': ['shiftId'],
	'shifts.declineSwap': ['shiftId'],
	'shiftTypes.update': ['id'],
	'timeAndCost.get': ['departmentId'],
	'sections.create': ['departmentId'],
	'sections.update': ['departmentId', 'sectionId'],
	'sections.delete': ['departmentId', 'sectionId'],
	'securityGroups.listMemberships': ['userId'],
};
const LISTS: readonly Id[] = [
	'absenceRecords.list',
	'absenceRequests.list',
	'absenceTypes.list',
	'absenceAccounts.listBalances',
	'absenceAccounts.list',
	'absenceAccountTypes.list',
	'absenceAccounts.listAdjustments',
	'absenceAccounts.listTransactions',
	'contractRules.list',
	'dataSets.list',
	'dataSets.listValues',
	'metrics.list',
	'countries.list',
	'departments.list',
	'departments.listEmployees',
	'employees.listDeactivated',
	'employees.list',
	'employees.listSupervisors',
	'employeeGroups.list',
	'employeeGroups.listEmployees',
	'employees.getHistory',
	'employeeTypes.list',
	'terminationTypes.list',
	'salaryIdentifiers.get',
	'payroll.query',
	'punchClock.listBreaks',
	'punchClock.listTodaysShifts',
	'punchClock.list',
	'budgets.list',
	'revenue.list',
	'revenueUnits.list',
	'revenueUnits.listForDepartment',
	'availabilities.list',
	'availabilities.listForEmployee',
	'positions.list',
	'scheduleDays.list',
	'shifts.getHistory',
	'shifts.listRequests',
	'shifts.list',
	'shifts.listDeleted',
	'shifts.listStatuses',
	'shifts.listSwaps',
	'shiftTypes.list',
	'skills.listForScheduling',
	'sections.list',
	'sections.listColors',
	'timesheets.list',
	'timesheets.recalculate',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [
	'employeeImages.create',
	'employeeImages.update',
	'employeeImages.get',
];
