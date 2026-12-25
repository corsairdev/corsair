import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { fergus } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [fergus({ key: 'fixture-token', permissions: { mode: 'open' } })],
}).fergus;
const reply = (data: unknown, status = 200) =>
	mock.mockResolvedValueOnce(
		Response.json({ result: 'success', data }, { status }),
	);
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));

test('a job is complete or a draft', async () => {
	const jobType = 'Charge Up' as const;
	for (const args of [
		{ jobType },
		{ jobType, title: 'Fix it' },
		{ jobType, isDraft: true },
	])
		await expect(api.jobs.create(args)).rejects.toThrow('A job needs title');
	expect(mock).not.toHaveBeenCalled();
	reply({ id: 1042 }, 201);
	await api.jobs.create({ jobType, isDraft: true, title: 'Fix it' });
	expect(sent()).toEqual({ jobType, isDraft: true, title: 'Fix it' });
});

test('sends no body and text/plain where Fergus wants that', async () => {
	reply({ id: 1042 });
	await api.jobs.finalise({ jobId: 1042 });
	const [, init] = mock.mock.calls[0]!;
	expect(init?.method).toBe('PUT');
	expect(init?.body).toBeUndefined();
	expect(new Headers(init?.headers).get('Content-Type')).toBe('text/plain');
});

test('downloads a file from its signed address without the token', async () => {
	const address = 'https://bucket.s3.amazonaws.com/plan.pdf?X-Amz-Signature=ab';
	mock
		.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { Location: address } }),
		)
		.mockResolvedValueOnce(
			new Response('Hello', { headers: { 'Content-Type': 'application/pdf' } }),
		);
	expect(await api.attachments.download({ id: '9' })).toMatchObject({
		byteLength: 5,
		contentType: 'application/pdf',
	});
	const [ask, get] = mock.mock.calls;
	expect(String(ask![0])).toBe('https://api.fergus.com/attachments/9/download');
	expect(ask![1]?.redirect).toBe('manual');
	expect(new Headers(ask![1]?.headers).get('Authorization')).toBe(
		'Bearer fixture-token',
	);
	expect(String(get![0])).toBe(address);
	expect(JSON.stringify(get![1] ?? {})).not.toContain('fixture-token');
});

test('explains a refused or broken download without its address', async () => {
	const refusal = () => Response.json({ error: 'not_found' }, { status: 404 });
	mock.mockResolvedValueOnce(refusal());
	const missing = await api.attachments
		.download({ id: '9' })
		.catch((e: Error) => e);
	expect(missing).toBeInstanceOf(ApiError);
	expect(missing).toMatchObject({ status: 404 });
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(
		new Response('{}', { status: 429, headers: { 'Retry-After': '120' } }),
	);
	await expect(api.attachments.download({ id: '9' })).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	expect(mock).toHaveBeenCalledTimes(2);
	mock
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { Location: 'https://bucket.s3.amazonaws.com/a?sig=private' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	const broken = await api.attachments
		.download({ id: '9' })
		.catch((e: Error) => e);
	expect(String(broken)).toContain('could not be read');
	expect(String(broken)).not.toContain('private');
});

test('names a record that exists already', async () => {
	mock.mockResolvedValueOnce(
		new Response('{}', {
			status: 303,
			headers: { Location: 'https://api.fergus.com/customers/311' },
		}),
	);
	await expect(
		api.customers.create({
			customerFullName: 'Ana Ruiz',
			mainContact: { firstName: 'Ana' },
		}),
	).rejects.toThrow('this customer exists already, with id 311');
	expect(mock.mock.calls[0]![1]?.redirect).toBe('manual');
});

test('takes a variation, an empty custom field and no empty list of people', async () => {
	mock.mockResolvedValue(Response.json({ data: { id: 1 } }));
	await api.jobs.create({ jobType: 'Charge Up', parentJobId: 1042 });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		jobType: 'Charge Up',
		parentJobId: 1042,
	});
	await expect(
		api.calendarEvents.update({
			frequency: 'NEVER',
			calendarEventId: 805,
			startTime: '2027-06-01T08:00:00Z',
			endTime: '2027-06-01T10:00:00Z',
			eventTitle: 'Fit the cylinder',
			linkedUserIds: [],
		}),
	).rejects.toThrow('nobody has the event');
	expect(
		endpointSchemas['customFieldValues.setMany'].input.safeParse({
			entityType: 'job',
			records: [{ entityId: 1042, values: { colour: null } }],
		}).success,
	).toBe(true);
});

