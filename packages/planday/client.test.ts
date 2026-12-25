import { createCorsair } from 'corsair/core';
import { planday } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
// A reply can be anything, also what Planday never documents.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
const granted = (access_token: string) =>
	json({ access_token, expires_in: 3600 });
// The example of the reference: https://openapi.planday.com/guides/errors
const wrong = () =>
	json(
		{
			title: 'Authentication Failed',
			status: 401,
			detail: 'Bearer token could not be validated or is missing.',
			instance: 'https://openapi.planday.com/hr/v1.0/departments',
		},
		401,
	);
// Tokens are kept per saved sign-in, so each test uses its own.
let count = 0;
const app = () =>
	createCorsair({
		plugins: [
			planday({
				key: `refresh-${count++}`,
				appId: 'app-id',
				permissions: { mode: 'open' },
			}),
		],
	}).planday.api;
const bearer = (call: number) =>
	new Headers(mock.mock.calls[call]![1]?.headers).get('Authorization');
const body = (call: number) =>
	JSON.parse(String(mock.mock.calls[call]![1]?.body));

test('gets one token for calls at the same time and renews a refused one once', async () => {
	const { departments, shifts } = app();
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(json({ data: [] }))
		.mockResolvedValueOnce(json({ data: [] }));
	await Promise.all([departments.list({}), departments.list({ offset: 50 })]);
	expect(mock).toHaveBeenCalledTimes(3);
	expect([bearer(1), bearer(2)]).toEqual([
		'Bearer session-one',
		'Bearer session-one',
	]);
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(granted('session-two'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(shifts.delete({ shiftId: 1 })).resolves.toBeNull();
	expect(bearer(5)).toBe('Bearer session-two');
	mock
		.mockResolvedValueOnce(wrong())
		.mockResolvedValueOnce(granted('session-three'))
		.mockResolvedValueOnce(wrong());
	const failed = shifts.delete({ shiftId: 1 });
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('no longer valid');
	expect(mock).toHaveBeenCalledTimes(9);
});

test.each(['invalid_grant', 'invalid_client'])(
	'takes %s at the sign-in for a wrong key, with status 401',
	async (error) => {
		mock.mockResolvedValueOnce(json({ error }, 400));
		const failed = app().portal.get({});
		await expect(failed).rejects.toMatchObject({ status: 401 });
		await expect(failed).rejects.toThrow('Application ID or Token is wrong');
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

test('keeps any other fault of the sign-in as it is', async () => {
	for (const status of [400, 503]) {
		mock.mockResolvedValueOnce(json({ error: 'something' }, status));
		await expect(app().portal.get({})).rejects.toMatchObject({ status });
	}
});

test('names the fields of a refusal, not what is said about them', async () => {
	const { employees } = app();
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(
			json({ status: 400, detail: 'Ann', errors: { cellPhone: ['Ann'] } }, 400),
		)
		.mockResolvedValueOnce(json({ detail: 'Ann' }, 403));
	const change = { employeeId: 1, cellPhone: '1' };
	const failed = employees.update(change);
	await expect(failed).rejects.toThrow('Check cellPhone.');
	await expect(failed).rejects.not.toThrow('Ann');
	await expect(employees.update(change)).rejects.toThrow('lacks the scope');
});

test('sends custom fields beside the others', async () => {
	const { employees } = app();
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await employees.updateEmployment({
		employeeId: 1,
		departments: [5],
		customFields: { custom_146688: true, custom_164605: 5 },
	});
	expect(body(1)).toEqual({
		departments: [5],
		custom_146688: true,
		custom_164605: 5,
	});
	for (const customFields of [{ firstName: 'Ann' }, { custom_1: ['a'] }])
		await expect(
			employees.updateEmployment({ employeeId: 1, customFields } as never),
		).rejects.toThrow('customFields');
});

test('sends and reads a picture as a data address', async () => {
	const { employeeImages } = app();
	const field = { employeeId: 1, customPropertyName: 'custom_171203' };
	const data = 'data:image/png;base64,aGk=';
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(json('ok'))
		.mockResolvedValueOnce(json('ok'))
		.mockResolvedValueOnce(json(data));
	const image = {
		base64: 'aGk=',
		filename: 'me.png',
		contentType: 'image/png',
	};
	await employeeImages.create({ ...field, image });
	await employeeImages.update({ ...field, image });
	expect(
		mock.mock.calls.slice(1).map(([url, init]) => [init?.method, String(url)]),
	).toEqual(
		['POST', 'PUT'].map((method) => [
			method,
			'https://openapi.planday.com/hr/v1.0/employees/1/customfields/custom_171203/value',
		]),
	);
	expect([body(1), body(2)]).toEqual([data, data]);
	expect(await employeeImages.get(field)).toMatchObject({
		contentType: 'image/png',
		byteLength: 2,
	});
	mock.mockResolvedValueOnce(json('nothing here'));
	await expect(employeeImages.get(field)).rejects.toThrow('not a picture');
	await expect(
		employeeImages.create({
			...field,
			image: { base64: 'aGk=', filename: 'a.txt', contentType: 'text/plain' },
		}),
	).rejects.toThrow('takes a picture');
});

test('waits as long as Planday says', async () => {
	const { shifts } = app();
	mock.mockResolvedValueOnce(granted('session-one')).mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'x-ratelimit-reset': '33' },
		}),
	);
	await expect(shifts.delete({ shiftId: 1 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 33_000,
	});
});

test('keeps what is risky apart, and sends nothing when it is mixed in', async () => {
	const { employees, shifts, securityGroups, positions, contractRules } = app();
	const paid = { employeeId: 1, bankAccount: { accountNumber: '1' } };
	await expect(employees.update(paid as never)).rejects.toThrow(
		'no field bankAccount',
	);
	const custom = { employeeId: 1, customFields: { custom_1: true } };
	await expect(employees.update(custom as never)).rejects.toThrow(
		'no field customFields',
	);
	const seen = {
		departmentId: 1,
		employeeGroupId: 2,
		date: '2027-03-01',
		allowConflicts: false,
		useBreaks: true,
		isDraft: false,
	};
	await expect(shifts.createDraft(seen as never)).rejects.toThrow(
		'no field isDraft',
	);
	await expect(
		shifts.publishDrafts({ departmentId: 1, shiftIds: [] }),
	).rejects.toThrow('shiftIds');
	await expect(
		securityGroups.removeMember({ userId: 1 } as never),
	).rejects.toThrow('roleIds');
	await expect(
		positions.delete({ positionId: 1, deleteOption: 'ReplacePosition' }),
	).rejects.toThrow('replacementPositionId');
	for (const nothing of [{}, { useValidation: true }]) {
		await expect(
			employees.update({ employeeId: 1, ...nothing }),
		).rejects.toThrow('at least one value');
		await expect(
			employees.updateEmployment({ employeeId: 1, ...nothing }),
		).rejects.toThrow('at least one value');
	}
	const member = { userId: 1, roleId: 2, manageAllDepartments: false };
	for (const departments of [undefined, null, []])
		await expect(
			securityGroups.setMember({ ...member, departments }),
		).rejects.toThrow('Give departments');
	// Planday clears what is left out of an availability.
	const { absenceRequests, availabilities } = app();
	await expect(
		availabilities.update({
			employeeId: 1,
			availabilityId: 2,
			status: 'Available',
		} as never),
	).rejects.toThrow('description');
	// One of the choices deletes the shifts of the employee.
	await expect(absenceRequests.approve({ id: 1 } as never)).rejects.toThrow(
		'existingShifts',
	);
	// Without a rule, Planday would take the present one away.
	await expect(
		contractRules.assign({ employeeId: 1 } as never),
	).rejects.toThrow('contractRuleId');
	expect(mock).not.toHaveBeenCalled();
});

test('reads a wait that is given as a date', async () => {
	const now = Date.parse('2027-01-15T10:00:00Z');
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	mock.mockResolvedValueOnce(granted('session-one')).mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'Retry-After': new Date(now + 30_000).toUTCString() },
		}),
	);
	const error = await app()
		.shifts.delete({ shiftId: 1 })
		.then(
			() => undefined,
			(e: { retryAfter?: number }) => e,
		);
	clock.mockRestore();
	expect(error?.retryAfter).toBe(30_000);
});

