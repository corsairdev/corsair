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
	assigned_agent_id: 7,
};
const after = {
	id: 123,
	text_on: 0,
	email_optin: 1,
	phone_on: 1,
	assigned_agent_id: 7,
};
const body = (spy: ReturnType<typeof mock>) =>
	JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));

it('sends the saved permissions along with a changed contact', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ ...after, first_name: 'Sam' }));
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
			.mockResolvedValueOnce(
				Response.json({ ...after, status: 4, email_optin: 0 }),
			);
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
it('lets an opt-out through when the saved permissions cannot be read', async () => {
	const opted = { text_on: 0, email_optin: 0, phone_on: 0 } as const;
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ id: 123, text_on: 'yes' }))
		.mockResolvedValueOnce(Response.json({ ...after, ...opted }));
	await endpoints.contacts.updateSettings(ctx, {
		contact_id: 123,
		body: { ...opted, skip_new_notification: true },
	});
	expect(body(spy)).toEqual({ ...opted, skip_new_notification: true });
});
const opted = { text_on: 0, email_optin: 0, phone_on: 0 } as const;
const unread: [string, () => Promise<Response>, number | null][] = [
	['a 500', async () => Response.json({}, { status: 500 }), 500],
	[
		'a 429',
		async () =>
			Response.json({}, { status: 429, headers: { 'Retry-After': '7' } }),
		429,
	],
	['a lost connection', () => Promise.reject(new Error('private')), null],
	['a page', async () => new Response('<html>'), null],
];
it.each(unread)(
	'lets an opt-out of everything through when the look-up ends in %s',
	async (_, read) => {
		const spy = mock()
			.mockClear()
			.mockImplementationOnce(read)
			.mockResolvedValueOnce(Response.json({ ...after, ...opted }));
		await expect(
			endpoints.contacts.updateSettings(ctx, {
				contact_id: 123,
				body: { ...opted, skip_new_notification: true },
			}),
		).resolves.toMatchObject(opted);
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
			'GET',
			'PUT',
		]);
		expect(body(spy)).toEqual({ ...opted, skip_new_notification: true });
	},
);
it.each([
	...unread,
	[
		'odd fields',
		async () => Response.json({ id: 123, text_on: 'yes' }),
		null,
	] as (typeof unread)[number],
])(
	'says how to opt out anyway when the look-up ends in %s',
	async (_, read, status) => {
		const change = (settings: object) =>
			endpoints.contacts
				.updateSettings(ctx, {
					contact_id: 123,
					body: { ...settings, skip_new_notification: true },
				})
				.then(
					() => Promise.reject(new Error('not refused')),
					(
						error: Error & {
							status?: number;
							retryAfter?: number;
							body?: object;
						},
					) => error,
				);
		const spy = mock().mockClear().mockImplementation(read);
		const error = await change({ text_on: 0 });
		expect(error.message).toMatch(
			/ Nothing was changed\. Set text_on, email_optin and phone_on to 0 to opt out anyway\.$/,
		);
		expect(error.message).not.toContain('private');
		expect(error.status ?? null).toBe(status);
		if (status) expect(error.body).toEqual({ message: error.message });
		if (status === 429) expect(error.retryAfter).toBeGreaterThan(0);
		// Naming all three is not enough: with one of them on it is no opt-out.
		for (const on of ['text_on', 'email_optin', 'phone_on'])
			expect((await change({ ...opted, [on]: 1 })).message).toContain(
				'Nothing was changed. Set text_on',
			);
		expect(
			(await change({ text_on: 1, email_optin: 1, phone_on: true })).message,
		).toMatch(/ Nothing was changed\.$/);
		// A change that is no opt-out gets no such advice.
		expect((await change({ status: 4 })).message).toMatch(
			/ Nothing was changed\.$/,
		);
		expect(spy.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
			true,
		);
	},
);
it('takes false for off in an opt-out', async () => {
	const off = { text_on: false, email_optin: false, phone_on: false };
	const spy = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 500 }))
		.mockResolvedValueOnce(Response.json({ ...after, ...opted }));
	await endpoints.contacts.updateSettings(ctx, {
		contact_id: 123,
		body: { ...off, skip_new_notification: true },
	});
	expect(spy).toHaveBeenCalledTimes(2);
});
it('works in the child account for the read and for the change', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ ...after, first_name: 'Sam' }));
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
it('keeps a saved permission when the change passes undefined for it', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ ...after, status: 4 }));
	await endpoints.contacts.updateSettings(ctx, {
		contact_id: 123,
		body: { status: 4, text_on: undefined, skip_new_notification: true },
	});
	expect(body(spy)).toMatchObject({ status: 4, text_on: 0 });
});
it.each([null, 0, '0', undefined])(
	'leaves a contact alone whose agent is %j, or lead routing would choose one',
	async (assigned_agent_id) => {
		const spy = mock().mockResolvedValueOnce(
			Response.json({ ...saved, assigned_agent_id }),
		);
		await expect(
			endpoints.contacts.update(ctx, {
				contact_id: 123,
				body: { first_name: 'Sam' },
			}),
		).rejects.toThrow('has no agent');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
const quiet = {
	first_name: 'Sam',
	last_name: 'Rivera',
	email: 'sam@example.org',
};
const off = { id: 5, text_on: 0, email_optin: 0, phone_on: 0 };
it('creates a quiet contact with every message switched off', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json(off));
	await endpoints.contacts.create(ctx, { body: quiet });
	expect(body(spy)).toMatchObject({
		text_on: 0,
		email_optin: 0,
		phone_on: 0,
		skip_new_notification: true,
	});
	await expect(
		endpoints.contacts.create(ctx, {
			body: {
				...quiet,
				// @ts-expect-error the quiet version has no field for it
				text_on: 1,
			},
		}),
	).rejects.toThrow('It does not take text_on.');
});
it('says so when texts are on after all, or when the reply hides it', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ ...off, text_on: 1 }))
		.mockResolvedValueOnce(Response.json({ id: 5 }));
	await expect(endpoints.contacts.create(ctx, { body: quiet })).rejects.toThrow(
		'text_on is 1 and not 0. The contact was added, so do not add it again.',
	);
	await expect(endpoints.contacts.create(ctx, { body: quiet })).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('refuses a #word in a note, because it becomes a tag', async () => {
	const spy = mock();
	for (const text of ['#zillow call back', 'Call back #drip', 'a(#1)'])
		for (const note of [
			{ details: text },
			{ title: text, details: 'Call back' },
		])
			await expect(
				endpoints.notes.create(ctx, { contact_id: 123, body: note }),
			).rejects.toThrow('contacts.addTags');
	expect(spy).not.toHaveBeenCalled();
	mock().mockResolvedValueOnce(
		Response.json({ action_id: 1, details: 'Unit # 4' }),
	);
	await endpoints.notes.create(ctx, {
		contact_id: 123,
		body: { details: 'Unit # 4' },
	});
});
const hot = { contact_id: 123, tags: [{ name: 'HotLead', locked: 0 }] };
it('says when a tag was not added', async () => {
	const add = () =>
		endpoints.contacts.addTags(ctx, {
			contact_id: 123,
			body: { tags: [{ name: 'hotlead' }] },
		});
	mock()
		.mockResolvedValueOnce(Response.json(hot))
		.mockResolvedValueOnce(Response.json({ ...hot, tags: [] }));
	await expect(add()).resolves.toEqual(hot);
	await expect(add()).rejects.toThrow('is not in its reply');
});
it('looks again before it says that a tag is still on the contact', async () => {
	const none = { contact_id: 123, tags: [] };
	const remove = () =>
		endpoints.contacts.removeTags(ctx, { contact_id: 123, body: ['#HotLead'] });
	const replies = (...all: object[]) => {
		const spy = mock().mockClear();
		for (const reply of all) spy.mockResolvedValueOnce(Response.json(reply));
		return spy;
	};
	expect(replies(none)).toHaveBeenCalledTimes(0);
	await expect(remove()).resolves.toEqual(none);
	// The reply lists what came off, and the look-up shows what is left.
	const spy = replies(hot, none);
	await expect(remove()).resolves.toEqual(none);
	expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
		'DELETE',
		'GET',
	]);
	replies(hot, hot);
	await expect(remove()).rejects.toThrow('A locked tag needs an admin');
	replies({ contact_id: 123 }, { contact_id: 123 });
	await expect(remove()).rejects.toThrow('could not be read');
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
it('takes a vacation that starts later for saved, by its dates', async () => {
	const day = (days: number) =>
		new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
	const set = (asked: object, saved: object) => {
		mock().mockResolvedValueOnce(
			Response.json({
				vacation: 0,
				vacation_start_date: null,
				vacation_end_date: null,
				...saved,
			}),
		);
		return endpoints.users.setVacation(ctx, {
			user_id: 1,
			body: { vacation: 1, ...asked },
		});
	};
	const later = { vacation_start_date: day(10), vacation_end_date: day(20) };
	const now = { vacation_start_date: day(-10), vacation_end_date: day(20) };
	await expect(set(later, later)).resolves.toMatchObject({ vacation: 0 });
	await expect(set(now, { ...now, vacation: 1 })).resolves.toMatchObject({
		vacation: 1,
	});
	await expect(set({}, { vacation: 1 })).resolves.toMatchObject({
		vacation: 1,
	});
	await expect(set({ vacation: 0 }, {})).resolves.toMatchObject({
		vacation: 0,
	});
	for (const [asked, saved] of [
		[later, {}],
		[later, { ...later, vacation_end_date: day(30) }],
		[now, now],
		[{}, {}],
		[{ vacation: 0 }, { vacation: 1 }],
	] as const)
		await expect(set(asked, saved)).rejects.toThrow('shows another vacation');
});
it('leaves the switch open within a day of the start or the end, because no time zone is named', async () => {
	const at = (hours: number) =>
		new Date(Date.now() + hours * 3_600_000)
			.toISOString()
			.slice(0, 19)
			.replace('T', ' ');
	for (const [start, end] of [
		[-1, 48],
		[-14, 48],
		[1, 48],
		[-48, 1],
		[-48, 14],
	] as const) {
		const dates = {
			vacation_start_date: at(start),
			vacation_end_date: at(end),
		};
		for (const vacation of [0, 1]) {
			mock().mockResolvedValueOnce(Response.json({ vacation, ...dates }));
			await expect(
				endpoints.users.setVacation(ctx, {
					user_id: 1,
					body: { vacation: 1, ...dates },
				}),
			).resolves.toMatchObject({ vacation });
		}
	}
});
it('keeps what the plain operations leave out', () => {
	expect(routes['contacts.create'].riskLevel).toBe('write');
	for (const id of [
		...([
			'contacts.createLead',
			'contacts.updateSettings',
			'users.update',
		] as const),
		...([
			'contacts.addTags',
			'contacts.removeTags',
			'contacts.recordListingView',
		] as const),
		...(['calls.log', 'calls.update', 'users.setSender'] as const),
	])
		expect(routes[id].riskLevel).toBe('destructive');
});
