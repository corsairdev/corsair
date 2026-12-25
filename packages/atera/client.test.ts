import { createCorsair } from 'corsair/core';
import { atera } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const {
	account,
	agents,
	contacts,
	contracts,
	customers,
	devices,
	products,
	tickets,
} = createCorsair({
	plugins: [atera({ key: 'fixture-token', permissions: { mode: 'open' } })],
}).atera.api;
// A reply can be anything, also what Atera never documents.
const reply = (body: unknown, status = 200) =>
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
const body = (call = 0) => JSON.parse(String(mock.mock.calls[call]![1]?.body));

test('says what to do about a wrong token and a missing permission', async () => {
	// Atera answers a wrong token with 401 and nothing else.
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	const wrong = account.get({});
	await expect(wrong).rejects.toMatchObject({ status: 401 });
	await expect(wrong).rejects.toThrow('make an API token in Atera');
	mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(account.get({})).rejects.toThrow('lacks the permission');
});

test('names the fields of a refusal, not what is said about them', async () => {
	reply({ title: 'Ann', status: 400, errors: { Email: ['Ann'] } }, 400);
	const failed = contacts.create({ Email: 'x', CustomerID: 1 });
	await expect(failed).rejects.toThrow('Check Email.');
	await expect(failed).rejects.not.toThrow('Ann');
});

test('says in every comment who can see it', async () => {
	for (let i = 0; i < 3; i++) reply({ ActionID: 1 }, 201);
	const by = { ticketId: 8841, CommentText: 'Done.', TechnicianId: 21 };
	await tickets.addInternalNote(by);
	await tickets.reply(by);
	await tickets.addContactComment({
		ticketId: 8841,
		CommentText: 'Thanks',
		EnduserId: 5520,
	});
	expect([body(0), body(1), body(2)]).toEqual([
		{
			CommentText: 'Done.',
			TechnicianCommentDetails: { TechnicianId: 21, IsInternal: true },
		},
		{
			CommentText: 'Done.',
			TechnicianCommentDetails: { TechnicianId: 21, IsInternal: false },
		},
		{ CommentText: 'Thanks', EnduserCommentDetails: { EnduserId: 5520 } },
	]);
	const visible = { ...by, IsInternal: false };
	await expect(tickets.addInternalNote(visible)).rejects.toThrow(
		'no field IsInternal',
	);
});

