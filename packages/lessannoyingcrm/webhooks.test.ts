import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lessannoyingcrm } from './index';
import { webhookContract as contract } from './webhooks';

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
it('saves the key of the first setup call and refuses another one', async () => {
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
		const first = await processWebhook(app, { 'x-hook-secret': secret }, '{}');
		expect(
			first.responseHeaders ?? first.response?.responseHeaders,
		).toMatchObject({ 'X-Hook-Secret': secret });
		expect(await app.lessannoyingcrm.keys.get_webhook_signature()).toBe(secret);
		const other = await processWebhook(
			app,
			{ 'x-hook-secret': 'someone-else' },
			'{}',
		);
		expect(other.response).toMatchObject({ success: false, statusCode: 403 });
		expect(await app.lessannoyingcrm.keys.get_webhook_signature()).toBe(secret);
	} finally {
		cleanup();
	}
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
