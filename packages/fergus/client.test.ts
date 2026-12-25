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
// The data differs per operation, and some tests answer in a wrong shape, so no single type fits.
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
			sections: [
				{
					name: 'A',
					sectionLineItemMultiplier: 1,
					lineItems: [{ ...book, itemPrice: 80 }],
				},
			],
		}),
	).rejects.toThrow('Leave out itemPrice');
	expect(mock).not.toHaveBeenCalled();
});

test('checks the lines and sections of a quote alike at any depth', async () => {
	/** Puts a section inside three others. */
	const deep = (inner: object, more: object = {}) =>
		[1, 2, 3].reduce<object>(
			(section, n) => ({ name: `S${n}`, ...more, sections: [section] }),
			inner,
		);
	const create = (inner: object) =>
		api.quotes.create({
			jobId: 1042,
			title: 'Bathroom',
			dueDays: 30,
			sections: [deep(inner)],
		} as never);
	const at = 'sections.0.sections.0.sections.0.sections.0';
	for (const [inner, place] of [
		[7, at],
		[{}, `${at}.name`],
		[{ name: 'A', colour: 'red' }, at],
		[{ name: 'A', lineItems: [{ itemQuantity: '2' }] }, 'itemQuantity'],
		[{ name: 'A', lineItems: [{ itemName: 5 }] }, 'itemName'],
		[{ name: 'A', lineItems: [{ itemNmae: 'Tap' }] }, 'lineItems.0'],
	] as const)
		await expect(create(inner as object)).rejects.toThrow(place);
	const update = (inner: object, more: object) =>
		api.quotes.updateDraft({
			jobId: 1042,
			quoteId: 640,
			sections: [deep(inner, more)],
		} as never);
	const once = { sectionLineItemMultiplier: 1 };
	// Fergus would count a section once when its multiplier is missing.
	await expect(update({ name: 'A' }, once)).rejects.toThrow(
		`${at}.sectionLineItemMultiplier: Give sectionLineItemMultiplier`,
	);
	await expect(update({ name: 'A', ...once }, {})).rejects.toThrow(
		'Give sectionLineItemMultiplier',
	);
	expect(mock).not.toHaveBeenCalled();
	const line = { itemName: 'Tap', itemQuantity: 2, itemPrice: 80.5 };
	reply({ id: 640 });
	await create({ name: 'A', lineItems: [line] });
	expect(sent().sections).toEqual([deep({ name: 'A', lineItems: [line] })]);
	reply({ id: 640 });
	const thrice = { name: 'A', sectionLineItemMultiplier: 3, lineItems: [line] };
	await update(thrice, once);
	expect(sent().sections).toEqual([deep(thrice, once)]);
});

test('takes no reply in another shape for a finished change', async () => {
	const accept = () => api.quotes.accept({ quoteId: '640', acceptedBy: 'Ana' });
	const done = { id: 640, versionNumber: 1, jobId: 1042 };
	reply(done);
	expect(await accept()).toMatchObject({ data: done });
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await accept()).toBeNull();
	for (const body of [
		{},
		[],
		true,
		{ result: 'success' },
		{ result: 'success', data: null },
		{ result: 'success', data: 'private' },
		{ result: 'success', data: {} },
		{ result: 'success', data: { ...done, id: ['private'] } },
	]) {
		mock.mockResolvedValueOnce(Response.json(body));
		const error: Error = await accept().then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('a shape this operation does not know');
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
	// Fergus names the outcome beside the data.
	mock.mockResolvedValueOnce(Response.json({ result: 'failed', data: done }));
	await expect(accept()).rejects.toThrow('the answer reports an error');
	// A record without its id is no record.
	reply({ description: 'Order the tiles' }, 201);
	await expect(
		api.tasks.create({ description: 'Order the tiles' }),
	).rejects.toThrow('at data.id');
});

test('replacing a contact or a custom field says what happens to every part', async () => {
	const contact = {
		contactId: 733,
		firstName: 'Ana',
		contactItems: [
			{ contactType: 'email' as const, contactValue: 'ana@example.com' },
		],
	};
	await expect(
		api.contacts.replace({ ...contact, isMain: false } as never),
	).rejects.toThrow('isBilling');
	await expect(
		api.contacts.replace({ ...contact, isBilling: true } as never),
	).rejects.toThrow('isMain');
	const field = {
		entityType: 'job' as const,
		id: '9',
		label: 'Colour',
		required: true,
	};
	await expect(
		api.customFields.replace({ ...field, validation: null } as never),
	).rejects.toThrow('options');
	await expect(
		api.customFields.replace({ ...field, options: ['Blue'] } as never),
	).rejects.toThrow('validation');
	expect(mock).not.toHaveBeenCalled();
	reply({ id: 733 });
	await api.contacts.replace({ ...contact, isMain: false, isBilling: false });
	expect(sent()).toMatchObject({ isMain: false, isBilling: false });
	reply({ id: '9' });
	await api.customFields.replace({ ...field, options: null, validation: null });
	expect(sent()).toEqual({
		label: 'Colour',
		required: true,
		options: null,
		validation: null,
	});
});

test('takes the start of the calendar in every form that Fergus shows', async () => {
	for (const filterDateFrom of [
		'2025-12-02T00:00:00+13:00',
		'2025-12-02T00:00:00+1300',
		'2026-02-02T00:00:00Z',
		'2026-02-02T00:00:00',
	]) {
		reply([]);
		await api.calendarEvents.list({ filterDateFrom });
		const [address] = mock.mock.calls.at(-1)!;
		expect(new URL(String(address)).searchParams.get('filterDateFrom')).toBe(
			filterDateFrom,
		);
	}
	mock.mockClear();
	for (const filterDateFrom of [
		'tomorrow',
		'2026-02-30T00:00:00',
		'2026-02-02',
	])
		await expect(api.calendarEvents.list({ filterDateFrom })).rejects.toThrow(
			'Give a date and time',
		);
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