test('sends an attachment with its name and content', async () => {
	reply({ ActionID: 1 }, 201);
	const file = {
		base64: 'aGk=',
		filename: 'plan.txt',
		contentType: 'text/plain',
	};
	await customers.addAttachment({ CustomerId: 312, file });
	expect(body()).toEqual({
		CustomerId: 312,
		Name: 'plan.txt',
		ContentBase64: 'aGk=',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.atera.com/api/v3/customers/attachments',
	);
	expect(mock.mock.calls[0]![1]?.method).toBe('POST');
	await expect(
		customers.addAttachment({
			CustomerId: 312,
			file: { ...file, filename: 'plan' },
		}),
	).rejects.toThrow('extension');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('leaves the community name out of every SNMP device', async () => {
	const device = { DeviceID: 903, Hostname: 'switch', Community: 'private' };
	const shown = { DeviceID: 903, Hostname: 'switch' };
	reply({ items: [device], page: 1 });
	reply(device);
	reply(device);
	expect(await devices.listSnmp({})).toEqual({ items: [shown], page: 1 });
	expect(await devices.getSnmp({ deviceId: 903 })).toEqual(shown);
	expect(
		await devices.getSnmpByGuid({
			deviceGuid: '3f1b6c0e-7a52-4c8d-9b1e-2d4f6a8c0e12',
		}),
	).toEqual(shown);
	reply([device]);
	await expect(devices.getSnmp({ deviceId: 903 })).rejects.toThrow('shape');
});

test('refuses what Atera would take the wrong way, before anything is sent', async () => {
	const text = { TicketTitle: 'Printer', Description: 'Error 50' };
	await expect(tickets.create(text)).rejects.toThrow('EndUserID');
	// -1 hands a ticket to Autopilot, which answers the contact.
	await expect(
		tickets.update({ ticketId: 1, TechnicianContactID: -1 }),
	).rejects.toThrow('Autopilot');
	await expect(
		tickets.update({ ticketId: 1, TechnicianContactID: '-1' }),
	).rejects.toThrow('Autopilot');
	for (const nothing of [{}, { TicketPriority: undefined }])
		await expect(tickets.update({ ticketId: 1, ...nothing })).rejects.toThrow(
			'at least one value',
		);
	await expect(
		tickets.listBillableDurations({ ticketIds: [] }),
	).rejects.toThrow('ticketIds');
	const archived = { contactId: 1, Archived: true };
	await expect(contacts.update(archived)).rejects.toThrow('no field Archived');
	await expect(
		customers.list({ FromLastModifiedDate: '2027-01-15T08:30:00Z' }),
	).rejects.toThrow('FromLastModifiedDate');
	const work = {
		ticketId: 1,
		TechnicianEmail: 'tech@example.com',
		Billiable: true,
		OnCustomerSite: false,
	};
	await expect(
		tickets.addWorkHours({
			...work,
			StartWorkHour: '2027-01-15T10:00:00Z',
			EndWorkHour: '2027-01-15T09:00:00Z',
		}),
	).rejects.toThrow('EndWorkHour');
	expect(mock).not.toHaveBeenCalled();
});

test('does not delete or merge a ticket through its status', async () => {
	const status = { ticketId: 1, TicketStatus: 'Deleted' };
	await expect(tickets.update(status as never)).rejects.toThrow(
		'no field TicketStatus',
	);
	for (const TicketStatus of ['Deleted', 'merged', ' DELETED '])
		await expect(
			tickets.setStatus({ ticketId: 1, TicketStatus }),
		).rejects.toThrow('use tickets.delete');
	for (const nothing of [{}, { TicketStatus: ' ' }, { TicketStatus: null }])
		await expect(
			tickets.setStatus({ ticketId: 1, ...nothing } as never),
		).rejects.toThrow('TicketStatus');
	expect(mock).not.toHaveBeenCalled();
	reply({ ActionID: 1 });
	await tickets.setStatus({ ticketId: 1, TicketStatus: 'Resolved' });
	expect(body()).toEqual({ TicketStatus: 'Resolved' });
});

test('takes null and 0 for no choice', async () => {
	const text = { TicketTitle: 'Printer', Description: 'Error 50' };
	await expect(tickets.create({ ...text, EndUserID: null })).rejects.toThrow(
		'EndUserID',
	);
	await expect(
		contacts.create({ Email: 'ann@example.com', CustomerID: null }),
	).rejects.toThrow('CustomerID');
	await expect(
		agents.setRelations({ agentId: 1, CustomerId: 0 }),
	).rejects.toThrow('There is no id 0');
	const moved = { contactId: 1, CustomerID: 5 };
	await expect(contacts.update(moved as never)).rejects.toThrow(
		'no field CustomerID',
	);
	expect(mock).not.toHaveBeenCalled();
});

test('asks for what Atera would fill in with 0 or false', async () => {
	const device = { Name: 'Switch', CustomerID: 1, MonitoringAgentID: 2 };
	const host = { ...device, Hostname: '192.168.1.20' };
	await expect(
		devices.createSnmp({ ...host, Monitored: true } as never),
	).rejects.toThrow('Port');
	await expect(devices.createGeneric(host as never)).rejects.toThrow(
		'Monitored',
	);
	for (const Ports of [[], [{}]])
		await expect(
			devices.createTcp({ ...host, Monitored: true, Ports } as never),
		).rejects.toThrow('Ports');
	await expect(
		products.create({ Description: 'Charger' } as never),
	).rejects.toThrow('Amount');
	const contract = {
		ContractName: 'Support',
		CustomerID: 1,
		ContractType: 'Hourly' as const,
		Active: true,
		Taxable: false,
		Default: false,
	};
	await expect(contracts.create(contract)).rejects.toThrow('HourlyContract');
	await expect(
		contracts.create({ ...contract, HourlyContract: {} } as never),
	).rejects.toThrow('HourlyContract.HourlyRateID');
	expect(mock).not.toHaveBeenCalled();
});
