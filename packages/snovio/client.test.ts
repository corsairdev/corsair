import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { tokens } from './client';
import { snovio } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** A new account each time, so no test sees the token of another. */
const connect = () =>
	createCorsair({
		plugins: [
			snovio({
				clientId: `id-${next++}`,
				clientSecret: 'private-secret',
				permissions: { mode: 'open' },
			}),
		],
	}).snovio.api;
// Replies differ per operation.
const reply = (body: unknown, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const token = (value = 'granted') =>
	reply({ access_token: value, token_type: 'Bearer', expires_in: 3600 });
const url = (n: number) => String(mock.mock.calls[n]![0]);
const bearer = (n: number) =>
	new Headers(mock.mock.calls[n]![1]?.headers).get('Authorization');
// Any call that should fail, whatever it returns.
const failed = (call: Promise<unknown>) =>
	call.then(
		() => {
			throw new Error('The call did not fail.');
		},
		(error: Error) => error,
	);
const balance = { success: true, data: { balance: '25000.00' } };

test('signs in once and keeps the token', async () => {
	const api = connect();
	token();
	reply(balance);
	reply(balance);
	await Promise.all([api.account.getBalance({}), api.account.getBalance({})]);
	await failed(api.account.getBalance({}));
	expect(
		mock.mock.calls.filter(([address]) => String(address).includes('oauth')),
	).toHaveLength(1);
	expect(bearer(1)).toBe('Bearer granted');
});

test('calls that find an expired token share one new sign-in', async () => {
	const api = connect();
	reply({ access_token: 'old', expires_in: 1 });
	reply(balance);
	await api.account.getBalance({});
	mock.mockClear();
	mock.mockImplementation(async (address) =>
		String(address).includes('oauth')
			? Response.json({ access_token: 'new', expires_in: 3600 })
			: Response.json(balance),
	);
	await Promise.all(
		Array.from({ length: 5 }, () => api.account.getBalance({})),
	);
	expect(
		mock.mock.calls.filter(([address]) => String(address).includes('oauth')),
	).toHaveLength(1);
	expect(mock).toHaveBeenCalledTimes(6);
});

test('a throttled sign-in says how long to wait', async () => {
	for (const status of [429, 503]) {
		mock.mockResolvedValueOnce(
			new Response(null, { status, headers: { 'Retry-After': '120' } }),
		);
		// Longer than a minute, so the read is not sent again.
		expect(await failed(connect().account.getBalance({}))).toMatchObject({
			status,
			retryAfter: 120_000,
		});
	}
	expect(mock).toHaveBeenCalledTimes(2);
});

test('forgets expired tokens, and the oldest ones above a limit', async () => {
	tokens.clear();
	let lasts = 1;
	mock.mockImplementation(async (address) =>
		String(address).includes('oauth')
			? Response.json({ access_token: 'a', expires_in: lasts })
			: Response.json(balance),
	);
	for (let i = 0; i < 3; i++) await connect().account.getBalance({});
	lasts = 3600;
	const first = connect();
	await first.account.getBalance({});
	// The three that have run out are gone.
	expect(tokens.size).toBe(1);
	for (let i = 0; i < 510; i++) await connect().account.getBalance({});
	expect(tokens.size).toBe(500);
	mock.mockClear();
	await first.account.getBalance({});
	expect(mock).toHaveBeenCalledTimes(2);
});

test('takes a refusal beside or under data for a failed delete', async () => {
	const api = connect();
	token();
	await failed(api.senders.delete({ id: 1 }));
	// Different operations, whatever they return.
	const calls: (() => Promise<unknown>)[] = [
		() => api.senders.delete({ id: 1 }),
		() => api.webhooks.delete({ id: 1 }),
		() =>
			api.steps.deleteContent({ campaign_id: 1, step_id: 2, content_id: 3 }),
	];
	for (const call of calls)
		for (const answer of [
			{ data: { success: false, message: 'private' } },
			{ success: false, data: {} },
		]) {
			reply(answer);
			const error = await failed(call());
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	reply({ data: { success: true } });
	await expect(calls[0]!()).resolves.toEqual({ data: { success: true } });
});

test('replaces a refused token once, for a change too', async () => {
	const api = connect();
	token('old');
	// What https://api.snov.io/v1/get-balance answers without a token.
	reply({ error: 'Unauthenticated' }, 401);
	token('new');
	reply({ success: true });
	await api.campaigns.changeState({ campaign_id: 7, action: 'pause' });
	expect([bearer(1), bearer(3)]).toEqual(['Bearer old', 'Bearer new']);
	reply({ error: 'Unauthenticated' }, 401);
	token('newer');
	reply({ error: 'Unauthenticated' }, 401);
	expect(
		await failed(
			api.campaigns.changeState({ campaign_id: 7, action: 'pause' }),
		),
	).toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(7);
});

test('reports wrong credentials as a failed sign-in, and says that nothing changed', async () => {
	for (const [status, mapped, words] of [
		[400, 401, 'secret was not accepted'],
		[401, 401, 'secret was not accepted'],
		[429, 429, 'Nothing was changed'],
		[503, 503, 'Nothing was changed'],
	] as const) {
		reply({ error: 'private' }, status);
		const error = await failed(connect().lists.create({ name: 'a' }));
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: mapped });
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('private');
	}
	expect(
		(await failed(connect().lists.create({ name: 'a' }))).message,
	).toContain('Nothing was changed');
	reply({ access_token: '' });
	expect(
		(await failed(connect().lists.create({ name: 'a' }))).message,
	).toContain('gave no token');
});

