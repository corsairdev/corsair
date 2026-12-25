import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { bento } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [
		bento({
			publishableKey: 'public',
			secretKey: 'secret',
			siteUuid: 'site',
			permissions: { mode: 'open' },
		}),
	],
}).bento;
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
const url = () => new URL(String(mock.mock.calls.at(-1)![0]));
const body = () => JSON.parse(String(mock.mock.calls.at(-1)![1]!.body));
const who = { email: 'ann@example.org' };

test('reports wrong keys as a failed sign-in', async () => {
	// What https://app.bentonow.com/api/v1/fetch/tags answers without keys.
	mock.mockResolvedValueOnce(
		new Response('HTTP Basic: Access denied.\n', {
			status: 401,
			headers: { 'Content-Type': 'text/html; charset=utf-8' },
		}),
	);
	const error = await failed(api.tags.list({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain('the keys were not accepted');
});

test('names the site only where the call is about one', async () => {
	reply({ data: [] });
	await api.tags.list({});
	expect(url().search).toBe('?site_uuid=site');
	reply({ data: [] });
	await api.teams.list({});
	expect(url().search).toBe('');
});

test('names refused fields in each of the shapes Bento uses', async () => {
	for (const shape of [
		{ errors: [{ field: 'email', message: 'private' }] },
		{ success: false, error: 'private', field_errors: { email: ['private'] } },
		{ error: 'private', details: { email: 'private' } },
	]) {
		reply(shape, 422);
		const error = await failed(api.subscribers.create(who));
		expect(error.message).toContain('Check email');
		expect(error.message).not.toContain('private');
	}
	// Plain sentences are not repeated.
	reply({ error: 'private', errors: ['private sentence'] }, 422);
	const error = await failed(
		api.segments.updateDetails({ id: 'segment_1', name: 'a' }),
	);
	expect(error.message).not.toContain('private');
});

test('writes one command for each operation', async () => {
	// Any operation, whatever it returns.
	const sent = async (call: () => Promise<unknown>) => {
		reply({ results: 1 });
		await call();
		return body().command;
	};
	const { subscribers } = api;
	expect(await sent(() => subscribers.addTag({ ...who, tag: 'vip' }))).toEqual({
		command: 'add_tag',
		...who,
		query: 'vip',
	});
	// Values that count as nothing are still values.
	for (const value of [false, 0, ''])
		expect(
			await sent(() => subscribers.setField({ ...who, key: 'plan', value })),
		).toEqual({ command: 'add_field', ...who, query: { key: 'plan', value } });
	expect(
		await sent(() => subscribers.removeField({ uuid: 'u1', key: 'plan' })),
	).toEqual({ command: 'remove_field', uuid: 'u1', query: 'plan' });
	expect(await sent(() => subscribers.unsubscribe(who))).toEqual({
		command: 'unsubscribe',
		...who,
	});
});

test('a draft cannot go out, and only broadcasts.schedule approves', async () => {
	const draft = {
		name: 'a',
		subject: 'b',
		content: 'c',
		type: 'plain' as const,
	};
	const send_at = '2027-06-01T09:00:00Z';
	for (const more of [{ approved: true }, { send_at }])
		expect(
			(
				await failed(
					api.broadcasts.createDrafts({
						broadcasts: [{ ...draft, ...more } as never],
					}),
				)
			).message,
		).toContain('there is no field');
	for (const more of [{ approved: true }, { send_at }, { segment_id: 1 }])
		expect(
			(
				await failed(
					api.broadcasts.updateContent({ id: 1, name: 'a', ...more } as never),
				)
			).message,
		).toContain('there is no field');
	expect(mock).not.toHaveBeenCalled();
	reply({ results: 1, broadcasts: [{ id: 1 }], failed: 0, failures: [] });
	await api.broadcasts.schedule({
		broadcasts: [{ ...draft, send_at, everyone: true }],
	});
	expect(body()).toEqual({
		broadcasts: [{ ...draft, send_at, approved: true }],
	});
	// null takes the segment away and is not the same as leaving it out.
	reply({ data: { id: '1' } });
	await api.broadcasts.update({ id: 1, segment_id: null, inclusive_tags: [] });
	expect(body()).toEqual({
		broadcast: { segment_id: null, inclusive_tags: [] },
	});
});

test('an audience is what the caller gave, or everyone on purpose', async () => {
	const draft = {
		name: 'a',
		subject: 'b',
		content: 'c',
		type: 'plain' as const,
	};
	const send_at = '2027-06-01T09:00:00Z';
	const many = (n: number) => Array.from({ length: n }, (_, i) => `tag-${i}`);
	// Fields that look like a filter and leave none, or that Bento would cut without a word.
	const unclear = [
		{ inclusive_tags: [] },
		{ inclusive_tags: '' },
		{ inclusive_tags: ' , ' },
		{ inclusive_tags: ['vip', ' '] },
		{ segment_id: '' },
		{ segment_id: ' ' },
		{ segment_id: 1, exclusive_tags: [] },
		{ segment_id: 1, exclusive_tags: many(21) },
		// The same name again takes one of the 20 places.
		{ segment_id: 1, exclusive_tags: [...Array(20).fill('a'), 'vip'] },
		{ segment_id: 1, exclusive_tags: many(21).join(',') },
		{ segment_id: 1, exclusive_tags: ['x'.repeat(101)] },
	];
	for (const audience of [
		...unclear,
		{},
		{ exclusive_tags: ['vip'] },
		{ segment_id: 1, everyone: true as const },
	])
		expect(
			(
				await failed(
					api.broadcasts.schedule({
						broadcasts: [{ ...draft, send_at, ...audience }],
					}),
				)
			).message,
		).toContain('Invalid Bento');
	for (const audience of unclear)
		expect(
			(
				await failed(
					api.broadcasts.createDrafts({
						broadcasts: [{ ...draft, ...audience }],
					}),
				)
			).message,
		).toContain('Invalid Bento');
	for (const audience of [
		{ exclusive_tags: many(21) },
		{ inclusive_tags: ' ' },
		{ segment_id: '' },
	])
		expect(
			(await failed(api.broadcasts.update({ id: 1, ...audience }))).message,
		).toContain('Invalid Bento');
	expect(mock).not.toHaveBeenCalled();
	reply({ results: 1 });
	const fine = { ...draft, send_at, segment_id: 1, exclusive_tags: many(20) };
	await api.broadcasts.schedule({ broadcasts: [fine] });
	expect(body()).toEqual({ broadcasts: [{ ...fine, approved: true }] });
});

test('an import cannot start workflows or empty a value', async () => {
	for (const more of [
		{ tag_as_event: true },
		{ tag_as_event: 'true' },
		{ Tag_As_Event: 'true' },
		{ 'tag as event': true },
		{ plan: null },
		{ plan: '' },
		{ first_name: '' },
	])
		expect(
			(
				await failed(
					api.subscribers.import({
						subscribers: [{ ...who, tags: 'welcome', ...more } as never],
					}),
				)
			).message,
		).toContain('Invalid Bento');
	expect(mock).not.toHaveBeenCalled();
});

test('changes the text of a draft only', async () => {
	const change = () =>
		failed(api.broadcasts.updateContent({ id: 7, subject: 'New' }));
	for (const status of ['scheduled', 'sending', 'sent', undefined]) {
		mock.mockClear();
		reply({ data: { id: '7', type: 'broadcast', attributes: { status } } });
		const error = await change();
		expect(error.message).toContain('Nothing was changed');
		expect(mock).toHaveBeenCalledTimes(1);
		expect(mock.mock.calls[0]![1]!.method).toBe('GET');
	}
	// A read that fails or says nothing stops the change too.
	mock.mockClear();
	reply({}, 404);
	expect(await change()).toMatchObject({ status: 404 });
	expect(mock).toHaveBeenCalledTimes(1);
	mock.mockClear();
	reply({ data: { id: '7', attributes: { status: 'draft' } } });
	reply({ data: { id: '7', attributes: { subject: 'New' } } });
	await api.broadcasts.updateContent({ id: 7, subject: 'New' });
	expect(mock.mock.calls.map(([, init]) => init!.method)).toEqual([
		'GET',
		'PATCH',
	]);
	expect(url().pathname).toBe('/api/v1/fetch/broadcasts/7');
	expect(url().search).toBe('?site_uuid=site');
	expect(body()).toEqual({ broadcast: { subject: 'New' } });
});

test('changing the text of a broadcast needs approval', () => {
	// Someone can approve the draft between the check and the change.
	expect(endpointMeta['broadcasts.updateContent'].riskLevel).toBe(
		'destructive',
	);
});

test('the revision of a workflow goes into a proposal as it comes', async () => {
	const diagram_revision = '3f9a1c0b7e2d4a65';
	reply({
		data: { id: '42', type: 'workflow', attributes: { diagram_revision } },
	});
	const { data } = await api.workflows.get({ id: 42 });
	reply({ data: { id: 'prop_1', type: 'proposal', attributes: {} } });
	await api.workflows.propose({
		id: 42,
		summary: 'Wait two days',
		patch: { remove_nodes: ['old'] },
		base_revision: data.attributes?.diagram_revision ?? undefined,
	});
	expect(JSON.stringify(body())).toContain(
		`"base_revision":"${diagram_revision}"`,
	);
});

test('refuses an image above 1 MB before anything goes out', async () => {
	const file = (bytes: number) => ({
		base64: Buffer.alloc(bytes, 1).toString('base64'),
		filename: 'a.png',
		contentType: 'image/png',
	});
	await expect(
		api.images.upload({ file: file(1024 * 1024 + 1) }),
	).rejects.toThrow('larger than the 1 MB limit');
	expect(mock).not.toHaveBeenCalled();
	reply({
		data: { id: '1', attributes: { url: 'https://example.com/a.png' } },
	});
	await api.images.upload({ file: file(1024 * 1024) });
	expect(mock).toHaveBeenCalledTimes(1);
});

test('returns what worked when only some records were refused', async () => {
	const partial = {
		results: 1,
		failed: 1,
		errors: [{ index: 1, error: 'Email is invalid' }],
	};
	reply(partial);
	await expect(
		api.events.track({
			events: [
				{ type: 'a', ...who },
				{ type: 'a', email: 'b' },
			],
		}),
	).resolves.toEqual(partial);
	reply('OK');
	await expect(
		api.events.track({ events: [{ type: 'a', ...who }] }),
	).resolves.toBe('OK');
});

test('keeps custom fields and refuses nested ones', async () => {
	const person = { ...who, plan: 'growth', seats: 3, active: false };
	reply({ results: 1, failed: 0 });
	await api.subscribers.import({ subscribers: [person] });
	expect(body()).toEqual({ subscribers: [person] });
	mock.mockClear();
	expect(
		(
			await failed(
				api.subscribers.import({
					subscribers: [{ ...who, address: { city: 'Oslo' } } as never],
				}),
			)
		).message,
	).toContain('Invalid Bento');
	expect(mock).not.toHaveBeenCalled();
});

test('shows only the host of an address that gets messages, and the new secret once', async () => {
	const tool = (kind: string) => ({
		kind,
		config: {
			url: 'https://example.com/private',
			webhook_url: 'https://hooks.example.com/private',
			label: 'private label is shown',
		},
		signing_secret: 'whsec_new',
	});
	reply(tool('send_webhook'));
	expect(
		await api.agents.updateTool({ id: 1, kind: 'send_webhook', enabled: true }),
	).toEqual({
		kind: 'send_webhook',
		config: {
			url: 'https://example.com/***',
			webhook_url: 'https://hooks.example.com/***',
			label: 'private label is shown',
		},
		signing_secret: 'whsec_new',
	});
	// The address of a booking link is made to be shown to customers.
	reply({ tools: [tool('share_booking_link')] });
	expect(JSON.stringify(await api.agents.listTools({ id: 1 }))).toContain(
		'"url":"https://example.com/private"',
	);
	mock.mockClear();
	expect(
		(
			await failed(
				api.agents.updateTool({
					id: 1,
					kind: 'send_webhook',
					config: { url: 'https://example.com/***' },
				}),
			)
		).message,
	).toContain('leave it out to keep it');
	expect(mock).not.toHaveBeenCalled();
});

test('a new procedure is off', async () => {
	reply({ id: 1, enabled: false });
	await api.procedures.create({
		name: 'a',
		trigger: 'b',
		steps: [{ type: 'instruction', text: 'c' }],
	});
	expect(body().enabled).toBe(false);
});

test('a segment can be read and its rules sent back', async () => {
	// Rules as https://bentonow.com/docs/segments_api shows them; the read gives them as text.
	const rules = JSON.stringify({
		condition: 'AND',
		rules: [
			{
				condition: 'AND',
				data: { groupType: 'visitor' },
				rules: [
					{
						id: 'cached_tag_ids',
						field: 'cached_tag_ids',
						operator: 'contains',
						value: '123',
					},
				],
			},
		],
	});
	reply({ data: { id: '1', attributes: { visitor_event_query: rules } } });
	const { data } = Object(await api.segments.get({ id: '1' }));
	reply({ data: { id: '1' } });
	await api.segments.replaceRules({
		id: '1',
		visitor_event_query: data.attributes.visitor_event_query,
	});
	expect(body()).toEqual({ segment: { visitor_event_query: rules } });
});

test('sends lists and dates as Bento reads them', async () => {
	reply({ data: [], meta: {} });
	await api.subscribers.search({
		tags: ['vip', 'a & b'],
		created_after: '2027-01-01T00:00:00Z',
	});
	expect([...url().searchParams]).toEqual([
		['site_uuid', 'site'],
		['tags', 'vip'],
		['tags', 'a & b'],
		['created_at[gt]', '2027-01-01T00:00:00Z'],
	]);
	reply({ data: [], meta: { next_cursor: null, limit: 500 } });
	await api.events.export({
		type: '$purchase',
		created_from: '2027-01-01T00:00:00Z',
		created_until: '2027-02-01T00:00:00Z',
	});
	expect([...url().searchParams].slice(1).sort()).toEqual([
		['created_at[gte]', '2027-01-01T00:00:00Z'],
		['created_at[lte]', '2027-02-01T00:00:00Z'],
		['type', '$purchase'],
	]);
});

test('refuses choices that do not fit together', async () => {
	const mail = { to: 'a@example.org', from: 'b@example.org', subject: 'c' };
	// Calls of different operations in one list.
	const calls: Promise<unknown>[] = [
		api.subscribers.find({}),
		api.subscribers.unsubscribe({}),
		api.subscribers.import({ subscribers: [] }),
		api.emails.send({ emails: [mail] }),
		api.emails.send({ emails: Array(61).fill({ ...mail, text_body: 'd' }) }),
		api.emails.render({}),
		api.emails.render({ template_id: 1, subject: 'a', html: 'b' }),
		api.emails.sendTest({ template_id: 1, to: [] }),
		api.broadcasts.update({ id: 1 }),
		api.broadcasts.update({ id: 1, send_at: '2027-02-30T00:00:00Z' }),
		api.sequences.addEmail({
			id: 1,
			subject: 'a',
			html: 'b',
			delay_interval: 'days',
		}),
		api.push.send({ title: 'a', body: 'b' }),
		api.checks.searchBlacklists({ domain: 'a.example', ip: '192.0.2.1' }),
		api.agents.updateTool({ id: 1, kind: 'add_label' }),
	];
	for (const call of calls)
		expect((await failed(call)).message).toContain('Invalid Bento');
	expect(mock).not.toHaveBeenCalled();
});
