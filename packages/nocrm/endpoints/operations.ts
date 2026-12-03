import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { accountBase, callApi, queryString, toRecords } from '../client';
import type { NocrmContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	LeadsAddTagInput,
	LeadsAppendInput,
	LeadsAssignInput,
	LeadsCancelInput,
	LeadsCreateInput,
	LeadsDeleteInput,
	LeadsDuplicateInput,
	LeadsStandbyInput,
	RecordsResultSchema,
	TeamsListInput,
} from './types';

async function save(ctx: NocrmContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save noCRM record');
		}
	}
}

/** GET /api/simple/leads/{lead_id}/add_tag */
export const leadsAddTag: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsAddTagInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsAddTagInput.parse(input);
	const url =
		'/api/simple/leads/' +
		encodeURIComponent(parsed.lead_id) +
		'/add_tag' +
		queryString([['tag', parsed.tag]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(accountBase(parsed.account), ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.addTag',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /api/v2/leads/{lead_id} */
export const leadsAppend: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsAppendInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsAppendInput.parse(input);
	const url = '/api/v2/leads/' + encodeURIComponent(parsed.lead_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(
			await callApi(accountBase(parsed.account), ctx.key, 'PUT', url, payload),
		),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.append',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /api/v2/leads/{lead_id}/assign */
export const leadsAssign: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsAssignInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsAssignInput.parse(input);
	const url = '/api/v2/leads/' + encodeURIComponent(parsed.lead_id) + '/assign';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(
			await callApi(accountBase(parsed.account), ctx.key, 'POST', url, payload),
		),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.assign',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/simple/leads/{lead_id}/cancelled */
export const leadsCancel: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsCancelInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsCancelInput.parse(input);
	const url =
		'/api/simple/leads/' + encodeURIComponent(parsed.lead_id) + '/cancelled';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(accountBase(parsed.account), ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.cancel',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/simple/leads/{lead_id}/standby */
export const leadsStandby: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsStandbyInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsStandbyInput.parse(input);
	const url =
		'/api/simple/leads/' +
		encodeURIComponent(parsed.lead_id) +
		'/standby' +
		queryString([
			['days', parsed.days],
			['activity_id', parsed.activity_id],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(accountBase(parsed.account), ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.standby',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /api/v2/leads */
export const leadsCreate: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsCreateInput.parse(input);
	const url = '/api/v2/leads';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(
			await callApi(accountBase(parsed.account), ctx.key, 'POST', url, payload),
		),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /api/v2/leads/{lead_id} */
export const leadsDelete: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsDeleteInput.parse(input);
	const url = '/api/v2/leads/' + encodeURIComponent(parsed.lead_id);
	const result = RecordsResultSchema.parse(
		toRecords(
			await callApi(accountBase(parsed.account), ctx.key, 'DELETE', url),
		),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /api/v2/leads/{lead_id}/duplicate_lead */
export const leadsDuplicate: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof LeadsDuplicateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsDuplicateInput.parse(input);
	const url =
		'/api/v2/leads/' + encodeURIComponent(parsed.lead_id) + '/duplicate_lead';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(accountBase(parsed.account), ctx.key, 'POST', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.leads.duplicate',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/v2/teams */
export const teamsList: CorsairEndpoint<
	NocrmContext,
	z.infer<typeof TeamsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = TeamsListInput.parse(input);
	const url = '/api/v2/teams';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(accountBase(parsed.account), ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'nocrm.teams.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
