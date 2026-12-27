import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { youformEndpointInputSchemas as inputs, youform } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [youform({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).youform;
const words = (promise: Promise<unknown>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const form = { form_slug: 'kyir3qrg' };

test('keeps the signing secret out of the address', async () => {
	mock.mockResolvedValueOnce(Response.json({ success: true, data: { id: 1 } }));
	await api.webhooks.create({
		form_id: 'kyir3qrg',
		webhook_url: 'https://example.com/hook',
		signing_secret: 'a-long-signing-secret',
	});
	const [address, init] = mock.mock.calls[0]!;
	expect(String(address)).toBe(
		'https://app.youform.com/api/webhooks?form_id=kyir3qrg&webhook_url=https%3A%2F%2Fexample.com%2Fhook',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		signing_secret: 'a-long-signing-secret',
	});
	for (const bad of [
		{ webhook_url: 'http://example.com/hook' },
		{ webhook_url: 'youform.com' },
		{ signing_secret: 'short' },
	])
		expect(
			inputs['webhooks.create'].safeParse({
				form_id: 'kyir3qrg',
				webhook_url: 'https://example.com/hook',
				...bad,
			}).success,
		).toBe(false);
});

test('a list of forms leaves out the questions, one form has them', async () => {
	const blocks = [{ id: 'b1', type: 'input', question: 'Name?' }];
	const row = {
		id: 1,
		slug: 'kyir3qrg',
		name: 'A',
		webhook_url: 'https://crm.example/in/s3cr3t',
		fields: { blocks },
		draft_fields: { blocks },
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: { current_page: 1, data: [row], total: 1 } }),
	);
	const listed = await api.forms.list({});
	expect(JSON.stringify(listed)).not.toMatch(/Name\?|s3cr3t/);
	expect(listed.data.data[0]).toMatchObject({
		slug: 'kyir3qrg',
		webhook_url: 'https://crm.example/[set]',
	});
	mock.mockResolvedValueOnce(Response.json({ data: row }));
	const one = await api.forms.get(form);
	expect(one.data).toMatchObject({
		fields: { blocks },
		draft_fields: { blocks },
		webhook_url: 'https://crm.example/[set]',
	});
	// PHP turns a list with a gap into numbered fields.
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				...row,
				fields: null,
				draft_fields: { blocks: { 0: blocks[0], 2: blocks[0] } },
			},
		}),
	);
	await expect(api.forms.get(form)).resolves.toBeDefined();
});

test('a form without submissions has no latest one', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(api.submissions.getLatest(form)).resolves.toEqual({ data: [] });
	mock.mockResolvedValueOnce(Response.json({ data: {} }));
	expect(await words(api.submissions.getLatest(form))).toContain('shape');
});

test('sends the refill switch as a form field', async () => {
	mock.mockResolvedValueOnce(Response.json({ success: true }));
	await api.submissions.setRefillLink({ id: 761506, enable: false });
	const { body } = mock.mock.calls[0]![1]!;
	expect([...(body as FormData)]).toEqual([['enable', 'false']]);
	expect(
		inputs['submissions.setRefillLink'].safeParse({ id: 761506 }).success,
	).toBe(false);
	expect(endpointMeta['submissions.setRefillLink'].riskLevel).toBe(
		'destructive',
	);
});

test('takes a yes or the changed record, and not a bare message', async () => {
	for (const reply of [
		{ success: true, message: 'ok' },
		{ data: { id: 'b2' } },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		await expect(
			api.blocks.duplicate({ ...form, block_id: 'b1' }),
		).resolves.toEqual(reply);
	}
	for (const reply of [
		{ message: 'Form is not ready' },
		{ data: { message: 'Form is not ready' } },
		{ data: { error: 'no', success: false } },
		{ data: {} },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		expect(await words(api.forms.publish(form))).toContain(
			'Check the outcome before retrying.',
		);
	}
});

test('says what a refusal means', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Upgrade to Pro' }, { status: 400 }),
	);
	expect(
		await words(api.submissions.list({ ...form, is_complete: false })),
	).toContain('need a Pro plan');
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: "The requested form doesn't exist." },
			{ status: 404 },
		),
	);
	expect(await words(api.forms.get({ form_slug: '14704' }))).toContain(
		'its slug',
	);
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Unauthenticated.' }, { status: 401 }),
	);
	await expect(api.account.get({})).rejects.toMatchObject({ status: 401 });
});

test('a page holds 1 to 100 submissions', () => {
	const list = (per_page: number) =>
		inputs['submissions.list'].safeParse({ ...form, per_page }).success;
	expect([list(0), list(1), list(100), list(101)]).toEqual([
		false,
		true,
		true,
		false,
	]);
});
