import { createCorsair } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
import { bonzo, bonzoEndpointInputSchemas as inputs } from './index';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, resolveFileInput: jest.fn(actual.resolveFileInput) };
});
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [bonzo({ key: 'fixture-token', permissions: { mode: 'open' } })],
}).bonzo;
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
const address = () => new URL(String(mock.mock.calls.at(-1)![0]));

test('a plain note never goes to the agents of the deal', async () => {
	mock.mockImplementation(async () => Response.json({ data: { id: 409 } }));
	await api.prospectNotes.create({ prospect: 1042, content: 'Call later' });
	const kept = { send_to_listing_agent: false, send_to_buyer_agent: false };
	expect(sent()).toEqual({ content: 'Call later', ...kept });
	await api.prospectNotes.update({ prospect: 1042, note: 409, content: 'Now' });
	expect(sent()).toEqual({ content: 'Now', ...kept });
	const loose = { prospect: 1042, content: 'x', send_to_buyer_agent: true };
	expect(inputs['prospectNotes.create'].safeParse(loose).success).toBe(false);
	expect(
		inputs['prospectNotes.createAndSend'].safeParse({
			prospect: 1042,
			content: 'x',
		}).success,
	).toBe(false);
	await api.prospectNotes.createAndSend(loose);
	expect(sent()).toEqual({ content: 'x', send_to_buyer_agent: true });
});

test('a new template is not public', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: { id: 88 } }));
	await api.templates.create({ type: 'sms', name: 'Rates' });
	expect(sent()).toEqual({ type: 'sms', name: 'Rates', is_public: false });
	expect(
		inputs['templates.create'].safeParse({ type: 'sms', is_public: true })
			.success,
	).toBe(false);
});

test('reads the page that was asked for', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [{ id: 1042 }],
			meta: { current_page: 2, last_page: 7 },
		}),
	);
	await expect(
		api.prospects.list({ page: 2, order: 'desc' }),
	).resolves.toMatchObject({
		meta: { last_page: 7 },
	});
	expect(address().searchParams.get('page')).toBe('2');
});

test('sends a list in the query the way Laravel reads it', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await api.tasks.list({ user_ids: [12, 13] });
	expect(address().searchParams.getAll('user_ids[]')).toEqual(['12', '13']);
	expect(inputs['tasks.list'].safeParse({ user_ids: [] }).success).toBe(false);
});

test('takes a record where the reference says text', async () => {
	const roles = [{ id: 1, name: 'admin' }];
	mock.mockResolvedValueOnce(Response.json({ data: { id: 12, roles } }));
	await expect(api.account.get({})).resolves.toEqual({
		data: { id: 12, roles },
	});
});

test('hides what a callback address can hold and refuses the mark', async () => {
	const hook = {
		id: 41,
		name: 'Form',
		callback_url: 'https://bob:pw123@crm.example/in/s3cr3t?token=abc',
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: [hook, { id: 42, callback_url: null }] }),
	);
	const reply = await api.leadWebhooks.list({});
	expect(reply).toEqual({
		data: [
			{ ...hook, callback_url: 'https://crm.example/[set]' },
			{ id: 42, callback_url: null },
		],
	});
	mock.mockReset();
	await expect(
		api.leadWebhooks.update({
			webhook: '41',
			name: 'Form',
			business_id: '77',
			enabled: true,
			update_duplicates: false,
			reattach_duplicates: false,
			run_enrichment: false,
			run_scrubber: true,
			callback_url: 'https://crm.example/[set]',
		}),
	).rejects.toThrow('Give the whole value');
	expect(mock).not.toHaveBeenCalled();
});

test('names refused fields without the text beside them', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				message: 'ana@example.com is taken',
				errors: { phone: ['ana@example.com is taken'] },
			},
			{ status: 422 },
		),
	);
	const refusal = await api.prospects
		.create({ first_name: 'Ana', phone: '1' })
		.catch((error: Error) => error);
	expect(refusal).toBeInstanceOf(ApiError);
	expect(String(refusal)).toContain('Check phone.');
	expect(String(refusal)).not.toContain('ana@');
});

test('a wrong token is a failed sign-in', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Unauthenticated.' }, { status: 401 }),
	);
	await expect(api.account.get({})).rejects.toMatchObject({ status: 401 });
});

test('a text needs something to send, a reachable person and a real time', () => {
	const sms = inputs['messages.sendSms'];
	expect(sms.safeParse({ prospect: 1042 }).success).toBe(false);
	const create = inputs['messages.createProspectAndSend'];
	expect(create.safeParse({ first_name: 'Ana', message: 'Hi' }).success).toBe(
		false,
	);
	const mail = inputs['messages.sendVoicemail'];
	const base = { prospect: 1042, voicemail: 31 };
	expect(
		mail.safeParse({ ...base, send_at: '2027-06-01T09:00:00Z' }).success,
	).toBe(true);
	for (const send_at of ['2027-02-30T09:00:00Z', '2027-06-01T09:00:00', ''])
		expect(mail.safeParse({ ...base, send_at }).success).toBe(false);
});

