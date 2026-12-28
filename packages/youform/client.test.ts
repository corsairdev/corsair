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
const words = <T>(promise: Promise<T>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const form = { form_slug: 'kyir3qrg' };

test('keeps the signing secret out of the address', async () => {
	mock.mockResolvedValueOnce(Response.json({ success: true, data: { id: 1 } }));
	await api.webhooks.create({
		form_id: 'kyir3qrg',
		webhook_url: 'https://hooks.acme.test/hook',
		signing_secret: 'a-long-signing-secret',
	});
	const [address, init] = mock.mock.calls[0]!;
	expect(String(address)).toBe(
		'https://app.youform.com/api/webhooks?form_id=kyir3qrg&webhook_url=https%3A%2F%2Fhooks.acme.test%2Fhook',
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
				webhook_url: 'https://hooks.acme.test/hook',
				...bad,
			}).success,
		).toBe(false);
});

test('refuses a hidden address and what stands in the examples', async () => {
	const good = {
		form_id: 'kyir3qrg',
		webhook_url: 'https://hooks.acme.test/hook',
		signing_secret: 'a-long-signing-secret',
	};
	for (const [bad, why] of [
		[{ webhook_url: 'https://crm.acme.test/[set]' }, 'Give the whole value'],
		[{ webhook_url: 'https://example.com/hooks/youform' }, 'only for examples'],
		[{ signing_secret: 'use-a-long-random-text' }, 'Take one of your own'],
	] as const)
		expect(await words(api.webhooks.create({ ...good, ...bad }))).toContain(
			why,
		);
	expect(mock).not.toHaveBeenCalled();
	// A secret can look like a host. It is neither refused for that nor repeated.
	mock.mockResolvedValueOnce(Response.json({ success: true, data: { id: 1 } }));
	await expect(
		api.webhooks.create({
			...good,
			signing_secret: 'my-signing-secret.example.com',
		}),
	).resolves.toBeDefined();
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
	for (const [enable, value] of [
		[false, '0'],
		[true, '1'],
	] as const) {
		mock.mockResolvedValueOnce(Response.json({ success: true }));
		await api.submissions.setRefillLink({ id: 761506, enable });
		const { body } = mock.mock.calls.at(-1)![1]!;
		expect([...(body as FormData)]).toEqual([['enable', value]]);
	}
	expect(
		inputs['submissions.setRefillLink'].safeParse({ id: 761506 }).success,
	).toBe(false);
	expect(endpointMeta['submissions.setRefillLink'].riskLevel).toBe(
		'destructive',
	);
});

test('the refill link is confirmed with a message, and only there', async () => {
	const switched = () =>
		api.submissions.setRefillLink({ id: 761506, enable: true });
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Refill link enabled.' }),
	);
	await expect(switched()).resolves.toEqual({
		message: 'Refill link enabled.',
	});
	for (const no of [
		{ message: 'No', error: 'x' },
		{ message: 'No', success: false },
		{ message: 'No', status: 'rejected' },
		{ message: 'No', code: 400 },
		{ message: '' },
	]) {
		mock.mockResolvedValueOnce(Response.json(no));
		expect(await words(switched())).toContain(
			'Check the outcome before retrying.',
		);
	}
});

test('the refill link is done only when the reply fits what was asked', async () => {
	// Youform documents "a confirmation message" and not its words.
	const both = [
		{ success: true },
		{ success: true, message: 'ok' },
		{ message: 'Refill link updated successfully.' },
		{ message: 'Refill link enabled/disabled successfully.' },
		{ data: { id: 761506 } },
		{ status: 'success', message: 'ok' },
	];
	const neither = [
		{ message: 'Refill link could not be enabled.' },
		{ message: 'Refill link wasn’t disabled.' },
		{ message: 'Refill link was not updated.' },
		{ message: 'It can be enabled on the Pro plan.' },
		{ message: 'Upgrade to Pro to have it disabled.' },
		{ message: 'Submission found.' },
		{ id: 761506, message: 'Nothing was changed' },
		{ success: true, message: 'Refill link could not be enabled.' },
		{ status: 'success', message: 'Refill link wasn’t disabled.' },
		{ data: { id: 761506 }, message: 'Nothing was changed' },
	];
	const on = [
		{ message: 'Refill link enabled.' },
		{ message: 'The refill link is now active' },
		{ success: true, message: 'Refill link turned on' },
		{ data: { id: 761506, refill_link_enabled: 1 } },
		{ message: 'ok', data: { refill_link_enabled: true } },
	];
	const off = [
		{ message: 'Refill link disabled.' },
		{ message: 'Refill link has been deactivated' },
		{ success: true, message: 'Refill link turned off' },
		{ data: { id: 761506, refill_link_enabled: 0 } },
		{ data: { id: 761506, refill_link_enabled: null } },
		{ message: 'ok', data: { refill_link_enabled: false } },
	];
	for (const [enable, good, bad] of [
		[true, [...both, ...on], [...neither, ...off]],
		[false, [...both, ...off], [...neither, ...on]],
	] as const) {
		const switched = () =>
			api.submissions.setRefillLink({ id: 761506, enable });
		for (const reply of good) {
			mock.mockResolvedValueOnce(Response.json(reply));
			await expect(switched()).resolves.toEqual(reply);
		}
		for (const reply of bad) {
			mock.mockResolvedValueOnce(Response.json(reply));
			expect([reply, await words(switched())]).toEqual([
				reply,
				`Youform accepted submissions.setRefillLink, but its reply does not say that the link is ${enable ? 'on' : 'off'}. refill_link_enabled in submissions.list shows it. Check the outcome before retrying.`,
			]);
		}
	}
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
