import { endpoints } from './endpoints';
import { routes } from './endpoints/routes';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.contacts.update>[0];
const mock = () => jest.spyOn(globalThis, 'fetch');
const saved = {
	text_on: 0,
	email_optin: 1,
	phone_on: '1',
	tcpa_optin_date: null,
};
const body = (spy: ReturnType<typeof mock>) =>
	JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));

it('sends the saved permissions along with a changed contact', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ first_name: 'Sam' }));
	await endpoints.contacts.update(ctx, {
		contact_id: 123,
		body: { first_name: 'Sam' },
	});
	expect(body(spy)).toEqual({
		first_name: 'Sam',
		text_on: 0,
		email_optin: 1,
		phone_on: 1,
		skip_new_notification: true,
	});
});
it('keeps the day of the agreement, but not an empty one', async () => {
	for (const [date, sent] of [
		['2026-05-01 10:00:00', '2026-05-01 10:00:00'],
		['0000-00-00 00:00:00', undefined],
	]) {
		const spy = mock()
			.mockResolvedValueOnce(Response.json({ ...saved, tcpa_optin_date: date }))
			.mockResolvedValueOnce(Response.json({ status: 4, first_name: 'Sam' }));
		await endpoints.contacts.updateSettings(ctx, {
			contact_id: 123,
			body: { status: 4, email_optin: 0, skip_new_notification: true },
		});
		expect(body(spy).tcpa_optin_date).toBe(sent);
		expect(body(spy)).toMatchObject({ status: 4, email_optin: 0, text_on: 0 });
	}
});
it.each([{}, { text_on: 1 }, [], { ...saved, text_on: 'yes' }])(
	'changes nothing when the permissions read as %j',
	async (reply) => {
		const spy = mock().mockResolvedValueOnce(Response.json(reply));
		await expect(
			endpoints.contacts.update(ctx, {
				contact_id: 123,
				body: { first_name: 'Sam' },
			}),
		).rejects.toThrow('Nothing was changed');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('works in the child account for the read and for the change', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ first_name: 'Sam' }));
	await endpoints.contacts.update(ctx, {
		contact_id: 123,
		child_account_id: 77,
		body: { first_name: 'Sam' },
	});
	expect(
		spy.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('X-Account-ID'),
		),
	).toEqual(['77', '77']);
});
it('creates a quiet contact with every message switched off', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ first_name: 'Sam' }),
	);
	await endpoints.contacts.create(ctx, {
		body: { first_name: 'Sam', last_name: 'Rivera', email: 'sam@example.org' },
	});
	expect(body(spy)).toMatchObject({
		text_on: 0,
		email_optin: 0,
		phone_on: 0,
		skip_new_notification: true,
	});
	await expect(
		endpoints.contacts.create(ctx, {
			body: {
				first_name: 'Sam',
				last_name: 'Rivera',
				email: 'sam@example.org',
				// @ts-expect-error the quiet version has no field for it
				text_on: 1,
			},
		}),
	).rejects.toThrow('It does not take text_on.');
});
it('says when a tag is still on the contact', async () => {
	const remove = () =>
		endpoints.contacts.removeTags(ctx, { contact_id: 123, body: ['#HotLead'] });
	mock()
		.mockResolvedValueOnce(Response.json({ contact_id: 123, tags: [] }))
		.mockResolvedValueOnce(
			Response.json({
				contact_id: 123,
				tags: [{ name: 'hotlead', locked: 1 }],
			}),
		)
		.mockResolvedValueOnce(Response.json({ contact_id: 123 }));
	await expect(remove()).resolves.toMatchObject({ tags: [] });
	await expect(remove()).rejects.toThrow('A locked tag needs an admin');
	await expect(remove()).rejects.toThrow("doesn't list the tags");
});
it('checks that every user is on the list for deletion', async () => {
	const user = (user_id: number) => ({
		user_id,
		name: 'a',
		deletion_date: '2027-04-01',
	});
	const schedule = () =>
		endpoints.users.scheduleDeletion(ctx, {
			body: { user_ids: [1, '2'], delete_date: '2027-04-01' },
		});
	mock()
		.mockResolvedValueOnce(Response.json([user(1), user(2)]))
		.mockResolvedValueOnce(Response.json([user(1)]))
		.mockResolvedValueOnce(Response.json(user(2)));
	await expect(schedule()).resolves.toHaveLength(2);
	for (let i = 0; i < 2; i++)
		await expect(schedule()).rejects.toThrow('leaves out at least one');
});
it('keeps what the plain operations leave out', () => {
	expect(routes['contacts.create'].riskLevel).toBe('write');
	for (const id of [
		'contacts.createLead',
		'contacts.updateSettings',
		'users.update',
		'users.setSender',
	] as const)
		expect(routes[id].riskLevel).toBe('destructive');
});
