import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { youform } from './index';

const secret = 'a-signing-secret-of-mine';
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = youform(options);
const contract = plugin.webhookContract!;
/** As the help center says: hex HMAC-SHA256 of the raw body in the Signature header. */
const signed = (body: object, by = secret) => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			Signature: createHmac('sha256', by).update(rawBody).digest('hex'),
		} as Record<string, string>,
	};
};
// The sample of https://help.youform.com/how-to-use-webhooks-in-youform-ub3hw
const sample = {
	event_id: 'a1b2c3d4-e5f6-...',
	event_type: 'submission',
	form_id: 'your-form-slug',
	form_name: 'My Form',
	submission_id: 'sub_abc123',
	started_at: '2026-03-28T10:00:00.000000Z',
	completed_at: '2026-03-28T10:01:30.000000Z',
	fields: [
		{
			id: 'field_id',
			question: 'What is your name?',
			type: 'input',
			answer: 'Jane Doe',
			position: 1,
		},
		{
			id: 'score',
			question: 'score',
			type: 'variable',
			name: 'score',
			answer: '42',
			position: 4,
		},
	],
};

test('accepts what Youform signs and nothing else', async () => {
	const good = signed(sample);
	expect(await contract.verify(good, secret)).toBe(true);
	for (const bad of [
		signed(sample, 'another-signing-secret'),
		{ ...good, rawBody: good.rawBody.replace('Jane', 'John') },
		{ ...good, rawBody: undefined },
		{ ...good, headers: {} },
		{ ...good, headers: { Signature: good.headers.Signature!.slice(2) } },
		{
			...good,
			headers: {
				Signature: good.headers.Signature!,
				signature: good.headers.Signature!,
			},
		},
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	expect(contract.eventName(good)).toBe('submission.received');
	// A payload the customer wrote has no fields to know it by.
	expect(
		contract.eventName(
			signed({ email: 'jane@example.com', source: 'youform' }),
		),
	).toBeNull();
	expect(
		contract.eventName(signed({ ...sample, event_type: 'other' })),
	).toBeNull();
});

test.each([
	[sample, { submissionId: 'sub_abc123', completedAt: sample.completed_at }],
	[
		{ ...sample, submission_id: 761506, completed_at: null },
		{ submissionId: '761506' },
	],
])('hands on ids without the answers', async (body, more) => {
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			youform({
				...options,
				webhookHooks: {
					submission: {
						received: {
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	const { headers, rawBody } = signed(body);
	expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
		plugin: 'youform',
		action: 'submission.received',
		response: { success: true },
	});
	const got = seen.mock.calls[0]![0];
	expect(got).toEqual({
		event: 'submission',
		eventId: sample.event_id,
		formId: 'your-form-slug',
		startedAt: sample.started_at,
		...more,
	});
	expect(
		plugin.webhookSchemas!['submission.received']!.payload!.safeParse(got)
			.success,
	).toBe(true);
});
