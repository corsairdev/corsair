import type { z } from 'zod';
import { slicktextEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	(inputs[id] as z.ZodType).safeParse(value).success;
const text = { name: 'Sale', body: '20% off' };
const time = '2027-01-15 10:00:00';
const phone = '+16155553338';

test.each([
	['campaigns.createAndSend', { ...text, segment_ids: ['25'] }],
	['campaigns.createAndSend', { ...text, contact_list_ids: [21] }],
	['campaigns.createDraft', text],
	[
		'campaigns.createAndSchedule',
		{ ...text, scheduled: time, segment_ids: [25] },
	],
	['campaigns.update', { id: '5', body: 'a' }],
	['contacts.create', { mobile_number: '(615) 555-3338' }],
	['contacts.list', { custom_fields: { member: true } }],
	['workflows.setActive', { id: '5', active: 0 }],
	// Ids come as numbers from SlickText.
	[
		'lists.addContacts',
		{ contacts: [{ contact_id: 1111, lists: [1000, '1001'] }] },
	],
	[
		'lists.removeContacts',
		{ contacts: [{ contact_id: '1111', lists: [1000] }] },
	],
	['workflows.setEntryRule', { id: '5', entry_rule: 'once' }],
	[
		'workflows.setEntryRule',
		{
			id: '5',
			entry_rule: 'onceInTime',
			entry_rule_time_value: 30,
			entry_rule_time_unit: 'day',
		},
	],
	['analytics.getMessages', { start: '2028-02-29 00:00:00' }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// No audience, or an empty one, never means everyone.
	['campaigns.createAndSend', text],
	['campaigns.createAndSend', { ...text, segment_ids: [] }],
	[
		'campaigns.createAndSend',
		{ ...text, contact_list_ids: [], segment_ids: ['25'] },
	],
	['campaigns.createAndSchedule', { ...text, scheduled: time }],
	['campaigns.update', { id: '5', segment_ids: [] }],
	// Sending and consent have operations of their own.
	['campaigns.createDraft', { ...text, status: 'send' }],
	['campaigns.update', { id: '5', status: 'send' }],
	['campaigns.update', { id: '5', scheduled: time }],
	['contacts.create', { mobile_number: phone, opt_in_status: 'subscribed' }],
	['contacts.create', { mobile_number: phone, force_double_opt_in: true }],
	['contacts.update', { id: '5', opt_in_status: 'subscribed' }],
	['contacts.update', { id: '5', mobile_number: phone }],
	['popups.update', { id: '5', active: 1 }],
	['workflows.update', { id: '5', active: 1 }],
	// Nothing to do.
	['campaigns.update', { id: '5' }],
	['contacts.update', { id: '5', brand_id: '7' }],
	['lists.removeContacts', { contacts: [] }],
	['lists.removeContacts', { contacts: [{ contact_id: '1', lists: [] }] }],
	// Values SlickText cannot read.
	['campaigns.schedule', { id: '5', scheduled: '2027-02-30 10:00:00' }],
	['campaigns.schedule', { id: '5', scheduled: '2027-01-15T10:00:00Z' }],
	['campaigns.schedule', { id: '5', scheduled: '2027-01-15 25:00:00' }],
	['campaigns.createDraft', { ...text, media_url: 'file:///etc/passwd' }],
	['contacts.create', { mobile_number: '555-3338' }],
	['contacts.create', { mobile_number: phone, birthdate: '1968-02-30' }],
	['workflows.setEntryRule', { id: '5', entry_rule: 'onceInTime' }],
	[
		'workflows.setEntryRule',
		{ id: '5', entry_rule: 'onceInTime', entry_rule_time_value: 30 },
	],
	[
		'workflows.setEntryRule',
		{ id: '5', entry_rule: 'once', entry_rule_time_unit: 'day' },
	],
	['workflows.setActive', { id: '5', active: 2 }],
	['popups.setActive', { id: '5', active: -1 }],
	['links.update', { id: '5', active: 2 }],
	['conversations.update', { id: '5', unread: 2 }],
	['inboxTags.update', { id: '5', untag_on_thread_close: 2 }],
	['contacts.delete', { id: '..' }],
	['contacts.delete', { id: '5/../6' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
