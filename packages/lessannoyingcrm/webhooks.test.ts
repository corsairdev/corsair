import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lessannoyingcrm } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'b1946ac92492d2347c6235b4d2611184';
// The vendor's own check: hash_hmac("sha256", $RequestBody, $WebhookSecret)
const sign = (body: string) => ({
	'x-hook-signature': createHmac('sha256', secret).update(body).digest('hex'),
});
const req = (rawBody: string, headers: Record<string, string>) => ({
	headers,
	rawBody,
	query: {},
	url: 'https://example.org/hook',
});
it('accepts a signed delivery and refuses a changed one', () => {
	const body = JSON.stringify({
		UserId: 123,
		TriggeringEvent: 'Contact.Create',
		Contacts: [
			{ ContactId: '4146238436005441663021528484774', Name: 'Jane Doe' },
		],
	});
	expect(contract.verify(req(body, sign(body)), secret)).toBe(true);
	expect(contract.verify(req(body + ' ', sign(body)), secret)).toBe(false);
	expect(contract.verify(req(body, sign(body)), 'other')).toBe(false);
	expect(contract.eventName(req(body, sign(body)))).toBe('contact.created');
});
it.each([
	[
		{
			TriggeringEvent: 'Contact.Update',
			UserId: 1,
			Contacts: [{ ContactId: '11', Name: 'Jane Doe' }],
		},
		'contact.updated',
		{ contactIds: ['11'] },
	],
	[
		{ TriggeringEvent: 'Event.Delete', UserId: 1, EventId: '12' },
		'event.deleted',
		{ eventId: '12' },
	],
	[
		{
			TriggeringEvent: 'GroupMembership.Create',
			UserId: 1,
			Group: { GroupId: '13' },
			Contacts: [{ ContactId: '11' }],
		},
		'group.contactAdded',
		{ groupId: '13', contactIds: ['11'] },
	],
	[
		{
			TriggeringEvent: 'PipelineItemStatus.Update',
			UserId: 1,
			PipelineItems: [{ PipelineItemId: '14' }],
		},
		'pipelineItem.statusChanged',
		{ pipelineItemIds: ['14'] },
	],
	[
		{
			TriggeringEvent: 'PipelineItemStatus.Delete',
			UserId: 1,
			PipelineItemIds: ['14', '15'],
		},
		'pipelineItem.deleted',
		{ pipelineItemIds: ['14', '15'] },
	],
	[
		{
			TriggeringEvent: 'PublicForm.Submit',
			UserId: 1,
			PublicFormSubmissionId: '16',
			PublicFormId: '17',
			ContactId: '11',
			'Your email': 'jane@example.org',
		},
		'form.submitted',
		{ submissionId: '16', formId: '17', contactIds: ['11'] },
	],
])('delivers the ids of %j', async (payload, name, data) => {
	const after = jest.fn();
	const [group, action] = name.split('.') as [string, string];
	const app = createCorsair({
		plugins: [
			lessannoyingcrm({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after } } },
			}),
		],
	});
	const body = JSON.stringify(payload);
	const result = await processWebhook(app, sign(body), body);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]![1].data).toMatchObject(data);
	expect(JSON.stringify(result.response)).not.toMatch(/Jane|example\.org/);
});
it('swaps a setup code for the real key once, and refuses every other caller', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'lessannoyingcrm', 'default');
		const app = createCorsair({
			plugins: [lessannoyingcrm()],
			database: db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.lessannoyingcrm.issue_new_dek();
		await app.lessannoyingcrm.keys.issue_new_dek();
		const code = 'fixture-setup-code-1',
			query = { lacrm_setup: code };
		const saved = () => app.lessannoyingcrm.keys.get_webhook_signature();
		// No code saved yet.
		expect(
			(await processWebhook(app, { 'x-hook-secret': secret }, '{}', query))
				.response,
		).toMatchObject({ success: false, statusCode: 403 });
		await app.lessannoyingcrm.keys.set_webhook_signature('setup:' + code);
		expect(
			(
				await processWebhook(app, { 'x-hook-secret': 'planted' }, '{}', {
					lacrm_setup: 'fixture-setup-code-2',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 403 });
		// Another app's setup call, such as Keap's, has no code and is left alone.
		expect(
			(await processWebhook(app, { 'x-hook-secret': 'planted' }, '{}')).plugin,
		).toBeNull();
		expect(await saved()).toBe('setup:' + code);
		const body = '{"TriggeringEvent":"Contact.Create"}';
		expect(
			contract.verify(
				req(body, {
					'x-hook-signature': createHmac('sha256', 'setup:' + code)
						.update(body)
						.digest('hex'),
				}),
				'setup:' + code,
			),
		).toBe(false);
		const first = await processWebhook(
			app,
			{ 'x-hook-secret': secret },
			'{}',
			query,
		);
		expect(
			first.responseHeaders ?? first.response?.responseHeaders,
		).toMatchObject({ 'X-Hook-Secret': secret });
		expect(await saved()).toBe(secret);
		// The code is spent. The real key may be confirmed again.
		expect(
			(await processWebhook(app, { 'x-hook-secret': 'planted' }, '{}', query))
				.response,
		).toMatchObject({ success: false, statusCode: 403 });
		expect(
			(await processWebhook(app, { 'x-hook-secret': secret }, '{}', query))
				.response,
		).toMatchObject({ success: true });
		expect(await saved()).toBe(secret);
		// A second webhook gets its own key, and the first one works all the while.
		const again = 'fixture-setup-code-3',
			next = 'c2543fff3bfa6f144c2f06a7de6cd10c';
		await app.lessannoyingcrm.keys.set_webhook_signature(
			secret + ' setup:' + again,
		);
		expect(contract.verify(req(body, sign(body)), (await saved())!)).toBe(true);
		expect(
			(
				await processWebhook(app, { 'x-hook-secret': next }, '{}', {
					lacrm_setup: again,
				})
			).response,
		).toMatchObject({ success: true });
		expect(await saved()).toBe(secret + ' ' + next);
		expect(contract.verify(req(body, sign(body)), (await saved())!)).toBe(true);
		expect(
			contract.verify(
				req(body, {
					'x-hook-signature': createHmac('sha256', next)
						.update(body)
						.digest('hex'),
				}),
				(await saved())!,
			),
		).toBe(true);
	} finally {
		cleanup();
	}
});
it('describes what a before hook receives', async () => {
	const before = jest.fn((ctx: unknown, args: unknown) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			lessannoyingcrm({
				webhookSecret: secret,
				webhookHooks: { contact: { created: { before: before as never } } },
			}),
		],
	});
	const body = JSON.stringify({
		UserId: 123,
		TriggeringEvent: 'Contact.Create',
		Contacts: [
			{ ContactId: '4146238436005441663021528484774', Name: 'Jane Doe' },
		],
	});
	await processWebhook(app, sign(body), body);
	const payload = (before.mock.calls[0]![1] as { payload: object }).payload;
	expect(webhookSchemas['contact.created']!.payload.parse(payload)).toEqual(
		payload,
	);
	expect(
		webhookSchemas['contact.deleted']!.payload.safeParse(payload).success,
	).toBe(false);
});
it('answers a setup call only when it carries the saved key', () => {
	expect(
		contract.handshake!(req('', { 'x-hook-secret': secret }), secret),
	).toMatchObject({ status: 200, headers: { 'x-hook-secret': secret } });
	expect(
		contract.handshake!(req('', { 'x-hook-secret': 'x' }), secret),
	).toMatchObject({ status: 403 });
	expect(contract.handshake!(req('{}', sign('{}')), secret)).toBeNull();
});
