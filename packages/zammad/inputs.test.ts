import type { z } from 'zod';
import { zammadEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	(inputs[id] as z.ZodType).safeParse(value).success;

const ticket = { title: 'a', group: 'Sales', customer_id: '1' };
const sms = { ticket_id: '5', type: 'sms', to: '+14155550100' };

test.each([
	['articles.sendMessage', { ...sms, body: 'a'.repeat(160) }],
	[
		'articles.sendMessage',
		{ ticket_id: '5', type: 'whatsapp message', body: 'a'.repeat(161) },
	],
	[
		'tickets.createPublic',
		{ ...ticket, article: { body: 'b', sender: 'Customer', type: 'web' } },
	],
	['organizations.setSharing', { id: '5', domain: 'example.org' }],
	// Zammad gives only the first ones without these.
	['tags.search', { term: 'bill', limit: 6000 }],
	['tags.listAll', { limit: 6000 }],
	['knowledgeBase.search', { query: 'refund', page: 2, limit: 100 }],
	['search.all', { query: 'sam', limit: 100, offset: 100 }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	['tickets.create', { customer_id: '1' }, true],
	['tickets.create', {}, false],
	[
		'tickets.create',
		{ customer_id: '1', customer_email: 'sam@example.org' },
		false,
	],
	['tickets.create', { customer_email: 'sam' }, false],
	['tickets.create', { customer_id: '1', group_id: '2' }, false],
] as const)('%s with %j: %s', (id, more, ok) => {
	const ticket = { title: 'a', group: 'Sales', article: { body: 'b' } };
	expect(good(id, { ...ticket, ...more })).toBe(ok);
});

test.each([
	// Neither sends an email, so neither takes the type for it.
	['articles.addPublic', { ticket_id: '5', body: 'a', type: 'email' }],
	['articles.addNote', { ticket_id: '5', body: 'a', type: 'email' }],
	['articles.addNote', { ticket_id: '5', body: 'a', internal: false }],
	['articles.sendMessage', { ticket_id: '5', body: 'a', type: 'sms' }],
	['articles.sendEmail', { ticket_id: '5', body: 'a', to: [] }],
	[
		'articles.sendEmail',
		{ ticket_id: '5', body: 'a', to: ['a, b@example.org'] },
	],
	// Each of these has an operation of its own.
	['tickets.update', { id: '5', group: 'Sales' }],
	['tickets.update', { id: '5', customer_id: '1' }],
	['users.update', { id: '5', email: 'sam@example.org' }],
	['users.update', { id: '5', role_ids: ['1'] }],
	['users.create', { firstname: 'Sam', role_ids: ['1'] }],
	['organizations.update', { id: '5', shared: true }],
	['organizations.update', { id: '5', domain: 'example.org' }],
	['tickets.create', { ...ticket, article: { body: 'b', sender: 'Customer' } }],
	['tickets.create', { ...ticket, article: { body: 'b', internal: false } }],
	['tickets.create', { ...ticket, article: { body: 'b', type: 'web' } }],
	[
		'tickets.createPublic',
		{ ...ticket, article: { body: 'b', type: 'email' } },
	],
	['tickets.summarize', { id: '5', body: { regeneration_of_id: 7 } }],
	['articles.sendMessage', { ...sms, body: 'a'.repeat(161) }],
	// Nothing to do, or everything at once.
	['tickets.update', { id: '5' }],
	['tickets.updateMany', { ticket_ids: ['5'], attributes: {} }],
	['tickets.updateMany', { ticket_ids: ['5'], attributes: { state: '' } }],
	['tickets.updateMany', { ticket_ids: [], attributes: { state: 'open' } }],
	['tickets.applyMacro', { ticket_ids: [], macro_id: '1' }],
	['tickets.filter', { condition: {} }],
	['triggers.update', { id: '1', condition: {} }],
	['jobs.update', { id: '1', condition: {} }],
	['jobs.update', { id: '1', condition: { operator: 'AND', conditions: [] } }],
	[
		'triggers.update',
		{
			id: '1',
			condition: {
				operator: 'OR',
				conditions: [{ operator: 'AND', conditions: [] }],
			},
		},
	],
	['tickets.getStats', {}],
	['tickets.update', { id: '5', pending_time: '2027-02-30T09:00:00Z' }],
	['tickets.update', { id: '5', pending_time: '2027-01-15 09:00' }],
	['tickets.delete', { id: '../users/1' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
