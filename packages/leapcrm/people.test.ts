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
	mock().mockResolvedValueOnce(
		Response.json({
			message: 'Job Price update request saved successfully.',
			job_price_request: { id: 1 },
		}),
	);
	await expect(
		endpoints.jobs.setPrice(ctx, { job_id: 1, body: { amount: 10 } }),
	).resolves.toMatchObject({
		job_price_request: { id: 1 },
	});
	// Leap answers this with 200.
	mock().mockResolvedValueOnce(
		Response.json({ error: { status_code: 412, message: 'private' } }),
	);
	await expect(
		endpoints.jobs.setPrice(ctx, { job_id: 1, body: { amount: 10 } }),
	).rejects.toThrow('failed with 412');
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