test('a lead webhook says what happens to people who are there already', async () => {
	const base = { name: 'Form', business_id: '77', sequence_id: 9 };
	const choices = {
		enabled: true,
		update_duplicates: true,
		reattach_duplicates: false,
	};
	for (const [id, more] of [
		['leadWebhooks.create', {}],
		['leadWebhooks.getOrCreate', {}],
		[
			'leadWebhooks.update',
			{ webhook: '41', run_enrichment: false, run_scrubber: true },
		],
	] as const) {
		expect(inputs[id].safeParse({ ...base, ...more, ...choices }).success).toBe(
			true,
		);
		for (const name of Object.keys(choices))
			expect([
				id,
				name,
				inputs[id].safeParse({
					...base,
					...more,
					...choices,
					[name]: undefined,
				}).success,
			]).toEqual([id, name, false]);
	}
	mock.mockResolvedValueOnce(Response.json({ data: { id: 41 } }));
	await api.leadWebhooks.create({ ...base, ...choices });
	expect(sent()).toEqual({
		...base,
		...choices,
		run_enrichment: false,
		run_scrubber: false,
	});
});

test('optional parts of a path take one record only', () => {
	// Any value goes in, to see what the schema refuses.
	const send = (conversation: unknown) =>
		inputs['conversations.sendToGroup'].safeParse({
			prospect: 1042,
			conversation,
			message: 'Hi',
		}).success;
	const person = { first_name: 'Ana', phone: '+14155550100' };
	expect(send(640) && send('640')).toBe(true);
	for (const wrong of [0, -1, 1.5, '0', 'null', '', null]) {
		expect([wrong, send(wrong)]).toEqual([wrong, false]);
		expect(
			inputs['prospects.createInCampaign'].safeParse({
				...person,
				campaign: wrong,
			}).success,
		).toBe(false);
		expect(
			inputs['prospects.createInPipelineStage'].safeParse({
				...person,
				pipelineStage: wrong,
			}).success,
		).toBe(false);
	}
	expect(
		inputs['compliance.approve'].safeParse({ type: 'campaigns', id: 1 })
			.success,
	).toBe(false);
	expect(
		inputs['compliance.approve'].safeParse({ type: 'campaign', id: 1 }).success,
	).toBe(true);
});

test('a refused purchase is not a bought number', async () => {
	for (const body of [
		'false',
		'0',
		'"Failed"',
		'{"message":"Not allowed"}',
		'{"status":"error"}',
	]) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(
			api.phoneNumbers.buy({ number: '+14155550100' } as never),
		).rejects.toThrow();
	}
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.team.deleteMember({ user: 12 })).resolves.toBeNull();
});

test('a picture for a text stops at 4 MB, before it is read or sent', async () => {
	const MB = 1024 * 1024;
	const attachment = (bytes: number) => ({
		base64: Buffer.alloc(bytes).toString('base64'),
		filename: 'rates.png',
		contentType: 'image/png',
	});
	await expect(
		api.messages.uploadSmsAttachment({ attachment: attachment(4 * MB + 1) }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ path: 'sms/1.png' }));
	await expect(
		api.messages.uploadSmsAttachment({ attachment: attachment(4 * MB) }),
	).resolves.toEqual({ path: 'sms/1.png' });
	// The download of an address gets the same limit, so a larger file is refused by its stated size.
	const file = jest.mocked(resolveFileInput);
	file.mockClear();
	file.mockRejectedValueOnce(new Error('too large'));
	const url = 'https://example.org/large.png';
	await expect(
		api.messages.uploadSmsAttachment({ attachment: { url } }),
	).rejects.toThrow('too large');
	expect(file).toHaveBeenCalledWith(
		{ url },
		{ maxBytes: 4 * MB, httpsOnly: true },
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

test('an update of a lead webhook never switches off the do-not-call check by itself', () => {
	const args = {
		webhook: '41',
		name: 'Form',
		business_id: '77',
		enabled: true,
		update_duplicates: false,
		reattach_duplicates: false,
		run_enrichment: false,
		run_scrubber: true,
	};
	const update = (more: object) =>
		inputs['leadWebhooks.update'].safeParse({ ...args, ...more });
	expect(update({}).data).toMatchObject({
		run_enrichment: false,
		run_scrubber: true,
	});
	for (const name of ['run_scrubber', 'run_enrichment'])
		expect([name, update({ [name]: undefined }).success]).toEqual([
			name,
			false,
		]);
});