test('takes a refusal inside a list for a failure', async () => {
	const api = connect();
	token();
	reply([{ success: false, message: 'private' }]);
	const error = await failed(api.lists.create({ name: 'a' }));
	expect(error.message).toContain('the answer reports an error');
	expect(error.message).not.toContain('private');
});

test('shows only the host of a webhook and refuses the mark', async () => {
	const api = connect();
	token();
	const hook = {
		id: 17,
		end_point: 'https://hooks.example.com/catch/private?key=private',
		event_object: 'campaign_email',
		event_action: 'sent',
		status: 'active',
		created_at: 1656057947,
	};
	reply({ data: [{ data: hook }], meta: { webhooks_count: 1 } });
	const shown = JSON.stringify(await api.webhooks.list({}));
	expect(shown).toContain('"end_point":"https://hooks.example.com/***"');
	expect(shown).not.toContain('private');
	const error = await failed(
		api.webhooks.create({
			event_object: 'campaign_email',
			event_action: 'sent',
			endpoint_url: 'https://hooks.example.com/***',
		}),
	);
	expect(error.message).toContain('Give the whole address');
	expect(mock).toHaveBeenCalledTimes(2);
});

test('writes lists and nested values as Snov.io reads them', async () => {
	const api = connect();
	token();
	reply({ data: [], meta: { task_hash: 'a' } });
	await api.domains.startProspects({
		domain: 'snov.io',
		positions: ['QA Engineer', 'CEO'],
	});
	expect([...new URL(url(1)).searchParams]).toEqual([
		['domain', 'snov.io'],
		['positions[]', 'QA Engineer'],
		['positions[]', 'CEO'],
	]);
	reply({ success: true, id: 'x', added: true, updated: false });
	await api.prospects.add({
		listId: 1,
		email: 'ann@example.com',
		phones: ['+1'],
		customFields: { 'Project name': 'A & B' },
	});
	// JSON, so false is false and not a text that a server can read as true. Both choices always go out.
	expect(JSON.parse(String(mock.mock.calls[2]![1]!.body))).toEqual({
		listId: 1,
		email: 'ann@example.com',
		phones: ['+1'],
		updateContact: false,
		createDuplicates: false,
		customFields: { 'Project name': 'A & B' },
	});
	reply({ total_contacted: 1 });
	await api.campaigns.getAnalytics({
		campaign_id: [1, 2],
		date_from: '2027-06-01',
		date_to: '2027-06-30',
	});
	expect(new URL(url(3)).searchParams.get('campaign_id')).toBe('1,2');
});

