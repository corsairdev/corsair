import { endpoints } from './endpoints';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.tasks.create>[0];
const mock = () => jest.spyOn(globalThis, 'fetch');
const task = { title: 'a', origin: 'b', users: [1] };
const times = {
	start_date_time: '2027-02-01 08:00:00',
	end_date_time: '2027-02-01 09:00:00',
};

it('tells nobody about a plain task or schedule', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ data: { id: 1 } }))
		.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	await endpoints.tasks.create(ctx, { body: task });
	const form = spy.mock.calls[0]![1]?.body as FormData;
	expect([
		form.get('email_notification'),
		form.get('message_notification'),
	]).toEqual(['0', '0']);
	await endpoints.schedules.create(ctx, {
		body: { title: 'a', job_id: 1, ...times },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toMatchObject({
		suppress_notifications: 1,
		suppress_calendar_sync: true,
	});
});
it('keeps other people out of the plain operations', async () => {
	const spy = mock();
	const { tasks, appointments, schedules, jobs } = endpoints;
	// never, because the input types already refuse these fields. unknown, because each
	// operation has a reply of its own, and none of these calls gets one.
	type Operation = (context: typeof ctx, args: never) => Promise<unknown>;
	const refused: [Operation, object, string][] = [
		[
			tasks.create,
			{ body: { ...task, email_notification: true } },
			'email_notification',
		],
		[tasks.create, { body: { ...task, notify_users: [1] } }, 'notify_users'],
		[
			tasks.update,
			{ task_id: 1, body: { notes: 'a', notify_users: [1] } },
			'notify_users',
		],
		[
			appointments.create,
			{ body: { title: 'a', ...times, invites: ['a@example.org'] } },
			'invites',
		],
		[
			appointments.create,
			{ body: { title: 'a', ...times, attendees: [1] } },
			'attendees',
		],
		[
			schedules.create,
			{ body: { title: 'a', job_id: 1, ...times, sub_contractor_ids: [1] } },
			'sub_contractor_ids',
		],
		[
			schedules.create,
			{ body: { title: 'a', job_id: 1, ...times, suppress_notifications: 0 } },
			'suppress_notifications',
		],
		[
			schedules.create,
			{
				body: {
					title: 'a',
					job_id: 1,
					...times,
					reminders: [{ type: 'email', minutes: 30 }],
				},
			},
			'reminders',
		],
		[
			jobs.create,
			{
				body: {
					customer_id: 1,
					description: 'a',
					trades: [1],
					sub_contractor_ids: [1],
				},
			},
			'sub_contractor_ids',
		],
	];
	for (const [run, args, field] of refused)
		await expect(run(ctx, args as never)).rejects.toThrow(
			'It does not take ' + field + '.',
		);
	expect(spy).not.toHaveBeenCalled();
});
it('empties a date of a job with null and sends switches as 1 and 0', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	await endpoints.jobs.update(ctx, {
		job_id: 1,
		body: {
			customer_id: 2,
			description: 'a',
			trades: [3, 4],
			completion_date: null,
			insurance: true,
			call_required: false,
		},
	});
	expect([...(spy.mock.calls[0]![1]?.body as URLSearchParams)]).toEqual([
		['description', 'a'],
		['trades[0]', '3'],
		['trades[1]', '4'],
		['call_required', '0'],
		['insurance', '1'],
		['completion_date', ''],
		['customer_id', '2'],
	]);
});
it('takes a price that waits for approval for done', async () => {
	const set = (reply: object) => {
		mock().mockResolvedValueOnce(Response.json(reply));
		return endpoints.jobs.setPrice(ctx, {
			job_id: 1,
			body: { amount: 10, taxable: true, tax_rate: 5 },
		});
	};
	// Both reply examples of the reference.
	const price = { id: 2607063, amount: 10, taxable: true, tax_rate: '5' };
	const request = { id: 69886, amount: '10', taxable: true, tax_rate: '5' };
	await expect(set({ job_price: price })).resolves.toMatchObject({
		job_price: price,
	});
	await expect(set({ job_price_request: request })).resolves.toMatchObject({
		job_price_request: request,
	});
	const wrong: [object, string][] = [
		[
			{ job_price_request: { ...request, amount: '999' } },
			'job_price_request.amount is 999 and not 10',
		],
		[
			{ job_price_request: { ...request, taxable: 0 } },
			'job_price_request.taxable is 0 and not true',
		],
		[
			{ job_price_request: { ...request, tax_rate: '7' } },
			'job_price_request.tax_rate is 7 and not 5',
		],
		[{ job_price_request: { id: 1 } }, 'job_price_request has no amount'],
		[{ job_price: { id: 1 } }, 'job_price has no amount'],
		[
			{ job_price: price, job_price_request: { id: 1 } },
			'job_price_request has no amount',
		],
	];
	for (const [reply, text] of wrong) {
		const stopped = set(reply);
		await expect(stopped).rejects.toThrow(
			text + '. Look at the price of the job in Leap',
		);
		await expect(stopped).rejects.not.toHaveProperty('status');
	}
	for (const name of ['job_price', 'job_price_request'])
		for (const field of ['taxable', 'tax_rate']) {
			const { [field]: _, ...rest } = { ...price } as Record<
				string,
				string | number | boolean
			>;
			await expect(set({ [name]: rest })).rejects.toThrow(
				name + ' has no ' + field + '. Look at the price',
			);
		}
	// A field that was not sent is not asked for, and a tax amount counts when Leap shows it.
	const send = (
		body: { amount: number; taxable?: boolean; tax_amount?: number },
		shown: object,
	) => {
		mock().mockResolvedValueOnce(
			Response.json({ job_price: { id: 1, amount: '10.00', ...shown } }),
		);
		return endpoints.jobs.setPrice(ctx, { job_id: 1, body });
	};
	await expect(send({ amount: 10 }, {})).resolves.toBeTruthy();
	await expect(
		send({ amount: 10, taxable: false }, { taxable: 0 }),
	).resolves.toBeTruthy();
	const taxed = { amount: 10, taxable: true, tax_amount: 2 };
	await expect(
		send(taxed, { taxable: 1, tax_rate: '20' }),
	).resolves.toBeTruthy();
	await expect(
		send(taxed, { taxable: 1, tax_amount: '2.00' }),
	).resolves.toBeTruthy();
	await expect(send(taxed, { taxable: 1, tax_amount: '3' })).rejects.toThrow(
		'job_price.tax_amount is 3 and not 2',
	);
	// Leap answers this with 200.
	mock().mockResolvedValueOnce(
		Response.json({ error: { status_code: 412, message: 'private' } }),
	);
	await expect(
		endpoints.jobs.setPrice(ctx, { job_id: 1, body: { amount: 10 } }),
	).rejects.toThrow('failed with 412');
});
it('asks to look at the job when the reply does not show its stage', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			message: 'Stage saved successfully.',
			job_workflow: { id: 1 },
			status: 200,
		}),
	);
	const moved = endpoints.jobs.moveToStage(ctx, {
		body: { job_id: 1, stage: 2 },
	});
	await expect(moved).rejects.toThrow(
		'read the stage of the job with jobs.get',
	);
	await expect(moved).rejects.not.toHaveProperty('status');
});
it('reads the status around a record, and the one in it', async () => {
	const change = () =>
		endpoints.tasks.update(ctx, { task_id: 1, body: { notes: 'a' } });
	mock().mockResolvedValueOnce(
		Response.json({ status: 'error', message: 'Not saved', data: { id: 1 } }),
	);
	await expect(change()).rejects.toThrow('tasks.update failed with 400');
	const saved = {
		status: 200,
		message: 'Task updated successfully.',
		data: { id: 1, status: 'failed' },
	};
	mock().mockResolvedValueOnce(Response.json(saved));
	await expect(change()).resolves.toEqual(saved);
	// An error beside the record is about a part of it. As a refusal it would be sent again.
	const partly = {
		message: 'Task updated successfully.',
		data: { id: 1 },
		errors: ['Line 3 was skipped'],
	};
	mock().mockResolvedValueOnce(Response.json(partly));
	await expect(change()).resolves.toEqual(partly);
	mock().mockResolvedValueOnce(
		Response.json({ message: 'Not saved', errors: ['private'] }),
	);
	await expect(change()).rejects.toThrow('tasks.update failed with 400');
});
it('believes the sentence of a delete and not the ID beside it', async () => {
	const { tasks, schedules, items, appointments } = endpoints;
	const runs = [
		() => tasks.delete(ctx, { task_id: 1 }),
		() => schedules.delete(ctx, { schedule_id: 1 }),
		() => items.delete(ctx, { item_id: 1 }),
		() =>
			appointments.setResult(ctx, {
				appointment_id: 1,
				body: {
					result_option_id: 13,
					result: [{ name: 'Product', type: 'text', value: 'Roof' }],
				},
			}),
	];
	for (const run of runs) {
		mock().mockResolvedValueOnce(
			Response.json({ id: 1, message: 'Nothing was deleted' }),
		);
		await expect(run()).rejects.toThrow('Check the outcome before retrying');
		for (const status of ['error', 'failed']) {
			mock().mockResolvedValueOnce(
				Response.json({ id: 1, status, message: 'Saved successfully.' }),
			);
			await expect(run()).rejects.toThrow('Check the outcome before retrying');
		}
		// The status of the record itself, under data, says nothing about the request.
		const good = {
			message: 'Saved successfully.',
			status: 200,
			data: { id: 1, status: 'failed' },
		};
		mock().mockResolvedValueOnce(Response.json(good));
		await expect(run()).resolves.toEqual(good);
	}
});
it('shows the link to a Google Sheet only where it is asked for', async () => {
	const reply = {
		data: [
			{
				id: 1,
				google_sheet_url: 'https://docs.google.com/spreadsheets/d/private',
				thumb: 'https://drive.google.com/thumbnail?id=private',
			},
			{ id: 2, thumb: 'https://files.example.org/2.jpg' },
		],
	};
	mock()
		.mockResolvedValueOnce(Response.json(reply))
		.mockResolvedValueOnce(Response.json(reply));
	expect(await endpoints.proposals.list(ctx, {})).toEqual({
		data: [{ id: 1 }, reply.data[1]],
	});
	expect(await endpoints.proposals.revealSheetLinks(ctx, {})).toEqual(reply);
});
