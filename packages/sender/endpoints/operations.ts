import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, toRecords } from '../client';
import type { SenderContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	CampaignsGetInput,
	FieldsCreateInput,
	FieldsListInput,
	GroupsGetInput,
	RecordsResultSchema,
	SubscribersGetInput,
	SubscribersUpdateInput,
	SubscribersUpsertInput,
	WorkflowsListInput,
} from './types';

async function save(ctx: SenderContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save Sender record');
		}
	}
}

/** POST /v2/fields */
export const fieldsCreate: CorsairEndpoint<
	SenderContext,
	z.infer<typeof FieldsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FieldsCreateInput.parse(input);
	const url = '/v2/fields';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.fields.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /v2/subscribers */
export const subscribersUpsert: CorsairEndpoint<
	SenderContext,
	z.infer<typeof SubscribersUpsertInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = SubscribersUpsertInput.parse(input);
	const url = '/v2/subscribers';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.subscribers.upsert',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /v2/fields */
export const fieldsList: CorsairEndpoint<
	SenderContext,
	z.infer<typeof FieldsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FieldsListInput.parse(input);
	const url = '/v2/fields';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.fields.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /v2/workflows */
export const workflowsList: CorsairEndpoint<
	SenderContext,
	z.infer<typeof WorkflowsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = WorkflowsListInput.parse(input);
	const url = '/v2/workflows';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.workflows.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /v2/campaigns/{campaign_id} */
export const campaignsGet: CorsairEndpoint<
	SenderContext,
	z.infer<typeof CampaignsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = CampaignsGetInput.parse(input);
	const url = '/v2/campaigns/' + encodeURIComponent(parsed.campaign_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.campaigns.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /v2/groups/{group_id} */
export const groupsGet: CorsairEndpoint<
	SenderContext,
	z.infer<typeof GroupsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GroupsGetInput.parse(input);
	const url = '/v2/groups/' + encodeURIComponent(parsed.group_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.groups.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /v2/subscribers/{subscriber_id} */
export const subscribersGet: CorsairEndpoint<
	SenderContext,
	z.infer<typeof SubscribersGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = SubscribersGetInput.parse(input);
	const url = '/v2/subscribers/' + encodeURIComponent(parsed.subscriber_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.subscribers.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PATCH /v2/subscribers/{subscriber_id} */
export const subscribersUpdate: CorsairEndpoint<
	SenderContext,
	z.infer<typeof SubscribersUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = SubscribersUpdateInput.parse(input);
	const url = '/v2/subscribers/' + encodeURIComponent(parsed.subscriber_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PATCH', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'sender.subscribers.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