test('reads a search that is still running, and one without results', async () => {
	const api = connect();
	token();
	for (const data of [[], {}]) {
		reply({ data, meta: { task_hash: 'a' }, links: [], status: 'in progress' });
		expect(await api.domains.getCompany({ task_hash: 'a' })).toMatchObject({
			status: 'in progress',
		});
	}
	reply({
		status: 'completed',
		data: [{ url: 'https://www.linkedin.com/in/a/', result: [] }],
	});
	await expect(
		api.people.getLinkedIn({ task_hash: 'a' }),
	).resolves.toBeDefined();
});

test('a plain create never starts a campaign, and steps can be read and sent back', async () => {
	const api = connect();
	const campaign = {
		title: 'a',
		priority: 'low' as const,
		recipients: { list_id: 1 },
		complete_campaign_after_last_step: true,
		archive_in_months: 1 as const,
		sequence: {
			entry: 'x',
			steps: [
				{ _ref: 'x', type: 'linkedin' as const, action: 'visit' as const },
			],
		},
	};
	const at = '2027-03-25 09:00:00';
	// Calls of different operations in one list.
	const calls: Promise<unknown>[] = [
		api.campaigns.create({ ...campaign, start_campaign_at: at } as never),
		api.campaigns.createScheduled({
			...campaign,
			start_campaign_at: '2027-02-30 09:00:00',
			timezone: 'Europe/Kyiv',
		}),
		// A start time without its time zone.
		api.campaigns.createScheduled({
			...campaign,
			start_campaign_at: at,
		} as never),
		api.campaigns.create({
			...campaign,
			sequence: { ...campaign.sequence, entry: 'y' },
		}),
		// A campaign with emails needs its tracking settings.
		api.campaigns.create({
			...campaign,
			sequence: { entry: 'x', steps: [{ _ref: 'x', type: 'email' }] },
		}),
		api.campaigns.update({ campaign_id: 7 }),
		api.recipients.moveToStep({ campaign_id: 7, step_ref: 1 }),
		api.recipients.moveToStep({ campaign_id: 7, step_ref: 1, emails: [] }),
		api.recipients.listActivity({ campaignId: 7 }),
		api.warmups.create({ email_account_id: 1, per_day: 5 }),
		api.warmups.getStatistics({ id: 1 }),
		api.prospects.add({ listId: 1 }),
		api.senders.create({
			sender_name: 'a',
			email_from: 'a@example.com',
			password: 'private',
			smtp: { host: 'smtp.example.com', port: 465, encryption: 'tls' },
		}),
	];
	for (const call of calls)
		expect((await failed(call)).message).toContain('Invalid Snov.io');
	expect(mock).not.toHaveBeenCalled();
	token();
	// The steps of the example campaign in the API reference.
	const sequence = {
		entry: '1773996379996',
		steps: [
			{
				_ref: '1773996379996',
				type: 'email',
				content_slots: 1,
				content: [{ id: 17739963799960, plain_text: false, usage: 'active' }],
				next: '1774364404811',
			},
			{ _ref: '1774364404811', type: 'goal', goal_name: 'end' },
		],
	};
	reply({ success: true, data: { id: 7, sequence } });
	const read = await api.campaigns.get({ campaign_id: 7 });
	reply({ data: {} });
	await api.recipients.moveToStep({
		campaign_id: 7,
		step_ref: Object(read).data.sequence.steps[0]._ref,
		emails: ['ann@example.com'],
	});
	expect(
		new URLSearchParams(String(mock.mock.calls[2]![1]!.body)).get('step_ref'),
	).toBe('1773996379996');
	reply({ success: true, data: { id: 7, sequence } });
	await api.campaigns.update({
		campaign_id: 7,
		sequence: Object(read).data.sequence,
	});
	expect(JSON.parse(String(mock.mock.calls[3]![1]!.body))).toEqual({
		sequence,
	});
});
