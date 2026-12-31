import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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
const words = <T>(promise: Promise<T>) =>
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

test('a plain change creates nobody and refuses permission fields', async () => {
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

test('says on every write what a permission does to someone who exists', () => {
	for (const id of [
		'people.merge',
		'activities.createWithPerson',
		'conversations.create',
	] as const) {
		expect(endpointMeta[id].description).toContain(
			'unsubscribes them from email, and true subscribes them again',
		);
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	}
	for (const id of ['people.merge', 'activities.createWithPerson'] as const)
		expect(endpointMeta[id].description).toContain(
			'together with merge_strategy 3',
		);
	const docs = readFileSync(join(__dirname, 'plugin-docs.yaml'), 'utf8');
	const [, examples = ''] = docs.split('apiExamples:');
	// Each example with the field also leaves people who exist as they are.
	const blocks = examples
		.split(/\n  (?=\S)/)
		.filter((block) => block.includes('bol::p'));
	expect(blocks.length).toBe(2);
	for (const block of blocks) expect(block).toContain('merge_strategy: 3');
});

test('says what async leaves out, and promises delivery to unsubscribed people for email only', () => {
	for (const id of [
		'people.merge',
		'activities.create',
		'activities.createWithPerson',
		'audiences.setSubscriptions',
	] as const)
		expect(endpointMeta[id].description).toContain(
			'leave async out when you need the outcome',
		);
	const page = readFileSync(
		join(__dirname, '../../docs/plugins/ortto/overview.mdx'),
		'utf8',
	).replace(/\s+/g, ' ');
	expect(page).toContain(
		'Transactional emails also go to people who unsubscribed',
	);
	expect(page).not.toContain('Transactional messages also go');
	expect(page).toContain('without a status for anyone');
});

test('permissions stay out of sends, events and their definitions', () => {
	const send = {
		asset: { campaign_id: 'c1' },
		merge_by: by,
		non_transactional: false,
		skip_non_existing: true,
	};
	const texts = {
		asset: { asset_id: 'a1' },
		merge_by: by,
		non_transactional: false,
		skip_non_existing: true,
	};
	for (const name of [
		'bol::p',
		'bol::sp',
		'bol::at',
		'bol::gdpr',
		'str::soi-ctx',
	]) {
		const people = [{ fields: { ...ana.fields, [name]: true } }];
		expect(
			inputs['messages.sendEmail'].safeParse({ ...send, emails: people })
				.success,
		).toBe(false);
		expect(
			inputs['messages.sendSms'].safeParse({ ...texts, smses: people }).success,
		).toBe(false);
		const attributes = [
			{ name: 'agreed', display_type: 'bool', field_id: name },
		];
		expect(
			inputs['activityDefinitions.create'].safeParse({
				name: 'Sign-up',
				attributes,
			}).success,
		).toBe(false);
		expect(
			inputs['activities.create'].safeParse({
				activities: [
					{
						activity_id: 'act:cm:a',
						person_id: 'p1',
						attributes: { [name]: true },
					},
				],
			}).success,
		).toBe(false);
	}
	expect(
		inputs['messages.sendEmail'].safeParse({ ...send, emails: [ana] }).success,
	).toBe(true);
	expect(
		inputs['activityDefinitions.create'].safeParse({
			name: 'Sign-up',
			attributes: [{ name: 'a', display_type: 'text', field_id: 'str::first' }],
		}).success,
	).toBe(true);
	// Whether strangers become contacts is chosen each time.
	const { skip_non_existing: _, ...unsaid } = send;
	expect(
		inputs['messages.sendEmail'].safeParse({ ...unsaid, emails: [ana] })
			.success,
	).toBe(false);
});

test('a subscription names each person once and reports on each', async () => {
	const ok = (people: object[]) =>
		inputs['audiences.setSubscriptions'].safeParse({
			audience_id: 'a1',
			people,
		}).success;
	for (const who of [
		{ email: 'ana@example.com' },
		{ person_id: 'p1' },
		{ external_id: '7819' },
	])
		expect(ok([{ ...who, sms_opted_in: false }])).toBe(true);
	for (const who of [{}, { email: 'ana@example.com', person_id: 'p1' }])
		expect(ok([{ ...who, subscribed: false }])).toBe(false);
	expect(ok([{ email: 'ana@example.com' }])).toBe(false);
	expect([
		ok(Array(1000).fill({ person_id: 'p1', subscribed: true })),
		ok(Array(1001).fill({ person_id: 'p1', subscribed: true })),
	]).toEqual([true, false]);
	const people = [
		{ person_id: 'p1', subscribed: true },
		{ person_id: 'p2', subscribed: true },
	];
	const row = {
		person_status: 'merged',
		status: 'subscribed',
		person_id: 'p1',
	};
	mock.mockResolvedValueOnce(
		Response.json({ audience_id: 'a1', people: [row] }),
	);
	expect(
		await words(api.audiences.setSubscriptions({ audience_id: 'a1', people })),
	).toContain('about 1 of 2 people. Check the outcome');
	mock.mockResolvedValueOnce(Response.json({}));
	expect(
		await words(api.audiences.setSubscriptions({ audience_id: 'a1', people })),
	).toContain('does not say what happened');
	// A queued change has nothing to report yet.
	for (const reply of [{}, { status: 'queued' }]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		await expect(
			api.audiences.setSubscriptions({
				audience_id: 'a1',
				people,
				async: true,
			}),
		).resolves.toBeDefined();
	}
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
		expect([
			ok({ inclusion_ids: Array(100).fill('p1') }),
			ok({ inclusion_ids: Array(101).fill('p1') }),
		]).toEqual([true, false]);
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
		skip_non_existing: true,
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
	// The reply on https://help.ortto.com/a-827-send-emails-via-api
	const reply = {
		emails: [
			{
				person_id: 'p1',
				contact_status: 'merged',
				email_status: 'queued',
				message_id: 'm1',
				email_name: 'confirm-booking',
			},
		],
	};
	mock.mockResolvedValueOnce(Response.json(reply, { status: 202 }));
	await expect(api.messages.sendEmail(email)).resolves.toEqual(reply);
	for (const odd of [{ emails: [] }, { emails: [{}] }, { people: [] }]) {
		mock.mockResolvedValueOnce(Response.json(odd, { status: 202 }));
		expect(await words(api.messages.sendEmail(email))).toContain(
			'Check the outcome before retrying.',
		);
	}
	expect(
		ok({
			static_json_values: { destination: 'Paris' },
			emails: [
				{
					...ana,
					json_values: { plan: 'Gold', company: { name: 'Rainy Day' } },
				},
			],
		}),
	).toBe(true);
	const sms = (asset: object) =>
		inputs['messages.sendSms'].safeParse({
			asset,
			smses: [{ fields: { 'phn::phone': { c: '1', n: '4155550100' } } }],
			merge_by: ['phn::phone'],
			non_transactional: true,
			skip_non_existing: true,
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
		skip_non_existing: true,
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
	const long = {
		...email,
		asset: { ...two, html_body: 'x'.repeat(4_200_000) },
		emails: [ana],
	};
	expect(await words(api.messages.sendEmail(long))).toContain(
		'more than 6 MB together. Nothing was sent.',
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
		['eu ', 'https://api.eu.ap3api.com'],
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
	// Ortto keeps no record of changes for fields of an account.
	expect(
		inputs['accountFields.create'].safeParse({
			type: 'text',
			name: 'Plan',
			track_changes: true,
		}).success,
	).toBe(false);
	expect(
		inputs['accountFields.addOptions'].safeParse({
			field_id: 'str:oc:plan',
			add_values: ['Puma'],
		}).success,
	).toBe(true);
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
		skip_non_existing: true,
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
	expect(text).toContain('no way around that');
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

test('events are not done when Ortto took none of the people', async () => {
	const event = { activity_id: 'act:cm:logged-in' };
	const invalid = { person_status: 'invalid' };
	const kept = {
		person_id: 'p1',
		status: 'ingested',
		person_status: 'by-id',
		activity_id: 'a1',
	};
	for (const run of [
		() =>
			api.activities.create({
				activities: [
					{ ...event, person_id: 'p1' },
					{ ...event, person_id: 'p2' },
				],
			}),
		() =>
			api.activities.createWithPerson({
				activities: [
					{ ...event, ...ana },
					{ ...event, ...ana },
				],
				merge_by: by,
			}),
	]) {
		mock.mockResolvedValueOnce(
			Response.json({ activities: [invalid, invalid] }),
		);
		const said = await words(run());
		expect(said).toContain('invalid for each of the activities');
		expect(said).toContain('Check the outcome before retrying.');
		// One that was recorded gives every line back.
		const mixed = { activities: [invalid, kept] };
		mock.mockResolvedValueOnce(Response.json(mixed));
		await expect(run()).resolves.toEqual(mixed);
	}
});
