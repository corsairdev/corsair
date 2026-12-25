import { onfleet } from './index';

const plugin = onfleet({ key: 'fixture' });
const answer = (status: number, body: object) =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
const call = (group: string, name: string, args: object) =>
	// The tree is read by name here.
	Reflect.get(Reflect.get(plugin.endpoints!, group), name)(
		{ key: JSON.stringify({ key: 'fixture' }), options: {} },
		args,
	);
afterEach(() => jest.restoreAllMocks());

it('puts the place in the list before the task ids', async () => {
	const fetch = answer(200, { id: 'a', timeCreated: 1, tasks: ['a~1'] });
	await call('containers', 'insertTasks', {
		type: 'teams',
		id: 'K3FXFtJj2FtaO2~H60evRrDc',
		index: -1,
		taskIds: ['a~1'],
	});
	const [url, init] = fetch.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://onfleet.com/api/v2/containers/teams/K3FXFtJj2FtaO2~H60evRrDc',
	);
	expect(init!.body).toBe('{"tasks":[-1,"a~1"]}');
});

it('says what an error number means and keeps the values of the request out', async () => {
	// Onfleet's own example of a duplicate, which repeats the phone number.
	answer(400, {
		code: 'InvalidContent',
		message: {
			error: 1004,
			message: 'The value of a parameter must be unique.',
			cause: { type: 'duplicateKey', key: 'phone', value: '+14155552299' },
			request: '6e2ed8a5',
		},
	});
	const error = await call('teams', 'create', {
		name: 'A',
		workers: [],
		managers: [],
	}).catch((e: Error) => e);
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).toMatch(/1004.*already one.*Check phone/);
	expect(error.message).not.toContain('+14155552299');
});

it('hands over what stops an optimization that got no id', async () => {
	const issues = [{ type: 'error', message: 'No driver is available' }];
	answer(200, { issues });
	await expect(
		call('optimizations', 'schedule', {
			tasks: ['a~1'],
			teams: { 'b~1': ['c~1'] },
			date: 1793376000000,
			timezone: 'America/Los_Angeles',
		}),
	).resolves.toEqual({ issues });
});

it('accepts a driver with only the fields asked for', async () => {
	answer(200, { name: 'Sam Lee' });
	await expect(
		call('workers', 'get', { id: 'c~1', filter: ['name'] }),
	).resolves.toEqual({ name: 'Sam Lee' });
});

it('hides the values in the address of a webhook, and never saves the mark', async () => {
	const url = 'https://me:pw@example.org/hook?token=private&b';
	const shown = 'https://[set]@example.org/hook?token=[set]&[set]';
	const fetch = answer(200, [{ id: 'a', url }]);
	await expect(call('webhooks', 'list', {})).resolves.toMatchObject([
		{ url: shown },
	]);
	await expect(
		call('webhooks', 'update', { id: 'a', url: shown }),
	).rejects.toThrow('stands for a value');
	await expect(
		call('webhooks', 'update', { id: 'a', url: encodeURI(shown) }),
	).rejects.toThrow('stands for a value');
	expect(fetch).toHaveBeenCalledTimes(1);
	// Only the address is shown with the mark, so a name can hold it.
	fetch.mockClear();
	answer(200, { id: 'a', url });
	await call('webhooks', 'update', { id: 'a', name: 'Ready [set]' });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('turns text messages on again only in its own operation', async () => {
	const fetch = answer(200, { id: 'a' });
	await expect(
		call('recipients', 'update', { id: 'a', skipSMSNotifications: false }),
	).rejects.toThrow('skipSMSNotifications');
	expect(fetch).not.toHaveBeenCalled();
	await call('recipients', 'update', { id: 'a', skipSMSNotifications: true });
	await call('recipients', 'allowMessages', { id: 'a' });
	expect(fetch.mock.calls.map(([, init]) => init!.body)).toEqual([
		'{"skipSMSNotifications":true}',
		'{"skipSMSNotifications":false}',
	]);
	const meta = plugin.endpointMeta!;
	expect(meta['recipients.allowMessages']).toMatchObject({
		riskLevel: 'destructive',
	});
	expect(meta['recipients.update']).toMatchObject({ riskLevel: 'write' });
	expect(meta['hubs.create']).toMatchObject({ riskLevel: 'destructive' });
});

it('refuses the trigger numbers Onfleet does not have', async () => {
	const fetch = answer(200, { id: 'a' });
	const hook = { url: 'https://example.org/hook', name: 'A' };
	for (const trigger of [11, 21, 32]) {
		await expect(
			call('webhooks', 'create', { ...hook, trigger }),
		).rejects.toThrow('trigger');
		await expect(
			call('webhooks', 'update', { id: 'a', trigger }),
		).rejects.toThrow('trigger');
	}
	expect(fetch).not.toHaveBeenCalled();
});
