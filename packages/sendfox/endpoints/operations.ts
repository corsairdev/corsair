import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, queryString, toRecords } from '../client';
import type { SendfoxContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	AccountMeInput,
	AutomationsListInput,
	CampaignsGetInput,
	CampaignsListInput,
	ContactsCreateInput,
	ContactsGetByEmailInput,
	ContactsGetInput,
	ContactsListInput,
	ContactsUnsubscribedInput,
	ContactsUnsubscribeInput,
	FieldsGetInput,
	FieldsListInput,
	FormsListInput,
	ListsContactsInput,
	ListsCreateInput,
	ListsGetInput,
	ListsListInput,
	ListsRemoveContactInput,
	RecordsResultSchema,
} from './types';

async function save(ctx: SendfoxContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save SendFox record');
		}
	}
}

/** POST /contacts */
export const contactsCreate: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsCreateInput.parse(input);
	const url = '/contacts';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /lists */
export const listsCreate: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ListsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ListsCreateInput.parse(input);
	const url = '/lists';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.lists.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /lists/{list_id}/contacts/{contact_id} */
export const listsRemoveContact: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ListsRemoveContactInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ListsRemoveContactInput.parse(input);
	const url =
		'/lists/' +
		encodeURIComponent(parsed.list_id) +
		'/contacts/' +
		encodeURIComponent(parsed.contact_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.lists.removeContact',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /automations */
export const automationsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof AutomationsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = AutomationsListInput.parse(input);
	const url = '/automations';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.automations.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /campaigns/{campaign_id} */
export const campaignsGet: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof CampaignsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CampaignsGetInput.parse(input);
	const url = '/campaigns/' + encodeURIComponent(parsed.campaign_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.campaigns.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /campaigns */
export const campaignsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof CampaignsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CampaignsListInput.parse(input);
	const url = '/campaigns';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.campaigns.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contact-fields */
export const fieldsGet: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof FieldsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FieldsGetInput.parse(input);
	const url = '/contact-fields';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.fields.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contacts */
export const contactsGetByEmail: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsGetByEmailInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsGetByEmailInput.parse(input);
	const url = '/contacts' + queryString([['email', parsed.email]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.getByEmail',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contacts/{contact_id} */
export const contactsGet: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsGetInput.parse(input);
	const url = '/contacts/' + encodeURIComponent(parsed.contact_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contacts */
export const contactsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsListInput.parse(input);
	const url = '/contacts';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /lists/{list_id}/contacts */
export const listsContacts: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ListsContactsInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ListsContactsInput.parse(input);
	const url = '/lists/' + encodeURIComponent(parsed.list_id) + '/contacts';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.lists.contacts',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /me */
export const accountMe: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof AccountMeInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = AccountMeInput.parse(input);
	const url = '/me';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.account.me',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /forms */
export const formsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof FormsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FormsListInput.parse(input);
	const url = '/forms';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.forms.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /lists/{list_id} */
export const listsGet: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ListsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ListsGetInput.parse(input);
	const url = '/lists/' + encodeURIComponent(parsed.list_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.lists.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /lists */
export const listsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ListsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ListsListInput.parse(input);
	const url = '/lists';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.lists.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contact-fields */
export const fieldsList: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof FieldsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FieldsListInput.parse(input);
	const url = '/contact-fields';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.fields.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /contacts/unsubscribed */
export const contactsUnsubscribed: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsUnsubscribedInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsUnsubscribedInput.parse(input);
	const url = '/contacts/unsubscribed';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.unsubscribed',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PATCH /unsubscribe */
export const contactsUnsubscribe: CorsairEndpoint<
	SendfoxContext,
	z.infer<typeof ContactsUnsubscribeInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ContactsUnsubscribeInput.parse(input);
	const url = '/unsubscribe';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PATCH', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sendfox.contacts.unsubscribe',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
