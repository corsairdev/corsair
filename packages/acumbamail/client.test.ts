import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { acumbamail } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [
		acumbamail({ key: 'fixture-token', permissions: { mode: 'open' } }),
	],
}).acumbamail;
// Replies differ per operation.
const reply = (body: unknown, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
// Any call that should fail, whatever it returns.
const failed = (call: Promise<unknown>) =>
	call.then(
		() => {
			throw new Error('The call did not fail.');
		},
		(error: Error) => error,
	);
const form = () => [
	...new URLSearchParams(String(mock.mock.calls.at(-1)![1]!.body)),
];
const person = { list_id: 7, merge_fields: { email: 'ann@example.org' } };

test('reports a wrong token as a failed sign-in', async () => {
	// What https://acumbamail.com/api/1/getLists/ answers without a token: a word, not JSON.
	for (const words of [
		'the API token was not accepted',
		'no transactional email',
	]) {
		mock.mockResolvedValueOnce(
			new Response('Unauthorized', {
				status: 401,
				headers: { 'Content-Type': 'text/html; charset=utf-8' },
			}),
		);
		const error = await failed(
			words.startsWith('the')
				? api.lists.list({})
				: api.emails.getStatus({ email_key: 'a' }),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 401 });
		expect(error.message).toContain(words);
	}
});

test('keeps the token out of the address', async () => {
	reply({});
	await api.lists.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://acumbamail.com/api/1/getLists/',
	);
	expect(form()).toEqual([
		['auth_token', 'fixture-token'],
		['response_type', 'json'],
	]);
});

test('adding a person never emails them or changes someone by itself', async () => {
	// Any operation, whatever it returns.
	const flags = async (call: () => Promise<unknown>) => {
		reply({ email: 'ann@example.org', id: 555 });
		await call();
		const sent = Object.fromEntries(form());
		return [sent.double_optin, sent.update_subscriber];
	};
	expect(await flags(() => api.subscribers.add(person))).toEqual(['0', '0']);
	expect(
		await flags(() => api.subscribers.addWithConfirmation(person)),
	).toEqual(['1', '0']);
	expect(await flags(() => api.subscribers.update(person))).toEqual(['0', '1']);
	mock.mockClear();
	for (const more of [{ double_optin: true }, { update_subscriber: true }])
		expect(
			(await failed(api.subscribers.add({ ...person, ...more } as never)))
				.message,
		).toContain('there is no field');
	expect(mock).not.toHaveBeenCalled();
});

test('writes lists and dictionaries as the client of the vendor does', async () => {
	reply(1);
	await api.campaigns.send({
		name: 'a',
		from_name: 'b',
		from_email: 'c@example.org',
		subject: 'd',
		content: '<p>é & ñ</p>',
		lists: [7, 's12'],
		tracking_urls: false,
	});
	expect(form()).toEqual(
		expect.arrayContaining([
			['content', '<p>é & ñ</p>'],
			['lists[0]', '7'],
			['lists[1]', 's12'],
			['tracking_urls', '0'],
		]),
	);
	reply([{ 'ann@example.org': 5 }, { 'bob@example.org': { error: 'exists' } }]);
	const people: Record<string, string>[] = [
		{ email: 'ann@example.org', name: 'Ann, "A"' },
		{ email: 'bob@example.org' },
	];
	// One refused person does not hide the ones that were added.
	expect(
		await api.subscribers.addMany({ list_id: 7, subscribers_data: people }),
	).toHaveLength(2);
	const sent = Object.fromEntries(form());
	expect(JSON.parse(sent.subscribers_data!)).toEqual(people);
	expect(sent.update_subscriber).toBe('0');
	reply({ id: 7 });
	await api.automations.get({ automation_id: 7, metrics: false });
	expect(form().at(-1)).toEqual(['metrics', 'false']);
});