test('takes false for no success, also where Planday documents a yes or no', async () => {
	const { employeeImages, employees, shifts, salaries, absenceAccounts } =
		app();
	const field = { employeeId: 1, customPropertyName: 'custom_171203' };
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(json(false))
		.mockResolvedValueOnce(json(false))
		.mockResolvedValueOnce(json(0))
		.mockResolvedValueOnce(json(true));
	for (const change of [
		() => employeeImages.delete(field),
		() => employees.invite({ employeeId: 1 }),
		() => shifts.approve({ shiftId: 1 }),
	])
		await expect(change()).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	await expect(employeeImages.delete(field)).resolves.toBe(true);
	// One entry or a list of them.
	const salary = {
		createdAt: '2027-01-01',
		createdByEmployeeId: 1,
		employeeId: 2,
	};
	for (const history of [salary, [salary]]) {
		mock.mockResolvedValueOnce(json(history));
		await expect(salaries.listHistory({ employeeId: 2 })).resolves.toEqual(
			history,
		);
	}
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await absenceAccounts.addTransaction({
		accountId: 1,
		externalId: 42,
		amounts: [],
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)).externalId).toBe(
		'42',
	);
});

test('never completes a saved sign-in from the options', async () => {
	const plugin = planday({ key: 'option', appId: 'option' });
	const build = (first: string | null, second: string | null) =>
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				authType: 'api_key',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => first,
					get_app_id: async () => second,
				},
			} as never,
			'endpoint',
		);
	await expect(build('saved', null)).rejects.toThrow('app_id');
	await expect(build(null, 'saved')).rejects.toThrow('api_key');
	const read = async (...saved: Parameters<typeof build>) =>
		JSON.parse(String(await build(...saved)));
	expect(await read('saved', 'saved')).toEqual({
		key: 'saved',
		appId: 'saved',
	});
	expect(await read(null, null)).toEqual({ key: 'option', appId: 'option' });
});

test("takes 0 as the caller's own reference", async () => {
	const { absenceAccounts, securityGroups } = app();
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await absenceAccounts.addTransaction({
		accountId: 1,
		externalId: '0',
		amounts: [],
	});
	expect(body(1).externalId).toBe('0');
	await expect(
		securityGroups.setMember({
			userId: 0,
			roleId: 1,
			manageAllDepartments: true,
		}),
	).rejects.toThrow('There is no id 0');
});
