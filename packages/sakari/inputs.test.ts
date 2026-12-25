import type { z } from 'zod';
import { sakariEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	(inputs[id] as z.ZodType).safeParse(value).success;
const mobile = { number: '+13125550123', country: 'US' };
const delay = { days: 0, hours: 0, minutes: 5 };
const drip = {
	name: 'Welcome',
	trigger: { type: 'list', delay },
	messages: [{ message: 'Hi', delay }],
};
const quick = {
	name: 'Sale',
	listId: 'l1',
	groupId: 'g1',
	message: { message: '20% off' },
};
const start = '2027-01-15T10:00:00Z';
const end = '2027-01-15T10:30:00+01:00';
const step = { id: 'n1', type: { id: 'delay', name: 'delay' }, config: {} };

test.each([
	[
		'messages.send',
		{
			template: 'Hi',
			contacts: [{ mobile: { number: '+4915112345678', country: 'DE' } }],
		},
	],
	['messages.send', { template: 'Hi', conversations: ['c1'] }],
	['messages.sendToTags', { template: 'Hi', filters: { tags: ['vip'] } }],
	[
		'campaigns.createManual',
		{ name: 'a', template: 'b', filters: { contacts: ['1'] } },
	],
	['campaigns.createAndSend', { ...quick, sendAt: start }],
	['contacts.update', { contactId: '1', email: 'chris@example.org' }],
	['dripCampaigns.create', drip],
	['meetings.update', { meetingId: '1', start, end: '2027-01-15T10:30:00Z' }],
	['meetings.update', { meetingId: '1', notes: '' }],
	['forms.getAnalytics', { formId: '1', start: '2028-02-29', end: start }],
	// What was read can be given back.
	[
		'dripCampaigns.update',
		{
			dripCampaignId: '1',
			name: 'Welcome',
			trigger: {
				type: 'list',
				delay,
				list: { id: 'l1', name: 'News', keyword: 'JOIN' },
			},
			messages: [{ id: 'm1', message: 'Hi', delay, stats: { entered: 1 } }],
		},
	],
	[
		'dripCampaigns.update',
		{
			dripCampaignId: '1',
			name: 'Welcome',
			description: null,
			trigger: {
				type: 'list',
				delay,
				list: null,
				group: null,
				groups: [],
				message: null,
			},
			messages: [
				{ id: 'm1', message: 'Hi', delay, media: [], stats: null },
				{ id: 'm2', message: 'Yo', delay, media: null },
			],
		},
	],
	[
		'workflows.updateVersion',
		{
			workflowId: '1',
			versionId: '2',
			nodes: [step],
			edges: [],
			properties: [
				{ name: 'visits', dataType: 'number', created: { at: start } },
			],
		},
	],
	// Steps keep what Sakari adds to them.
	[
		'workflows.updateVersion',
		{
			workflowId: '1',
			versionId: '2',
			nodes: [{ ...step, position: 1 }],
			edges: [],
		},
	],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// Nobody named never means everybody.
	['messages.send', { template: 'Hi' }],
	['messages.send', { template: 'Hi', contacts: [] }],
	['messages.send', { template: 'Hi', contacts: [{ firstName: 'Chris' }] }],
	[
		'messages.send',
		{ template: 'Hi', contacts: [{ mobile: { number: '+13125550123' } }] },
	],
	['contacts.create', { mobile: { number: '+13125550123' } }],
	[
		'contacts.setMobileNumber',
		{ contactId: '1', mobile: { number: '+13125550123' } },
	],
	['messages.send', { template: 'Hi', conversations: [''] }],
	[
		'messages.send',
		{ template: 'Hi', conversations: ['1'], filters: { tags: ['vip'] } },
	],
	['messages.sendToTags', { template: 'Hi' }],
	['messages.sendToTags', { template: 'Hi', filters: {} }],
	['messages.sendToTags', { template: 'Hi', filters: { tags: [] } }],
	[
		'messages.sendToTags',
		{ template: 'Hi', filters: { tags: ['vip'], attributes: [] } },
	],
	['campaigns.createManual', { name: 'a', template: 'b' }],
	['campaigns.createManual', { name: 'a', template: 'b', filters: {} }],
	['campaigns.createAndSend', { ...quick, listId: undefined }],
	['contacts.createInLists', { mobile, lists: [] }],
	['webhooks.subscribe', { url: 'https://example.org', eventTypes: [] }],
	// Consent, lists, numbers and starting have operations of their own.
	['contacts.create', { mobile, optIn: start }],
	['contacts.create', { mobile, lists: [{ id: '1' }] }],
	['contacts.create', { mobile, mergeStrategy: 'remove' }],
	['contacts.update', { contactId: '1', mobile }],
	['contacts.update', { contactId: '1', blocked: null }],
	[
		'campaigns.createManual',
		{
			name: 'a',
			template: 'b',
			filters: { tags: ['a'] },
			trigger: { code: 'S' },
		},
	],
	['dripCampaigns.create', { ...drip, activate: true }],
	['dripCampaigns.update', { ...drip, dripCampaignId: '1', activate: true }],
	['meetingEvents.update', { meetingEventId: '1', enabled: true }],
	['meetings.update', { meetingId: '1', cancelled: true }],
	// Nothing to do.
	['contacts.update', { contactId: '1', accountId: '2' }],
	['meetings.update', { meetingId: '1' }],
	['accounts.updateBilling', { accountId: '2' }],
	// Values Sakari cannot use.
	['messages.send', { template: '', conversations: ['1'] }],
	[
		'messages.send',
		{
			template: 'Hi',
			contacts: [{ mobile: { number: '312-555-0123', country: 'US' } }],
		},
	],
	[
		'messages.send',
		{
			template: 'Hi',
			conversations: ['1'],
			media: [{ url: 'file:///etc/passwd' }],
		},
	],
	['campaigns.createAndSend', { ...quick, sendAt: '2027-02-30T10:00:00Z' }],
	['campaigns.createAndSend', { ...quick, sendAt: '2027-01-15T10:00:00' }],
	['campaigns.createAndSend', { ...quick, message: {} }],
	['meetings.update', { meetingId: '1', start }],
	['meetings.update', { meetingId: '1', start, end }],
	['forms.getAnalytics', { formId: '1', start: '2026-02-29' }],
	['accounts.setAutoTopup', { amount: 0, below: 10 }],
	[
		'webhooks.subscribe',
		{ url: 'http://example.org', eventTypes: ['message-received'] },
	],
	['webhooks.unsubscribe', { url: 'example.org/hook' }],
	['contacts.delete', { contactId: '..' }],
	['contacts.delete', { contactId: '' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
