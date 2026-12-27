import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { orttoEndpointInputSchemas as inputs, ortto } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const permissions = { mode: 'open' } as const;
const { api } = createCorsair({
	plugins: [ortto({ key: 'fixture-key', permissions })],
}).ortto;
const words = (promise: Promise<unknown>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const sent = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: String(address),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
const by = ['str::email'];
const ana = {
	fields: { 'str::email': 'ana@example.com', 'str:cm:job-title': 'Engineer' },
};
const reply = { people: [{ person_id: 'p1', status: 'merged' }] };

test('a plain change creates nobody and leaves permissions alone', async () => {
	mock.mockResolvedValueOnce(Response.json(reply));
	await api.people.update({ people: [ana], merge_by: by });
	expect(sent()).toEqual({
		url: 'https://api.ap3api.com/v1/person/merge',
		body: { people: [ana], merge_by: by, skip_non_existing: true },
	});
	for (const name of [
		'bol::p',
		'bol::sp',
		'bol::at',
		'bol::gdpr',
		'str::s-ctx',
	])
		expect(
			inputs['people.update'].safeParse({
				people: [{ fields: { ...ana.fields, [name]: true } }],
				merge_by: by,
			}).success,
		).toBe(false);
	for (const more of [
		{ skip_non_existing: false },
		{ merge_strategy: 3 },
		{ suppression_list_field_id: 'str::email' },
	])
		expect(
			inputs['people.update'].safeParse({
				people: [ana],
				merge_by: by,
				...more,
			}).success,
		).toBe(false);
	expect(endpointMeta['people.update'].riskLevel).toBe('write');
	expect(endpointMeta['people.merge'].riskLevel).toBe('destructive');
	expect(
		inputs['people.merge'].safeParse({
			people: [{ fields: { ...ana.fields, 'bol::p': false } }],
			merge_by: by,
		}).success,
	).toBe(true);
});

test('each person can be found, and by an id alone', () => {
	const update = (people: object[], merge_by: string[]) =>
		inputs['people.update'].safeParse({ people, merge_by }).success;
	expect(update([ana], ['str::ei'])).toBe(false);
	expect(update([ana, { fields: { 'str::first': 'Bo' } }], by)).toBe(false);
	expect(update([{ fields: { 'str::email': '' } }], by)).toBe(false);
	expect(
		update(
			[{ fields: { 'str::person_id': 'p1', 'str::first': 'Ana' } }],
			['str::person_id'],
		),
	).toBe(true);
	expect(
		update(
			[{ fields: { 'str::person_id': 'p1', 'str::email': 'a@example.com' } }],
			['str::person_id', 'str::email'],
		),
	).toBe(false);
	expect(update([], by)).toBe(false);
	expect(update([{ ...ana, tags: ['VIP'], unset_tags: ['VIP'] }], by)).toBe(
		false,
	);
	expect(update([{ fields: { email: 'ana@example.com' } }], ['email'])).toBe(
		false,
	);
});

test('archive, restore and delete take ids and never everything', () => {
	for (const id of [
		'people.archive',
		'people.restore',
		'people.delete',
		'accounts.archive',
		'accounts.restore',
		'accounts.delete',
	] as const) {
		const ok = (args: object) => inputs[id].safeParse(args).success;
		expect(ok({ inclusion_ids: ['p1'] })).toBe(true);
		for (const args of [
			{},
			{ inclusion_ids: [] },
			{ inclusion_ids: [''] },
			{ all_rows_selected: true },
			{ inclusion_ids: ['p1'], all_rows_selected: true },
			{ exclusion_ids: ['p1'] },
		])
			expect(ok(args)).toBe(false);
	}
	expect(
		inputs['accounts.addPeople'].safeParse({ accounts_id: 'a1', filter: {} })
			.success,
	).toBe(false);
});

test('events for a known person stay apart from events that save one', async () => {
	const event = { activity_id: 'act:cm:logged-in', person_id: 'p1' };
	expect(
		inputs['activities.create'].safeParse({ activities: [event] }).success,
	).toBe(true);
	expect(
		inputs['activities.create'].safeParse({
			activities: [{ ...event, fields: ana.fields }],
		}).success,
	).toBe(false);
	expect(
		inputs['activities.create'].safeParse({
			activities: [{ activity_id: 'act:cm:logged-in' }],
		}).success,
	).toBe(false);
	expect(
		inputs['activities.createWithPerson'].safeParse({ activities: [event] })
			.success,
	).toBe(false);
	mock.mockResolvedValueOnce(
		Response.json({
			activities: [
				{
					person_id: 'p1',
					status: 'ingested',
					person_status: 'merged',
					activity_id: 'a1',
				},
			],
		}),
	);
	await api.activities.create({ activities: [event] });
	expect(sent().body).toEqual({ activities: [event] });
});

test('a send says whether it is marketing, and what to send', async () => {
	const asset = {
		from_email: 'jenny@example.com',
		subject: 'Hi',
		html_body: '<p>Hi</p>',
	};
	const email = {
		asset,
		emails: [ana],
		merge_by: by,
		non_transactional: false,
	};
	const ok = (more: object) =>
		inputs['messages.sendEmail'].safeParse({ ...email, ...more }).success;
	expect(ok({})).toBe(true);
	expect(ok({ non_transactional: undefined })).toBe(false);
	expect(ok({ asset: { subject: 'Hi' } })).toBe(false);
	expect(ok({ asset: { campaign_id: 'c1' } })).toBe(true);
	expect(ok({ emails: [] })).toBe(false);
	expect(ok({ emails: Array(101).fill(ana) })).toBe(false);
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.messages.sendEmail(email)).resolves.toBeNull();
	mock.mockResolvedValueOnce(
		Response.json({ emails: [{ status: 'queued' }] }, { status: 202 }),
	);
	await expect(api.messages.sendEmail(email)).resolves.toEqual({
		emails: [{ status: 'queued' }],
	});
	const sms = (asset: object) =>
		inputs['messages.sendSms'].safeParse({
			asset,
			smses: [{ fields: { 'phn::phone': { c: '1', n: '4155550100' } } }],
			merge_by: ['phn::phone'],
			non_transactional: true,
		}).success;
	expect([
		sms({ sms_body: 'Hi' }),
		sms({ asset_id: 'a1' }),
		sms({}),
		sms({ asset_id: 'a1', sms_body: 'Hi' }),
	]).toEqual([true, true, false, false]);
});

