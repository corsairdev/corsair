import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { checkResult, segment, sendfoxRequest } from '../client';
import type { SendfoxContext } from '../context';
import type { SendfoxTable } from '../schema/database';
import { SendfoxEntities } from '../schema/database';
import type {
	SendfoxEndpointInputs,
	SendfoxEndpointOutputs,
	SendfoxOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

/**
 * Where an input goes: a `{name}` in the path, the query string, the query
 * string as JSON (`["a","b"]`), the query string as `[a,b]`, the JSON body,
 * or a request header (`header:<Name>`).
 */
type Location =
	| 'path'
	| 'query'
	| 'json-query'
	| 'list-query'
	| 'body'
	| `header:${string}`;

type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	params: Readonly<Record<string, Location>>;
	/** Local table the returned records go to, if any. */
	table?: SendfoxTable;
};

/** Every SendFox API route, from https://sendfox.com/openapi.yaml (1.6.0, fetched 12-05). Generated. */
export const SENDFOX_ROUTES = {
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		params: {
			query: 'query',
			unsubscribed: 'query',
			email: 'query',
			per_page: 'query',
			count_only: 'query',
			'filter[status]': 'query',
			'filter[last_opened_after]': 'query',
			'filter[last_opened_before]': 'query',
			'filter[last_clicked_after]': 'query',
			'filter[last_clicked_before]': 'query',
			'filter[last_sent_after]': 'query',
			'filter[last_sent_before]': 'query',
			'filter[created_after]': 'query',
			'filter[created_before]': 'query',
			'filter[never_opened]': 'query',
			'filter[never_clicked]': 'query',
			'filter[never_sent]': 'query',
			'filter[in_list_ids]': 'query',
			'filter[not_in_list_ids]': 'query',
			'filter[tag_ids]': 'query',
			'filter[not_tag_ids]': 'query',
			page: 'query',
		},
	},
	'contacts.create': { method: 'POST', path: '/contacts', params: {} },
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{id}',
		params: { id: 'path' },
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/contacts/{id}',
		params: { id: 'path' },
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/contacts/{id}',
		params: { id: 'path' },
	},
	'contacts.activity': {
		method: 'GET',
		path: '/contacts/{id}/activity',
		params: { id: 'path' },
	},
	'contacts.batchImport': {
		method: 'POST',
		path: '/contacts/batch',
		params: {},
	},
	'contacts.bulkAction': {
		method: 'POST',
		path: '/contacts/bulk-actions',
		params: {},
	},
	'contacts.getBulkAction': {
		method: 'GET',
		path: '/contacts/bulk-actions/{id}',
		params: { id: 'path' },
	},
	'contacts.unsubscribed': {
		method: 'GET',
		path: '/contacts/unsubscribed',
		params: { query: 'query', page: 'query' },
	},
	'contacts.unsubscribe': { method: 'PATCH', path: '/unsubscribe', params: {} },
	'contactTags.list': {
		method: 'GET',
		path: '/contact-tags',
		params: { page: 'query' },
		table: 'contactTags',
	},
	'contactTags.create': {
		method: 'POST',
		path: '/contact-tags',
		params: {},
		table: 'contactTags',
	},
	'contactTags.get': {
		method: 'GET',
		path: '/contact-tags/{id}',
		params: { id: 'path' },
		table: 'contactTags',
	},
	'contactTags.update': {
		method: 'PATCH',
		path: '/contact-tags/{id}',
		params: { id: 'path' },
		table: 'contactTags',
	},
	'contactTags.delete': {
		method: 'DELETE',
		path: '/contact-tags/{id}',
		params: { id: 'path' },
	},
	'contacts.tags': {
		method: 'GET',
		path: '/contacts/{contact_id}/tags',
		params: { contact_id: 'path' },
	},
	'contacts.addTag': {
		method: 'POST',
		path: '/contacts/{contact_id}/tags/{tag_id}',
		params: { contact_id: 'path', tag_id: 'path' },
	},
	'contacts.removeTag': {
		method: 'DELETE',
		path: '/contacts/{contact_id}/tags/{tag_id}',
		params: { contact_id: 'path', tag_id: 'path' },
	},
	'campaigns.list': {
		method: 'GET',
		path: '/campaigns',
		params: { list_id: 'query', page: 'query' },
		table: 'campaigns',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/campaigns',
		params: {},
		table: 'campaigns',
	},
	'campaigns.batchStats': {
		method: 'GET',
		path: '/campaigns/stats',
		params: { 'campaign_ids[]': 'query' },
	},
	'campaigns.get': {
		method: 'GET',
		path: '/campaigns/{id}',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'campaigns.update': {
		method: 'PATCH',
		path: '/campaigns/{id}',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/campaigns/{id}',
		params: { id: 'path' },
	},
	'campaigns.send': {
		method: 'POST',
		path: '/campaigns/{id}/send',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'campaigns.sendTest': {
		method: 'POST',
		path: '/campaigns/{id}/send-test',
		params: { id: 'path' },
	},
	'campaigns.stats': {
		method: 'GET',
		path: '/campaigns/{id}/stats',
		params: { id: 'path', include_link_stats: 'query', link_limit: 'query' },
	},
	'campaigns.engagement': {
		method: 'GET',
		path: '/campaigns/{id}/engagement',
		params: { id: 'path', type: 'query', per_page: 'query', page: 'query' },
	},
	'campaigns.resend': {
		method: 'POST',
		path: '/campaigns/{id}/resend',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'forms.list': {
		method: 'GET',
		path: '/forms',
		params: { query: 'query', page: 'query' },
		table: 'forms',
	},
	'forms.create': {
		method: 'POST',
		path: '/forms',
		params: {},
		table: 'forms',
	},
	'forms.get': {
		method: 'GET',
		path: '/forms/{id}',
		params: { id: 'path' },
		table: 'forms',
	},
	'forms.update': {
		method: 'PATCH',
		path: '/forms/{id}',
		params: { id: 'path' },
		table: 'forms',
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/forms/{id}',
		params: { id: 'path' },
	},
	'account.me': { method: 'GET', path: '/me', params: {} },
	'campaignTemplates.list': {
		method: 'GET',
		path: '/campaign-templates',
		params: { page: 'query', q: 'query' },
	},
	'campaignTemplates.get': {
		method: 'GET',
		path: '/campaign-templates/{id}',
		params: { id: 'path' },
	},
	'campaignSections.list': {
		method: 'GET',
		path: '/campaign-sections',
		params: { page: 'query', q: 'query' },
	},
	'campaignSections.get': {
		method: 'GET',
		path: '/campaign-sections/{id}',
		params: { id: 'path' },
	},
	'fields.list': {
		method: 'GET',
		path: '/contact-fields',
		params: { page: 'query' },
		table: 'fields',
	},
	'fields.create': {
		method: 'POST',
		path: '/contact-fields',
		params: {},
		table: 'fields',
	},
	'fields.get': {
		method: 'GET',
		path: '/contact-fields/{id}',
		params: { id: 'path' },
		table: 'fields',
	},
	'fields.update': {
		method: 'PATCH',
		path: '/contact-fields/{id}',
		params: { id: 'path' },
		table: 'fields',
	},
	'fields.delete': {
		method: 'DELETE',
		path: '/contact-fields/{id}',
		params: { id: 'path' },
	},
	'lists.list': {
		method: 'GET',
		path: '/lists',
		params: { query: 'query', page: 'query' },
		table: 'lists',
	},
	'lists.create': {
		method: 'POST',
		path: '/lists',
		params: {},
		table: 'lists',
	},
	'lists.get': {
		method: 'GET',
		path: '/lists/{id}',
		params: { id: 'path' },
		table: 'lists',
	},
	'lists.update': {
		method: 'PATCH',
		path: '/lists/{id}',
		params: { id: 'path' },
		table: 'lists',
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/lists/{id}',
		params: { id: 'path' },
	},
	'lists.unsubscribes': {
		method: 'GET',
		path: '/lists/{list_id}/unsubscribes',
		params: { list_id: 'path', query: 'query', page: 'query' },
	},
	'lists.unsubscribeContact': {
		method: 'PATCH',
		path: '/lists/{list_id}/unsubscribe',
		params: { list_id: 'path' },
	},
	'lists.contacts': {
		method: 'GET',
		path: '/lists/{list_id}/contacts',
		params: { list_id: 'path', query: 'query', status: 'query', page: 'query' },
	},
	'lists.addContact': {
		method: 'POST',
		path: '/lists/{list_id}/contacts',
		params: { list_id: 'path' },
	},
	'lists.removeContact': {
		method: 'DELETE',
		path: '/lists/{list_id}/contacts/{contact_id}',
		params: { list_id: 'path', contact_id: 'path' },
	},
	'domains.list': {
		method: 'GET',
		path: '/domains',
		params: { page: 'query' },
	},
	'domains.create': { method: 'POST', path: '/domains', params: {} },
	'domains.get': {
		method: 'GET',
		path: '/domains/{id}',
		params: { id: 'path' },
	},
	'domains.delete': {
		method: 'DELETE',
		path: '/domains/{id}',
		params: { id: 'path' },
	},
	'domains.validate': {
		method: 'POST',
		path: '/domains/{id}/validate',
		params: { id: 'path' },
	},
	'automations.list': {
		method: 'GET',
		path: '/automations',
		params: { page: 'query' },
		table: 'automations',
	},
	'automations.create': {
		method: 'POST',
		path: '/automations',
		params: {},
		table: 'automations',
	},
	'automations.get': {
		method: 'GET',
		path: '/automations/{id}',
		params: { id: 'path' },
		table: 'automations',
	},
	'automations.update': {
		method: 'PATCH',
		path: '/automations/{id}',
		params: { id: 'path' },
		table: 'automations',
	},
	'automations.delete': {
		method: 'DELETE',
		path: '/automations/{id}',
		params: { id: 'path' },
	},
	'automations.addEmail': {
		method: 'POST',
		path: '/automations/{id}/emails',
		params: { id: 'path' },
	},
	'automationEmails.update': {
		method: 'PATCH',
		path: '/automation-emails/{id}',
		params: { id: 'path' },
	},
	'automationEmails.delete': {
		method: 'DELETE',
		path: '/automation-emails/{id}',
		params: { id: 'path' },
	},
	'automationEmails.addAction': {
		method: 'POST',
		path: '/automation-emails/{id}/actions',
		params: { id: 'path' },
	},
	'automationEmailActions.delete': {
		method: 'DELETE',
		path: '/automation-email-actions/{id}',
		params: { id: 'path' },
	},
	'transactional.send': {
		method: 'POST',
		path: '/transactional/emails',
		params: { idempotencyKey: 'header:Idempotency-Key' },
	},
	'transactional.list': {
		method: 'GET',
		path: '/transactional/emails',
		params: {
			status: 'query',
			tag: 'query',
			to: 'query',
			mode: 'query',
			page: 'query',
			per_page: 'query',
		},
	},
	'transactional.sendBatch': {
		method: 'POST',
		path: '/transactional/emails/batch',
		params: { idempotencyKey: 'header:Idempotency-Key' },
	},
	'transactional.get': {
		method: 'GET',
		path: '/transactional/emails/{id}',
		params: { id: 'path' },
	},
} as const satisfies Record<SendfoxOperationId, Route>;

function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** Keys a page or result keeps its records under; else the body is the record. */
const RECORD_KEYS = ['data'];

/** The records in a page, a wrapped result, a bare array or a bare record. */
export function recordsOf(body: unknown): Record<string, unknown>[] {
	if (Array.isArray(body)) return body.filter(isRecord);
	if (!isRecord(body)) return [];
	for (const key of RECORD_KEYS) {
		if (!(key in body)) continue;
		const data = body[key];
		return (Array.isArray(data) ? data : [data]).filter(isRecord);
	}
	return [body];
}

async function saveRecords(
	ctx: SendfoxContext,
	table: SendfoxTable,
	body: unknown,
): Promise<void> {
	if (!ctx.database) return;
	const store = ctx.db[table];
	if (!store) return;
	for (const record of recordsOf(body)) {
		const id = record.id;
		if (typeof id !== 'string' && typeof id !== 'number') continue;
		if (id === '') continue;
		const parsed = SendfoxEntities[table].safeParse({
			...record,
			id: String(id),
		});
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[sendfox] could not save a ${table} record`);
		}
	}
}

function sendfoxOperation<Id extends SendfoxOperationId>(
	id: Id,
): CorsairEndpoint<
	SendfoxContext,
	SendfoxEndpointInputs[Id],
	SendfoxEndpointOutputs[Id]
> {
	const route: Route = SENDFOX_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			unknown
		>;
		let path = route.path;
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let hasBody = false;
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			const location = route.params[name] ?? 'body';
			if (location.startsWith('header:')) {
				headers[location.slice('header:'.length)] = String(value);
				continue;
			}
			switch (location) {
				case 'path':
					path = path.replace(`{${name}}`, segment(value as string | number));
					break;
				case 'query':
					query[name] = value;
					break;
				case 'json-query':
					query[name] = JSON.stringify(value);
					break;
				case 'list-query':
					query[name] = Array.isArray(value)
						? `[${value.join(',')}]`
						: String(value);
					break;
				default:
					body[name] = value;
					hasBody = true;
			}
		}
		const raw = await sendfoxRequest(ctx.key, {
			method: route.method,
			path,
			query,
			body: hasBody ? body : undefined,
			...(Object.keys(headers).length ? { headers } : {}),
		});
		const result = EndpointOutputSchemas[id].parse(
			raw,
		) as SendfoxEndpointOutputs[Id];
		checkResult(result);
		if (route.table) await saveRecords(ctx, route.table, result);
		await logEventFromContext(
			ctx,
			`sendfox.${id}`,
			{ count: recordsOf(result).length },
			'completed',
		);
		return result;
	};
}

export const contactsList = sendfoxOperation('contacts.list');
export const contactsCreate = sendfoxOperation('contacts.create');
export const contactsGet = sendfoxOperation('contacts.get');
export const contactsUpdate = sendfoxOperation('contacts.update');
export const contactsDelete = sendfoxOperation('contacts.delete');
export const contactsActivity = sendfoxOperation('contacts.activity');
export const contactsBatchImport = sendfoxOperation('contacts.batchImport');
export const contactsBulkAction = sendfoxOperation('contacts.bulkAction');
export const contactsGetBulkAction = sendfoxOperation('contacts.getBulkAction');
export const contactsUnsubscribed = sendfoxOperation('contacts.unsubscribed');
export const contactsUnsubscribe = sendfoxOperation('contacts.unsubscribe');
export const contactTagsList = sendfoxOperation('contactTags.list');
export const contactTagsCreate = sendfoxOperation('contactTags.create');
export const contactTagsGet = sendfoxOperation('contactTags.get');
export const contactTagsUpdate = sendfoxOperation('contactTags.update');
export const contactTagsDelete = sendfoxOperation('contactTags.delete');
export const contactsTags = sendfoxOperation('contacts.tags');
export const contactsAddTag = sendfoxOperation('contacts.addTag');
export const contactsRemoveTag = sendfoxOperation('contacts.removeTag');
export const campaignsList = sendfoxOperation('campaigns.list');
export const campaignsCreate = sendfoxOperation('campaigns.create');
export const campaignsBatchStats = sendfoxOperation('campaigns.batchStats');
export const campaignsGet = sendfoxOperation('campaigns.get');
export const campaignsUpdate = sendfoxOperation('campaigns.update');
export const campaignsDelete = sendfoxOperation('campaigns.delete');
export const campaignsSend = sendfoxOperation('campaigns.send');
export const campaignsSendTest = sendfoxOperation('campaigns.sendTest');
export const campaignsStats = sendfoxOperation('campaigns.stats');
export const campaignsEngagement = sendfoxOperation('campaigns.engagement');
export const campaignsResend = sendfoxOperation('campaigns.resend');
export const formsList = sendfoxOperation('forms.list');
export const formsCreate = sendfoxOperation('forms.create');
export const formsGet = sendfoxOperation('forms.get');
export const formsUpdate = sendfoxOperation('forms.update');
export const formsDelete = sendfoxOperation('forms.delete');
export const accountMe = sendfoxOperation('account.me');
export const campaignTemplatesList = sendfoxOperation('campaignTemplates.list');
export const campaignTemplatesGet = sendfoxOperation('campaignTemplates.get');
export const campaignSectionsList = sendfoxOperation('campaignSections.list');
export const campaignSectionsGet = sendfoxOperation('campaignSections.get');
export const fieldsList = sendfoxOperation('fields.list');
export const fieldsCreate = sendfoxOperation('fields.create');
export const fieldsGet = sendfoxOperation('fields.get');
export const fieldsUpdate = sendfoxOperation('fields.update');
export const fieldsDelete = sendfoxOperation('fields.delete');
export const listsList = sendfoxOperation('lists.list');
export const listsCreate = sendfoxOperation('lists.create');
export const listsGet = sendfoxOperation('lists.get');
export const listsUpdate = sendfoxOperation('lists.update');
export const listsDelete = sendfoxOperation('lists.delete');
export const listsUnsubscribes = sendfoxOperation('lists.unsubscribes');
export const listsUnsubscribeContact = sendfoxOperation(
	'lists.unsubscribeContact',
);
export const listsContacts = sendfoxOperation('lists.contacts');
export const listsAddContact = sendfoxOperation('lists.addContact');
export const listsRemoveContact = sendfoxOperation('lists.removeContact');
export const domainsList = sendfoxOperation('domains.list');
export const domainsCreate = sendfoxOperation('domains.create');
export const domainsGet = sendfoxOperation('domains.get');
export const domainsDelete = sendfoxOperation('domains.delete');
export const domainsValidate = sendfoxOperation('domains.validate');
export const automationsList = sendfoxOperation('automations.list');
export const automationsCreate = sendfoxOperation('automations.create');
export const automationsGet = sendfoxOperation('automations.get');
export const automationsUpdate = sendfoxOperation('automations.update');
export const automationsDelete = sendfoxOperation('automations.delete');
export const automationsAddEmail = sendfoxOperation('automations.addEmail');
export const automationEmailsUpdate = sendfoxOperation(
	'automationEmails.update',
);
export const automationEmailsDelete = sendfoxOperation(
	'automationEmails.delete',
);
export const automationEmailsAddAction = sendfoxOperation(
	'automationEmails.addAction',
);
export const automationEmailActionsDelete = sendfoxOperation(
	'automationEmailActions.delete',
);
export const transactionalSend = sendfoxOperation('transactional.send');
export const transactionalList = sendfoxOperation('transactional.list');
export const transactionalSendBatch = sendfoxOperation(
	'transactional.sendBatch',
);
export const transactionalGet = sendfoxOperation('transactional.get');