test('does not take a message for the ID of a campaign', async () => {
	reply('private reason');
	const error = await failed(
		api.campaigns.sendTemplate({
			name: 'a',
			from_name: 'b',
			from_email: 'c@example.org',
			subject: 'd',
			template_id: 1,
			lists: [7],
		}),
	);
	expect(error.message).toContain('a message came back in place of an ID');
	expect(error.message).toContain('Check the outcome before retrying');
	expect(error.message).not.toContain('private');
	reply('The sender is not verified');
	const refused = await failed(
		api.emails.send({
			from_email: 'a@example.org',
			to_email: 'b@example.org',
			subject: 'c',
			body: 'd',
		}),
	);
	expect(refused.message).toContain('in place of the key of the email');
	expect(refused.message).not.toContain('verified');
	for (const id of [9876543, '9876543', { id: 9876543 }]) {
		reply(id);
		await expect(
			api.templates.create({ template_name: 'a', html_content: 'b' }),
		).resolves.toEqual(id);
	}
});

test('says whether an automation is on, and takes nothing else for an answer', async () => {
	const one = { automation_id: 7 };
	for (const state of [true, false]) {
		reply(state);
		await expect(api.automations.activate(one)).resolves.toBe(state);
		reply(state);
		await expect(api.automations.pause(one)).resolves.toBe(state);
	}
	reply(0);
	await expect(
		api.automations.removePerson({ ...one, identity: 'ann@example.org' }),
	).resolves.toBe(0);
	// Three different operations, whatever they return.
	const calls: (() => Promise<unknown>)[] = [
		() => api.automations.activate(one),
		() => api.automations.pause(one),
		() => api.automations.removePerson({ ...one, identity: 'a' }),
	];
	for (const call of calls)
		for (const answer of [null, 'Failed', {}, []]) {
			reply(answer);
			expect((await failed(call())).message).toContain(
				'Check the outcome before retrying.',
			);
		}
});

test('a refused unsubscribe or delete is not done', async () => {
	const who = { list_id: 7, email: 'ann@example.org' };
	for (const answer of ['Subscriber not found', 'Unauthorized', false, 0]) {
		// Two different operations, whatever they return.
		const calls: (() => Promise<unknown>)[] = [
			() => api.subscribers.unsubscribe(who),
			() => api.lists.delete({ list_id: 7 }),
		];
		for (const call of calls) {
			reply(answer);
			expect((await failed(call())).message).toContain(
				'Check the outcome before retrying.',
			);
		}
	}
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api.subscribers.unsubscribe(who)).resolves.toBeNull();
});

test('the key of an email goes into its status as it comes', async () => {
	const email = {
		from_email: 'a@example.org',
		to_email: 'b@example.org',
		subject: 'c',
		body: 'd',
	};
	for (const send of [api.emails.send, api.emails.sendCertified])
		for (const key of [91823, 'abc123emailkey']) {
			reply(key);
			const email_key = await send(email);
			reply(1);
			await expect(api.emails.getStatus({ email_key })).resolves.toBe(1);
			expect(Object.fromEntries(form()).email_key).toBe(String(key));
		}
});

test('a list can have a field called error', async () => {
	const fields = { email: 'email', error: 'text', success: 'boolean' };
	reply(fields);
	await expect(api.fields.listMergeTags({ list_id: 7 })).resolves.toEqual(
		fields,
	);
	// Elsewhere it is a refusal, also with a good status.
	reply({ error: 'private' });
	const error = await failed(api.lists.getStats({ list_id: 7 }));
	expect(error.message).toContain('the answer reports an error');
	expect(error.message).not.toContain('private');
});

test('reads an account without lists or opens', async () => {
	reply([]);
	await expect(api.lists.list({})).resolves.toEqual([]);
	reply({});
	await expect(api.subscribers.list({ list_id: 7 })).resolves.toEqual({});
});