test('an event keeps its people, and stock is one kind or the other', async () => {
	const event = {
		calendarEventId: 805,
		startTime: '2027-06-01T08:00:00Z',
		endTime: '2027-06-01T10:00:00Z',
		eventTitle: 'Fit the cylinder',
		frequency: 'NEVER' as const,
	};
	await expect(api.calendarEvents.update(event)).rejects.toThrow(
		'nobody has the event',
	);
	await expect(
		api.stock.add({ jobPhaseId: 88, itemQuantity: 1 }),
	).rejects.toThrow('Give priceBookLineItemId');
	await expect(
		api.stock.add({
			jobPhaseId: 88,
			itemQuantity: 1,
			priceBookLineItemId: 7,
			itemPrice: 5,
		}),
	).rejects.toThrow('Give priceBookLineItemId');
	expect(mock).not.toHaveBeenCalled();
	for (const id of [
		'calendarEvents.update',
		'customers.replace',
		'contacts.replace',
		'quotes.updateDraft',
		'quotes.publish',
		'quotes.accept',
		'users.setRates',
		'tasks.setAssignees',
		'customFieldValues.setMany',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	await expect(
		api.users.update({ userId: 12, payRate: 40 } as never),
	).rejects.toThrow('there is no field payRate');
});

test('explains a refusal without its message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'Bad Request', message: 'private', statusCode: 400 },
			{ status: 400 },
		),
	);
	const error = await api.tasks.complete({ taskId: 66 }).catch((e: Error) => e);
	expect(error).toMatchObject({ status: 400 });
	expect(String(error)).toContain('request was not accepted');
	expect(String(error)).not.toContain('private');
	mock.mockResolvedValueOnce(
		Response.json({ error: 'unauthorized' }, { status: 401 }),
	);
	await expect(api.account.get({})).rejects.toThrow('365 days');
});

test('refuses a price beside a price book line, at any depth', async () => {
	const book = { priceBookLineItemId: 5 };
	const quote = (...lineItems: object[]) =>
		api.quotes.create({
			jobId: 1042,
			title: 'Bathroom',
			dueDays: 30,
			sections: [
				{
					name: 'A',
					sections: [{ name: 'B', sections: [{ name: 'C', lineItems }] }],
				},
			],
		} as never);
	for (const extra of [
		{ itemPrice: 80 },
		{ itemName: 'Tap' },
		{ itemCost: 1 },
		{ salesAccountId: 3 },
		{ isLabour: false },
	])
		await expect(quote({ ...book, ...extra })).rejects.toThrow(
			'the price book sets it',
		);
	await expect(quote({ itemName: 'Tap', discountRate: 10 })).rejects.toThrow(
		'as a fraction',
	);
	await expect(
		api.quotes.updateDraft({
			jobId: 1042,
			quoteId: 640,
			sections: [{ name: 'A', lineItems: [{ ...book, itemPrice: 80 }] }],
		}),
	).rejects.toThrow('Leave out itemPrice');
	expect(mock).not.toHaveBeenCalled();
});

test('asks whether an event repeats, so that a change does not end it', async () => {
	const event = {
		calendarEventId: 805,
		startTime: '2027-06-01T08:00:00Z',
		endTime: '2027-06-01T10:00:00Z',
		eventTitle: 'Service',
		userId: 12,
	};
	await expect(api.calendarEvents.update(event as never)).rejects.toThrow(
		'frequency',
	);
	await expect(
		api.calendarEvents.update({
			...event,
			frequency: 'WEEKLY',
			repeatEndType: 'AFTER',
		}),
	).rejects.toThrow('Give repeatCount');
	await expect(
		api.contacts.create({
			contactType: 'CUSTOMER',
			customerId: 311,
			firstName: 'Ana',
			email: 'ana@example.com',
			isMain: true,
		}),
	).rejects.toThrow('customers.replace');
	expect(mock).not.toHaveBeenCalled();
});
