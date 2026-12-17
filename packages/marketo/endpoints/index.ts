import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { MarketoContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		MarketoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Marketo input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Marketo response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

export const operations = {
	'usage.getDailyUsage': operation(
		'Get Daily Usage',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.int().nullish(),
					users: z
						.array(
							z.looseObject({
								count: z.int().nullish(),
								userId: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/stats/usage.json` }),
	),
	'bulkExportActivities.getExportActivityJobs': operation(
		'Get Export Activity Jobs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/activities/export.json`,
			query: a.query,
		}),
	),
	'bulkExportActivities.createExportActivityJob': operation(
		'Create Export Activity Job',
		'write',
		z.strictObject({
			body: z.looseObject({
				columnHeaderNames: z
					.looseObject({ name: z.string(), value: z.string() })
					.optional(),
				fields: z.array(z.string()).min(1),
				filter: z.looseObject({
					activityTypeIds: z.array(z.int()).min(1).optional(),
					primaryAttributeValueIds: z.array(z.int()).min(1).optional(),
					primaryAttributeValues: z.array(z.string()).min(1).optional(),
					createdAt: z.looseObject({
						endAt: z.string().optional(),
						startAt: z.string().optional(),
					}),
				}),
				format: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/activities/export/create.json`,
			body: a.body,
		}),
	),
	'bulkExportActivities.cancelExportActivityJob': operation(
		'Cancel Export Activity Job',
		'write',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/activities/export/${encodeURIComponent(String(a['exportId']))}/cancel.json`,
		}),
	),
	'bulkExportActivities.enqueueExportActivityJob': operation(
		'Enqueue Export Activity Job',
		'destructive',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/activities/export/${encodeURIComponent(String(a['exportId']))}/enqueue.json`,
		}),
	),
	'bulkExportActivities.getExportActivityFile': operation(
		'Get Export Activity File',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			range: z
				.string()
				.regex(/^bytes=\d+-\d*$/)
				.optional(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/activities/export/${encodeURIComponent(String(a['exportId']))}/file.json`,
			download: true,
			headers: a.range ? { Range: a.range } : undefined,
		}),
	),
	'bulkExportActivities.getExportActivityJobStatus': operation(
		'Get Export Activity Job Status',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/activities/export/${encodeURIComponent(String(a['exportId']))}/status.json`,
		}),
	),
	'bulkImportCustomObjects.importCustomObjects': operation(
		'Import Custom Objects',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ format: z.enum(['csv', 'tsv', 'ssv']) }),
			body: z.looseObject({ file: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importTime: z.string().nullish(),
					message: z.string().nullish(),
					numOfObjectsProcessed: z.int().nullish(),
					numOfRowsFailed: z.int().nullish(),
					numOfRowsWithWarning: z.int().nullish(),
					objectApiName: z.string().nullish(),
					operation: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/import.json`,
			query: a.query,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'bulkImportCustomObjects.getImportCustomObjectFailures': operation(
		'Get Import Custom Object Failures',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			batchId: z.int(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/import/${encodeURIComponent(String(a['batchId']))}/failures.json`,
			download: true,
		}),
	),
	'bulkImportCustomObjects.getImportCustomObjectStatus': operation(
		'Get Import Custom Object Status',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			batchId: z.int(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importTime: z.string().nullish(),
					message: z.string().nullish(),
					numOfObjectsProcessed: z.int().nullish(),
					numOfRowsFailed: z.int().nullish(),
					numOfRowsWithWarning: z.int().nullish(),
					objectApiName: z.string().nullish(),
					operation: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/import/${encodeURIComponent(String(a['batchId']))}/status.json`,
		}),
	),
	'bulkImportCustomObjects.getImportCustomObjectWarnings': operation(
		'Get Import Custom Object Warnings',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			batchId: z.int(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/import/${encodeURIComponent(String(a['batchId']))}/warnings.json`,
			download: true,
		}),
	),
	'bulkImportProgramMembers.importProgramMembers': operation(
		'Import Program Members',
		'destructive',
		z.strictObject({
			programId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				programMemberStatus: z.string().min(1),
				format: z.enum(['CSV', 'TSV', 'SSV']),
			}),
			body: z.looseObject({ file: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importId: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/program/${encodeURIComponent(String(a['programId']))}/members/import.json`,
			query: a.query,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'bulkImportProgramMembers.getImportProgramMemberFailures': operation(
		'Get Import Program Member Failures',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/import/${encodeURIComponent(String(a['batchId']))}/failures.json`,
			download: true,
		}),
	),
	'bulkImportProgramMembers.getImportProgramMemberStatus': operation(
		'Get Import Program Member Status',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importId: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/import/${encodeURIComponent(String(a['batchId']))}/status.json`,
		}),
	),
	'bulkImportProgramMembers.getImportProgramMemberWarnings': operation(
		'Get Import Program Member Warnings',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/import/${encodeURIComponent(String(a['batchId']))}/warnings.json`,
			download: true,
		}),
	),
	'bulkImportLeads.importLeads': operation(
		'Import Leads',
		'destructive',
		z.strictObject({
			query: z.strictObject({
				format: z.enum(['csv', 'tsv', 'ssv']),
				lookupField: z.string().min(1).optional(),
				partitionName: z.string().min(1).optional(),
				listId: z.int().optional(),
			}),
			body: z.looseObject({ file: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importId: z.string().nullish(),
					message: z.string().nullish(),
					numOfLeadsProcessed: z.int().nullish(),
					numOfRowsFailed: z.int().nullish(),
					numOfRowsWithWarning: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/leads.json`,
			query: a.query,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'bulkImportLeads.getImportLeadStatus': operation(
		'Get Import Lead Status',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					batchId: z.int().nullish(),
					importId: z.string().nullish(),
					message: z.string().nullish(),
					numOfLeadsProcessed: z.int().nullish(),
					numOfRowsFailed: z.int().nullish(),
					numOfRowsWithWarning: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/batch/${encodeURIComponent(String(a['batchId']))}.json`,
		}),
	),
	'bulkImportLeads.getImportLeadFailures': operation(
		'Get Import Lead Failures',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/batch/${encodeURIComponent(String(a['batchId']))}/failures.json`,
			download: true,
		}),
	),
	'bulkImportLeads.getImportLeadWarnings': operation(
		'Get Import Lead Warnings',
		'read',
		z.strictObject({ batchId: z.int() }),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/batch/${encodeURIComponent(String(a['batchId']))}/warnings.json`,
			download: true,
		}),
	),
	'bulkExportLeads.getExportLeadJobs': operation(
		'Get Export Lead Jobs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/export.json`,
			query: a.query,
		}),
	),
	'bulkExportLeads.createExportLeadJob': operation(
		'Create Export Lead Job',
		'write',
		z.strictObject({
			body: z.looseObject({
				columnHeaderNames: z
					.looseObject({ name: z.string(), value: z.string() })
					.optional(),
				fields: z.array(z.string()).min(1),
				filter: z.looseObject({
					createdAt: z
						.looseObject({
							endAt: z.string().optional(),
							startAt: z.string().optional(),
						})
						.optional(),
					smartListId: z.int().optional(),
					smartListName: z.string().optional(),
					staticListId: z.int().optional(),
					staticListName: z.string().optional(),
					updatedAt: z
						.looseObject({
							endAt: z.string().optional(),
							startAt: z.string().optional(),
						})
						.optional(),
				}),
				format: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/leads/export/create.json`,
			body: a.body,
		}),
	),
	'bulkExportLeads.cancelExportLeadJob': operation(
		'Cancel Export Lead Job',
		'write',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/leads/export/${encodeURIComponent(String(a['exportId']))}/cancel.json`,
		}),
	),
	'bulkExportLeads.enqueueExportLeadJob': operation(
		'Enqueue Export Lead Job',
		'destructive',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/leads/export/${encodeURIComponent(String(a['exportId']))}/enqueue.json`,
		}),
	),
	'bulkExportLeads.getExportLeadFile': operation(
		'Get Export Lead File',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			range: z
				.string()
				.regex(/^bytes=\d+-\d*$/)
				.optional(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/export/${encodeURIComponent(String(a['exportId']))}/file.json`,
			download: true,
			headers: a.range ? { Range: a.range } : undefined,
		}),
	),
	'bulkExportLeads.getExportLeadJobStatus': operation(
		'Get Export Lead Job Status',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/leads/export/${encodeURIComponent(String(a['exportId']))}/status.json`,
		}),
	),
	'bulkExportCustomObjects.getExportCustomObjectJobs': operation(
		'Get Export Custom Object Jobs',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					status: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export.json`,
			query: a.query,
		}),
	),
	'bulkExportCustomObjects.createExportCustomObjectJob': operation(
		'Create Export Custom Object Job',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				columnHeaderNames: z
					.looseObject({ name: z.string(), value: z.string() })
					.optional(),
				fields: z.array(z.string()).min(1),
				filter: z.looseObject({
					updatedAt: z
						.looseObject({
							endAt: z.string().optional(),
							startAt: z.string().optional(),
						})
						.optional(),
					smartListId: z.int().optional(),
					smartListName: z.string().optional(),
					staticListId: z.int().optional(),
					staticListName: z.string().optional(),
				}),
				format: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export/create.json`,
			body: a.body,
		}),
	),
	'bulkExportCustomObjects.cancelExportCustomObjectJob': operation(
		'Cancel Export Custom Object Job',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export/${encodeURIComponent(String(a['exportId']))}/cancel.json`,
		}),
	),
	'bulkExportCustomObjects.enqueueExportCustomObjectJob': operation(
		'Enqueue Export Custom Object Job',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export/${encodeURIComponent(String(a['exportId']))}/enqueue.json`,
		}),
	),
	'bulkExportCustomObjects.getExportCustomObjectFile': operation(
		'Get Export Custom Object File',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			range: z
				.string()
				.regex(/^bytes=\d+-\d*$/)
				.optional(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export/${encodeURIComponent(String(a['exportId']))}/file.json`,
			download: true,
			headers: a.range ? { Range: a.range } : undefined,
		}),
	),
	'bulkExportCustomObjects.getExportCustomObjectJobStatus': operation(
		'Get Export Custom Object Job Status',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/customobjects/${encodeURIComponent(String(a['apiName']))}/export/${encodeURIComponent(String(a['exportId']))}/status.json`,
		}),
	),
	'bulkExportProgramMembers.getExportProgramMemberJobs': operation(
		'Get Export Program Member Jobs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/export.json`,
			query: a.query,
		}),
	),
	'bulkExportProgramMembers.createExportProgramMemberJob': operation(
		'Create Export Program Member Job',
		'write',
		z.strictObject({
			body: z.looseObject({
				columnHeaderNames: z
					.looseObject({ name: z.string(), value: z.string() })
					.optional(),
				fields: z.array(z.string()).min(1),
				filter: z.looseObject({
					programId: z.int().optional(),
					programIds: z.array(z.int()).min(1).optional(),
					isExhausted: z.boolean().optional(),
					nurtureCadence: z.enum(['paused', 'normal']).optional(),
					statusNames: z.array(z.string()).min(1).optional(),
					updatedAt: z
						.looseObject({
							endAt: z.string().optional(),
							startAt: z.string().optional(),
						})
						.optional(),
				}),
				format: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/program/members/export/create.json`,
			body: a.body,
		}),
	),
	'bulkExportProgramMembers.cancelExportProgramMemberJob': operation(
		'Cancel Export Program Member Job',
		'write',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/program/members/export/${encodeURIComponent(String(a['exportId']))}/cancel.json`,
		}),
	),
	'bulkExportProgramMembers.enqueueExportProgramMemberJob': operation(
		'Enqueue Export Program Member Job',
		'destructive',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/bulk/v1/program/members/export/${encodeURIComponent(String(a['exportId']))}/enqueue.json`,
		}),
	),
	'bulkExportProgramMembers.getExportProgramMemberFile': operation(
		'Get Export Program Member File',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			range: z
				.string()
				.regex(/^bytes=\d+-\d*$/)
				.optional(),
		}),
		z.looseObject({ content: z.string(), base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/export/${encodeURIComponent(String(a['exportId']))}/file.json`,
			download: true,
			headers: a.range ? { Range: a.range } : undefined,
		}),
	),
	'bulkExportProgramMembers.getExportProgramMemberJobStatus': operation(
		'Get Export Program Member Job Status',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					errorMsg: z.string().nullish(),
					exportId: z.string().nullish(),
					fileSize: z.int().nullish(),
					fileChecksum: z.string().nullish(),
					finishedAt: z.string().nullish(),
					format: z.string().nullish(),
					numberOfRecords: z.int().nullish(),
					queuedAt: z.string().nullish(),
					startedAt: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/bulk/v1/program/members/export/${encodeURIComponent(String(a['exportId']))}/status.json`,
		}),
	),
	'activities.getLeadActivities': operation(
		'Get Lead Activities',
		'read',
		z.strictObject({
			query: z.strictObject({
				nextPageToken: z.string().min(1),
				activityTypeIds: z.array(z.int()).min(1),
				assetIds: z.array(z.int()).min(1).optional(),
				listId: z.int().optional(),
				leadIds: z.array(z.int()).min(1).optional(),
				batchSize: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					activityDate: z.string().nullish(),
					activityTypeId: z.int().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								name: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					campaignId: z.int().nullish(),
					id: z.int().nullish(),
					leadId: z.int().nullish(),
					marketoGUID: z.string().nullish(),
					primaryAttributeValue: z.string().nullish(),
					primaryAttributeValueId: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/activities.json`,
			query: a.query,
		}),
	),
	'activities.getDeletedLeads': operation(
		'Get Deleted Leads',
		'read',
		z.strictObject({
			query: z.strictObject({
				nextPageToken: z.string().min(1),
				batchSize: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					activityDate: z.string().nullish(),
					activityTypeId: z.int().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								name: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					campaignId: z.int().nullish(),
					id: z.int().nullish(),
					leadId: z.int().nullish(),
					marketoGUID: z.string().nullish(),
					primaryAttributeValue: z.string().nullish(),
					primaryAttributeValueId: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/activities/deletedleads.json`,
			query: a.query,
		}),
	),
	'activities.addCustomActivities': operation(
		'Add Custom Activities',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							activityDate: z.string(),
							activityTypeId: z.int(),
							attributes: z
								.array(z.looseObject({ apiName: z.string(), value: z.json() }))
								.min(1),
							leadId: z.int(),
							primaryAttributeValue: z.string(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					activityDate: z.string().nullish(),
					activityTypeId: z.int().nullish(),
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								name: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					id: z.int().nullish(),
					leadId: z.int().nullish(),
					marketoGUID: z.string().nullish(),
					primaryAttributeValue: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external.json`,
			body: a.body,
		}),
	),
	'activities.createCustomActivityType': operation(
		'Create Custom Activity Type',
		'write',
		z.strictObject({
			body: z.looseObject({
				apiName: z.string().min(1),
				description: z.string().min(1).optional(),
				filterName: z.string().min(1),
				name: z.string().min(1),
				primaryAttribute: z.looseObject({
					apiName: z.string(),
					dataType: z
						.enum([
							'string',
							'boolean',
							'integer',
							'float',
							'link',
							'email',
							'currency',
							'date',
							'datetime',
							'phone',
							'text',
						])
						.optional(),
					description: z.string().optional(),
					isPrimary: z.boolean().optional(),
					name: z.string(),
				}),
				triggerName: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type.json`,
			body: a.body,
		}),
	),
	'activities.updateCustomActivityType': operation(
		'Update Custom Activity Type',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				apiName: z.string().min(1),
				description: z.string().min(1).optional(),
				filterName: z.string().min(1),
				name: z.string().min(1),
				primaryAttribute: z.looseObject({
					apiName: z.string(),
					dataType: z
						.enum([
							'string',
							'boolean',
							'integer',
							'float',
							'link',
							'email',
							'currency',
							'date',
							'datetime',
							'phone',
							'text',
						])
						.optional(),
					description: z.string().optional(),
					isPrimary: z.boolean().optional(),
					name: z.string(),
				}),
				triggerName: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}.json`,
			body: a.body,
		}),
	),
	'activities.approveCustomActivityType': operation(
		'Approve Custom Activity Type',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/approve.json`,
		}),
	),
	'activities.createCustomActivityTypeAttributes': operation(
		'Create Custom Activity Type Attributes',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				attributes: z
					.array(
						z.looseObject({
							apiName: z.string(),
							dataType: z
								.enum([
									'string',
									'boolean',
									'integer',
									'float',
									'link',
									'email',
									'currency',
									'date',
									'datetime',
									'phone',
									'text',
								])
								.optional(),
							description: z.string().optional(),
							isPrimary: z.boolean().optional(),
							name: z.string(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/attributes/create.json`,
			body: a.body,
		}),
	),
	'activities.deleteCustomActivityTypeAttributes': operation(
		'Delete Custom Activity Type Attributes',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				attributes: z
					.array(
						z.looseObject({
							apiName: z.string(),
							dataType: z
								.enum([
									'string',
									'boolean',
									'integer',
									'float',
									'link',
									'email',
									'currency',
									'date',
									'datetime',
									'phone',
									'text',
								])
								.optional(),
							description: z.string().optional(),
							isPrimary: z.boolean().optional(),
							name: z.string(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/attributes/delete.json`,
			body: a.body,
		}),
	),
	'activities.updateCustomActivityTypeAttributes': operation(
		'Update Custom Activity Type Attributes',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				attributes: z
					.array(
						z.looseObject({
							apiName: z.string(),
							dataType: z
								.enum([
									'string',
									'boolean',
									'integer',
									'float',
									'link',
									'email',
									'currency',
									'date',
									'datetime',
									'phone',
									'text',
								])
								.optional(),
							description: z.string().optional(),
							isPrimary: z.boolean().optional(),
							name: z.string(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/attributes/update.json`,
			body: a.body,
		}),
	),
	'activities.deleteCustomActivityType': operation(
		'Delete Custom Activity Type',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/delete.json`,
		}),
	),
	'activities.describeCustomActivityType': operation(
		'Describe Custom Activity Type',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ draft: z.boolean().optional() }).optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/describe.json`,
			query: a.query,
		}),
	),
	'activities.discardCustomActivityTypeDraft': operation(
		'Discard Custom Activity Type Draft',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/activities/external/type/${encodeURIComponent(String(a['apiName']))}/discardDraft.json`,
		}),
	),
	'activities.getCustomActivityTypes': operation(
		'Get Custom Activity Types',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								description: z.string().nullish(),
								isPrimary: z.boolean().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					filterName: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							description: z.string().nullish(),
							isPrimary: z.boolean().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					triggerName: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/activities/external/types.json` }),
	),
	'activities.getLeadChanges': operation(
		'Get Lead Changes',
		'read',
		z.strictObject({
			query: z.strictObject({
				nextPageToken: z.string().min(1),
				fields: z.array(z.string()).min(1),
				listId: z.int().optional(),
				leadIds: z.array(z.int()).min(1).optional(),
				batchSize: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					activityDate: z.string().nullish(),
					activityTypeId: z.int().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								name: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					campaignId: z.int().nullish(),
					fields: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								newValue: z.string().nullish(),
								oldValue: z.string().nullish(),
							}),
						)
						.nullish(),
					id: z.int().nullish(),
					leadId: z.int().nullish(),
					marketoGUID: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/activities/leadchanges.json`,
			query: a.query,
		}),
	),
	'activities.getPagingToken': operation(
		'Get Paging Token',
		'read',
		z.strictObject({
			query: z.strictObject({ sinceDatetime: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().min(1),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/activities/pagingtoken.json`,
			query: a.query,
		}),
	),
	'activities.getActivityTypes': operation(
		'Get Activity Types',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					apiName: z.string().nullish(),
					attributes: z
						.array(
							z.looseObject({
								apiName: z.string().nullish(),
								dataType: z.string().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					primaryAttribute: z
						.looseObject({
							apiName: z.string().nullish(),
							dataType: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/activities/types.json` }),
	),
	'campaigns.getCampaigns': operation(
		'Get Campaigns',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					id: z.array(z.int()).min(1).optional(),
					name: z.array(z.string()).min(1).optional(),
					programName: z.array(z.string()).min(1).optional(),
					workspaceName: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
					isTriggerable: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programId: z.int().nullish(),
					programName: z.string().nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/campaigns.json`, query: a.query }),
	),
	'campaigns.getCampaignById': operation(
		'Get Campaign By Id',
		'read',
		z.strictObject({ campaignId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programId: z.int().nullish(),
					programName: z.string().nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/campaigns/${encodeURIComponent(String(a['campaignId']))}.json`,
		}),
	),
	'campaigns.scheduleCampaign': operation(
		'Schedule Campaign',
		'destructive',
		z.strictObject({
			campaignId: z.int(),
			body: z.looseObject({
				input: z
					.looseObject({
						cloneToProgramName: z.string().optional(),
						runAt: z.string().optional(),
						tokens: z
							.array(z.looseObject({ name: z.string(), value: z.string() }))
							.min(1)
							.optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programId: z.int().nullish(),
					programName: z.string().nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/campaigns/${encodeURIComponent(String(a['campaignId']))}/schedule.json`,
			body: a.body,
		}),
	),
	'campaigns.requestCampaign': operation(
		'Request Campaign',
		'destructive',
		z.strictObject({
			campaignId: z.int(),
			body: z.looseObject({
				input: z.looseObject({
					leads: z.array(z.looseObject({ id: z.int() })).min(1),
					tokens: z
						.array(z.looseObject({ name: z.string(), value: z.string() }))
						.min(1)
						.optional(),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					active: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programId: z.int().nullish(),
					programName: z.string().nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/campaigns/${encodeURIComponent(String(a['campaignId']))}/trigger.json`,
			body: a.body,
		}),
	),
	'companies.getCompanies': operation(
		'Get Companies',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/companies.json`, query: a.query }),
	),
	'companies.syncCompanies': operation(
		'Sync Companies',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							externalCompanyId: z.string().optional(),
							id: z.int().optional(),
							company: z.string().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'POST', path: `/rest/v1/companies.json`, body: a.body }),
	),
	'companies.deleteCompanies': operation(
		'Delete Companies',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							externalCompanyId: z.string().optional(),
							id: z.int().optional(),
							company: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/companies/delete.json`,
			body: a.body,
		}),
	),
	'companies.describeCompanies': operation(
		'Describe Companies',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/companies/describe.json` }),
	),
	'customObjects.listCustomObjects': operation(
		'List Custom Objects',
		'read',
		z.strictObject({
			query: z
				.strictObject({ names: z.array(z.string()).min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects.json`,
			query: a.query,
		}),
	),
	'customObjects.getCustomObjects': operation(
		'Get Custom Objects',
		'read',
		z.strictObject({
			customObjectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/${encodeURIComponent(String(a['customObjectName']))}.json`,
			query: a.query,
		}),
	),
	'customObjects.syncCustomObjects': operation(
		'Sync Custom Objects',
		'write',
		z.strictObject({
			customObjectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/${encodeURIComponent(String(a['customObjectName']))}.json`,
			body: a.body,
		}),
	),
	'customObjects.deleteCustomObjects': operation(
		'Delete Custom Objects',
		'destructive',
		z.strictObject({
			customObjectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/${encodeURIComponent(String(a['customObjectName']))}/delete.json`,
			body: a.body,
		}),
	),
	'customObjects.describeCustomObjects': operation(
		'Describe Custom Objects',
		'read',
		z.strictObject({
			customObjectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/${encodeURIComponent(String(a['customObjectName']))}/describe.json`,
		}),
	),
	'customObjects.listCustomObjectTypes': operation(
		'List Custom Object Types',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					names: z.array(z.string()).min(1).optional(),
					state: z.enum(['draft', 'approved', 'approvedWithDraft']).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/schema.json`,
			query: a.query,
		}),
	),
	'customObjects.syncCustomObjectType': operation(
		'Sync Custom Object Type',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				displayName: z.string().min(1),
				apiName: z.string().min(1),
				pluralName: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				showInLeadDetail: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema.json`,
			body: a.body,
		}),
	),
	'customObjects.approveCustomObjectType': operation(
		'Approve Custom Object Type',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/approve.json`,
		}),
	),
	'customObjects.discardCustomObjectTypeDraft': operation(
		'Discard Custom Object Type Draft',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/discardDraft.json`,
		}),
	),
	'customObjects.deleteCustomObjectType': operation(
		'Delete Custom Object Type',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/delete.json`,
		}),
	),
	'customObjects.describeCustomObjectType': operation(
		'Describe Custom Object Type',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					state: z.enum(['draft', 'approved', 'approvedWithDraft']).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/describe.json`,
			query: a.query,
		}),
	),
	'customObjects.addCustomObjectTypeFields': operation(
		'Add Custom Object Type Fields',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							name: z.string(),
							displayName: z.string(),
							dataType: z.string(),
							description: z.string().optional(),
							isDedupeField: z.boolean().optional(),
							relatedTo: z
								.looseObject({ name: z.string(), field: z.string() })
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/addField.json`,
			body: a.body,
		}),
	),
	'customObjects.deleteCustomObjectTypeFields': operation(
		'Delete Custom Object Type Fields',
		'destructive',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z.array(z.looseObject({ name: z.string() })).min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/deleteField.json`,
			body: a.body,
		}),
	),
	'customObjects.updateCustomObjectTypeField': operation(
		'Update Custom Object Type Field',
		'write',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				displayName: z.string().min(1).optional(),
				dataType: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				isDedupeField: z.boolean().optional(),
				relatedTo: z
					.looseObject({ name: z.string(), field: z.string() })
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.json()),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/${encodeURIComponent(String(a['fieldApiName']))}/updateField.json`,
			body: a.body,
		}),
	),
	'customObjects.getCustomObjectTypeFieldDataTypes': operation(
		'Get Custom Object Type Field Data Types',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.string()),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/schema/fieldDataTypes.json`,
		}),
	),
	'customObjects.getCustomObjectLinkableObjects': operation(
		'Get Custom Object Linkable Objects',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					displayName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								displayName: z.string().nullish(),
								dataType: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/schema/linkableObjects.json`,
		}),
	),
	'customObjects.getCustomObjectDependentAssets': operation(
		'Get Custom Object Dependent Assets',
		'read',
		z.strictObject({
			apiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					assetType: z.string().nullish(),
					assetId: z.int().nullish(),
					assetName: z.string().nullish(),
					usedFields: z.array(z.string()).nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/customobjects/schema/${encodeURIComponent(String(a['apiName']))}/dependentAssets.json`,
		}),
	),
	'leads.getLeadById': operation(
		'Get Lead by Id',
		'read',
		z.strictObject({
			leadId: z.int(),
			query: z
				.strictObject({ fields: z.array(z.string()).min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/lead/${encodeURIComponent(String(a['leadId']))}.json`,
			query: a.query,
		}),
	),
	'leads.getLeadsByFilterType': operation(
		'Get Leads by Filter Type',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/leads.json`, query: a.query }),
	),
	'leads.syncLeads': operation(
		'Sync Leads',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum([
						'createOnly',
						'updateOnly',
						'createOrUpdate',
						'createDuplicate',
					])
					.optional(),
				asyncProcessing: z.boolean().optional(),
				input: z
					.array(
						z.looseObject({
							id: z.int().optional(),
							membership: z
								.looseObject({
									acquiredBy: z.boolean().optional(),
									isExhausted: z.boolean().optional(),
									membershipDate: z.string(),
									nurtureCadence: z.string().optional(),
									progressionStatus: z.string(),
									reachedSuccess: z.boolean().optional(),
									stream: z.string().optional(),
								})
								.optional(),
							reason: z
								.looseObject({ code: z.string(), message: z.string() })
								.optional(),
							status: z.string().optional(),
						}),
					)
					.min(1),
				lookupField: z.string().min(1).optional(),
				partitionName: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'POST', path: `/rest/v1/leads.json`, body: a.body }),
	),
	'leads.deleteLeads': operation(
		'Delete Leads',
		'destructive',
		z.strictObject({
			query: z
				.strictObject({ id: z.array(z.int()).min(1).optional() })
				.optional(),
			body: z.looseObject({
				input: z.array(z.looseObject({ id: z.int() })).min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/delete.json`,
			query: a.query,
			body: a.body,
		}),
	),
	'leads.describeLead': operation(
		'Describe Lead',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					dataType: z.string().nullish(),
					displayName: z.string().nullish(),
					id: z.int().nullish(),
					length: z.int().nullish(),
					rest: z
						.looseObject({
							name: z.string().nullish(),
							readOnly: z.boolean().nullish(),
						})
						.nullish(),
					soap: z
						.looseObject({
							name: z.string().nullish(),
							readOnly: z.boolean().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/leads/describe.json` }),
	),
	'leads.describeLead2': operation(
		'Describe Lead2',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					fields: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								displayName: z.string().nullish(),
								dataType: z.string().nullish(),
								length: z.int().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/leads/describe2.json` }),
	),
	'leads.getLeadFieldByName': operation(
		'Get Lead Field by Name',
		'read',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
		}),
	),
	'leads.updateLeadField': operation(
		'Update Lead Field',
		'write',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							displayName: z.string().optional(),
							description: z.string().optional(),
							isHidden: z.boolean().optional(),
							isHtmlEncodingInEmail: z.boolean().optional(),
							isSensitive: z.boolean().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
			body: a.body,
		}),
	),
	'leads.getLeadFields': operation(
		'Get Lead Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/schema/fields.json`,
			query: a.query,
		}),
	),
	'leads.createLeadFields': operation(
		'Create Lead Fields',
		'write',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							displayName: z.string(),
							name: z.string(),
							description: z.string().optional(),
							dataType: z.enum([
								'boolean',
								'currency',
								'date',
								'datetime',
								'email',
								'float',
								'integer',
								'percent',
								'phone',
								'score',
								'string',
								'url',
							]),
							isHidden: z.boolean().optional(),
							isHtmlEncodingInEmail: z.boolean().optional(),
							isSensitive: z.boolean().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/schema/fields.json`,
			body: a.body,
		}),
	),
	'programMembers.getProgramMemberFieldByName': operation(
		'Get Program Member Field by Name',
		'read',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/programs/members/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
		}),
	),
	'programMembers.updateProgramMemberField': operation(
		'Update Program Member Field',
		'write',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							displayName: z.string().optional(),
							description: z.string().optional(),
							isHidden: z.boolean().optional(),
							isHtmlEncodingInEmail: z.boolean().optional(),
							isSensitive: z.boolean().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/programs/members/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
			body: a.body,
		}),
	),
	'programMembers.getProgramMemberFields': operation(
		'Get Program Member Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/programs/members/schema/fields.json`,
			query: a.query,
		}),
	),
	'programMembers.createProgramMemberFields': operation(
		'Create Program Member Fields',
		'write',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							displayName: z.string(),
							name: z.string(),
							description: z.string().optional(),
							dataType: z.enum([
								'boolean',
								'currency',
								'date',
								'datetime',
								'email',
								'float',
								'integer',
								'percent',
								'phone',
								'score',
								'string',
								'url',
							]),
							isHidden: z.boolean().optional(),
							isHtmlEncodingInEmail: z.boolean().optional(),
							isSensitive: z.boolean().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/programs/members/schema/fields.json`,
			body: a.body,
		}),
	),
	'companies.getCompanyFieldByName': operation(
		'Get Company Field by Name',
		'read',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/companies/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
		}),
	),
	'companies.getCompanyFields': operation(
		'Get Company Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/companies/schema/fields.json`,
			query: a.query,
		}),
	),
	'opportunities.getOpportunityFieldByName': operation(
		'Get Opportunity Field by Name',
		'read',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/opportunities/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
		}),
	),
	'opportunities.getOpportunityFields': operation(
		'Get Opportunity Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/opportunities/schema/fields.json`,
			query: a.query,
		}),
	),
	'namedAccounts.getNamedAccountFieldByName': operation(
		'Get Named Account Field by Name',
		'read',
		z.strictObject({
			fieldApiName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/namedaccounts/schema/fields/${encodeURIComponent(String(a['fieldApiName']))}.json`,
		}),
	),
	'namedAccounts.getNamedAccountFields': operation(
		'Get Named Account Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					displayName: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					dataType: z.string().nullish(),
					length: z.int().nullish(),
					isHidden: z.boolean().nullish(),
					isHtmlEncodingInEmail: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					isCustom: z.boolean().nullish(),
					isApiCreated: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/namedaccounts/schema/fields.json`,
			query: a.query,
		}),
	),
	'leads.describeProgramMember': operation(
		'Describe Program Member',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								displayName: z.string().nullish(),
								dataType: z.string().nullish(),
								length: z.int().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/program/members/describe.json` }),
	),
	'programMembers.syncProgramMemberStatus': operation(
		'Sync Program Member Status',
		'destructive',
		z.strictObject({
			programId: z.int(),
			body: z.looseObject({
				statusName: z.string().min(1),
				input: z.array(z.looseObject({ leadId: z.int() })).min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					status: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					leadId: z.int().nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/programs/${encodeURIComponent(String(a['programId']))}/members/status.json`,
			body: a.body,
		}),
	),
	'programMembers.getProgramMembers': operation(
		'Get Program Members',
		'read',
		z.strictObject({
			programId: z.int(),
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				startAt: z.string().min(1).optional(),
				endAt: z.string().min(1).optional(),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					seq: z.int().nullish(),
					leadId: z.int().nullish(),
					reachedSuccess: z.boolean().nullish(),
					programId: z.int().nullish(),
					acquiredBy: z.boolean().nullish(),
					membershipDate: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/programs/${encodeURIComponent(String(a['programId']))}/members.json`,
			query: a.query,
		}),
	),
	'programMembers.syncProgramMemberData': operation(
		'Sync Program Member Data',
		'write',
		z.strictObject({
			programId: z.int(),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							leadId: z.int(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					status: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					leadId: z.int().nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/programs/${encodeURIComponent(String(a['programId']))}/members.json`,
			body: a.body,
		}),
	),
	'programMembers.deleteProgramMembers': operation(
		'Delete Program Members',
		'destructive',
		z.strictObject({
			programId: z.int(),
			body: z.looseObject({
				input: z.array(z.looseObject({ leadId: z.int() })).min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					status: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					leadId: z.int().nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/programs/${encodeURIComponent(String(a['programId']))}/members/delete.json`,
			body: a.body,
		}),
	),
	'programMembers.describeProgramMember': operation(
		'Describe Program Member',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					fields: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								displayName: z.string().nullish(),
								dataType: z.string().nullish(),
								length: z.int().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/programs/members/describe.json` }),
	),
	'leads.getLeadPartitions': operation(
		'Get Lead Partitions',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/leads/partitions.json` }),
	),
	'leads.updateLeadPartition': operation(
		'Update Lead Partition',
		'write',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(z.looseObject({ id: z.int(), partitionName: z.string() }))
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/partitions.json`,
			body: a.body,
		}),
	),
	'leads.getLeadsByProgramId': operation(
		'Get Leads by Program Id',
		'read',
		z.strictObject({
			programId: z.int(),
			query: z
				.strictObject({
					fields: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/programs/${encodeURIComponent(String(a['programId']))}.json`,
			query: a.query,
		}),
	),
	'leads.changeLeadProgramStatus': operation(
		'Change Lead Program Status',
		'destructive',
		z.strictObject({
			programId: z.int(),
			body: z.looseObject({
				input: z.array(z.looseObject({ id: z.int() })).min(1),
				status: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/programs/${encodeURIComponent(String(a['programId']))}/status.json`,
			body: a.body,
		}),
	),
	'leads.pushLeadToMarketo': operation(
		'Push Lead to Marketo',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							id: z.int().optional(),
							reason: z
								.looseObject({ code: z.string(), message: z.string() })
								.optional(),
							status: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				lookupField: z.string().min(1).optional(),
				partitionName: z.string().min(1).optional(),
				programName: z.string().min(1).optional(),
				programStatus: z.string().min(1).optional(),
				reason: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'POST', path: `/rest/v1/leads/push.json`, body: a.body }),
	),
	'leads.submitForm': operation(
		'Submit Form',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							leadFormFields: z.looseObject({ email: z.string() }),
							visitorData: z
								.looseObject({
									pageURL: z.string().optional(),
									queryString: z.string().optional(),
									leadClientIpAddress: z.string().optional(),
									userAgentString: z.string().optional(),
								})
								.optional(),
							cookie: z.string().optional(),
						}),
					)
					.min(1),
				formId: z.int(),
				programId: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					status: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/submitForm.json`,
			body: a.body,
		}),
	),
	'leads.associateLead': operation(
		'Associate Lead',
		'destructive',
		z.strictObject({
			leadId: z.int(),
			query: z.strictObject({ cookie: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/${encodeURIComponent(String(a['leadId']))}/associate.json`,
			query: a.query,
		}),
	),
	'leads.mergeLeads': operation(
		'Merge Leads',
		'destructive',
		z
			.strictObject({
				leadId: z.int(),
				query: z
					.strictObject({
						leadId: z.int().optional(),
						leadIds: z.array(z.int()).min(1).optional(),
						mergeInCRM: z.boolean().optional(),
					})
					.optional(),
			})
			.refine((a) => Boolean(a.query?.leadIds?.length || a.query?.leadId)),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/leads/${encodeURIComponent(String(a['leadId']))}/merge.json`,
			query: a.query,
		}),
	),
	'leads.getListsByLeadId': operation(
		'Get Lists by Lead Id',
		'read',
		z.strictObject({
			leadId: z.int(),
			query: z
				.strictObject({
					nextPageToken: z.string().min(1).optional(),
					batchSize: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					listId: z.int().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/${encodeURIComponent(String(a['leadId']))}/listMembership.json`,
			query: a.query,
		}),
	),
	'leads.getProgramsByLeadId': operation(
		'Get Programs by Lead Id',
		'read',
		z.strictObject({
			leadId: z.int(),
			query: z
				.strictObject({
					nextPageToken: z.string().min(1).optional(),
					batchSize: z.int().optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
					filterType: z.string().min(1).optional(),
					filterValues: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					acquiredBy: z.boolean().nullish(),
					isExhausted: z.boolean().nullish(),
					membershipDate: z.string().nullish(),
					nurtureCadence: z.string().nullish(),
					progressionStatus: z.string().nullish(),
					reachedSuccess: z.boolean().nullish(),
					stream: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/${encodeURIComponent(String(a['leadId']))}/programMembership.json`,
			query: a.query,
		}),
	),
	'leads.getSmartCampaignsByLeadId': operation(
		'Get Smart Campaigns by Lead Id',
		'read',
		z.strictObject({
			leadId: z.int(),
			query: z
				.strictObject({
					nextPageToken: z.string().min(1).optional(),
					batchSize: z.int().optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					smartCampaignId: z.int().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/leads/${encodeURIComponent(String(a['leadId']))}/smartCampaignMembership.json`,
			query: a.query,
		}),
	),
	'staticLists.getLeadsByListId': operation(
		'Get Leads By List Id',
		'read',
		z.strictObject({
			listId: z.int(),
			query: z
				.strictObject({
					fields: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/list/${encodeURIComponent(String(a['listId']))}/leads.json`,
			query: a.query,
		}),
	),
	'staticLists.getLists': operation(
		'Get Lists',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					id: z.array(z.int()).min(1).optional(),
					name: z.array(z.string()).min(1).optional(),
					programName: z.array(z.string()).min(1).optional(),
					workspaceName: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programName: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/lists.json`, query: a.query }),
	),
	'staticLists.getListById': operation(
		'Get List by Id',
		'read',
		z.strictObject({ listId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					programName: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspaceName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/lists/${encodeURIComponent(String(a['listId']))}.json`,
		}),
	),
	'staticLists.getLeadsByListIdGet': operation(
		'Get Leads By List Id',
		'read',
		z.strictObject({
			listId: z.int(),
			query: z
				.strictObject({
					fields: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					membership: z
						.looseObject({
							acquiredBy: z.boolean().nullish(),
							isExhausted: z.boolean().nullish(),
							membershipDate: z.string().nullish(),
							nurtureCadence: z.string().nullish(),
							progressionStatus: z.string().nullish(),
							reachedSuccess: z.boolean().nullish(),
							stream: z.string().nullish(),
						})
						.nullish(),
					reason: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/lists/${encodeURIComponent(String(a['listId']))}/leads.json`,
			query: a.query,
		}),
	),
	'staticLists.addToList': operation(
		'Add to List',
		'destructive',
		z.strictObject({
			listId: z.int(),
			query: z
				.strictObject({ id: z.array(z.int()).min(1).optional() })
				.optional(),
			body: z
				.looseObject({
					input: z.array(z.looseObject({ id: z.int() })).min(1),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/lists/${encodeURIComponent(String(a['listId']))}/leads.json`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'staticLists.removeFromList': operation(
		'Remove from List',
		'destructive',
		z.strictObject({
			listId: z.int(),
			query: z.strictObject({ id: z.array(z.int()).min(1) }),
			body: z
				.looseObject({
					input: z.array(z.looseObject({ id: z.int() })).min(1),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/rest/v1/lists/${encodeURIComponent(String(a['listId']))}/leads.json`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'staticLists.memberOfList': operation(
		'Member of List',
		'read',
		z.strictObject({
			listId: z.int(),
			query: z
				.strictObject({ id: z.array(z.int()).min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/lists/${encodeURIComponent(String(a['listId']))}/leads/ismember.json`,
			query: a.query,
			repeat: true,
		}),
	),
	'namedAccountLists.getNamedAccountListMembers': operation(
		'Get Named Account List Members',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					fields: z.array(z.string()).min(1).optional(),
					batchSize: z.int().optional(),
					nextPageToken: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/namedAccountList/${encodeURIComponent(String(a['id']))}/namedAccounts.json`,
			query: a.query,
		}),
	),
	'namedAccountLists.addNamedAccountListMembers': operation(
		'Add Named Account List Members',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedAccountList/${encodeURIComponent(String(a['id']))}/namedAccounts.json`,
			body: a.body,
		}),
	),
	'namedAccountLists.removeNamedAccountListMembers': operation(
		'Remove Named Account List Members',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedAccountList/${encodeURIComponent(String(a['id']))}/namedAccounts/remove.json`,
			body: a.body,
		}),
	),
	'namedAccountLists.getNamedAccountLists': operation(
		'Get Named Account Lists',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					marketoGUID: z.string().nullish(),
					name: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					updateable: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/namedAccountLists.json`,
			query: a.query,
		}),
	),
	'namedAccountLists.syncNamedAccountLists': operation(
		'Sync Named Account Lists',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z.enum(['createOnly', 'updateOnly']).optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							createdAt: z.string().optional(),
							marketoGUID: z.string().optional(),
							name: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
							type: z.string().optional(),
							updateable: z.boolean().optional(),
							updatedAt: z.string().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					marketoGUID: z.string().nullish(),
					name: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					updateable: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedAccountLists.json`,
			body: a.body,
		}),
	),
	'namedAccountLists.deleteNamedAccountLists': operation(
		'Delete Named Account Lists',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							createdAt: z.string().optional(),
							marketoGUID: z.string(),
							name: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
							type: z.string().optional(),
							updateable: z.boolean().optional(),
							updatedAt: z.string().optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					marketoGUID: z.string().nullish(),
					name: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					updateable: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedAccountLists/delete.json`,
			body: a.body,
		}),
	),
	'namedAccounts.getNamedAccounts': operation(
		'Get NamedAccounts',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/namedaccounts.json`,
			query: a.query,
		}),
	),
	'namedAccounts.syncNamedAccounts': operation(
		'Sync NamedAccounts',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedaccounts.json`,
			body: a.body,
		}),
	),
	'namedAccounts.deleteNamedAccounts': operation(
		'Delete NamedAccounts',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),

							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/namedaccounts/delete.json`,
			body: a.body,
		}),
	),
	'namedAccounts.describeNamedAccounts': operation(
		'Describe NamedAccounts',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/namedaccounts/describe.json` }),
	),
	'opportunities.getOpportunities': operation(
		'Get Opportunities',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/opportunities.json`,
			query: a.query,
		}),
	),
	'opportunities.syncOpportunities': operation(
		'Sync Opportunities',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/opportunities.json`,
			body: a.body,
		}),
	),
	'opportunities.deleteOpportunities': operation(
		'Delete Opportunities',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/opportunities/delete.json`,
			body: a.body,
		}),
	),
	'opportunities.describeOpportunity': operation(
		'Describe Opportunity',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/opportunities/describe.json` }),
	),
	'opportunities.getOpportunityRoles': operation(
		'Get Opportunity Roles',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/opportunities/roles.json`,
			query: a.query,
		}),
	),
	'opportunities.syncOpportunityRoles': operation(
		'Sync Opportunity Roles',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/opportunities/roles.json`,
			body: a.body,
		}),
	),
	'opportunities.deleteOpportunityRoles': operation(
		'Delete Opportunity Roles',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							marketoGUID: z.string(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					marketoGUID: z.string().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/opportunities/roles/delete.json`,
			body: a.body,
		}),
	),
	'opportunities.describeOpportunityRole': operation(
		'Describe Opportunity Role',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/opportunities/roles/describe.json`,
		}),
	),
	'salesPersons.getSalesPersons': operation(
		'Get SalesPersons',
		'read',
		z.strictObject({
			query: z.strictObject({
				filterType: z.string().min(1),
				filterValues: z.array(z.string()).min(1),
				fields: z.array(z.string()).min(1).optional(),
				batchSize: z.int().optional(),
				nextPageToken: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/v1/salespersons.json`,
			query: a.query,
		}),
	),
	'salesPersons.syncSalesPersons': operation(
		'Sync SalesPersons',
		'write',
		z.strictObject({
			body: z.looseObject({
				action: z
					.enum(['createOnly', 'updateOnly', 'createOrUpdate'])
					.optional(),
				dedupeBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							id: z.int().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
							seq: z.int().optional(),
							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/salespersons.json`,
			body: a.body,
		}),
	),
	'salesPersons.deleteSalesPersons': operation(
		'Delete SalesPersons',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				deleteBy: z.string().min(1).optional(),
				input: z
					.array(
						z.looseObject({
							id: z.int().optional(),
							reasons: z
								.array(z.looseObject({ code: z.string(), message: z.string() }))
								.min(1)
								.optional(),
							seq: z.int().optional(),
							status: z
								.enum([
									'created',
									'updated',
									'deleted',
									'skipped',
									'added',
									'removed',
								])
								.optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					reasons: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					seq: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/v1/salespersons/delete.json`,
			body: a.body,
		}),
	),
	'salesPersons.describeSalesPersons': operation(
		'Describe SalesPersons',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					dedupeFields: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					displayName: z.string().nullish(),
					pluralName: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								dataType: z.string().nullish(),
								displayName: z.string().nullish(),
								length: z.int().nullish(),
								name: z.string().nullish(),
								updateable: z.boolean().nullish(),
								crmManaged: z.boolean().nullish(),
							}),
						)
						.nullish(),
					idField: z.string().nullish(),
					apiName: z.string().nullish(),
					relationships: z
						.array(
							z.looseObject({
								field: z.string().nullish(),
								relatedTo: z
									.looseObject({
										field: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					searchableFields: z.array(z.array(z.string())).nullish(),
					updatedAt: z.string().nullish(),
					state: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/salespersons/describe.json` }),
	),
	'usage.getDailyErrors': operation(
		'Get Daily Errors',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					date: z.string().nullish(),
					errors: z
						.array(
							z.looseObject({
								count: z.int().nullish(),
								errorCode: z.string().nullish(),
							}),
						)
						.nullish(),
					total: z.int().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/stats/errors.json` }),
	),
	'usage.getWeeklyErrors': operation(
		'Get Weekly Errors',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					date: z.string().nullish(),
					errors: z
						.array(
							z.looseObject({
								count: z.int().nullish(),
								errorCode: z.string().nullish(),
							}),
						)
						.nullish(),
					total: z.int().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/stats/errors/last7days.json` }),
	),
	'usage.getWeeklyUsage': operation(
		'Get Weekly Usage',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					date: z.string().nullish(),
					total: z.int().nullish(),
					users: z
						.array(
							z.looseObject({
								count: z.int().nullish(),
								userId: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/v1/stats/usage/last7days.json` }),
	),
	'channels.getChannelByName': operation(
		'Get Channel by Name',
		'read',
		z.strictObject({ query: z.strictObject({ Name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					applicableProgramType: z.string().nullish(),
					createdAt: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					progressionStatuses: z
						.array(
							z.looseObject({
								description: z.string().nullish(),
								hidden: z.boolean().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								step: z.int().nullish(),
								success: z.boolean().nullish(),
							}),
						)
						.nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/channel/byName.json`,
			query: a.query,
		}),
	),
	'channels.getChannels': operation(
		'Get Channels',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					applicableProgramType: z.string().nullish(),
					createdAt: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					progressionStatuses: z
						.array(
							z.looseObject({
								description: z.string().nullish(),
								hidden: z.boolean().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								step: z.int().nullish(),
								success: z.boolean().nullish(),
							}),
						)
						.nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/channels.json`,
			query: a.query,
		}),
	),
	'emails.getEmailByName': operation(
		'Get Email by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				status: z.enum(['approved', 'draft']).optional(),
				folder: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/byName.json`,
			query: a.query,
		}),
	),
	'emails.getEmailById': operation(
		'Get Email By Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.union([z.string(), z.boolean()]).nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'emails.updateEmailMetadata': operation(
		'Update Email Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				preHeader: z.string().min(1).optional(),
				operational: z.boolean().optional(),
				published: z.boolean().optional(),
				textOnly: z.boolean().optional(),
				webView: z.boolean().optional(),
				autoCopyToText: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.approveEmailDraft': operation(
		'Approve Email Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'emails.cloneEmail': operation(
		'Clone Email',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
				operational: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.getEmailContent': operation(
		'Get Email Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					contentType: z.string().nullish(),
					htmlId: z.string().nullish(),
					index: z.int().nullish(),
					isLocked: z.boolean().nullish(),
					parentHtmlId: z.string().nullish(),
					value: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'emails.updateEmailContent': operation(
		'Update Email Content',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				fromEmail: z
					.looseObject({ type: z.string(), value: z.string() })
					.optional(),
				fromName: z
					.looseObject({ type: z.string(), value: z.string() })
					.optional(),
				replyTO: z
					.looseObject({ type: z.string(), value: z.string() })
					.optional(),
				subject: z
					.looseObject({ type: z.string(), value: z.string() })
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.rearrangeEmailModules': operation(
		'Rearrange Email Modules',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ positions: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/rearrange.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.updateEmailContentSection': operation(
		'Update Email Content Section',
		'write',
		z.strictObject({
			id: z.int(),
			htmlId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				altText: z.string().min(1).optional(),
				externalUrl: z.string().min(1).optional(),
				height: z.int().optional(),
				image: z.string().min(1).optional(),
				linkUrl: z.string().min(1).optional(),
				overWrite: z.boolean().optional(),
				style: z.string().min(1).optional(),
				textValue: z.string().min(1).optional(),
				type: z.enum(['Text', 'DynamicContent', 'Snippet']),
				value: z.string().min(1),
				videoUrl: z.string().min(1).optional(),
				width: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['htmlId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.addEmailModule': operation(
		'Add Email Module',
		'write',
		z.strictObject({
			id: z.int(),
			moduleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ name: z.string().min(1), index: z.int() }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['moduleId']))}/add.json`,
			query: a.query,
		}),
	),
	'emails.deleteModule': operation(
		'Delete Module',
		'destructive',
		z.strictObject({
			id: z.int(),
			moduleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['moduleId']))}/delete.json`,
		}),
	),
	'emails.duplicateEmailModule': operation(
		'Duplicate Email Module',
		'write',
		z.strictObject({
			id: z.int(),
			moduleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ name: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['moduleId']))}/duplicate.json`,
			query: a.query,
		}),
	),
	'emails.renameEmailModule': operation(
		'Rename Email Module',
		'write',
		z.strictObject({
			id: z.int(),
			moduleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ name: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['moduleId']))}/rename.json`,
			query: a.query,
		}),
	),
	'emails.deleteEmail': operation(
		'Delete Email',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'emails.discardEmailDraft': operation(
		'Discard Email Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'emails.getEmailDynamicContent': operation(
		'Get Email Dynamic Content',
		'read',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z
						.array(
							z.looseObject({
								content: z.string().nullish(),
								id: z.string().nullish(),
								segmentId: z.string().nullish(),
								segmentName: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					id: z.int().nullish(),
					segmentation: z.int().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/dynamicContent/${encodeURIComponent(String(a['contentId']))}.json`,
			query: a.query,
		}),
	),
	'emails.updateEmailDynamicContentSection': operation(
		'Update Email Dynamic Content Section',
		'write',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				altText: z.string().min(1).optional(),
				externalUrl: z.string().min(1).optional(),
				height: z.int().optional(),
				image: z.string().min(1).optional(),
				linkUrl: z.string().min(1).optional(),
				overWrite: z.boolean().optional(),
				style: z.string().min(1).optional(),
				type: z.enum(['Text', 'DynamicContent', 'Snippet']),
				value: z.string().min(1),
				videoUrl: z.string().min(1).optional(),
				width: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/dynamicContent/${encodeURIComponent(String(a['contentId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.sendSampleEmail': operation(
		'Send Sample Email',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				emailAddress: z.string().min(1),
				leadId: z.string().min(1).optional(),
				textOnly: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					service: z.string().nullish(),
					result: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/sendSample.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.unapproveEmail': operation(
		'Unapprove Email',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'emails.updateEmailVariable': operation(
		'Update Email Variable',
		'write',
		z.strictObject({
			id: z.int(),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				value: z.string().min(1).optional(),
				moduleId: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
					moduleScope: z.boolean().nullish(),
					moduleId: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/variable/${encodeURIComponent(String(a['name']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.getEmailVariables': operation(
		'Get Email Variables',
		'read',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
					moduleScope: z.boolean().nullish(),
					moduleId: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/variables.json`,
		}),
	),
	'emails.getEmailCCFields': operation(
		'Get Email CC Fields',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					attributeId: z.string().nullish(),
					objectName: z.string().nullish(),
					displayName: z.string().nullish(),
					apiName: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/asset/v1/email/ccFields.json` }),
	),
	'emailTemplates.getEmailTemplateByName': operation(
		'Get Email Template by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				status: z.enum(['approved', 'draft']).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emailTemplate/byName.json`,
			query: a.query,
		}),
	),
	'emailTemplates.getEmailTemplateById': operation(
		'Get Email Template by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'emailTemplates.updateEmailTemplateMetadata': operation(
		'Update Email Template Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emailTemplates.approveEmailTemplateDraft': operation(
		'Approve Email Template Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'emailTemplates.cloneEmailTemplate': operation(
		'Clone Email Template',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emailTemplates.getEmailTemplateContentById': operation(
		'Get Email Template Content by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z.string().nullish(),
					id: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/content`,
			query: a.query,
		}),
	),
	'emailTemplates.updateEmailTemplateContent': operation(
		'Update Email Template Content',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ content: z.string().min(1).optional() }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/content.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'emailTemplates.deleteEmailTemplate': operation(
		'Delete Email Template',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'emailTemplates.discardEmailTemplateDraft': operation(
		'Discard Email Template Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'emailTemplates.unapproveEmailTemplateDraft': operation(
		'Unapprove Email Template Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplate/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'emailTemplates.getEmailTemplates': operation(
		'Get Email Templates',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
					status: z.enum(['approved', 'draft']).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emailTemplates.json`,
			query: a.query,
		}),
	),
	'emailTemplates.createEmailTemplate': operation(
		'Create Email Template',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				description: z.string().min(1).optional(),
				content: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emailTemplates.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'emailTemplates.getEmailTemplateUsedBy': operation(
		'Get Email Template Used By',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emailTemplates/${encodeURIComponent(String(a['id']))}/usedBy.json`,
			query: a.query,
		}),
	),
	'emails.getEmails': operation(
		'Get Emails',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					folder: z.string().min(1).optional(),
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/emails.json`,
			query: a.query,
		}),
	),
	'emails.createEmail': operation(
		'Create Email',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				fromEmail: z.string().min(1),
				fromName: z.string().min(1),
				name: z.string().min(1),
				operational: z.boolean().optional(),
				replyEmail: z.string().min(1),
				subject: z.string().min(1),
				template: z.int(),
				textOnly: z.boolean().optional(),
				autoCopyToText: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fromEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					fromName: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					operational: z.boolean().nullish(),
					publishToMSI: z.boolean().nullish(),
					replyEmail: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z
						.looseObject({
							type: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					template: z.int().nullish(),
					textOnly: z.boolean().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					version: z.int().nullish(),
					webView: z.boolean().nullish(),
					workspace: z.string().nullish(),
					autoCopyToText: z.boolean().nullish(),
					preHeader: z.string().nullish(),
					ccFields: z
						.array(
							z.looseObject({
								attributeId: z.string().nullish(),
								objectName: z.string().nullish(),
								displayName: z.string().nullish(),
								apiName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/emails.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'emails.getEmailFullContent': operation(
		'Get Email Full Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					leadId: z.int().optional(),
					type: z.enum(['Text', 'HTML']).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z.string().nullish(),
					id: z.int().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/fullContent.json`,
			query: a.query,
		}),
	),
	'emails.updateEmailFullContent': operation(
		'Update Email Full Content',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ content: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/email/${encodeURIComponent(String(a['id']))}/fullContent.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'files.getFileByName': operation(
		'Get File by Name',
		'read',
		z.strictObject({ query: z.strictObject({ name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							id: z.int().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					mimeType: z.string().nullish(),
					name: z.string().nullish(),
					size: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/file/byName.json`,
			query: a.query,
		}),
	),
	'files.getFileById': operation(
		'Get File by Id',
		'read',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							id: z.int().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					mimeType: z.string().nullish(),
					name: z.string().nullish(),
					size: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/file/${encodeURIComponent(String(a['id']))}.json`,
		}),
	),
	'fileContents.updateFileContent': operation(
		'Update File Content',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ file: z.string().min(1), id: z.int() }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							id: z.int().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					mimeType: z.string().nullish(),
					name: z.string().nullish(),
					size: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/file/${encodeURIComponent(String(a['id']))}/content.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'files.getFiles': operation(
		'Get Files',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					folder: z.string().min(1).optional(),
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							id: z.int().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					mimeType: z.string().nullish(),
					name: z.string().nullish(),
					size: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/files.json`,
			query: a.query,
		}),
	),
	'files.createFile': operation(
		'Create File',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				file: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				insertOnly: z.boolean().optional(),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							id: z.int().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					mimeType: z.string().nullish(),
					name: z.string().nullish(),
					size: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/files.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'folders.getFolderByName': operation(
		'Get Folder by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				type: z.string().min(1).optional(),
				root: z.string().min(1).optional(),
				workSpace: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					accessZoneId: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folderId: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					folderType: z.string().nullish(),
					id: z.int().nullish(),
					isArchive: z.boolean().nullish(),
					isSystem: z.boolean().nullish(),
					name: z.string().nullish(),
					parent: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					path: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/folder/byName.json`,
			query: a.query,
		}),
	),
	'folders.getFolderById': operation(
		'Get Folder by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ type: z.enum(['Folder', 'Program']) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					accessZoneId: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folderId: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					folderType: z.string().nullish(),
					id: z.int().nullish(),
					isArchive: z.boolean().nullish(),
					isSystem: z.boolean().nullish(),
					name: z.string().nullish(),
					parent: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					path: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'folders.updateFolderMetadata': operation(
		'Update Folder Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				isArchive: z.boolean().optional(),
				name: z.string().min(1).optional(),
				type: z.enum(['Folder', 'Program']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					accessZoneId: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folderId: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					folderType: z.string().nullish(),
					id: z.int().nullish(),
					isArchive: z.boolean().nullish(),
					isSystem: z.boolean().nullish(),
					name: z.string().nullish(),
					parent: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					path: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'folders.getFolderContents': operation(
		'Get Folder Contents',
		'read',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({
				maxReturn: z.int().optional(),
				offset: z.int().optional(),
				type: z.enum(['Folder', 'Program']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({ id: z.int().nullish(), type: z.string().nullish() }),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'folders.deleteFolder': operation(
		'Delete Folder',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ type: z.enum(['Program', 'Folder']) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}/delete.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'tokens.getTokensByFolderId': operation(
		'Get Tokens by Folder Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ folderType: z.enum(['Folder', 'Program']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					folder: z
						.union([
							z.string(),
							z.looseObject({
								type: z.string(),
								value: z.union([z.number(), z.string()]),
							}),
						])
						.nullish(),
					tokens: z
						.array(
							z.looseObject({
								computedUrl: z.string().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}/tokens.json`,
			query: a.query,
		}),
	),
	'tokens.createToken': operation(
		'Create Token',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				folderType: z.enum(['Program', 'Folder']),
				name: z.string().min(1),
				type: z.enum([
					'date',
					'number',
					'rich text',
					'score',
					'sfdc campaign',
					'text',
				]),
				value: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					folder: z
						.union([
							z.string(),
							z.looseObject({
								type: z.string(),
								value: z.union([z.number(), z.string()]),
							}),
						])
						.nullish(),
					tokens: z
						.array(
							z.looseObject({
								computedUrl: z.string().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}/tokens.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'tokens.deleteTokenByName': operation(
		'Delete Token by Name',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				folderType: z.enum(['Program', 'Folder']).optional(),
				name: z.string().min(1).optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/folder/${encodeURIComponent(String(a['id']))}/tokens/delete.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'folders.getFolders': operation(
		'Get Folders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					root: z.string().min(1).optional(),
					maxDepth: z.int().optional(),
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					workSpace: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					accessZoneId: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folderId: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					folderType: z.string().nullish(),
					id: z.int().nullish(),
					isArchive: z.boolean().nullish(),
					isSystem: z.boolean().nullish(),
					name: z.string().nullish(),
					parent: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					path: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/folders.json`,
			query: a.query,
		}),
	),
	'folders.createFolder': operation(
		'Create Folder',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1),
				parent: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					accessZoneId: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folderId: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					folderType: z.string().nullish(),
					id: z.int().nullish(),
					isArchive: z.boolean().nullish(),
					isSystem: z.boolean().nullish(),
					name: z.string().nullish(),
					parent: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					path: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/folders.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.getFormByName': operation(
		'Get Form by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				status: z.enum(['approved', 'draft']).optional(),
				folder: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/byName.json`,
			query: a.query,
		}),
	),
	'formFields.getAvailableFormFields': operation(
		'Get Available Form Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					description: z.string().nullish(),
					fieldMaskValues: z.string().nullish(),
					fieldWidth: z.int().nullish(),
					id: z.string().nullish(),
					initiallyChecked: z.boolean().nullish(),
					isLabelToRight: z.boolean().nullish(),
					isMultiselect: z.boolean().nullish(),
					isRequired: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					maximumNumber: z.number().nullish(),
					minimumNumber: z.number().nullish(),
					picklistValues: z.string().nullish(),
					placeholderText: z.string().nullish(),
					validationMessage: z.string().nullish(),
					visibleRows: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/fields.json`,
			query: a.query,
		}),
	),
	'formFields.getAvailableFormProgramMemberFields': operation(
		'Get Available Form Program Member Fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					description: z.string().nullish(),
					fieldMaskValues: z.string().nullish(),
					fieldWidth: z.int().nullish(),
					id: z.string().nullish(),
					initiallyChecked: z.boolean().nullish(),
					isLabelToRight: z.boolean().nullish(),
					isMultiselect: z.boolean().nullish(),
					isRequired: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					maximumNumber: z.number().nullish(),
					minimumNumber: z.number().nullish(),
					picklistValues: z.string().nullish(),
					placeholderText: z.string().nullish(),
					validationMessage: z.string().nullish(),
					visibleRows: z.int().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/programMemberFields.json`,
			query: a.query,
		}),
	),
	'formFields.addFormFieldVisibilityRules': operation(
		'Add Form Field Visibility Rules',
		'write',
		z.strictObject({
			formId: z.int(),
			fieldId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				visibilityRule: z
					.looseObject({
						ruleType: z.enum(['show', 'alwaysShow', 'hide']),
						rules: z
							.array(
								z.looseObject({
									altLabel: z.string().optional(),
									operator: z.enum([
										'is',
										'isNot',
										'isEmpty',
										'isNotEmpty',
										'startsWith',
										'notStartsWith',
										'endsWith',
										'notEndsWith',
										'contains',
										'notContains',
										'greaterThan',
										'lessThan',
										'atLeast',
										'atMost',
										'between',
										'notBetween',
										'notInTimeFrame',
										'inPast',
										'notInPast',
										'after',
										'before',
										'inTimeFrame',
										'onOrAfter',
										'onOrBefore',
									]),
									pickListValues: z
										.array(
											z.looseObject({
												isDefault: z.boolean().optional(),
												label: z.string().optional(),
												selected: z.boolean().optional(),
												value: z.string().optional(),
											}),
										)
										.min(1)
										.optional(),
									subjectField: z.string(),
									values: z.array(z.string()).min(1),
								}),
							)
							.min(1),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					formFieldId: z.string().nullish(),
					ruleType: z.string().nullish(),
					rules: z
						.array(
							z.looseObject({
								altLabel: z.string().nullish(),
								operator: z.string().nullish(),
								picklistFilterValues: z
									.array(
										z.looseObject({
											isDefault: z.boolean().nullish(),
											label: z.string().nullish(),
											selected: z.boolean().nullish(),
											value: z.string().nullish(),
										}),
									)
									.nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['formId']))}/field/${encodeURIComponent(String(a['fieldId']))}/visibility.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.getFormById': operation(
		'Get Form By Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'forms.updateFormMetadata': operation(
		'Update Form Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				customCss: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				fontFamily: z.string().min(1).optional(),
				fontSize: z.string().min(1).optional(),
				knownVisitor: z
					.looseObject({
						template: z.string().optional(),
						type: z.string().optional(),
					})
					.optional(),
				labelPosition: z.string().min(1).optional(),
				language: z.string().min(1).optional(),
				locale: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				progressiveProfiling: z.boolean().optional(),
				theme: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.approveFormDraft': operation(
		'Approve Form Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'forms.cloneForm': operation(
		'Clone Form',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				description: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.deleteForm': operation(
		'Delete Form',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'forms.discardFormDraft': operation(
		'Discard Form Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'formFields.updateFormField': operation(
		'Update Form Field',
		'write',
		z.strictObject({
			id: z.int(),
			fieldId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				blankFields: z.int().optional(),
				defaultValue: z.string().min(1).optional(),
				fieldType: z.string().min(1).optional(),
				fieldWidth: z.int().optional(),
				formPrefill: z.boolean().optional(),
				isSensitive: z.boolean().optional(),
				hintText: z.string().min(1).optional(),
				initiallyChecked: z.boolean().optional(),
				instructions: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				labelToRight: z.boolean().optional(),
				labelWidth: z.int().optional(),
				maskInput: z.string().min(1).optional(),
				maxLength: z.int().optional(),
				maxValue: z.number().optional(),
				minValue: z.number().optional(),
				multiSelect: z.boolean().optional(),
				required: z.boolean().optional(),
				validationMessage: z.string().min(1).optional(),
				values: z.string().min(1).optional(),
				visibleLines: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					blankFields: z.int().nullish(),
					columnNumber: z.int().nullish(),
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					fieldMetaData: z.record(z.string(), z.json()).nullish(),
					fieldWidth: z.int().nullish(),
					fields: z.array(z.string()).nullish(),
					formPrefill: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					hintText: z.string().nullish(),
					id: z.string().nullish(),
					instructions: z.string().nullish(),
					label: z.string().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					required: z.boolean().nullish(),
					rowNumber: z.int().nullish(),
					text: z.string().nullish(),
					validationMessage: z
						.union([z.string(), z.record(z.string(), z.json())])
						.nullish(),
					visibilityRules: z
						.looseObject({
							ruleType: z.string().nullish(),
							rules: z
								.array(
									z.looseObject({
										altLabel: z.string().nullish(),
										operator: z.string().nullish(),
										picklistFilterValues: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
										subjectField: z.string().nullish(),
										values: z.array(z.string()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/field/${encodeURIComponent(String(a['fieldId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'formFields.deleteFormField': operation(
		'Delete Form Field',
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/field/${encodeURIComponent(String(a['fieldId']))}/delete.json`,
		}),
	),
	'formFields.addFieldsetToForm': operation(
		'Add Fieldset to Form',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ label: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					blankFields: z.int().nullish(),
					columnNumber: z.int().nullish(),
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					fieldMetaData: z.record(z.string(), z.json()).nullish(),
					fieldWidth: z.int().nullish(),
					fields: z.array(z.string()).nullish(),
					formPrefill: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					hintText: z.string().nullish(),
					id: z.string().nullish(),
					instructions: z.string().nullish(),
					label: z.string().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					required: z.boolean().nullish(),
					rowNumber: z.int().nullish(),
					text: z.string().nullish(),
					validationMessage: z
						.union([z.string(), z.record(z.string(), z.json())])
						.nullish(),
					visibilityRules: z
						.looseObject({
							ruleType: z.string().nullish(),
							rules: z
								.array(
									z.looseObject({
										altLabel: z.string().nullish(),
										operator: z.string().nullish(),
										picklistFilterValues: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
										subjectField: z.string().nullish(),
										values: z.array(z.string()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/fieldSet.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'formFields.deleteFieldFromFieldset': operation(
		'Delete Field from Fieldset',
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldSetId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fieldId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/fieldSet/${encodeURIComponent(String(a['fieldSetId']))}/field/${encodeURIComponent(String(a['fieldId']))}/delete.json`,
		}),
	),
	'formFields.getFieldsForForm': operation(
		'Get Fields for Form',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					blankFields: z.int().nullish(),
					columnNumber: z.int().nullish(),
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					fieldMetaData: z.record(z.string(), z.json()).nullish(),
					fieldWidth: z.int().nullish(),
					fields: z.array(z.string()).nullish(),
					formPrefill: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					hintText: z.string().nullish(),
					id: z.string().nullish(),
					instructions: z.string().nullish(),
					label: z.string().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					required: z.boolean().nullish(),
					rowNumber: z.int().nullish(),
					text: z.string().nullish(),
					validationMessage: z
						.union([z.string(), z.record(z.string(), z.json())])
						.nullish(),
					visibilityRules: z
						.looseObject({
							ruleType: z.string().nullish(),
							rules: z
								.array(
									z.looseObject({
										altLabel: z.string().nullish(),
										operator: z.string().nullish(),
										picklistFilterValues: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
										subjectField: z.string().nullish(),
										values: z.array(z.string()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/fields.json`,
			query: a.query,
		}),
	),
	'formFields.addFieldToForm': operation(
		'Add Field to Form',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				blankFields: z.int().optional(),
				defaultValue: z.string().min(1).optional(),
				fieldId: z.string().min(1),
				fieldType: z.string().min(1).optional(),
				fieldWidth: z.int().optional(),
				formPrefill: z.boolean().optional(),
				isSensitive: z.boolean().optional(),
				hintText: z.string().min(1).optional(),
				initiallyChecked: z.boolean().optional(),
				instructions: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				labelToRight: z.boolean().optional(),
				labelWidth: z.int().optional(),
				maskInput: z.string().min(1).optional(),
				maxLength: z.int().optional(),
				maxValue: z.number().optional(),
				minValue: z.number().optional(),
				multiSelect: z.boolean().optional(),
				required: z.boolean().optional(),
				validationMessage: z.string().min(1).optional(),
				values: z.string().min(1).optional(),
				visibleLines: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					blankFields: z.int().nullish(),
					columnNumber: z.int().nullish(),
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					fieldMetaData: z.record(z.string(), z.json()).nullish(),
					fieldWidth: z.int().nullish(),
					fields: z.array(z.string()).nullish(),
					formPrefill: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					hintText: z.string().nullish(),
					id: z.string().nullish(),
					instructions: z.string().nullish(),
					label: z.string().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					required: z.boolean().nullish(),
					rowNumber: z.int().nullish(),
					text: z.string().nullish(),
					validationMessage: z
						.union([z.string(), z.record(z.string(), z.json())])
						.nullish(),
					visibilityRules: z
						.looseObject({
							ruleType: z.string().nullish(),
							rules: z
								.array(
									z.looseObject({
										altLabel: z.string().nullish(),
										operator: z.string().nullish(),
										picklistFilterValues: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
										subjectField: z.string().nullish(),
										values: z.array(z.string()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/fields.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'formFields.updateFieldPositions': operation(
		'Update Field Positions',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				positions: z
					.array(
						z.looseObject({
							columnNumber: z.int(),
							fieldList: z
								.array(z.record(z.string(), z.json()))
								.min(1)
								.optional(),
							fieldName: z.string(),
							rowNumber: z.int(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/reArrange.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'formFields.addRichTextField': operation(
		'Add Rich Text Field',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ text: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					blankFields: z.int().nullish(),
					columnNumber: z.int().nullish(),
					dataType: z.string().nullish(),
					defaultValue: z.string().nullish(),
					fieldMetaData: z.record(z.string(), z.json()).nullish(),
					fieldWidth: z.int().nullish(),
					fields: z.array(z.string()).nullish(),
					formPrefill: z.boolean().nullish(),
					isSensitive: z.boolean().nullish(),
					hintText: z.string().nullish(),
					id: z.string().nullish(),
					instructions: z.string().nullish(),
					label: z.string().nullish(),
					labelWidth: z.int().nullish(),
					maxLength: z.int().nullish(),
					required: z.boolean().nullish(),
					rowNumber: z.int().nullish(),
					text: z.string().nullish(),
					validationMessage: z
						.union([z.string(), z.record(z.string(), z.json())])
						.nullish(),
					visibilityRules: z
						.looseObject({
							ruleType: z.string().nullish(),
							rules: z
								.array(
									z.looseObject({
										altLabel: z.string().nullish(),
										operator: z.string().nullish(),
										picklistFilterValues: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
										subjectField: z.string().nullish(),
										values: z.array(z.string()).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/richText.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.updateSubmitButton': operation(
		'Update Submit Button',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				buttonPosition: z.int().optional(),
				buttonStyle: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				waitingLabel: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/submitButton.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.getThankYouPageByFormId': operation(
		'Get Thank You Page by Form Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/thankYouPage.json`,
			query: a.query,
		}),
	),
	'forms.updateThankYouPage': operation(
		'Update Thank You Page',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				thankyou: z
					.array(
						z.looseObject({
							default: z.boolean().optional(),
							followupType: z.string(),
							followupValue: z.string(),
							operator: z.string(),
							subjectField: z.string(),
							values: z.array(z.string()).min(1),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/thankYouPage.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.getForms': operation(
		'Get Forms',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					folder: z.string().min(1).optional(),
					maxReturn: z.int().optional(),
					offset: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/forms.json`,
			query: a.query,
		}),
	),
	'forms.createForm': operation(
		'Create Form',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				fontFamily: z.string().min(1).optional(),
				fontSize: z.string().min(1).optional(),
				knownVisitor: z
					.looseObject({
						template: z.string().optional(),
						type: z.string().optional(),
					})
					.optional(),
				labelPosition: z.string().min(1).optional(),
				language: z.string().min(1).optional(),
				locale: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				progressiveProfiling: z.boolean().optional(),
				theme: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					buttonLabel: z.string().nullish(),
					buttonLocation: z.int().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
					id: z.int().nullish(),
					knownVisitor: z
						.looseObject({
							template: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					labelPosition: z.string().nullish(),
					language: z.string().nullish(),
					locale: z.string().nullish(),
					name: z.string().nullish(),
					progressiveProfiling: z.boolean().nullish(),
					status: z.string().nullish(),
					thankYouList: z
						.array(
							z.looseObject({
								default: z.boolean().nullish(),
								followupType: z.string().nullish(),
								followupValue: z.record(z.string(), z.json()).nullish(),
								operator: z.string().nullish(),
								subjectField: z.string().nullish(),
								values: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					theme: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					waitingLabel: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/forms.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'forms.getFormUsedBy': operation(
		'Get Form Used By',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/form/${encodeURIComponent(String(a['id']))}/usedBy.json`,
			query: a.query,
		}),
	),
	'landingPages.getLandingPageByName': operation(
		'Get Landing Page by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				status: z.enum(['approved', 'draft']).optional(),
				maxReturn: z.int().optional(),
				offset: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/byName.json`,
			query: a.query,
		}),
	),
	'landingPages.getLandingPageById': operation(
		'Get Landing Page by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'landingPages.updateLandingPageMetadata': operation(
		'Update Landing Page Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				customHeadHTML: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				facebookOgTags: z.string().min(1).optional(),
				keywords: z.string().min(1).optional(),
				metaTagsDescription: z.string().min(1).optional(),
				mobileEnabled: z.boolean().optional(),
				name: z.string().min(1).optional(),
				robots: z.string().min(1).optional(),
				styleOverRide: z.string().min(1).optional(),
				title: z.string().min(1).optional(),
				urlPageName: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPages.approveLandingPageDraft': operation(
		'Approve Landing Page Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'landingPages.cloneLandingPage': operation(
		'Clone Landing Page',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
				template: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageContent.getLandingPageContent': operation(
		'Get Landing Page Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z.json().nullish(),
					followupType: z.string().nullish(),
					followupValue: z.string().nullish(),
					formattingOptions: z
						.looseObject({
							array: z.boolean().nullish(),
							bigDecimal: z.boolean().nullish(),
							bigInteger: z.boolean().nullish(),
							binary: z.boolean().nullish(),
							boolean: z.boolean().nullish(),
							containerNode: z.boolean().nullish(),
							double: z.boolean().nullish(),
							float: z.boolean().nullish(),
							floatingPointNumber: z.boolean().nullish(),
							int: z.boolean().nullish(),
							integralNumber: z.boolean().nullish(),
							long: z.boolean().nullish(),
							missingNode: z.boolean().nullish(),
							nodeType: z.string().nullish(),
							null: z.boolean().nullish(),
							number: z.boolean().nullish(),
							object: z.boolean().nullish(),
							pojo: z.boolean().nullish(),
							short: z.boolean().nullish(),
							textual: z.boolean().nullish(),
							valueNode: z.boolean().nullish(),
						})
						.nullish(),
					id: z
						.union([z.string(), z.number(), z.record(z.string(), z.json())])
						.nullish(),
					index: z.int().nullish(),
					type: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'landingPageContent.addLandingPageContentSection': operation(
		'Add Landing Page Content Section',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				backgroundColor: z.string().min(1).optional(),
				borderColor: z.string().min(1).optional(),
				borderStyle: z.string().min(1).optional(),
				borderWidth: z.string().min(1).optional(),
				contentId: z.string().min(1),
				height: z.string().min(1).optional(),
				hideDesktop: z.boolean().optional(),
				hideMobile: z.boolean().optional(),
				imageOpenNewWindow: z.string().min(1).optional(),
				left: z.string().min(1).optional(),
				linkUrl: z.string().min(1).optional(),
				opacity: z.string().min(1).optional(),
				top: z.string().min(1).optional(),
				type: z.enum([
					'Image',
					'Form',
					'Rectangle',
					'Snippet',
					'RichText',
					'HTML',
				]),
				value: z.string().min(1).optional(),
				width: z.string().min(1).optional(),
				zIndex: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/content.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageContent.updateLandingPageContentSection': operation(
		'Update Landing Page Content Section',
		'write',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				backgroundColor: z.string().min(1).optional(),
				borderColor: z.string().min(1).optional(),
				borderStyle: z.string().min(1).optional(),
				borderWidth: z.string().min(1).optional(),
				height: z.string().min(1).optional(),
				hideDesktop: z.boolean().optional(),
				hideMobile: z.boolean().optional(),
				imageOpenNewWindow: z.string().min(1).optional(),
				index: z.int().optional(),
				left: z.string().min(1).optional(),
				linkUrl: z.string().min(1).optional(),
				opacity: z.string().min(1).optional(),
				top: z.string().min(1).optional(),
				type: z.enum([
					'Image',
					'Form',
					'Rectangle',
					'Snippet',
					'RichText',
					'HTML',
					'DynamicContent',
				]),
				value: z.string().min(1).optional(),
				width: z.string().min(1).optional(),
				zIndex: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['contentId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageContent.deleteLandingPageContentSection': operation(
		'Delete Landing Page Content Section',
		'destructive',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/content/${encodeURIComponent(String(a['contentId']))}/delete.json`,
		}),
	),
	'landingPages.deleteLandingPage': operation(
		'Delete Landing Page',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'landingPages.discardLandingPageDraft': operation(
		'Discard Landing Page Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'landingPageContent.getLandingPageDynamicContent': operation(
		'Get Landing Page Dynamic Content',
		'read',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z
						.array(
							z.looseObject({
								content: z.record(z.string(), z.json()).nullish(),
								followupType: z.string().nullish(),
								followupValue: z.string().nullish(),
								segmentId: z.int().nullish(),
								segmentName: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					id: z.int().nullish(),
					segmentation: z.int().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/dynamicContent/${encodeURIComponent(String(a['contentId']))}.json`,
		}),
	),
	'landingPageContent.updateLandingPageDynamicContentSection': operation(
		'Update Landing Page Dynamic Content Section',
		'write',
		z.strictObject({
			id: z.int(),
			contentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				backgroundColor: z.string().min(1).optional(),
				borderColor: z.string().min(1).optional(),
				borderStyle: z.string().min(1).optional(),
				borderWidth: z.string().min(1).optional(),
				height: z.string().min(1).optional(),
				hideDesktop: z.boolean().optional(),
				hideMobile: z.boolean().optional(),
				imageOpenNewWindow: z.string().min(1).optional(),
				left: z.string().min(1).optional(),
				linkUrl: z.string().min(1).optional(),
				opacity: z.string().min(1).optional(),
				segment: z.string().min(1).optional(),
				top: z.string().min(1).optional(),
				type: z.string().min(1).optional(),
				value: z.string().min(1).optional(),
				width: z.string().min(1).optional(),
				zIndex: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/dynamicContent/${encodeURIComponent(String(a['contentId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPages.unapproveLandingPage': operation(
		'Unapprove Landing Page',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'landingPages.updateLandingPageVariable': operation(
		'Update Landing Page Variable',
		'write',
		z.strictObject({
			id: z.int(),
			variableId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				value: z.union([z.number(), z.string(), z.boolean()]),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					value: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/variable/${encodeURIComponent(String(a['variableId']))}.json`,
			query: a.query,
		}),
	),
	'landingPages.getLandingPageVariables': operation(
		'Get Landing Page Variables',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					value: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/variables.json`,
			query: a.query,
		}),
	),
	'landingPageTemplates.getLandingPageTemplateByName': operation(
		'Get Landing Page Template by Name',
		'read',
		z.strictObject({ query: z.strictObject({ name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPageTemplate/byName.json`,
			query: a.query,
		}),
	),
	'landingPageTemplates.getLandingPageTemplateById': operation(
		'Get Landing Page Template by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'landingPageTemplates.updateLandingPageTemplateMetadata': operation(
		'Update Landing Page Template Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				enableMunchkin: z.boolean().optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageTemplates.approveLandingPageTemplateDraft': operation(
		'Approve Landing Page Template Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'landingPageTemplates.cloneLandingPageTemplate': operation(
		'Clone Landing Page Template',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageTemplates.getLandingPageTemplateContent': operation(
		'Get Landing Page Template Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					id: z.int().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'landingPageTemplates.updateLandingPageTemplateContent': operation(
		'Update Landing Page Template Content',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ content: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/content.json`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'landingPageTemplates.deleteLandingPageTemplate': operation(
		'Delete Landing Page Template',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'landingPageTemplates.discardLandingPageTemplateDraft': operation(
		'Discard Landing Page Template Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'landingPageTemplates.unapproveLandingPageTemplate': operation(
		'Unapprove Landing Page Template',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplate/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'landingPageTemplates.getLandingPageTemplates': operation(
		'Get Landing Page Templates',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					status: z.enum(['approved', 'draft']).optional(),
					folder: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPageTemplates.json`,
			query: a.query,
		}),
	),
	'landingPageTemplates.createLandingPageTemplate': operation(
		'Create Landing Page Template',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				enableMunchkin: z.boolean().optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
				templateType: z.enum(['guided', 'freeForm']).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					enableMunchkin: z.boolean().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					templateType: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPageTemplates.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPages.getLandingPages': operation(
		'Get Landing Pages',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					folder: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPages.json`,
			query: a.query,
		}),
	),
	'landingPages.createLandingPage': operation(
		'Create Landing Page',
		'write',
		z.strictObject({
			body: z.looseObject({
				customHeadHTML: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				facebookOgTags: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				keywords: z.string().min(1).optional(),
				mobileEnabled: z.boolean().optional(),
				name: z.string().min(1),
				prefillForm: z.boolean().optional(),
				robots: z.string().min(1).optional(),
				template: z.int(),
				title: z.string().min(1).optional(),
				urlPageName: z.string().min(1).optional(),
				workspace: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					URL: z.string().nullish(),
					computedUrl: z.string().nullish(),
					destinationUrl: z.string().nullish(),
					createdAt: z.string().nullish(),
					customHeadHTML: z.string().nullish(),
					description: z.string().nullish(),
					facebookOgTags: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					formPrefill: z.boolean().nullish(),
					id: z.int().nullish(),
					keywords: z.string().nullish(),
					mobileEnabled: z.boolean().nullish(),
					name: z.string().nullish(),
					robots: z.string().nullish(),
					status: z.string().nullish(),
					template: z.int().nullish(),
					title: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/landingPages.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPages.getLandingPageFullContent': operation(
		'Get Landing Page Full Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					leadId: z.int().optional(),
					segmentation: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({ content: z.string().nullish(), id: z.int().nullish() }),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPage/${encodeURIComponent(String(a['id']))}/fullContent.json`,
			query: a.query,
		}),
	),
	'landingPageRedirectRules.getLandingPageRedirectRules': operation(
		'Get Landing Page Redirect Rules',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					redirectTolandingPageId: z.string().min(1).optional(),
					redirectToPath: z.string().min(1).optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					redirectFromUrl: z.string().nullish(),
					redirectToUrl: z.string().nullish(),
					hostname: z.string().nullish(),
					redirectFrom: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					redirectTo: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/redirectRules.json`,
			query: a.query,
		}),
	),
	'landingPageRedirectRules.createLandingPageRedirectRule': operation(
		'Create Landing Page Redirect Rule',
		'write',
		z.strictObject({
			body: z.looseObject({
				hostname: z.string().min(1),
				redirectFrom: z.looseObject({
					type: z.enum(['landingPageId', 'path']),
					value: z.string(),
				}),
				redirectTo: z.looseObject({
					type: z.enum(['landingPageId', 'url']),
					value: z.string(),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					redirectFromUrl: z.string().nullish(),
					redirectToUrl: z.string().nullish(),
					hostname: z.string().nullish(),
					redirectFrom: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					redirectTo: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/redirectRules.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageRedirectRules.getLandingPageRedirectRuleById': operation(
		'Get Landing Page Redirect Rule by Id',
		'read',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					redirectFromUrl: z.string().nullish(),
					redirectToUrl: z.string().nullish(),
					hostname: z.string().nullish(),
					redirectFrom: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					redirectTo: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/redirectRule/${encodeURIComponent(String(a['id']))}.json`,
		}),
	),
	'landingPageRedirectRules.updateLandingPageRedirectRule': operation(
		'Update Landing Page Redirect Rule',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				hostname: z.string().min(1).optional(),
				redirectFrom: z
					.looseObject({
						type: z.enum(['landingPageId', 'path']),
						value: z.string(),
					})
					.optional(),
				redirectTo: z
					.looseObject({
						type: z.enum(['landingPageId', 'url']),
						value: z.string(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					redirectFromUrl: z.string().nullish(),
					redirectToUrl: z.string().nullish(),
					hostname: z.string().nullish(),
					redirectFrom: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					redirectTo: z
						.looseObject({
							type: z.string().nullish(),
							value: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/redirectRule/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'landingPageRedirectRules.deleteLandingPageRedirectRule': operation(
		'Delete Landing Page Redirect Rule',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/redirectRule/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'landingPageRedirectRules.getLandingPageDomains': operation(
		'Get Landing Page Domains',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					hostname: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/landingPageDomains.json`,
			query: a.query,
		}),
	),
	'programs.getProgramByName': operation(
		'Get Program by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				includeTags: z.boolean().optional(),
				includeCosts: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/program/byName.json`,
			query: a.query,
		}),
	),
	'programs.getProgramsByTag': operation(
		'Get Programs by Tag',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagType: z.string().min(1),
				tagValue: z.string().min(1),
				maxReturn: z.int().optional(),
				offset: z.int().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/program/byTag.json`,
			query: a.query,
		}),
	),
	'programs.getProgramById': operation(
		'Get Program by Id',
		'read',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}.json`,
		}),
	),
	'programs.updateProgramMetadata': operation(
		'Update Program Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				channel: z.string().min(1).optional(),
				costs: z
					.array(
						z.looseObject({
							cost: z.int(),
							note: z.string().optional(),
							startDate: z.string(),
						}),
					)
					.min(1)
					.optional(),
				costsDestructiveUpdate: z.boolean().optional(),
				description: z.string().min(1).optional(),
				endDate: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				startDate: z.string().min(1).optional(),
				tags: z
					.array(
						z.looseObject({
							tagType: z.string().optional(),
							tagValue: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'programs.getSmartListByProgramId': operation(
		'Get Smart List by Program Id',
		'read',
		z.strictObject({
			programId: z.int(),
			query: z
				.strictObject({ includeRules: z.boolean().optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['programId']))}/smartList.json`,
			query: a.query,
		}),
	),
	'programs.approveProgram': operation(
		'Approve Program',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}/approve.json`,
		}),
	),
	'programs.cloneProgram': operation(
		'Clone Program',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'programs.deleteProgram': operation(
		'Delete Program',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'programs.unapproveProgram': operation(
		'Unapprove Program',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/program/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'programs.getPrograms': operation(
		'Get Programs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					filterType: z
						.enum(['id', 'programId', 'folderId', 'workspace'])
						.optional(),
					filterValues: z
						.array(z.union([z.string(), z.int()]))
						.min(1)
						.optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/programs.json`,
			query: a.query,
		}),
	),
	'programs.createProgram': operation(
		'Create Program',
		'write',
		z.strictObject({
			body: z.looseObject({
				channel: z.string().min(1),
				costs: z
					.array(
						z.looseObject({
							cost: z.int(),
							note: z.string().optional(),
							startDate: z.string(),
						}),
					)
					.min(1)
					.optional(),
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
				tags: z
					.array(
						z.looseObject({
							tagType: z.string().optional(),
							tagValue: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				type: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					costs: z
						.array(
							z.looseObject({
								cost: z.int().nullish(),
								note: z.string().nullish(),
								startDate: z.string().nullish(),
							}),
						)
						.nullish(),
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					endDate: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					sfdcId: z.string().nullish(),
					sfdcName: z.string().nullish(),
					startDate: z.string().nullish(),
					status: z.string().nullish(),
					tags: z
						.array(
							z.looseObject({
								tagType: z.string().nullish(),
								tagValue: z.string().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/programs.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'segments.getSegmentations': operation(
		'Get Segmentations',
		'read',
		z.strictObject({
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/segmentation.json`,
			query: a.query,
		}),
	),
	'segments.getSegmentsForSegmentation': operation(
		'Get Segments For Segmentation',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					segmentationId: z.int().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/segmentation/${encodeURIComponent(String(a['id']))}/segments.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.getSmartCampaignById': operation(
		'Get Smart Campaign by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ includeFlowSteps: z.boolean().optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.updateSmartCampaign': operation(
		'Update Smart Campaign',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z
					.looseObject({ id: z.int(), type: z.enum(['Folder', 'Program']) })
					.optional(),
				maxMembers: z.int().optional(),
				name: z.string().min(1).optional(),
				qualificationRuleInterval: z.string().min(1).optional(),
				qualificationRuleType: z.enum(['once', 'any', 'interval']).optional(),
				qualificationRuleUnit: z
					.enum(['hour', 'day', 'week', 'month'])
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
		}),
	),
	'smartCampaigns.getSmartCampaignByName': operation(
		'Get Smart Campaign by Name',
		'read',
		z.strictObject({
			query: z.strictObject({
				name: z.string().min(1),
				includeFlowSteps: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/byName.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.getSmartCampaignUsedBy': operation(
		'Get Smart Campaign Used By',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
					sortByColumn: z.enum(['updatedAt', 'name', 'updated_at']).optional(),
					order: z.enum(['asc', 'desc']).optional(),
					query: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					usedByCount: z.string().nullish(),
					usedBy: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								compType: z.string().nullish(),
								subType: z.string().nullish(),
								status: z.string().nullish(),
								updatedAt: z.string().nullish(),
								programId: z.int().nullish(),
								accessZoneId: z.int().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/usedBy.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.getSmartCampaignRules': operation(
		'Get Smart Campaign Rules',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					filters: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								constraints: z
									.array(
										z.looseObject({
											id: z.int().nullish(),
											name: z.string().nullish(),
											dataType: z.string().nullish(),
											primary: z.boolean().nullish(),
											operator: z.string().nullish(),
											dbAttrib: z.boolean().nullish(),
											dbAttribId: z.string().nullish(),
											dbObject: z.string().nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					triggers: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								constraints: z
									.array(
										z.looseObject({
											id: z.int().nullish(),
											name: z.string().nullish(),
											dataType: z.string().nullish(),
											primary: z.boolean().nullish(),
											operator: z.string().nullish(),
											dbAttrib: z.boolean().nullish(),
											dbAttribId: z.string().nullish(),
											dbObject: z.string().nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					predictiveFilters: z.record(z.string(), z.json()).nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/asset/v1/smartCampaign/rules.json` }),
	),
	'smartCampaigns.getSmartCampaignFlowSteps': operation(
		'Get Smart Campaign Flow Steps',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					flowSteps: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								constraints: z
									.array(
										z.looseObject({
											id: z.int().nullish(),
											name: z.string().nullish(),
											dataType: z.string().nullish(),
											primary: z.boolean().nullish(),
											operator: z.string().nullish(),
											dbAttrib: z.boolean().nullish(),
											dbAttribId: z.string().nullish(),
											dbObject: z.string().nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/flowSteps.json`,
		}),
	),
	'smartCampaigns.getSmartCampaignFlowStepTypes': operation(
		'Get Smart Campaign Flow Step Types',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					flowStepTypes: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								constraints: z
									.array(
										z.looseObject({
											id: z.int().nullish(),
											name: z.string().nullish(),
											dataType: z.string().nullish(),
											primary: z.boolean().nullish(),
											operator: z.string().nullish(),
											dbAttrib: z.boolean().nullish(),
											dbAttribId: z.string().nullish(),
											dbObject: z.string().nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/flowStepTypes.json`,
		}),
	),
	'smartCampaigns.getAutoSuggestForSmartCampaign': operation(
		'Get Auto Suggest for Smart Campaign',
		'read',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({
				ruleTypeId: z.string().min(1),
				optionTypeId: z.string().min(1),
				primaryAttributeValue: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.array(
					z.looseObject({
						id: z.int().nullish(),
						displayName: z.string().nullish(),
						name: z.string().nullish(),
						workspace: z.string().nullish(),
						workspaceId: z.int().nullish(),
					}),
				),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/autoSuggest.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.addFlowStep': operation(
		'Add Flow Step',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ activityType: z.string().min(1), index: z.int() }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flows.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartCampaigns.addStepChoice': operation(
		'Add Step Choice',
		'write',
		z.strictObject({ id: z.int(), stepId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flow/${encodeURIComponent(String(a['stepId']))}/addChoice.json`,
		}),
	),
	'smartCampaigns.updateFlowStepChoice': operation(
		'Update Flow Step Choice',
		'write',
		z.strictObject({
			id: z.int(),
			stepId: z.int(),
			choiceId: z.int(),
			body: z.looseObject({
				operator: z.string().min(1).optional(),
				conditionTypeId: z.string().min(1).optional(),
				conditionValues: z.string().min(1).optional(),
				attributes: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flow/${encodeURIComponent(String(a['stepId']))}/choice/${encodeURIComponent(String(a['choiceId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartCampaigns.removeFlowStep': operation(
		'Remove Flow Step',
		'destructive',
		z.strictObject({ id: z.int(), stepId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flow/${encodeURIComponent(String(a['stepId']))}/remove.json`,
		}),
	),
	'smartCampaigns.removeFlowStepChoice': operation(
		'Remove Flow Step Choice',
		'destructive',
		z.strictObject({ id: z.int(), stepId: z.int(), choiceId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flow/${encodeURIComponent(String(a['stepId']))}/choice/${encodeURIComponent(String(a['choiceId']))}/remove.json`,
		}),
	),
	'smartCampaigns.reorderFlowStepChoice': operation(
		'Reorder Flow Step Choice',
		'write',
		z.strictObject({
			id: z.int(),
			stepId: z.int(),
			choiceId: z.int(),
			query: z.strictObject({ newSeqNumZeroBased: z.int() }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
					flow: z
						.looseObject({
							steps: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										activityTypeId: z.int().nullish(),
										activityTypeName: z.string().nullish(),
										stepChoice: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/flow/${encodeURIComponent(String(a['stepId']))}/choice/${encodeURIComponent(String(a['choiceId']))}/reorder.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.getSmartListBySmartCampaignId': operation(
		'Get Smart List by Smart Campaign Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ includeRules: z.boolean().optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/smartList.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.getSmartCampaigns': operation(
		'Get Smart Campaigns',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
					folder: z.string().min(1).optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
					isActive: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartCampaigns.json`,
			query: a.query,
		}),
	),
	'smartCampaigns.createSmartCampaign': operation(
		'Create Smart Campaign',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaigns.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartCampaigns.activateSmartCampaign': operation(
		'Activate Smart Campaign',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/activate.json`,
		}),
	),
	'smartCampaigns.deactivateSmartCampaign': operation(
		'Deactivate Smart Campaign',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/deactivate.json`,
		}),
	),
	'smartCampaigns.cloneSmartCampaign': operation(
		'Clone Smart Campaign',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					isRequestable: z.boolean().nullish(),
					recurrence: z
						.looseObject({
							startAt: z.string().nullish(),
							endAt: z.string().nullish(),
							intervalType: z.string().nullish(),
							interval: z.int().nullish(),
							weekdayOnly: z.boolean().nullish(),
							weekdayMask: z.array(z.string()).nullish(),
							dayOfMonth: z.int().nullish(),
							dayOfWeek: z.string().nullish(),
							weekOfMonth: z.int().nullish(),
						})
						.nullish(),
					qualificationRuleType: z.string().nullish(),
					qualificationRuleInterval: z.int().nullish(),
					qualificationRuleUnit: z.string().nullish(),
					maxMembers: z.int().nullish(),
					isCommunicationLimitEnabled: z.boolean().nullish(),
					smartListId: z.int().nullish(),
					flowId: z.int().nullish(),
					parentProgramId: z.int().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartCampaigns.deleteSmartCampaign': operation(
		'Delete Smart Campaign',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartCampaign/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'snippets.getSnippetById': operation(
		'Get Snippet by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'snippets.updateSnippetMetadata': operation(
		'Update Snippet Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				isArchive: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'snippets.approveSnippetDraft': operation(
		'Approve Snippet Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/approveDraft.json`,
		}),
	),
	'snippets.cloneSnippet': operation(
		'Clone Snippet',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				description: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'snippets.getSnippetContent': operation(
		'Get Snippet Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					content: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'snippets.updateSnippetContent': operation(
		'Update Snippet Content',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({
				content: z.string().min(1),
				type: z.enum(['DynamicContent', 'HTML', 'Text']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/content.json`,
			query: a.query,
		}),
	),
	'snippets.deleteSnippet': operation(
		'Delete Snippet',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'snippets.discardSnippetDraft': operation(
		'Discard Snippet Draft',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/discardDraft.json`,
		}),
	),
	'snippets.getDynamicContent': operation(
		'Get Dynamic Content',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ status: z.enum(['approved', 'draft']).optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.record(z.string(), z.json())),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/dynamicContent.json`,
			query: a.query,
		}),
	),
	'snippets.updateSnippetDynamicContent': operation(
		'Update Snippet Dynamic Content',
		'write',
		z.strictObject({
			id: z.int(),
			segmentId: z.int(),
			body: z.looseObject({
				type: z.enum(['HTML', 'Text']).optional(),
				value: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/dynamicContent/${encodeURIComponent(String(a['segmentId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'snippets.unapproveSnippet': operation(
		'Unapprove Snippet',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippet/${encodeURIComponent(String(a['id']))}/unapprove.json`,
		}),
	),
	'snippets.getSnippets': operation(
		'Get Snippets',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					status: z.enum(['approved', 'draft']).optional(),
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/snippets.json`,
			query: a.query,
		}),
	),
	'snippets.createSnippet': operation(
		'Create Snippet',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				name: z.string().min(1),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					folder: z
						.looseObject({
							value: z.int().nullish(),
							type: z.string().nullish(),
							folderName: z.string().nullish(),
						})
						.nullish(),
					id: z.int().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/snippets.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'tags.getTagByName': operation(
		'Get Tag By Name',
		'read',
		z.strictObject({ query: z.strictObject({ name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					allowableValues: z.string().nullish(),
					applicableProgramTypes: z.string().nullish(),
					required: z.boolean().nullish(),
					tagType: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/tagType/byName.json`,
			query: a.query,
		}),
	),
	'smartLists.getSmartListById': operation(
		'Get Smart List by Id',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ includeRules: z.boolean().optional() })
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}.json`,
			query: a.query,
		}),
	),
	'smartLists.getSmartListByName': operation(
		'Get Smart List by Name',
		'read',
		z.strictObject({ query: z.strictObject({ name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartList/byName.json`,
			query: a.query,
		}),
	),
	'smartLists.deleteSmartList': operation(
		'Delete Smart List',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'smartLists.getSmartLists': operation(
		'Get Smart Lists',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					folder: z.string().min(1).optional(),
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartLists.json`,
			query: a.query,
		}),
	),
	'smartLists.createSmartList': operation(
		'Create Smart List',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				description: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartLists.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.getSmartListRules': operation(
		'Get Smart List Rules',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					filters: z
						.array(
							z.looseObject({
								id: z.int().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								constraints: z
									.array(
										z.looseObject({
											id: z.int().nullish(),
											name: z.string().nullish(),
											dataType: z.string().nullish(),
											primary: z.boolean().nullish(),
											operator: z.string().nullish(),
											dbAttrib: z.boolean().nullish(),
											dbAttribId: z.string().nullish(),
											dbObject: z.string().nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					predictiveFilters: z.record(z.string(), z.json()).nullish(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: `/rest/asset/v1/smartList/rules.json` }),
	),
	'smartLists.getAutoSuggestForSmartList': operation(
		'Get Auto Suggest for Smart List',
		'read',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({
				ruleTypeId: z.string().min(1),
				optionTypeId: z.string().min(1),
				primaryAttributeValue: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.array(
					z.looseObject({
						id: z.int().nullish(),
						displayName: z.string().nullish(),
						name: z.string().nullish(),
						workspace: z.string().nullish(),
						workspaceId: z.int().nullish(),
					}),
				),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/autoSuggest.json`,
			query: a.query,
		}),
	),
	'smartLists.addRule': operation(
		'Add Rule',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ruleId: z.string().min(1),
				index: z.int(),
				trigger: z.boolean().optional(),
				negative: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/rules.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.updateRule': operation(
		'Update Rule',
		'write',
		z.strictObject({
			id: z.int(),
			ruleId: z.int(),
			body: z.looseObject({
				attributeId: z.string().min(1),
				values: z.string().min(1),
				operator: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/rule/${encodeURIComponent(String(a['ruleId']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.updateFilterLogic': operation(
		'Update Filter Logic',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				matchType: z.enum(['all', 'any', 'custom']),
				customRuleLogic: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/filterLogic.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.deleteRule': operation(
		'Delete Rule',
		'destructive',
		z.strictObject({ id: z.int(), ruleId: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/rule/${encodeURIComponent(String(a['ruleId']))}/delete.json`,
		}),
	),
	'smartLists.removeRuleConstraint': operation(
		'Remove Rule Constraint',
		'destructive',
		z.strictObject({
			id: z.int(),
			ruleId: z.int(),
			body: z.looseObject({ attributeId: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/rule/${encodeURIComponent(String(a['ruleId']))}/removeConstraint.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.reorderRules': operation(
		'Reorder Rules',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ order: z.string().min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/reorder.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'smartLists.deleteAllRules': operation(
		'Delete All Rules',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					rules: z
						.looseObject({
							filterMatchType: z.string().nullish(),
							triggers: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filters: z
								.array(
									z.looseObject({
										id: z.int().nullish(),
										name: z.string().nullish(),
										ruleTypeId: z.int().nullish(),
										ruleType: z.string().nullish(),
										operator: z.string().nullish(),
										conditions: z
											.array(z.record(z.string(), z.json()))
											.nullish(),
									}),
								)
								.nullish(),
							filterCustomRuleLogic: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/rules/delete.json`,
		}),
	),
	'smartLists.cloneSmartList': operation(
		'Clone Smart List',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
				description: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/smartList/${encodeURIComponent(String(a['id']))}/clone.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'staticLists.getStaticListById': operation(
		'Get Static List by Id',
		'read',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/staticList/${encodeURIComponent(String(a['id']))}.json`,
		}),
	),
	'staticLists.updateStaticListMetadata': operation(
		'Update Static List Metadata',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/staticList/${encodeURIComponent(String(a['id']))}.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'staticLists.getStaticLists': operation(
		'Get Static Lists',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					folder: z.string().min(1).optional(),
					offset: z.int().optional(),
					maxReturn: z.int().optional(),
					earliestUpdatedAt: z.string().min(1).optional(),
					latestUpdatedAt: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/staticLists.json`,
			query: a.query,
		}),
	),
	'staticLists.createStaticList': operation(
		'Create Static List',
		'write',
		z.strictObject({
			body: z.looseObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1),
				folder: z.looseObject({
					id: z.int(),
					type: z.enum(['Folder', 'Program']),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/staticLists.json`,
			body: a.body,
			encoding: 'form',
		}),
	),
	'staticLists.getStaticListByName': operation(
		'Get Static List by Name',
		'read',
		z.strictObject({ query: z.strictObject({ name: z.string().min(1) }) }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.int().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					folder: z
						.looseObject({ id: z.int().nullish(), type: z.string().nullish() })
						.nullish(),
					workspace: z.string().nullish(),
					computedUrl: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/staticList/byName.json`,
			query: a.query,
		}),
	),
	'staticLists.deleteStaticList': operation(
		'Delete Static List',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(z.looseObject({ id: z.int().nullish() })),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v1/staticList/${encodeURIComponent(String(a['id']))}/delete.json`,
		}),
	),
	'tags.getTagTypes': operation(
		'Get Tag Types',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					maxReturn: z.int().optional(),
					offset: z.int().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					applicableProgramTypes: z.string().nullish(),
					required: z.boolean().nullish(),
					tagType: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v1/tagTypes.json`,
			query: a.query,
		}),
	),
	'emailsNew.createEmail': operation(
		'Create Email',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				appData: z.looseObject({
					editorType: z.string().optional(),
					folderId: z.string().optional(),
					programId: z.string().optional(),
					workspaceId: z.string().optional(),
				}),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				headers: z.looseObject({
					ccEmails: z.array(z.string()).min(1).optional(),
					fromEmail: z.string().optional(),
					fromName: z.string().optional(),
					preheader: z.string().optional(),
					replyEmail: z.string().optional(),
					subject: z.string(),
				}),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				settings: z
					.looseObject({
						brandedDomain: z.string().optional(),
						dedicatedIp: z.string().optional(),
						enableUrlTracking: z.boolean().optional(),
						isOperational: z.boolean().optional(),
						isTextOnly: z.boolean().optional(),
						isWebPageView: z.boolean().optional(),
					})
					.optional(),
				templateId: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.createEmailTemplate': operation(
		'Create Email Template',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				appData: z.looseObject({
					editorType: z.string().optional(),
					folderId: z.string().optional(),
					workspaceId: z.string().optional(),
				}),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.createFragment': operation(
		'Create Fragment',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				appData: z.looseObject({
					editorType: z.string().optional(),
					folderId: z.string().optional(),
					workspaceId: z.string().optional(),
				}),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				settings: z.looseObject({
					fragmentType: z.string(),
					fragmentSubType: z.string().optional(),
					supportedChannels: z.array(z.string()).min(1),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.cloneEmail': operation(
		'Clone Email',
		'write',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				newAsset: z.looseObject({
					name: z.string(),
					description: z.string().optional(),
					appData: z.looseObject({
						folderId: z.string().optional(),
						programId: z.string().optional(),
						workspaceId: z.string().optional(),
					}),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/clone`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.cloneEmailTemplate': operation(
		'Clone Email Template',
		'write',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				newAsset: z.looseObject({
					name: z.string(),
					description: z.string().optional(),
					appData: z.looseObject({
						folderId: z.string().optional(),
						programId: z.string().optional(),
						workspaceId: z.string().optional(),
					}),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/clone`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.cloneFragment': operation(
		'Clone Fragment',
		'write',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				newAsset: z.looseObject({
					name: z.string(),
					description: z.string().optional(),
					appData: z.looseObject({
						folderId: z.string().optional(),
						programId: z.string().optional(),
						workspaceId: z.string().optional(),
					}),
				}),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/clone`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.listEmails': operation(
		'List Emails',
		'read',
		z.strictObject({
			query: z.strictObject({
				workspaceId: z.string().min(1),
				folderId: z.string().min(1).optional(),
				folderType: z.enum(['Folder', 'Program']).optional(),
				status: z.array(z.string()).min(1).optional(),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				createdAtEnd: z.string().min(1).optional(),
				createdAtStart: z.string().min(1).optional(),
				modifiedAtStart: z.string().min(1).optional(),
				modifiedAtEnd: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				sortKey: z.string().min(1).optional(),
				sortOrder: z.enum(['ASC', 'DESC']).optional(),
				isCreatedByMe: z.boolean().optional(),
				isModifiedByMe: z.boolean().optional(),
				templateId: z.string().min(1).optional(),
				scriptEngine: z.string().min(1).optional(),
				isValueNonNullable: z.string().min(1).optional(),
				includeArchived: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.union([
				z.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				),
				z.looseObject({
					totalItems: z.int().nullish(),
					pageSize: z.int().nullish(),
					currentPage: z.int().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								appType: z.string().nullish(),
								headers: z
									.looseObject({
										ccEmails: z.array(z.string()).nullish(),
										fromEmail: z.string().nullish(),
										fromName: z.string().nullish(),
										preheader: z.string().nullish(),
										replyEmail: z.string().nullish(),
										subject: z.string().nullish(),
									})
									.nullish(),
								metadata: z
									.looseObject({
										createdBy: z.string().nullish(),
										createdAt: z.string().nullish(),
										createdById: z.string().nullish(),
										createdByAepId: z.string().nullish(),
										modifiedBy: z.string().nullish(),
										modifiedAt: z.string().nullish(),
										modifiedById: z.string().nullish(),
										modifiedByAepId: z.string().nullish(),
									})
									.nullish(),
								settings: z
									.looseObject({
										isOperational: z.boolean().nullish(),
										isWebPageView: z.boolean().nullish(),
										isTextOnly: z.boolean().nullish(),
										disableOpenTracking: z.boolean().nullish(),
										enableUrlTracking: z.boolean().nullish(),
									})
									.nullish(),
								status: z.string().nullish(),
								state: z.string().nullish(),
								virtualId: z.string().nullish(),
								associatedStates: z
									.array(
										z.looseObject({
											contentId: z.string().nullish(),
											externalId: z.string().nullish(),
											state: z.string().nullish(),
										}),
									)
									.nullish(),
								appData: z
									.looseObject({
										editorType: z.string().nullish(),
										workspaceId: z.string().nullish(),
										folderId: z.string().nullish(),
										programId: z.string().nullish(),
										programName: z.string().nullish(),
										programType: z.string().nullish(),
									})
									.nullish(),
								templateId: z.string().nullish(),
								externalId: z.string().nullish(),
								editorContext: z
									.looseObject({
										dynamicContent: z.record(z.string(), z.json()).nullish(),
									})
									.nullish(),
								scriptEngine: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			]),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/email/filter`,
			query: a.query,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.listEmailTemplates': operation(
		'List Email Templates',
		'read',
		z.strictObject({
			query: z.strictObject({
				workspaceId: z.string().min(1),
				folderId: z.string().min(1).optional(),
				folderType: z.enum(['Folder', 'Program']).optional(),
				status: z.array(z.string()).min(1).optional(),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				createdAtEnd: z.string().min(1).optional(),
				createdAtStart: z.string().min(1).optional(),
				modifiedAtStart: z.string().min(1).optional(),
				modifiedAtEnd: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				sortKey: z.string().min(1).optional(),
				sortOrder: z.enum(['ASC', 'DESC']).optional(),
				isCreatedByMe: z.boolean().optional(),
				isModifiedByMe: z.boolean().optional(),
				scriptEngine: z.string().min(1).optional(),
				isValueNonNullable: z.string().min(1).optional(),
				includeArchived: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.union([
				z.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				),
				z.looseObject({
					totalItems: z.int().nullish(),
					pageSize: z.int().nullish(),
					currentPage: z.int().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								appType: z.string().nullish(),
								metadata: z
									.looseObject({
										createdBy: z.string().nullish(),
										createdAt: z.string().nullish(),
										createdById: z.string().nullish(),
										createdByAepId: z.string().nullish(),
										modifiedBy: z.string().nullish(),
										modifiedAt: z.string().nullish(),
										modifiedById: z.string().nullish(),
										modifiedByAepId: z.string().nullish(),
									})
									.nullish(),
								status: z.string().nullish(),
								state: z.string().nullish(),
								virtualId: z.string().nullish(),
								associatedStates: z
									.array(
										z.looseObject({
											contentId: z.string().nullish(),
											externalId: z.string().nullish(),
											state: z.string().nullish(),
										}),
									)
									.nullish(),
								version: z.int().nullish(),
								appData: z
									.looseObject({
										editorType: z.string().nullish(),
										folderId: z.string().nullish(),
										workspaceId: z.string().nullish(),
									})
									.nullish(),
								externalId: z.string().nullish(),
								scriptEngine: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			]),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/emailtemplate/filter`,
			query: a.query,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.listFragments': operation(
		'List Fragments',
		'read',
		z.strictObject({
			query: z.strictObject({
				workspaceId: z.string().min(1),
				folderId: z.string().min(1).optional(),
				folderType: z.enum(['Folder', 'Program']).optional(),
				status: z.array(z.string()).min(1).optional(),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				createdAtEnd: z.string().min(1).optional(),
				createdAtStart: z.string().min(1).optional(),
				modifiedAtStart: z.string().min(1).optional(),
				modifiedAtEnd: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				fragmentType: z.string().min(1).optional(),
				sortKey: z.string().min(1).optional(),
				sortOrder: z.enum(['ASC', 'DESC']).optional(),
				isCreatedByMe: z.boolean().optional(),
				isModifiedByMe: z.boolean().optional(),
				scriptEngine: z.string().min(1).optional(),
				isValueNonNullable: z.string().min(1).optional(),
				includeArchived: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.union([
				z.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				),
				z.looseObject({
					totalItems: z.int().nullish(),
					pageSize: z.int().nullish(),
					currentPage: z.int().nullish(),
					items: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								appType: z.string().nullish(),
								metadata: z
									.looseObject({
										createdBy: z.string().nullish(),
										createdAt: z.string().nullish(),
										createdById: z.string().nullish(),
										createdByAepId: z.string().nullish(),
										modifiedBy: z.string().nullish(),
										modifiedAt: z.string().nullish(),
										modifiedById: z.string().nullish(),
										modifiedByAepId: z.string().nullish(),
									})
									.nullish(),
								settings: z
									.looseObject({
										fragmentType: z.string().nullish(),
										fragmentSubType: z.string().nullish(),
										supportedChannels: z.array(z.string()).nullish(),
									})
									.nullish(),
								thumbnail: z
									.looseObject({ url: z.string().nullish() })
									.nullish(),
								status: z.string().nullish(),
								state: z.string().nullish(),
								virtualId: z.string().nullish(),
								associatedStates: z
									.array(
										z.looseObject({
											contentId: z.string().nullish(),
											externalId: z.string().nullish(),
											state: z.string().nullish(),
										}),
									)
									.nullish(),
								appData: z
									.looseObject({
										editorType: z.string().nullish(),
										folderId: z.string().nullish(),
										workspaceId: z.string().nullish(),
									})
									.nullish(),
								externalId: z.string().nullish(),
								editorContext: z
									.looseObject({
										dynamicContent: z.record(z.string(), z.json()).nullish(),
									})
									.nullish(),
								scriptEngine: z.string().nullish(),
								themeId: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			]),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/fragment/filter`,
			query: a.query,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.updateEmailStatus': operation(
		'Update Email Status',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				contentId: z.string().min(1),
				action: z.enum(['approve', 'unapprove', 'discard', 'create_draft']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/state/transition`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.updateEmailTemplateStatus': operation(
		'Update Email Template Status',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				contentId: z.string().min(1),
				action: z.enum(['approve', 'unapprove', 'discard', 'create_draft']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/state/transition`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.updateFragmentStatus': operation(
		'Update Fragment Status',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				contentId: z.string().min(1),
				action: z.enum(['approve', 'unapprove', 'discard', 'create_draft']),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/state/transition`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.getEmailUsedBy': operation(
		'Get Email Used By',
		'read',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					channel: z.string().nullish(),
					contentType: z.string().nullish(),
					externalId: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.getEmailTemplateUsedBy': operation(
		'Get Email Template Used By',
		'read',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					channel: z.string().nullish(),
					contentType: z.string().nullish(),
					externalId: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.getFragmentUsedBy': operation(
		'Get Fragment Used By',
		'read',
		z.strictObject({
			body: z.looseObject({
				assetId: z.string().min(1),
				pageIndex: z.int().optional(),
				pageSize: z.int().optional(),
				type: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					channel: z.string().nullish(),
					contentType: z.string().nullish(),
					externalId: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.getEmailById': operation(
		'Get Email by Id',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/email/${encodeURIComponent(String(a['id']))}`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.getEmailTemplateById': operation(
		'Get Email Template by Id',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/emailtemplate/${encodeURIComponent(String(a['id']))}`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.getFragmentById': operation(
		'Get Fragment by Id',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'GET',
			path: `/rest/asset/v2/fragment/${encodeURIComponent(String(a['id']))}`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.deleteEmail': operation(
		'Delete Email',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/${encodeURIComponent(String(a['id']))}/delete`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.deleteEmailTemplate': operation(
		'Delete Email Template',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/${encodeURIComponent(String(a['id']))}/delete`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.deleteFragment': operation(
		'Delete Fragment',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/${encodeURIComponent(String(a['id']))}/delete`,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.updateEmail': operation(
		'Update Email',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				headers: z
					.looseObject({
						ccEmails: z.array(z.string()).min(1).optional(),
						fromEmail: z.string().optional(),
						fromName: z.string().optional(),
						preheader: z.string().optional(),
						replyEmail: z.string().optional(),
						subject: z.string().optional(),
					})
					.optional(),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				settings: z
					.looseObject({
						brandedDomain: z.string().optional(),
						dedicatedIp: z.string().optional(),
						enableUrlTracking: z.boolean().optional(),
						isOperational: z.boolean().optional(),
						isTextOnly: z.boolean().optional(),
						isWebPageView: z.boolean().optional(),
					})
					.optional(),
				templateId: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/${encodeURIComponent(String(a['id']))}/update`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.updateEmailTemplate': operation(
		'Update Email Template',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/${encodeURIComponent(String(a['id']))}/update`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.updateFragment': operation(
		'Update Fragment',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				data: z
					.looseObject({
						html: z.looseObject({ body: z.string().optional() }).optional(),
						text: z
							.looseObject({
								body: z.string().optional(),
								syncFromHtml: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				editorContext: z
					.looseObject({
						dynamicContent: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				settings: z
					.looseObject({
						fragmentType: z.string().optional(),
						fragmentSubType: z.string().optional(),
						supportedChannels: z.array(z.string()).min(1).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/${encodeURIComponent(String(a['id']))}/update`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.bulkGetEmails': operation(
		'Bulk Get Emails',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					headers: z
						.looseObject({
							ccEmails: z.array(z.string()).nullish(),
							fromEmail: z.string().nullish(),
							fromName: z.string().nullish(),
							preheader: z.string().nullish(),
							replyEmail: z.string().nullish(),
							subject: z.string().nullish(),
						})
						.nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							isOperational: z.boolean().nullish(),
							isWebPageView: z.boolean().nullish(),
							isTextOnly: z.boolean().nullish(),
							disableOpenTracking: z.boolean().nullish(),
							enableUrlTracking: z.boolean().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							workspaceId: z.string().nullish(),
							folderId: z.string().nullish(),
							programId: z.string().nullish(),
							programName: z.string().nullish(),
							programType: z.string().nullish(),
						})
						.nullish(),
					templateId: z.string().nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/bulk/get`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.bulkGetEmailTemplates': operation(
		'Bulk Get Email Templates',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					version: z.int().nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					scriptEngine: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/bulk/get`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.bulkGetFragments': operation(
		'Bulk Get Fragments',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					appType: z.string().nullish(),
					metadata: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							createdById: z.string().nullish(),
							createdByAepId: z.string().nullish(),
							modifiedBy: z.string().nullish(),
							modifiedAt: z.string().nullish(),
							modifiedById: z.string().nullish(),
							modifiedByAepId: z.string().nullish(),
						})
						.nullish(),
					settings: z
						.looseObject({
							fragmentType: z.string().nullish(),
							fragmentSubType: z.string().nullish(),
							supportedChannels: z.array(z.string()).nullish(),
						})
						.nullish(),
					thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					state: z.string().nullish(),
					virtualId: z.string().nullish(),
					associatedStates: z
						.array(
							z.looseObject({
								contentId: z.string().nullish(),
								externalId: z.string().nullish(),
								state: z.string().nullish(),
							}),
						)
						.nullish(),
					appData: z
						.looseObject({
							editorType: z.string().nullish(),
							folderId: z.string().nullish(),
							workspaceId: z.string().nullish(),
						})
						.nullish(),
					externalId: z.string().nullish(),
					editorContext: z
						.looseObject({
							dynamicContent: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					scriptEngine: z.string().nullish(),
					themeId: z.string().nullish(),
					data: z
						.looseObject({
							html: z.looseObject({ body: z.string().nullish() }).nullish(),
							text: z
								.looseObject({
									body: z.string().nullish(),
									syncFromHtml: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/bulk/get`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.bulkDeleteEmails': operation(
		'Bulk Delete Emails',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				assetIds: z.array(z.string()).min(1),
				ignoreUsedBy: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/bulk/delete`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.bulkDeleteEmailTemplates': operation(
		'Bulk Delete Email Templates',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				assetIds: z.array(z.string()).min(1),
				ignoreUsedBy: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/bulk/delete`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.bulkDeleteFragments': operation(
		'Bulk Delete Fragments',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				assetIds: z.array(z.string()).min(1),
				ignoreUsedBy: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/bulk/delete`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailsNew.bulkGetEmailsUsedBy': operation(
		'Bulk Get Emails Used By',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					count: z.int().nullish(),
					used: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/email/bulk/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'emailTemplatesNew.bulkGetEmailTemplatesUsedBy': operation(
		'Bulk Get Email Templates Used By',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					count: z.int().nullish(),
					used: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/emailtemplate/bulk/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'fragmentsNew.bulkGetFragmentsUsedBy': operation(
		'Bulk Get Fragments Used By',
		'read',
		z.strictObject({
			body: z.looseObject({ assetIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			success: z.literal(true),
			requestId: z.string().nullish(),
			moreResult: z.boolean().nullish(),
			nextPageToken: z.string().nullish(),
			result: z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					count: z.int().nullish(),
					used: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			method: 'POST',
			path: `/rest/asset/v2/fragment/bulk/usedby`,
			body: a.body,
			headers: { 'x-app-type': 'marketo' },
		}),
	),
	'userManagement.getUsers': operation(
		'Get Users',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					pageOffset: z.int().optional(),
					pageSize: z.int().optional(),
					includeRoleWorkspace: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				apiOnly: z.boolean().nullish(),
				emailAddress: z.string().nullish(),
				firstName: z.string().nullish(),
				id: z.int().nullish(),
				lastName: z.string().nullish(),
				userid: z.string().nullish(),
				userRoleWorkspaces: z
					.array(
						z.looseObject({
							accessRoleId: z.int().nullish(),
							accessRoleName: z.string().nullish(),
							workspaceId: z.int().nullish(),
							workspaceName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/allusers.json`,
			query: a.query,
		}),
	),
	'userManagement.inviteUser': operation(
		'Invite User',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				apiOnly: z.boolean().optional(),
				emailAddress: z.string().min(1),
				expiresAt: z.string().min(1).optional(),
				firstName: z.string().min(1),
				lastName: z.string().min(1),
				userid: z.string().min(1).optional(),
				reason: z.string().min(1).optional(),
				userRoleWorkspaces: z
					.array(z.looseObject({ accessRoleId: z.int(), workspaceId: z.int() }))
					.min(1),
			}),
		}),
		z.string(),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/invite.json`,
			body: a.body,
		}),
	),
	'userManagement.getRoles': operation(
		'Get Roles',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
				id: z.int().nullish(),
				isHidden: z.boolean().nullish(),
				isOnlyAllZones: z.boolean().nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/roles.json`,
		}),
	),
	'userManagement.getWorkspaces': operation(
		'Get Workspaces',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				currencyInfo: z.string().nullish(),
				description: z.string().nullish(),
				globalViz: z.int().nullish(),
				id: z.int().nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/workspaces.json`,
		}),
	),
	'userManagement.deleteUser': operation(
		'Delete User',
		'destructive',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(200) }),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/delete.json`,
			empty: 200,
		}),
	),
	'userManagement.deleteInvitedUser': operation(
		'Delete Invited User',
		'destructive',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(200) }),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/invite/delete.json`,
			empty: 200,
		}),
	),
	'userManagement.updateUserAttributes': operation(
		'Update User Attributes',
		'write',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				apiOnly: z.boolean().optional(),
				emailAddress: z.string().min(1).optional(),
				expiresAt: z.string().min(1).optional(),
				firstName: z.string().min(1).optional(),
				lastName: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				apiOnly: z.boolean().nullish(),
				emailAddress: z.string().nullish(),
				expiresAt: z.string().nullish(),
				lastLoginAt: z.string().nullish(),
				failedDeviceCode: z.int().nullish(),
				failedLogins: z.int().nullish(),
				firstName: z.string().nullish(),
				id: z.int().nullish(),
				isLocked: z.boolean().nullish(),
				lastName: z.string().nullish(),
				lockedReason: z.string().nullish(),
				optedIn: z.boolean().nullish(),
				userRoleWorkspaces: z
					.array(
						z.looseObject({
							accessRoleId: z.int().nullish(),
							accessRoleName: z.string().nullish(),
							workspaceId: z.int().nullish(),
							workspaceName: z.string().nullish(),
						}),
					)
					.nullish(),
				userid: z.string().nullish(),
			})
			.refine((v) => v.id != null || v.userid != null),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/update.json`,
			body: a.body,
		}),
	),
	'userManagement.getRolesAndWorkspacesById': operation(
		'Get Roles and Workspaces by Id',
		'read',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				accessRoleId: z.int().nullish(),
				accessRoleName: z.string().nullish(),
				workspaceId: z.int().nullish(),
				workspaceName: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/roles.json`,
		}),
	),
	'userManagement.addRoles': operation(
		'Add Roles',
		'destructive',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(z.looseObject({ accessRoleId: z.int(), workspaceId: z.int() }))
					.min(1),
			}),
		}),
		z.array(
			z.looseObject({
				accessRoleId: z.int().nullish(),
				accessRoleName: z.string().nullish(),
				workspaceId: z.int().nullish(),
				workspaceName: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/roles/create.json`,
			body: a.body,
		}),
	),
	'userManagement.deleteRoles': operation(
		'Delete Roles',
		'destructive',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				input: z
					.array(z.looseObject({ accessRoleId: z.int(), workspaceId: z.int() }))
					.min(1),
			}),
		}),
		z.array(
			z.looseObject({
				accessRoleId: z.int().nullish(),
				accessRoleName: z.string().nullish(),
				workspaceId: z.int().nullish(),
				workspaceName: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/roles/delete.json`,
			body: a.body,
		}),
	),
	'userManagement.getUserById': operation(
		'Get User by Id',
		'read',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				apiOnly: z.boolean().nullish(),
				emailAddress: z.string().nullish(),
				expiresAt: z.string().nullish(),
				lastLoginAt: z.string().nullish(),
				failedDeviceCode: z.int().nullish(),
				failedLogins: z.int().nullish(),
				firstName: z.string().nullish(),
				id: z.int().nullish(),
				isLocked: z.boolean().nullish(),
				lastName: z.string().nullish(),
				lockedReason: z.string().nullish(),
				optedIn: z.boolean().nullish(),
				userRoleWorkspaces: z
					.array(
						z.looseObject({
							accessRoleId: z.int().nullish(),
							accessRoleName: z.string().nullish(),
							workspaceId: z.int().nullish(),
							workspaceName: z.string().nullish(),
						}),
					)
					.nullish(),
				userid: z.string().nullish(),
			})
			.refine((v) => v.id != null || v.userid != null),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/user.json`,
		}),
	),
	'userManagement.getInvitedUserById': operation(
		'Get Invited User by Id',
		'read',
		z.strictObject({
			userid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				errors: z
					.array(
						z.looseObject({
							code: z.int().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
				id: z.int().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				emailAddress: z.string().nullish(),
				userid: z.string().nullish(),
				subscriptionId: z.string().nullish(),
				status: z.string().nullish(),
				expiresAt: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((v) => v.id != null || v.userid != null),
		(a) => ({
			method: 'GET',
			path: `/userservice/management/v1/users/${encodeURIComponent(String(a['userid']))}/invite.json`,
		}),
	),
};
export const marketoEndpoints = {
	usage: {
		getDailyUsage: operations['usage.getDailyUsage'].endpoint,
		getDailyErrors: operations['usage.getDailyErrors'].endpoint,
		getWeeklyErrors: operations['usage.getWeeklyErrors'].endpoint,
		getWeeklyUsage: operations['usage.getWeeklyUsage'].endpoint,
	},
	bulkExportActivities: {
		getExportActivityJobs:
			operations['bulkExportActivities.getExportActivityJobs'].endpoint,
		createExportActivityJob:
			operations['bulkExportActivities.createExportActivityJob'].endpoint,
		cancelExportActivityJob:
			operations['bulkExportActivities.cancelExportActivityJob'].endpoint,
		enqueueExportActivityJob:
			operations['bulkExportActivities.enqueueExportActivityJob'].endpoint,
		getExportActivityFile:
			operations['bulkExportActivities.getExportActivityFile'].endpoint,
		getExportActivityJobStatus:
			operations['bulkExportActivities.getExportActivityJobStatus'].endpoint,
	},
	bulkImportCustomObjects: {
		importCustomObjects:
			operations['bulkImportCustomObjects.importCustomObjects'].endpoint,
		getImportCustomObjectFailures:
			operations['bulkImportCustomObjects.getImportCustomObjectFailures']
				.endpoint,
		getImportCustomObjectStatus:
			operations['bulkImportCustomObjects.getImportCustomObjectStatus']
				.endpoint,
		getImportCustomObjectWarnings:
			operations['bulkImportCustomObjects.getImportCustomObjectWarnings']
				.endpoint,
	},
	bulkImportProgramMembers: {
		importProgramMembers:
			operations['bulkImportProgramMembers.importProgramMembers'].endpoint,
		getImportProgramMemberFailures:
			operations['bulkImportProgramMembers.getImportProgramMemberFailures']
				.endpoint,
		getImportProgramMemberStatus:
			operations['bulkImportProgramMembers.getImportProgramMemberStatus']
				.endpoint,
		getImportProgramMemberWarnings:
			operations['bulkImportProgramMembers.getImportProgramMemberWarnings']
				.endpoint,
	},
	bulkImportLeads: {
		importLeads: operations['bulkImportLeads.importLeads'].endpoint,
		getImportLeadStatus:
			operations['bulkImportLeads.getImportLeadStatus'].endpoint,
		getImportLeadFailures:
			operations['bulkImportLeads.getImportLeadFailures'].endpoint,
		getImportLeadWarnings:
			operations['bulkImportLeads.getImportLeadWarnings'].endpoint,
	},
	bulkExportLeads: {
		getExportLeadJobs: operations['bulkExportLeads.getExportLeadJobs'].endpoint,
		createExportLeadJob:
			operations['bulkExportLeads.createExportLeadJob'].endpoint,
		cancelExportLeadJob:
			operations['bulkExportLeads.cancelExportLeadJob'].endpoint,
		enqueueExportLeadJob:
			operations['bulkExportLeads.enqueueExportLeadJob'].endpoint,
		getExportLeadFile: operations['bulkExportLeads.getExportLeadFile'].endpoint,
		getExportLeadJobStatus:
			operations['bulkExportLeads.getExportLeadJobStatus'].endpoint,
	},
	bulkExportCustomObjects: {
		getExportCustomObjectJobs:
			operations['bulkExportCustomObjects.getExportCustomObjectJobs'].endpoint,
		createExportCustomObjectJob:
			operations['bulkExportCustomObjects.createExportCustomObjectJob']
				.endpoint,
		cancelExportCustomObjectJob:
			operations['bulkExportCustomObjects.cancelExportCustomObjectJob']
				.endpoint,
		enqueueExportCustomObjectJob:
			operations['bulkExportCustomObjects.enqueueExportCustomObjectJob']
				.endpoint,
		getExportCustomObjectFile:
			operations['bulkExportCustomObjects.getExportCustomObjectFile'].endpoint,
		getExportCustomObjectJobStatus:
			operations['bulkExportCustomObjects.getExportCustomObjectJobStatus']
				.endpoint,
	},
	bulkExportProgramMembers: {
		getExportProgramMemberJobs:
			operations['bulkExportProgramMembers.getExportProgramMemberJobs']
				.endpoint,
		createExportProgramMemberJob:
			operations['bulkExportProgramMembers.createExportProgramMemberJob']
				.endpoint,
		cancelExportProgramMemberJob:
			operations['bulkExportProgramMembers.cancelExportProgramMemberJob']
				.endpoint,
		enqueueExportProgramMemberJob:
			operations['bulkExportProgramMembers.enqueueExportProgramMemberJob']
				.endpoint,
		getExportProgramMemberFile:
			operations['bulkExportProgramMembers.getExportProgramMemberFile']
				.endpoint,
		getExportProgramMemberJobStatus:
			operations['bulkExportProgramMembers.getExportProgramMemberJobStatus']
				.endpoint,
	},
	activities: {
		getLeadActivities: operations['activities.getLeadActivities'].endpoint,
		getDeletedLeads: operations['activities.getDeletedLeads'].endpoint,
		addCustomActivities: operations['activities.addCustomActivities'].endpoint,
		createCustomActivityType:
			operations['activities.createCustomActivityType'].endpoint,
		updateCustomActivityType:
			operations['activities.updateCustomActivityType'].endpoint,
		approveCustomActivityType:
			operations['activities.approveCustomActivityType'].endpoint,
		createCustomActivityTypeAttributes:
			operations['activities.createCustomActivityTypeAttributes'].endpoint,
		deleteCustomActivityTypeAttributes:
			operations['activities.deleteCustomActivityTypeAttributes'].endpoint,
		updateCustomActivityTypeAttributes:
			operations['activities.updateCustomActivityTypeAttributes'].endpoint,
		deleteCustomActivityType:
			operations['activities.deleteCustomActivityType'].endpoint,
		describeCustomActivityType:
			operations['activities.describeCustomActivityType'].endpoint,
		discardCustomActivityTypeDraft:
			operations['activities.discardCustomActivityTypeDraft'].endpoint,
		getCustomActivityTypes:
			operations['activities.getCustomActivityTypes'].endpoint,
		getLeadChanges: operations['activities.getLeadChanges'].endpoint,
		getPagingToken: operations['activities.getPagingToken'].endpoint,
		getActivityTypes: operations['activities.getActivityTypes'].endpoint,
	},
	campaigns: {
		getCampaigns: operations['campaigns.getCampaigns'].endpoint,
		getCampaignById: operations['campaigns.getCampaignById'].endpoint,
		scheduleCampaign: operations['campaigns.scheduleCampaign'].endpoint,
		requestCampaign: operations['campaigns.requestCampaign'].endpoint,
	},
	companies: {
		getCompanies: operations['companies.getCompanies'].endpoint,
		syncCompanies: operations['companies.syncCompanies'].endpoint,
		deleteCompanies: operations['companies.deleteCompanies'].endpoint,
		describeCompanies: operations['companies.describeCompanies'].endpoint,
		getCompanyFieldByName:
			operations['companies.getCompanyFieldByName'].endpoint,
		getCompanyFields: operations['companies.getCompanyFields'].endpoint,
	},
	customObjects: {
		listCustomObjects: operations['customObjects.listCustomObjects'].endpoint,
		getCustomObjects: operations['customObjects.getCustomObjects'].endpoint,
		syncCustomObjects: operations['customObjects.syncCustomObjects'].endpoint,
		deleteCustomObjects:
			operations['customObjects.deleteCustomObjects'].endpoint,
		describeCustomObjects:
			operations['customObjects.describeCustomObjects'].endpoint,
		listCustomObjectTypes:
			operations['customObjects.listCustomObjectTypes'].endpoint,
		syncCustomObjectType:
			operations['customObjects.syncCustomObjectType'].endpoint,
		approveCustomObjectType:
			operations['customObjects.approveCustomObjectType'].endpoint,
		discardCustomObjectTypeDraft:
			operations['customObjects.discardCustomObjectTypeDraft'].endpoint,
		deleteCustomObjectType:
			operations['customObjects.deleteCustomObjectType'].endpoint,
		describeCustomObjectType:
			operations['customObjects.describeCustomObjectType'].endpoint,
		addCustomObjectTypeFields:
			operations['customObjects.addCustomObjectTypeFields'].endpoint,
		deleteCustomObjectTypeFields:
			operations['customObjects.deleteCustomObjectTypeFields'].endpoint,
		updateCustomObjectTypeField:
			operations['customObjects.updateCustomObjectTypeField'].endpoint,
		getCustomObjectTypeFieldDataTypes:
			operations['customObjects.getCustomObjectTypeFieldDataTypes'].endpoint,
		getCustomObjectLinkableObjects:
			operations['customObjects.getCustomObjectLinkableObjects'].endpoint,
		getCustomObjectDependentAssets:
			operations['customObjects.getCustomObjectDependentAssets'].endpoint,
	},
	leads: {
		getLeadById: operations['leads.getLeadById'].endpoint,
		getLeadsByFilterType: operations['leads.getLeadsByFilterType'].endpoint,
		syncLeads: operations['leads.syncLeads'].endpoint,
		deleteLeads: operations['leads.deleteLeads'].endpoint,
		describeLead: operations['leads.describeLead'].endpoint,
		describeLead2: operations['leads.describeLead2'].endpoint,
		getLeadFieldByName: operations['leads.getLeadFieldByName'].endpoint,
		updateLeadField: operations['leads.updateLeadField'].endpoint,
		getLeadFields: operations['leads.getLeadFields'].endpoint,
		createLeadFields: operations['leads.createLeadFields'].endpoint,
		describeProgramMember: operations['leads.describeProgramMember'].endpoint,
		getLeadPartitions: operations['leads.getLeadPartitions'].endpoint,
		updateLeadPartition: operations['leads.updateLeadPartition'].endpoint,
		getLeadsByProgramId: operations['leads.getLeadsByProgramId'].endpoint,
		changeLeadProgramStatus:
			operations['leads.changeLeadProgramStatus'].endpoint,
		pushLeadToMarketo: operations['leads.pushLeadToMarketo'].endpoint,
		submitForm: operations['leads.submitForm'].endpoint,
		associateLead: operations['leads.associateLead'].endpoint,
		mergeLeads: operations['leads.mergeLeads'].endpoint,
		getListsByLeadId: operations['leads.getListsByLeadId'].endpoint,
		getProgramsByLeadId: operations['leads.getProgramsByLeadId'].endpoint,
		getSmartCampaignsByLeadId:
			operations['leads.getSmartCampaignsByLeadId'].endpoint,
	},
	programMembers: {
		getProgramMemberFieldByName:
			operations['programMembers.getProgramMemberFieldByName'].endpoint,
		updateProgramMemberField:
			operations['programMembers.updateProgramMemberField'].endpoint,
		getProgramMemberFields:
			operations['programMembers.getProgramMemberFields'].endpoint,
		createProgramMemberFields:
			operations['programMembers.createProgramMemberFields'].endpoint,
		syncProgramMemberStatus:
			operations['programMembers.syncProgramMemberStatus'].endpoint,
		getProgramMembers: operations['programMembers.getProgramMembers'].endpoint,
		syncProgramMemberData:
			operations['programMembers.syncProgramMemberData'].endpoint,
		deleteProgramMembers:
			operations['programMembers.deleteProgramMembers'].endpoint,
		describeProgramMember:
			operations['programMembers.describeProgramMember'].endpoint,
	},
	opportunities: {
		getOpportunityFieldByName:
			operations['opportunities.getOpportunityFieldByName'].endpoint,
		getOpportunityFields:
			operations['opportunities.getOpportunityFields'].endpoint,
		getOpportunities: operations['opportunities.getOpportunities'].endpoint,
		syncOpportunities: operations['opportunities.syncOpportunities'].endpoint,
		deleteOpportunities:
			operations['opportunities.deleteOpportunities'].endpoint,
		describeOpportunity:
			operations['opportunities.describeOpportunity'].endpoint,
		getOpportunityRoles:
			operations['opportunities.getOpportunityRoles'].endpoint,
		syncOpportunityRoles:
			operations['opportunities.syncOpportunityRoles'].endpoint,
		deleteOpportunityRoles:
			operations['opportunities.deleteOpportunityRoles'].endpoint,
		describeOpportunityRole:
			operations['opportunities.describeOpportunityRole'].endpoint,
	},
	namedAccounts: {
		getNamedAccountFieldByName:
			operations['namedAccounts.getNamedAccountFieldByName'].endpoint,
		getNamedAccountFields:
			operations['namedAccounts.getNamedAccountFields'].endpoint,
		getNamedAccounts: operations['namedAccounts.getNamedAccounts'].endpoint,
		syncNamedAccounts: operations['namedAccounts.syncNamedAccounts'].endpoint,
		deleteNamedAccounts:
			operations['namedAccounts.deleteNamedAccounts'].endpoint,
		describeNamedAccounts:
			operations['namedAccounts.describeNamedAccounts'].endpoint,
	},
	staticLists: {
		getLeadsByListId: operations['staticLists.getLeadsByListId'].endpoint,
		getLists: operations['staticLists.getLists'].endpoint,
		getListById: operations['staticLists.getListById'].endpoint,
		getLeadsByListIdGet: operations['staticLists.getLeadsByListIdGet'].endpoint,
		addToList: operations['staticLists.addToList'].endpoint,
		removeFromList: operations['staticLists.removeFromList'].endpoint,
		memberOfList: operations['staticLists.memberOfList'].endpoint,
		getStaticListById: operations['staticLists.getStaticListById'].endpoint,
		updateStaticListMetadata:
			operations['staticLists.updateStaticListMetadata'].endpoint,
		getStaticLists: operations['staticLists.getStaticLists'].endpoint,
		createStaticList: operations['staticLists.createStaticList'].endpoint,
		getStaticListByName: operations['staticLists.getStaticListByName'].endpoint,
		deleteStaticList: operations['staticLists.deleteStaticList'].endpoint,
	},
	namedAccountLists: {
		getNamedAccountListMembers:
			operations['namedAccountLists.getNamedAccountListMembers'].endpoint,
		addNamedAccountListMembers:
			operations['namedAccountLists.addNamedAccountListMembers'].endpoint,
		removeNamedAccountListMembers:
			operations['namedAccountLists.removeNamedAccountListMembers'].endpoint,
		getNamedAccountLists:
			operations['namedAccountLists.getNamedAccountLists'].endpoint,
		syncNamedAccountLists:
			operations['namedAccountLists.syncNamedAccountLists'].endpoint,
		deleteNamedAccountLists:
			operations['namedAccountLists.deleteNamedAccountLists'].endpoint,
	},
	salesPersons: {
		getSalesPersons: operations['salesPersons.getSalesPersons'].endpoint,
		syncSalesPersons: operations['salesPersons.syncSalesPersons'].endpoint,
		deleteSalesPersons: operations['salesPersons.deleteSalesPersons'].endpoint,
		describeSalesPersons:
			operations['salesPersons.describeSalesPersons'].endpoint,
	},
	channels: {
		getChannelByName: operations['channels.getChannelByName'].endpoint,
		getChannels: operations['channels.getChannels'].endpoint,
	},
	emails: {
		getEmailByName: operations['emails.getEmailByName'].endpoint,
		getEmailById: operations['emails.getEmailById'].endpoint,
		updateEmailMetadata: operations['emails.updateEmailMetadata'].endpoint,
		approveEmailDraft: operations['emails.approveEmailDraft'].endpoint,
		cloneEmail: operations['emails.cloneEmail'].endpoint,
		getEmailContent: operations['emails.getEmailContent'].endpoint,
		updateEmailContent: operations['emails.updateEmailContent'].endpoint,
		rearrangeEmailModules: operations['emails.rearrangeEmailModules'].endpoint,
		updateEmailContentSection:
			operations['emails.updateEmailContentSection'].endpoint,
		addEmailModule: operations['emails.addEmailModule'].endpoint,
		deleteModule: operations['emails.deleteModule'].endpoint,
		duplicateEmailModule: operations['emails.duplicateEmailModule'].endpoint,
		renameEmailModule: operations['emails.renameEmailModule'].endpoint,
		deleteEmail: operations['emails.deleteEmail'].endpoint,
		discardEmailDraft: operations['emails.discardEmailDraft'].endpoint,
		getEmailDynamicContent:
			operations['emails.getEmailDynamicContent'].endpoint,
		updateEmailDynamicContentSection:
			operations['emails.updateEmailDynamicContentSection'].endpoint,
		sendSampleEmail: operations['emails.sendSampleEmail'].endpoint,
		unapproveEmail: operations['emails.unapproveEmail'].endpoint,
		updateEmailVariable: operations['emails.updateEmailVariable'].endpoint,
		getEmailVariables: operations['emails.getEmailVariables'].endpoint,
		getEmailCCFields: operations['emails.getEmailCCFields'].endpoint,
		getEmails: operations['emails.getEmails'].endpoint,
		createEmail: operations['emails.createEmail'].endpoint,
		getEmailFullContent: operations['emails.getEmailFullContent'].endpoint,
		updateEmailFullContent:
			operations['emails.updateEmailFullContent'].endpoint,
	},
	emailTemplates: {
		getEmailTemplateByName:
			operations['emailTemplates.getEmailTemplateByName'].endpoint,
		getEmailTemplateById:
			operations['emailTemplates.getEmailTemplateById'].endpoint,
		updateEmailTemplateMetadata:
			operations['emailTemplates.updateEmailTemplateMetadata'].endpoint,
		approveEmailTemplateDraft:
			operations['emailTemplates.approveEmailTemplateDraft'].endpoint,
		cloneEmailTemplate:
			operations['emailTemplates.cloneEmailTemplate'].endpoint,
		getEmailTemplateContentById:
			operations['emailTemplates.getEmailTemplateContentById'].endpoint,
		updateEmailTemplateContent:
			operations['emailTemplates.updateEmailTemplateContent'].endpoint,
		deleteEmailTemplate:
			operations['emailTemplates.deleteEmailTemplate'].endpoint,
		discardEmailTemplateDraft:
			operations['emailTemplates.discardEmailTemplateDraft'].endpoint,
		unapproveEmailTemplateDraft:
			operations['emailTemplates.unapproveEmailTemplateDraft'].endpoint,
		getEmailTemplates: operations['emailTemplates.getEmailTemplates'].endpoint,
		createEmailTemplate:
			operations['emailTemplates.createEmailTemplate'].endpoint,
		getEmailTemplateUsedBy:
			operations['emailTemplates.getEmailTemplateUsedBy'].endpoint,
	},
	files: {
		getFileByName: operations['files.getFileByName'].endpoint,
		getFileById: operations['files.getFileById'].endpoint,
		getFiles: operations['files.getFiles'].endpoint,
		createFile: operations['files.createFile'].endpoint,
	},
	fileContents: {
		updateFileContent: operations['fileContents.updateFileContent'].endpoint,
	},
	folders: {
		getFolderByName: operations['folders.getFolderByName'].endpoint,
		getFolderById: operations['folders.getFolderById'].endpoint,
		updateFolderMetadata: operations['folders.updateFolderMetadata'].endpoint,
		getFolderContents: operations['folders.getFolderContents'].endpoint,
		deleteFolder: operations['folders.deleteFolder'].endpoint,
		getFolders: operations['folders.getFolders'].endpoint,
		createFolder: operations['folders.createFolder'].endpoint,
	},
	tokens: {
		getTokensByFolderId: operations['tokens.getTokensByFolderId'].endpoint,
		createToken: operations['tokens.createToken'].endpoint,
		deleteTokenByName: operations['tokens.deleteTokenByName'].endpoint,
	},
	forms: {
		getFormByName: operations['forms.getFormByName'].endpoint,
		getFormById: operations['forms.getFormById'].endpoint,
		updateFormMetadata: operations['forms.updateFormMetadata'].endpoint,
		approveFormDraft: operations['forms.approveFormDraft'].endpoint,
		cloneForm: operations['forms.cloneForm'].endpoint,
		deleteForm: operations['forms.deleteForm'].endpoint,
		discardFormDraft: operations['forms.discardFormDraft'].endpoint,
		updateSubmitButton: operations['forms.updateSubmitButton'].endpoint,
		getThankYouPageByFormId:
			operations['forms.getThankYouPageByFormId'].endpoint,
		updateThankYouPage: operations['forms.updateThankYouPage'].endpoint,
		getForms: operations['forms.getForms'].endpoint,
		createForm: operations['forms.createForm'].endpoint,
		getFormUsedBy: operations['forms.getFormUsedBy'].endpoint,
	},
	formFields: {
		getAvailableFormFields:
			operations['formFields.getAvailableFormFields'].endpoint,
		getAvailableFormProgramMemberFields:
			operations['formFields.getAvailableFormProgramMemberFields'].endpoint,
		addFormFieldVisibilityRules:
			operations['formFields.addFormFieldVisibilityRules'].endpoint,
		updateFormField: operations['formFields.updateFormField'].endpoint,
		deleteFormField: operations['formFields.deleteFormField'].endpoint,
		addFieldsetToForm: operations['formFields.addFieldsetToForm'].endpoint,
		deleteFieldFromFieldset:
			operations['formFields.deleteFieldFromFieldset'].endpoint,
		getFieldsForForm: operations['formFields.getFieldsForForm'].endpoint,
		addFieldToForm: operations['formFields.addFieldToForm'].endpoint,
		updateFieldPositions:
			operations['formFields.updateFieldPositions'].endpoint,
		addRichTextField: operations['formFields.addRichTextField'].endpoint,
	},
	landingPages: {
		getLandingPageByName:
			operations['landingPages.getLandingPageByName'].endpoint,
		getLandingPageById: operations['landingPages.getLandingPageById'].endpoint,
		updateLandingPageMetadata:
			operations['landingPages.updateLandingPageMetadata'].endpoint,
		approveLandingPageDraft:
			operations['landingPages.approveLandingPageDraft'].endpoint,
		cloneLandingPage: operations['landingPages.cloneLandingPage'].endpoint,
		deleteLandingPage: operations['landingPages.deleteLandingPage'].endpoint,
		discardLandingPageDraft:
			operations['landingPages.discardLandingPageDraft'].endpoint,
		unapproveLandingPage:
			operations['landingPages.unapproveLandingPage'].endpoint,
		updateLandingPageVariable:
			operations['landingPages.updateLandingPageVariable'].endpoint,
		getLandingPageVariables:
			operations['landingPages.getLandingPageVariables'].endpoint,
		getLandingPages: operations['landingPages.getLandingPages'].endpoint,
		createLandingPage: operations['landingPages.createLandingPage'].endpoint,
		getLandingPageFullContent:
			operations['landingPages.getLandingPageFullContent'].endpoint,
	},
	landingPageContent: {
		getLandingPageContent:
			operations['landingPageContent.getLandingPageContent'].endpoint,
		addLandingPageContentSection:
			operations['landingPageContent.addLandingPageContentSection'].endpoint,
		updateLandingPageContentSection:
			operations['landingPageContent.updateLandingPageContentSection'].endpoint,
		deleteLandingPageContentSection:
			operations['landingPageContent.deleteLandingPageContentSection'].endpoint,
		getLandingPageDynamicContent:
			operations['landingPageContent.getLandingPageDynamicContent'].endpoint,
		updateLandingPageDynamicContentSection:
			operations['landingPageContent.updateLandingPageDynamicContentSection']
				.endpoint,
	},
	landingPageTemplates: {
		getLandingPageTemplateByName:
			operations['landingPageTemplates.getLandingPageTemplateByName'].endpoint,
		getLandingPageTemplateById:
			operations['landingPageTemplates.getLandingPageTemplateById'].endpoint,
		updateLandingPageTemplateMetadata:
			operations['landingPageTemplates.updateLandingPageTemplateMetadata']
				.endpoint,
		approveLandingPageTemplateDraft:
			operations['landingPageTemplates.approveLandingPageTemplateDraft']
				.endpoint,
		cloneLandingPageTemplate:
			operations['landingPageTemplates.cloneLandingPageTemplate'].endpoint,
		getLandingPageTemplateContent:
			operations['landingPageTemplates.getLandingPageTemplateContent'].endpoint,
		updateLandingPageTemplateContent:
			operations['landingPageTemplates.updateLandingPageTemplateContent']
				.endpoint,
		deleteLandingPageTemplate:
			operations['landingPageTemplates.deleteLandingPageTemplate'].endpoint,
		discardLandingPageTemplateDraft:
			operations['landingPageTemplates.discardLandingPageTemplateDraft']
				.endpoint,
		unapproveLandingPageTemplate:
			operations['landingPageTemplates.unapproveLandingPageTemplate'].endpoint,
		getLandingPageTemplates:
			operations['landingPageTemplates.getLandingPageTemplates'].endpoint,
		createLandingPageTemplate:
			operations['landingPageTemplates.createLandingPageTemplate'].endpoint,
	},
	landingPageRedirectRules: {
		getLandingPageRedirectRules:
			operations['landingPageRedirectRules.getLandingPageRedirectRules']
				.endpoint,
		createLandingPageRedirectRule:
			operations['landingPageRedirectRules.createLandingPageRedirectRule']
				.endpoint,
		getLandingPageRedirectRuleById:
			operations['landingPageRedirectRules.getLandingPageRedirectRuleById']
				.endpoint,
		updateLandingPageRedirectRule:
			operations['landingPageRedirectRules.updateLandingPageRedirectRule']
				.endpoint,
		deleteLandingPageRedirectRule:
			operations['landingPageRedirectRules.deleteLandingPageRedirectRule']
				.endpoint,
		getLandingPageDomains:
			operations['landingPageRedirectRules.getLandingPageDomains'].endpoint,
	},
	programs: {
		getProgramByName: operations['programs.getProgramByName'].endpoint,
		getProgramsByTag: operations['programs.getProgramsByTag'].endpoint,
		getProgramById: operations['programs.getProgramById'].endpoint,
		updateProgramMetadata:
			operations['programs.updateProgramMetadata'].endpoint,
		getSmartListByProgramId:
			operations['programs.getSmartListByProgramId'].endpoint,
		approveProgram: operations['programs.approveProgram'].endpoint,
		cloneProgram: operations['programs.cloneProgram'].endpoint,
		deleteProgram: operations['programs.deleteProgram'].endpoint,
		unapproveProgram: operations['programs.unapproveProgram'].endpoint,
		getPrograms: operations['programs.getPrograms'].endpoint,
		createProgram: operations['programs.createProgram'].endpoint,
	},
	segments: {
		getSegmentations: operations['segments.getSegmentations'].endpoint,
		getSegmentsForSegmentation:
			operations['segments.getSegmentsForSegmentation'].endpoint,
	},
	smartCampaigns: {
		getSmartCampaignById:
			operations['smartCampaigns.getSmartCampaignById'].endpoint,
		updateSmartCampaign:
			operations['smartCampaigns.updateSmartCampaign'].endpoint,
		getSmartCampaignByName:
			operations['smartCampaigns.getSmartCampaignByName'].endpoint,
		getSmartCampaignUsedBy:
			operations['smartCampaigns.getSmartCampaignUsedBy'].endpoint,
		getSmartCampaignRules:
			operations['smartCampaigns.getSmartCampaignRules'].endpoint,
		getSmartCampaignFlowSteps:
			operations['smartCampaigns.getSmartCampaignFlowSteps'].endpoint,
		getSmartCampaignFlowStepTypes:
			operations['smartCampaigns.getSmartCampaignFlowStepTypes'].endpoint,
		getAutoSuggestForSmartCampaign:
			operations['smartCampaigns.getAutoSuggestForSmartCampaign'].endpoint,
		addFlowStep: operations['smartCampaigns.addFlowStep'].endpoint,
		addStepChoice: operations['smartCampaigns.addStepChoice'].endpoint,
		updateFlowStepChoice:
			operations['smartCampaigns.updateFlowStepChoice'].endpoint,
		removeFlowStep: operations['smartCampaigns.removeFlowStep'].endpoint,
		removeFlowStepChoice:
			operations['smartCampaigns.removeFlowStepChoice'].endpoint,
		reorderFlowStepChoice:
			operations['smartCampaigns.reorderFlowStepChoice'].endpoint,
		getSmartListBySmartCampaignId:
			operations['smartCampaigns.getSmartListBySmartCampaignId'].endpoint,
		getSmartCampaigns: operations['smartCampaigns.getSmartCampaigns'].endpoint,
		createSmartCampaign:
			operations['smartCampaigns.createSmartCampaign'].endpoint,
		activateSmartCampaign:
			operations['smartCampaigns.activateSmartCampaign'].endpoint,
		deactivateSmartCampaign:
			operations['smartCampaigns.deactivateSmartCampaign'].endpoint,
		cloneSmartCampaign:
			operations['smartCampaigns.cloneSmartCampaign'].endpoint,
		deleteSmartCampaign:
			operations['smartCampaigns.deleteSmartCampaign'].endpoint,
	},
	snippets: {
		getSnippetById: operations['snippets.getSnippetById'].endpoint,
		updateSnippetMetadata:
			operations['snippets.updateSnippetMetadata'].endpoint,
		approveSnippetDraft: operations['snippets.approveSnippetDraft'].endpoint,
		cloneSnippet: operations['snippets.cloneSnippet'].endpoint,
		getSnippetContent: operations['snippets.getSnippetContent'].endpoint,
		updateSnippetContent: operations['snippets.updateSnippetContent'].endpoint,
		deleteSnippet: operations['snippets.deleteSnippet'].endpoint,
		discardSnippetDraft: operations['snippets.discardSnippetDraft'].endpoint,
		getDynamicContent: operations['snippets.getDynamicContent'].endpoint,
		updateSnippetDynamicContent:
			operations['snippets.updateSnippetDynamicContent'].endpoint,
		unapproveSnippet: operations['snippets.unapproveSnippet'].endpoint,
		getSnippets: operations['snippets.getSnippets'].endpoint,
		createSnippet: operations['snippets.createSnippet'].endpoint,
	},
	tags: {
		getTagByName: operations['tags.getTagByName'].endpoint,
		getTagTypes: operations['tags.getTagTypes'].endpoint,
	},
	smartLists: {
		getSmartListById: operations['smartLists.getSmartListById'].endpoint,
		getSmartListByName: operations['smartLists.getSmartListByName'].endpoint,
		deleteSmartList: operations['smartLists.deleteSmartList'].endpoint,
		getSmartLists: operations['smartLists.getSmartLists'].endpoint,
		createSmartList: operations['smartLists.createSmartList'].endpoint,
		getSmartListRules: operations['smartLists.getSmartListRules'].endpoint,
		getAutoSuggestForSmartList:
			operations['smartLists.getAutoSuggestForSmartList'].endpoint,
		addRule: operations['smartLists.addRule'].endpoint,
		updateRule: operations['smartLists.updateRule'].endpoint,
		updateFilterLogic: operations['smartLists.updateFilterLogic'].endpoint,
		deleteRule: operations['smartLists.deleteRule'].endpoint,
		removeRuleConstraint:
			operations['smartLists.removeRuleConstraint'].endpoint,
		reorderRules: operations['smartLists.reorderRules'].endpoint,
		deleteAllRules: operations['smartLists.deleteAllRules'].endpoint,
		cloneSmartList: operations['smartLists.cloneSmartList'].endpoint,
	},
	emailsNew: {
		createEmail: operations['emailsNew.createEmail'].endpoint,
		cloneEmail: operations['emailsNew.cloneEmail'].endpoint,
		listEmails: operations['emailsNew.listEmails'].endpoint,
		updateEmailStatus: operations['emailsNew.updateEmailStatus'].endpoint,
		getEmailUsedBy: operations['emailsNew.getEmailUsedBy'].endpoint,
		getEmailById: operations['emailsNew.getEmailById'].endpoint,
		deleteEmail: operations['emailsNew.deleteEmail'].endpoint,
		updateEmail: operations['emailsNew.updateEmail'].endpoint,
		bulkGetEmails: operations['emailsNew.bulkGetEmails'].endpoint,
		bulkDeleteEmails: operations['emailsNew.bulkDeleteEmails'].endpoint,
		bulkGetEmailsUsedBy: operations['emailsNew.bulkGetEmailsUsedBy'].endpoint,
	},
	emailTemplatesNew: {
		createEmailTemplate:
			operations['emailTemplatesNew.createEmailTemplate'].endpoint,
		cloneEmailTemplate:
			operations['emailTemplatesNew.cloneEmailTemplate'].endpoint,
		listEmailTemplates:
			operations['emailTemplatesNew.listEmailTemplates'].endpoint,
		updateEmailTemplateStatus:
			operations['emailTemplatesNew.updateEmailTemplateStatus'].endpoint,
		getEmailTemplateUsedBy:
			operations['emailTemplatesNew.getEmailTemplateUsedBy'].endpoint,
		getEmailTemplateById:
			operations['emailTemplatesNew.getEmailTemplateById'].endpoint,
		deleteEmailTemplate:
			operations['emailTemplatesNew.deleteEmailTemplate'].endpoint,
		updateEmailTemplate:
			operations['emailTemplatesNew.updateEmailTemplate'].endpoint,
		bulkGetEmailTemplates:
			operations['emailTemplatesNew.bulkGetEmailTemplates'].endpoint,
		bulkDeleteEmailTemplates:
			operations['emailTemplatesNew.bulkDeleteEmailTemplates'].endpoint,
		bulkGetEmailTemplatesUsedBy:
			operations['emailTemplatesNew.bulkGetEmailTemplatesUsedBy'].endpoint,
	},
	fragmentsNew: {
		createFragment: operations['fragmentsNew.createFragment'].endpoint,
		cloneFragment: operations['fragmentsNew.cloneFragment'].endpoint,
		listFragments: operations['fragmentsNew.listFragments'].endpoint,
		updateFragmentStatus:
			operations['fragmentsNew.updateFragmentStatus'].endpoint,
		getFragmentUsedBy: operations['fragmentsNew.getFragmentUsedBy'].endpoint,
		getFragmentById: operations['fragmentsNew.getFragmentById'].endpoint,
		deleteFragment: operations['fragmentsNew.deleteFragment'].endpoint,
		updateFragment: operations['fragmentsNew.updateFragment'].endpoint,
		bulkGetFragments: operations['fragmentsNew.bulkGetFragments'].endpoint,
		bulkDeleteFragments:
			operations['fragmentsNew.bulkDeleteFragments'].endpoint,
		bulkGetFragmentsUsedBy:
			operations['fragmentsNew.bulkGetFragmentsUsedBy'].endpoint,
	},
	userManagement: {
		getUsers: operations['userManagement.getUsers'].endpoint,
		inviteUser: operations['userManagement.inviteUser'].endpoint,
		getRoles: operations['userManagement.getRoles'].endpoint,
		getWorkspaces: operations['userManagement.getWorkspaces'].endpoint,
		deleteUser: operations['userManagement.deleteUser'].endpoint,
		deleteInvitedUser: operations['userManagement.deleteInvitedUser'].endpoint,
		updateUserAttributes:
			operations['userManagement.updateUserAttributes'].endpoint,
		getRolesAndWorkspacesById:
			operations['userManagement.getRolesAndWorkspacesById'].endpoint,
		addRoles: operations['userManagement.addRoles'].endpoint,
		deleteRoles: operations['userManagement.deleteRoles'].endpoint,
		getUserById: operations['userManagement.getUserById'].endpoint,
		getInvitedUserById:
			operations['userManagement.getInvitedUserById'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const marketoEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const marketoEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const marketoEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const marketoEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