test('attachments go out in the form Ortto takes', async () => {
	const file = {
		base64: 'aGVsbG8=',
		filename: 'ticket.txt',
		contentType: 'text/plain',
	};
	const asset = { campaign_id: 'c1', attachments: [file] };
	const email = {
		asset,
		emails: [
			{ ...ana, asset: { campaign_id: 'c1', attachments: [file] } },
			ana,
		],
		merge_by: by,
		non_transactional: false,
	};
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await api.messages.sendEmail(email);
	const attachments = [
		{ filename: 'ticket.txt', content_type: 'text/plain', content: 'aGVsbG8=' },
	];
	expect(sent().body.asset).toEqual({ campaign_id: 'c1', attachments });
	expect(sent().body.emails).toEqual([
		{ ...ana, asset: { campaign_id: 'c1', attachments } },
		ana,
	]);
	const large = {
		...file,
		base64: Buffer.alloc(800 * 1024).toString('base64'),
	};
	await expect(
		api.messages.sendEmail({
			...email,
			asset: { campaign_id: 'c1', attachments: [large] },
		}),
	).rejects.toThrow();
	// Six files of 700 KB are more than a request can hold, wherever they stand.
	const big = { ...file, base64: Buffer.alloc(700 * 1024).toString('base64') };
	const two = { campaign_id: 'c1', attachments: [big, big] };
	const many = {
		...email,
		asset: two,
		emails: [
			{ ...ana, asset: two },
			{ ...ana, asset: two },
		],
	};
	expect(await words(api.messages.sendEmail(many))).toContain(
		'more than 4 MB together. Nothing was sent.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

test('goes to the region of the account and guesses none', async () => {
	const at = (region?: string) =>
		createCorsair({
			plugins: [ortto({ key: 'fixture-key', region, permissions })],
		}).ortto.api;
	for (const [region, origin] of [
		[undefined, 'https://api.ap3api.com'],
		['US', 'https://api.ap3api.com'],
		['eu', 'https://api.eu.ap3api.com'],
		['Europe', 'https://api.eu.ap3api.com'],
		['https://api.eu.ap3api.com/', 'https://api.eu.ap3api.com'],
		['api.au.ap3api.com/v1/person/get', 'https://api.au.ap3api.com'],
		['Australia', 'https://api.au.ap3api.com'],
	]) {
		mock.mockResolvedValueOnce(Response.json([]));
		await at(region).tags.list({});
		expect(new URL(sent().url).origin).toBe(origin);
	}
	mock.mockClear();
	for (const region of [
		'asia',
		'https://api.eu.ap3api.com.evil.example',
		'https://evil.example/api.ap3api.com',
	])
		await expect(at(region).tags.list({})).rejects.toThrow(
			'region is us, eu or au',
		);
	expect(mock).not.toHaveBeenCalled();
});

test('one way to change the choices of a field at a time', () => {
	const args = { field_id: 'str:cm:brand', track_changes: false };
	expect(
		inputs['personFields.addOptions'].safeParse({
			...args,
			add_values: ['Puma'],
		}).success,
	).toBe(true);
	expect(
		inputs['personFields.addOptions'].safeParse({
			...args,
			add_values: ['Puma'],
			replace_values: ['Nike'],
		}).success,
	).toBe(false);
	expect(
		inputs['personFields.replaceOptions'].safeParse({
			...args,
			replace_values: [],
		}).success,
	).toBe(false);
	expect(
		inputs['personFields.addOptions'].safeParse({
			field_id: 'str:cm:brand',
			add_values: ['Puma'],
		}).success,
	).toBe(false);
	expect(
		inputs['personFields.create'].safeParse({
			type: 'single_select',
			name: 'Plan',
		}).success,
	).toBe(false);
	expect(
		inputs['personFields.create'].safeParse({
			type: 'multi_select',
			name: 'Plan',
			values: ['A'],
			track_changes: true,
		}).success,
	).toBe(false);
});

test('archived people are searched by words only', () => {
	expect(
		inputs['people.list'].safeParse({ type: 'archived', q: 'ana' }).success,
	).toBe(true);
	expect(
		inputs['people.list'].safeParse({ type: 'archived', limit: 10 }).success,
	).toBe(false);
	expect(inputs['people.list'].safeParse({ limit: 501 }).success).toBe(false);
});

test('says what a refusal means in our words', async () => {
	const email = {
		asset: { campaign_id: 'c1' },
		emails: [ana],
		merge_by: by,
		non_transactional: false,
	};
	mock.mockResolvedValueOnce(
		Response.json(
			{
				request_id: 'r',
				code: 403,
				error:
					'instance private: transactional email feature not activated, please activate on any playbook or journey',
			},
			{ status: 403 },
		),
	);
	const text = await words(api.messages.sendEmail(email));
	expect(text).toContain('Ortto has to approve them');
	expect(text).not.toContain('private');
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 401, error: 'API key has been not provided' },
			{ status: 401 },
		),
	);
	await expect(api.audiences.list({})).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'rate-limit',
					message: 'rate limit',
					'try-in-seconds': 10,
				},
			},
			{ status: 429 },
		),
	);
	expect(
		await words(api.people.update({ people: [ana], merge_by: by })),
	).toContain('too many requests');
});

test('a suppressed person shows in the reply of a change that worked', async () => {
	const mixed = {
		people: [
			{ person_id: 'p1', status: 'created' },
			{ status: 'suppressed', error: 'Email is suppressed' },
		],
	};
	mock.mockResolvedValueOnce(Response.json(mixed));
	await expect(
		api.people.merge({ people: [ana, ana], merge_by: by }),
	).resolves.toEqual(mixed);
});