test('shows only the host of a webhook and refuses the mark', async () => {
	reply({ info: { id: 1, url: 'https://example.com/private?a=private' } });
	expect(await api.webhooks.getForEmail({})).toEqual({
		info: { id: 1, url: 'https://example.com/***' },
	});
	mock.mockClear();
	const error = await failed(
		api.webhooks.setForEmail({
			callback_url: 'https://example.com/***',
			delivered: true,
			hard_bounce: true,
			soft_bounce: true,
			complain: true,
			opens: false,
			click: false,
			active: true,
		}),
	);
	expect(error.message).toContain('Give the whole address');
	expect(mock).not.toHaveBeenCalled();
});

test('refuses dates that do not exist and content given twice', async () => {
	const email = {
		from_email: 'a@example.org',
		to_email: 'b@example.org',
		subject: 'c',
	};
	const campaign = {
		name: 'a',
		from_name: 'b',
		from_email: 'c@example.org',
		subject: 'd',
		content: 'e',
	};
	// Calls of different operations in one list.
	const calls: Promise<unknown>[] = [
		api.emails.send(email),
		api.emails.send({ ...email, body: 'a', template_id: 1 }),
		api.emails.send({
			...email,
			body: 'a',
			program_date: '30/02/2027 10:00:00',
		}),
		api.emails.send({ ...email, body: 'a', program_date: '2027-02-01 10:00' }),
		api.emails.sendMany({ messages: [{ ...email, body: 'a' }, email] }),
		api.campaigns.send({ ...campaign, lists: [] }),
		api.campaigns.send({
			...campaign,
			lists: [1],
			date_send: '2027-02-30 10:00',
		}),
		api.campaigns.list({ start_date: '2027-01-01' }),
		api.campaigns.listPublic({ month: 5 }),
		api.templates.create({ template_name: 'a' }),
		api.templates.create({
			template_name: 'a',
			html_content: 'b',
			bee_json: '{}',
		}),
		api.subscribers.deleteMany({ list_id: 7, email_list: [] }),
		// The kinds of event are missing.
		api.webhooks.setForEmail({
			callback_url: 'https://example.com/a',
			active: true,
		} as never),
	];
	for (const call of calls)
		expect((await failed(call)).message).toContain('Invalid Acumbamail');
	expect(mock).not.toHaveBeenCalled();
});

describe('sms.send', () => {
	const text = { recipient: '+34600000000', body: 'Hi', sender: 'Acme' };
	const sent = { status: 0, credits: 3, id: 410 };
	const no = (error?: string) => ({ status: 1, ...(error && { error }) });

	test.each([
		[[no('Sender is mandatory')], 'the text', 'needs a sender.'],
		[[no('Sender Ann Lee is not allowed'), no()], 'all 2 texts', 'credits.'],
		[[no('Bad number +34600000000')], 'the text', 'credits.'],
		[[{ status: '1' }], 'the text', 'credits.'],
	])('fails when every text was refused: %j', async (messages, who, end) => {
		reply({ messages });
		const error = await failed(
			api.sms.send({ messages: messages.map(() => text) }),
		);
		expect(error).toBeInstanceOf(ApiError);
		// A status below 500: nothing was sent, so an approval can be used again.
		expect(error).toMatchObject({
			status: 422,
			body: { message: error.message },
		});
		expect(error.message).toContain(`refused ${who}, so nothing was sent`);
		expect(error.message.endsWith(end)).toBe(true);
		expect(error.message).not.toMatch(/\+34|Ann/);
	});

	test.each([
		[[no()]],
		[[]],
		// Not a status that Acumbamail has.
		[[{ status: [1] }, no()]],
	])('does not know what happened after %j', async (messages) => {
		reply({ messages });
		const error = await failed(api.sms.send({ messages: [text, text] }));
		// Without a status, an approval stays used.
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain('Check the outcome before retrying');
	});

	test('gives everything back when some went out', async () => {
		for (const messages of [[no('Sender is mandatory'), sent], [sent]]) {
			reply({ messages });
			expect(await api.sms.send({ messages: [text] })).toEqual({ messages });
		}
	});
});
