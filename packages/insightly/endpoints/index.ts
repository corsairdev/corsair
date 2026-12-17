import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { InsightlyContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		InsightlyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Insightly input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Insightly response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const operations = {
	'users.getUserMe': operation(
		'Gets the User object for the calling user.',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				USER_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				TIMEZONE_ID: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				EMAIL_DROPBOX_IDENTIFIER: z.string().nullish(),
				EMAIL_DROPBOX_ADDRESS: z.string().nullish(),
				ADMINISTRATOR: z.boolean().nullish(),
				ACCOUNT_OWNER: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				USER_CURRENCY: z.string().nullish(),
				CONTACT_DISPLAY: z.string().nullish(),
				CONTACT_ORDER: z.string().nullish(),
				TASK_WEEK_START: z.int().nullish(),
				INSTANCE_ID: z.int().nullish(),
				PROFILE_ID: z.int().nullish(),
				ROLE_ID: z.int().nullish(),
			})
			.refine((a) =>
				[
					'USER_ID',
					'CONTACT_ID',
					'FIRST_NAME',
					'LAST_NAME',
					'TIMEZONE_ID',
					'EMAIL_ADDRESS',
					'EMAIL_DROPBOX_IDENTIFIER',
					'EMAIL_DROPBOX_ADDRESS',
					'ADMINISTRATOR',
					'ACCOUNT_OWNER',
					'ACTIVE',
					'DATE_CREATED_UTC',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({ method: 'GET', path: `/v3.1/Users/Me` }),
	),
	'customObjectsRecords.getEntities': operation(
		'Gets a list of records',
		'read',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}`,
			query: a.query,
		}),
	),
	'customObjectsRecords.updateEntity': operation(
		'Updates a record',
		'write',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			body: z.looseObject({
				RECORD_NAME: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				VISIBLE_TO: z.string().min(1).optional(),
				VISIBLE_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['RECORD_NAME'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}`,
			body: a.body,
		}),
	),
	'customObjectsRecords.addEntity': operation(
		'Adds a record',
		'write',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			body: z.looseObject({
				RECORD_NAME: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				VISIBLE_TO: z.string().min(1).optional(),
				VISIBLE_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['RECORD_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}`,
			body: a.body,
		}),
	),
	'customObjectsRecords.getEntity': operation(
		'Gets a record',
		'read',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
		}),
		z
			.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['RECORD_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'customObjectsRecords.deleteEntity': operation(
		'Deletes a Record',
		'destructive',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'customObjectsRecords.getFileAttachments': operation(
		"Gets a Record's File Attachments",
		'read',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'customObjectsRecords.addFileAttachment': operation(
		'Adds a File Attachment to a Record',
		'write',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['RECORD_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'customObjectsRecords.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'customObjectsRecords.getTranslation': operation(
		"Gets a record's translation in a specific language",
		'read',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			id: z.int(),
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
		}),
	),
	'customObjectsRecords.updateTranslation': operation(
		"Updates a record's translation in a specific language",
		'write',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				RECORD_NAME: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				VISIBLE_TO: z.string().min(1).optional(),
				VISIBLE_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
			body: a.body,
		}),
	),
	'customObjectsRecords.addTranslation': operation(
		'Adds a Translation for a record in a specific language',
		'write',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				RECORD_NAME: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				VISIBLE_TO: z.string().min(1).optional(),
				VISIBLE_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
			body: a.body,
		}),
	),
	'customObjectsRecords.getEntitiesBySearch': operation(
		'Gets a filtered list of records',
		'read',
		z.strictObject({
			objectName: z.string().regex(/^[A-Za-z0-9_]+__c$/i),
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				RECORD_ID: z.int().nullish(),
				RECORD_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				VISIBLE_TO: z.string().nullish(),
				VISIBLE_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/${encodeURIComponent(String(a['objectName']))}/Search`,
			query: a.query,
		}),
	),
	'activitySets.getActivitySets': operation(
		'Gets a list of Activity Sets',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				FOR_CONTACTS: z.boolean().nullish(),
				FOR_ORGANISATIONS: z.boolean().nullish(),
				FOR_OPPORTUNITIES: z.boolean().nullish(),
				FOR_PROJECTS: z.boolean().nullish(),
				FOR_LEADS: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVITIES: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							ACTIVITYSET_ID: z.int().nullish(),
							ACTIVITY_NAME: z.string().nullish(),
							ACTIVITY_DETAILS: z.string().nullish(),
							ACTIVITY_TYPE: z.string().nullish(),
							CATEGORY_ID: z.int().nullish(),
							REMINDER: z.boolean().nullish(),
							REMINDER_DAYS_BEFORE_DUE: z.int().nullish(),
							REMINDER_TIME: z.string().nullish(),
							PUBLICLY_VISIBLE: z.boolean().nullish(),
							OWNER_VISIBLE: z.boolean().nullish(),
							OWNER_USER_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
							SKIP_SUN: z.boolean().nullish(),
							SKIP_MON: z.boolean().nullish(),
							SKIP_TUE: z.boolean().nullish(),
							SKIP_WED: z.boolean().nullish(),
							SKIP_THU: z.boolean().nullish(),
							SKIP_FRI: z.boolean().nullish(),
							SKIP_SAT: z.boolean().nullish(),
							DUE_DAYS_AFTER_START: z.int().nullish(),
							DUE_DAYS_BEFORE_END: z.int().nullish(),
							EVENT_DAYS_AFTER_START: z.int().nullish(),
							EVENT_DAYS_BEFORE_END: z.int().nullish(),
							EVENT_TIME: z.string().nullish(),
							ALL_DAY: z.boolean().nullish(),
							DURATION: z.int().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/ActivitySets`, query: a.query }),
	),
	'activitySets.getActivitySet': operation(
		'Gets a single Activity Set',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				FOR_CONTACTS: z.boolean().nullish(),
				FOR_ORGANISATIONS: z.boolean().nullish(),
				FOR_OPPORTUNITIES: z.boolean().nullish(),
				FOR_PROJECTS: z.boolean().nullish(),
				FOR_LEADS: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVITIES: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							ACTIVITYSET_ID: z.int().nullish(),
							ACTIVITY_NAME: z.string().nullish(),
							ACTIVITY_DETAILS: z.string().nullish(),
							ACTIVITY_TYPE: z.string().nullish(),
							CATEGORY_ID: z.int().nullish(),
							REMINDER: z.boolean().nullish(),
							REMINDER_DAYS_BEFORE_DUE: z.int().nullish(),
							REMINDER_TIME: z.string().nullish(),
							PUBLICLY_VISIBLE: z.boolean().nullish(),
							OWNER_VISIBLE: z.boolean().nullish(),
							OWNER_USER_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
							SKIP_SUN: z.boolean().nullish(),
							SKIP_MON: z.boolean().nullish(),
							SKIP_TUE: z.boolean().nullish(),
							SKIP_WED: z.boolean().nullish(),
							SKIP_THU: z.boolean().nullish(),
							SKIP_FRI: z.boolean().nullish(),
							SKIP_SAT: z.boolean().nullish(),
							DUE_DAYS_AFTER_START: z.int().nullish(),
							DUE_DAYS_BEFORE_END: z.int().nullish(),
							EVENT_DAYS_AFTER_START: z.int().nullish(),
							EVENT_DAYS_BEFORE_END: z.int().nullish(),
							EVENT_TIME: z.string().nullish(),
							ALL_DAY: z.boolean().nullish(),
							DURATION: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'NAME',
					'FOR_CONTACTS',
					'FOR_ORGANISATIONS',
					'FOR_OPPORTUNITIES',
					'FOR_PROJECTS',
					'FOR_LEADS',
					'OWNER_USER_ID',
					'ACTIVITIES',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/ActivitySets/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'comments.updateEntity': operation(
		'Updates a Comment',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				NOTE_ID: z.int().nullish(),
				TASK_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
			})
			.refine((a) =>
				[
					'COMMENT_ID',
					'BODY',
					'OWNER_USER_ID',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
					'NOTE_ID',
					'TASK_ID',
					'EMAIL_ID',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({ method: 'PUT', path: `/v3.1/Comments`, body: a.body }),
	),
	'comments.deleteEntity': operation(
		'Deletes a Comment',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Comments/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'comments.getFileAttachments': operation(
		"Gets a Comment's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Comments/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'comments.addFileAttachment': operation(
		'Adds a File Attachment to a Comment',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Comments/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'forumComments.getEntities': operation(
		'Gets a list of Forum Comments',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/CommunityComments`, query: a.query }),
	),
	'forumComments.updateEntity': operation(
		'Updates a Forum Comment',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				ANSWER: z.boolean().optional(),
				SPAM: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				OFFICIAL: z.boolean().optional(),
				UPVOTE_COUNT: z.string().min(1).optional(),
				DOWNVOTE_COUNT: z.string().min(1).optional(),
				POST_ID: z.int(),
				FORUM_ID: z.int(),
			}),
		}),
		z
			.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			})
			.refine((a) => a['POST_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/CommunityComments`, body: a.body }),
	),
	'forumComments.addEntity': operation(
		'Adds a Forum Comment',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				ANSWER: z.boolean().optional(),
				SPAM: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				OFFICIAL: z.boolean().optional(),
				UPVOTE_COUNT: z.string().min(1).optional(),
				DOWNVOTE_COUNT: z.string().min(1).optional(),
				POST_ID: z.int(),
				FORUM_ID: z.int(),
			}),
		}),
		z
			.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			})
			.refine((a) => a['POST_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/CommunityComments`, body: a.body }),
	),
	'forumComments.getEntity': operation(
		'Gets a Forum Comment',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			})
			.refine((a) => a['POST_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityComments/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'forumComments.getFollow': operation(
		'Gets a Follow state for a Forum Comment',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityComments/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumComments.addFollow': operation(
		'Start following a Forum Comment',
		'destructive',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/CommunityComments/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumComments.deleteFollow': operation(
		'Stop following a Forum Comment',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/CommunityComments/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'forumComments.getEntitiesBySearch': operation(
		'Gets a filtered list of Forum Comments',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityComments/Search`,
			query: a.query,
		}),
	),
	'forums.getEntities': operation(
		'Gets a list of Forums',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FORUM_ID: z.int().nullish(),
				FORUM_CATEGORY_ID: z.int().nullish(),
				FORUM_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				FORUM_TYPE: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ORDER: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/CommunityForums`, query: a.query }),
	),
	'forums.updateEntity': operation(
		'Updates a Forum',
		'write',
		z.strictObject({
			body: z.looseObject({
				FORUM_CATEGORY_ID: z.int(),
				FORUM_NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
				FORUM_TYPE: z.string().min(1).optional(),
				VISIBILITY: z.string().min(1).optional(),
				FORUM_ORDER: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				FORUM_ID: z.int().nullish(),
				FORUM_CATEGORY_ID: z.int().nullish(),
				FORUM_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				FORUM_TYPE: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ORDER: z.string().nullish(),
			})
			.refine((a) => a['FORUM_CATEGORY_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/CommunityForums`, body: a.body }),
	),
	'forums.addEntity': operation(
		'Adds a Forum',
		'write',
		z.strictObject({
			body: z.looseObject({
				FORUM_CATEGORY_ID: z.int(),
				FORUM_NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
				FORUM_TYPE: z.string().min(1).optional(),
				VISIBILITY: z.string().min(1).optional(),
				FORUM_ORDER: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				FORUM_ID: z.int().nullish(),
				FORUM_CATEGORY_ID: z.int().nullish(),
				FORUM_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				FORUM_TYPE: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ORDER: z.string().nullish(),
			})
			.refine((a) => a['FORUM_CATEGORY_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/CommunityForums`, body: a.body }),
	),
	'forums.getEntity': operation(
		'Gets a Forum',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				FORUM_ID: z.int().nullish(),
				FORUM_CATEGORY_ID: z.int().nullish(),
				FORUM_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				FORUM_TYPE: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ORDER: z.string().nullish(),
			})
			.refine((a) => a['FORUM_CATEGORY_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'forums.getChildEntities': operation(
		'Gets a list of Forum Posts of a Forum',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/CommunityPosts`,
		}),
	),
	'forums.updateChildEntity': operation(
		'Updates a Forum Post of a Forum',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				FORUM_ID: z.int(),
				POST_NAME: z.string().min(1).optional(),
				MESSAGE: z.string().min(1).optional(),
				PINNED: z.boolean().optional(),
				FEATURED: z.boolean().optional(),
				CLOSED: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				STATUS: z.string().min(1).optional(),
				SPAM: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/CommunityPosts`,
			body: a.body,
		}),
	),
	'forums.addChildEntity': operation(
		'Adds a Forum Post to a Forum',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				FORUM_ID: z.int(),
				POST_NAME: z.string().min(1).optional(),
				MESSAGE: z.string().min(1).optional(),
				PINNED: z.boolean().optional(),
				FEATURED: z.boolean().optional(),
				CLOSED: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				STATUS: z.string().min(1).optional(),
				SPAM: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/CommunityPosts`,
			body: a.body,
		}),
	),
	'forums.deleteChildEntity': operation(
		'Deletes a Forum Post of a Forum',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/CommunityPosts/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'forums.getFollow': operation(
		'Gets a Follow state for a Forum',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forums.addFollow': operation(
		'Start following a Forum',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forums.deleteFollow': operation(
		'Stop following a Forum',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/CommunityForums/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'forums.getEntitiesBySearch': operation(
		'Gets a filtered list of Forums',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FORUM_ID: z.int().nullish(),
				FORUM_CATEGORY_ID: z.int().nullish(),
				FORUM_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				FORUM_TYPE: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ORDER: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityForums/Search`,
			query: a.query,
		}),
	),
	'forumPosts.getEntities': operation(
		'Gets a list of Forum Posts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/CommunityPosts`, query: a.query }),
	),
	'forumPosts.updateEntity': operation(
		'Updates a Forum Post',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				FORUM_ID: z.int(),
				POST_NAME: z.string().min(1).optional(),
				MESSAGE: z.string().min(1).optional(),
				PINNED: z.boolean().optional(),
				FEATURED: z.boolean().optional(),
				CLOSED: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				STATUS: z.string().min(1).optional(),
				SPAM: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			})
			.refine((a) => a['FORUM_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/CommunityPosts`, body: a.body }),
	),
	'forumPosts.addEntity': operation(
		'Adds a Forum Post',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				FORUM_ID: z.int(),
				POST_NAME: z.string().min(1).optional(),
				MESSAGE: z.string().min(1).optional(),
				PINNED: z.boolean().optional(),
				FEATURED: z.boolean().optional(),
				CLOSED: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				STATUS: z.string().min(1).optional(),
				SPAM: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			})
			.refine((a) => a['FORUM_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/CommunityPosts`, body: a.body }),
	),
	'forumPosts.getEntity': operation(
		'Gets a Forum Post',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			})
			.refine((a) => a['FORUM_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'forumPosts.getChildEntities': operation(
		'Gets a list of Forum Comments of a Forum Post',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/CommunityComments`,
		}),
	),
	'forumPosts.updateChildEntity': operation(
		'Updates a Forum Comment of a Forum Post',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				ANSWER: z.boolean().optional(),
				SPAM: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				OFFICIAL: z.boolean().optional(),
				UPVOTE_COUNT: z.string().min(1).optional(),
				DOWNVOTE_COUNT: z.string().min(1).optional(),
				POST_ID: z.int(),
				FORUM_ID: z.int(),
			}),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/CommunityComments`,
			body: a.body,
		}),
	),
	'forumPosts.addChildEntity': operation(
		'Adds a Forum Comment to a Forum Post',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				ANSWER: z.boolean().optional(),
				SPAM: z.boolean().optional(),
				PENDING: z.boolean().optional(),
				OFFICIAL: z.boolean().optional(),
				UPVOTE_COUNT: z.string().min(1).optional(),
				DOWNVOTE_COUNT: z.string().min(1).optional(),
				POST_ID: z.int(),
				FORUM_ID: z.int(),
			}),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				ANSWER: z.boolean().nullish(),
				SPAM: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				OFFICIAL: z.boolean().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				POST_ID: z.int().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				FORUM_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/CommunityComments`,
			body: a.body,
		}),
	),
	'forumPosts.deleteChildEntity': operation(
		'Deletes a Forum Comment of a Forum Post',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/CommunityComments/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'forumPosts.getFollow': operation(
		'Gets a Follow state for a Forum Post',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumPosts.addFollow': operation(
		'Start following a Forum Post',
		'destructive',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumPosts.deleteFollow': operation(
		'Stop following a Forum Post',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/CommunityPosts/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'forumPosts.getEntitiesBySearch': operation(
		'Gets a filtered list of Forum Posts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				POST_ID: z.int().nullish(),
				FORUM_ID: z.int().nullish(),
				POST_NAME: z.string().nullish(),
				MESSAGE: z.string().nullish(),
				PINNED: z.boolean().nullish(),
				FEATURED: z.boolean().nullish(),
				CLOSED: z.boolean().nullish(),
				PENDING: z.boolean().nullish(),
				STATUS: z.string().nullish(),
				COMMENT_COUNT: z.string().nullish(),
				VIEW_COUNT: z.string().nullish(),
				FOLLOWER_COUNT: z.string().nullish(),
				UPVOTE_COUNT: z.string().nullish(),
				DOWNVOTE_COUNT: z.string().nullish(),
				TICKET_ID: z.string().nullish(),
				CREATED_CONTACT_ID: z.int().nullish(),
				EDITED_CONTACT_ID: z.int().nullish(),
				DATE_EDITED_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SPAM: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CommunityPosts/Search`,
			query: a.query,
		}),
	),
	'contacts.getEntities': operation(
		'Gets a list of Contacts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Contacts`, query: a.query }),
	),
	'contacts.updateEntity': operation(
		'Updates a Contact',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1),
				LAST_NAME: z.string().min(1).optional(),
				BACKGROUND: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				SOCIAL_LINKEDIN: z.string().min(1).optional(),
				SOCIAL_FACEBOOK: z.string().min(1).optional(),
				SOCIAL_TWITTER: z.string().min(1).optional(),
				DATE_OF_BIRTH: z.string().min(1).optional(),
				PHONE: z.string().min(1).optional(),
				PHONE_HOME: z.string().min(1).optional(),
				PHONE_MOBILE: z.string().min(1).optional(),
				PHONE_OTHER: z.string().min(1).optional(),
				PHONE_ASSISTANT: z.string().min(1).optional(),
				PHONE_FAX: z.string().min(1).optional(),
				EMAIL_ADDRESS: z.string().min(1).optional(),
				ASSISTANT_NAME: z.string().min(1).optional(),
				ADDRESS_MAIL_STREET: z.string().min(1).optional(),
				ADDRESS_MAIL_CITY: z.string().min(1).optional(),
				ADDRESS_MAIL_STATE: z.string().min(1).optional(),
				ADDRESS_MAIL_POSTCODE: z.string().min(1).optional(),
				ADDRESS_MAIL_COUNTRY: z.string().min(1).optional(),
				ADDRESS_OTHER_STREET: z.string().min(1).optional(),
				ADDRESS_OTHER_CITY: z.string().min(1).optional(),
				ADDRESS_OTHER_STATE: z.string().min(1).optional(),
				ADDRESS_OTHER_POSTCODE: z.string().min(1).optional(),
				ADDRESS_OTHER_COUNTRY: z.string().min(1).optional(),
				ORGANISATION_ID: z.int().optional(),
				TITLE: z.string().min(1).optional(),
				EMAIL_OPTED_OUT: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['FIRST_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Contacts`, body: a.body }),
	),
	'contacts.addEntity': operation(
		'Adds a Contact',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1),
				LAST_NAME: z.string().min(1).optional(),
				BACKGROUND: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				SOCIAL_LINKEDIN: z.string().min(1).optional(),
				SOCIAL_FACEBOOK: z.string().min(1).optional(),
				SOCIAL_TWITTER: z.string().min(1).optional(),
				DATE_OF_BIRTH: z.string().min(1).optional(),
				PHONE: z.string().min(1).optional(),
				PHONE_HOME: z.string().min(1).optional(),
				PHONE_MOBILE: z.string().min(1).optional(),
				PHONE_OTHER: z.string().min(1).optional(),
				PHONE_ASSISTANT: z.string().min(1).optional(),
				PHONE_FAX: z.string().min(1).optional(),
				EMAIL_ADDRESS: z.string().min(1).optional(),
				ASSISTANT_NAME: z.string().min(1).optional(),
				ADDRESS_MAIL_STREET: z.string().min(1).optional(),
				ADDRESS_MAIL_CITY: z.string().min(1).optional(),
				ADDRESS_MAIL_STATE: z.string().min(1).optional(),
				ADDRESS_MAIL_POSTCODE: z.string().min(1).optional(),
				ADDRESS_MAIL_COUNTRY: z.string().min(1).optional(),
				ADDRESS_OTHER_STREET: z.string().min(1).optional(),
				ADDRESS_OTHER_CITY: z.string().min(1).optional(),
				ADDRESS_OTHER_STATE: z.string().min(1).optional(),
				ADDRESS_OTHER_POSTCODE: z.string().min(1).optional(),
				ADDRESS_OTHER_COUNTRY: z.string().min(1).optional(),
				ORGANISATION_ID: z.int().optional(),
				TITLE: z.string().min(1).optional(),
				EMAIL_OPTED_OUT: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['FIRST_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Contacts`, body: a.body }),
	),
	'contacts.getEntity': operation(
		'Gets a Contact',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['FIRST_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'contacts.deleteEntity': operation(
		'Deletes a Contact',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'contacts.addActivitySetAssignment': operation(
		'Adds an Activity Set to a Contact',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ACTIVITYSET_ID: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				END_DATE: z.string().min(1).optional(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().optional(),
							RESPONSIBLE_USER_ID: z.int().optional(),
							ASSIGNED_TEAM_ID: z.int().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				START_DATE: z.string().nullish(),
				END_DATE: z.string().nullish(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'START_DATE',
					'END_DATE',
					'ACTIVITY_ASSIGNMENTS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/ActivitySetAssignment`,
			body: a.body,
		}),
	),
	'contacts.getDates': operation(
		"Gets a Contact's Dates",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				DATE_ID: z.int().nullish(),
				OCCASION_NAME: z.string().nullish(),
				OCCASION_DATE: z.string().nullish(),
				REPEAT_YEARLY: z.boolean().nullish(),
				CREATE_TASK_YEARLY: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Dates`,
		}),
	),
	'contacts.updateDates': operation(
		"Updates a Contact's Dates",
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				DATE_ID: z.int().optional(),
				OCCASION_NAME: z.string().min(1).optional(),
				OCCASION_DATE: z.string().min(1).optional(),
				REPEAT_YEARLY: z.boolean().optional(),
				CREATE_TASK_YEARLY: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				DATE_ID: z.int().nullish(),
				OCCASION_NAME: z.string().nullish(),
				OCCASION_DATE: z.string().nullish(),
				REPEAT_YEARLY: z.boolean().nullish(),
				CREATE_TASK_YEARLY: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Dates`,
			body: a.body,
		}),
	),
	'contacts.getEmails': operation(
		"Gets a list of a Contact's Emails",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Emails`,
			query: a.query,
		}),
	),
	'contacts.getEvents': operation(
		"Gets a Contact's Events",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Events`,
			query: a.query,
		}),
	),
	'contacts.getFileAttachments': operation(
		"Gets a Contact's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'contacts.addFileAttachment': operation(
		'Adds a File Attachment to a Contact',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'contacts.getFollow': operation(
		'Gets a Follow state for a Contact',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'contacts.addFollow': operation(
		'Start following a Contact',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'contacts.deleteFollow': operation(
		'Stop following a Contact',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'contacts.getImage': operation(
		"Gets a Contact's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'contacts.deleteImage': operation(
		"Deletes a Contact's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'contacts.updateImage': operation(
		"Updates a Contact's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'contacts.getImageField': operation(
		"Gets a Contact's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'contacts.deleteImageField': operation(
		"Deletes a Contact's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'contacts.updateImageField': operation(
		"Updates a Contact's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'contacts.getLinks': operation(
		"Gets a Contact's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'contacts.updateLink': operation(
		'Updates a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'contacts.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'contacts.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'contacts.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'contacts.getNotes': operation(
		"Gets a Contact's Notes",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
		}),
	),
	'contacts.updateNotes': operation(
		'Updates a note of a Contact',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
			body: a.body,
		}),
	),
	'contacts.addNotes': operation(
		'Adds a Note to a Contact',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Notes`,
			body: a.body,
		}),
	),
	'contacts.getTags': operation(
		"Gets a Contact's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'contacts.updateTags': operation(
		"Updates a Contact's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'contacts.addTag': operation(
		'Adds a Tag to a Contact',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'contacts.deleteTag': operation(
		'Deletes a Tag from a Contact',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'contacts.getTasks': operation(
		"Gets a list of a Contact's Tasks",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/${encodeURIComponent(String(a['id']))}/Tasks`,
			query: a.query,
		}),
	),
	'contacts.getEntitiesBySearch': operation(
		'Gets a filtered list of Contacts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Contacts/Search`, query: a.query }),
	),
	'contacts.getEntitiesByTag': operation(
		'Gets a list of Contacts filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				CONTACT_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				DATE_OF_BIRTH: z.string().nullish(),
				PHONE: z.string().nullish(),
				PHONE_HOME: z.string().nullish(),
				PHONE_MOBILE: z.string().nullish(),
				PHONE_OTHER: z.string().nullish(),
				PHONE_ASSISTANT: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				ASSISTANT_NAME: z.string().nullish(),
				ADDRESS_MAIL_STREET: z.string().nullish(),
				ADDRESS_MAIL_CITY: z.string().nullish(),
				ADDRESS_MAIL_STATE: z.string().nullish(),
				ADDRESS_MAIL_POSTCODE: z.string().nullish(),
				ADDRESS_MAIL_COUNTRY: z.string().nullish(),
				ADDRESS_OTHER_STREET: z.string().nullish(),
				ADDRESS_OTHER_CITY: z.string().nullish(),
				ADDRESS_OTHER_STATE: z.string().nullish(),
				ADDRESS_OTHER_POSTCODE: z.string().nullish(),
				ADDRESS_OTHER_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Contacts/SearchByTag`,
			query: a.query,
		}),
	),
	'countries.getCountries': operation(
		'Gets a list of Countries used by Insightly',
		'read',
		z.strictObject({}),
		z.array(z.looseObject({ COUNTRY_NAME: z.string().nullish() })),
		(a) => ({ method: 'GET', path: `/v3.1/Countries` }),
	),
	'currencies.getCurrencies': operation(
		'Gets a list of Currencies used by Insightly',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				CURRENCY_CODE: z.string().nullish(),
				CURRENCY_SYMBOL: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Currencies` }),
	),
	'customFields.getCustomFields': operation(
		'Gets a list of Custom Fields',
		'read',
		z.strictObject({
			objectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				FIELD_NAME: z.string().nullish(),
				FIELD_ORDER: z.int().nullish(),
				FIELD_FOR: z.string().nullish(),
				FIELD_LABEL: z.string().nullish(),
				FIELD_TYPE: z.string().nullish(),
				FIELD_HELP_TEXT: z.string().nullish(),
				DEFAULT_VALUE: z.string().nullish(),
				EDITABLE: z.boolean().nullish(),
				VISIBLE: z.boolean().nullish(),
				CUSTOM_FIELD_OPTIONS: z
					.array(
						z.looseObject({
							OPTION_ID: z.int().nullish(),
							OPTION_VALUE: z.string().nullish(),
							OPTION_DEFAULT: z.boolean().nullish(),
						}),
					)
					.nullish(),
				DEPENDENCY: z
					.looseObject({
						CONTROLLING_FIELD_ID: z.string().nullish(),
						OPTIONS_FILTERS: z.array(z.json()).nullish(),
					})
					.nullish(),
				JOIN_OBJECT: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CustomFields/${encodeURIComponent(String(a['objectName']))}`,
		}),
	),
	'customFields.getCustomfieldBySearch': operation(
		'Gets a Custom Field by name',
		'read',
		z.strictObject({
			objectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ fieldName: z.string().min(1) }),
		}),
		z
			.looseObject({
				FIELD_NAME: z.string().nullish(),
				FIELD_ORDER: z.int().nullish(),
				FIELD_FOR: z.string().nullish(),
				FIELD_LABEL: z.string().nullish(),
				FIELD_TYPE: z.string().nullish(),
				FIELD_HELP_TEXT: z.string().nullish(),
				DEFAULT_VALUE: z.string().nullish(),
				EDITABLE: z.boolean().nullish(),
				VISIBLE: z.boolean().nullish(),
				CUSTOM_FIELD_OPTIONS: z
					.array(
						z.looseObject({
							OPTION_ID: z.int().nullish(),
							OPTION_VALUE: z.string().nullish(),
							OPTION_DEFAULT: z.boolean().nullish(),
						}),
					)
					.nullish(),
				DEPENDENCY: z
					.looseObject({
						CONTROLLING_FIELD_ID: z.string().nullish(),
						OPTIONS_FILTERS: z
							.array(
								z.looseObject({
									CONTROLLING_VALUE: z.string().nullish(),
									OPTION_IDS: z.array(z.int()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				JOIN_OBJECT: z.string().nullish(),
			})
			.refine((a) => a['FIELD_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CustomFields/${encodeURIComponent(String(a['objectName']))}/Search`,
			query: a.query,
		}),
	),
	'customObjects.getCustomObjects': operation(
		'Gets a list of custom objects',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				OBJECT_NAME: z.string().nullish(),
				SINGULAR_LABEL: z.string().nullish(),
				PLURAL_LABEL: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				RECORD_NAME_LABEL: z.string().nullish(),
				RECORD_NAME_TYPE: z.string().nullish(),
				RECORD_NAME_DISPLAY_FORMAT: z.string().nullish(),
				ENABLE_NAVBAR: z.boolean().nullish(),
				ENABLE_WORKFLOWS: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/CustomObjects` }),
	),
	'customObjects.getCustomObjectsGet': operation(
		'Gets a custom object by object name',
		'read',
		z.strictObject({
			customObjectName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				OBJECT_NAME: z.string().nullish(),
				SINGULAR_LABEL: z.string().nullish(),
				PLURAL_LABEL: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				RECORD_NAME_LABEL: z.string().nullish(),
				RECORD_NAME_TYPE: z.string().nullish(),
				RECORD_NAME_DISPLAY_FORMAT: z.string().nullish(),
				ENABLE_NAVBAR: z.boolean().nullish(),
				ENABLE_WORKFLOWS: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) =>
				[
					'OBJECT_NAME',
					'SINGULAR_LABEL',
					'PLURAL_LABEL',
					'DESCRIPTION',
					'RECORD_NAME_LABEL',
					'RECORD_NAME_TYPE',
					'RECORD_NAME_DISPLAY_FORMAT',
					'ENABLE_NAVBAR',
					'ENABLE_WORKFLOWS',
					'CREATED_USER_ID',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/CustomObjects/${encodeURIComponent(String(a['customObjectName']))}`,
		}),
	),
	'documentTemplates.getEntities': operation(
		'Gets a list of Document Templates',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TEMPLATE_ID: z.int().nullish(),
				TEMPLATE_NAME: z.string().nullish(),
				TEMPLATE_FILE_TYPE: z.string().nullish(),
				RELATED_OBJECT_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/DocumentTemplates`, query: a.query }),
	),
	'documentTemplates.getEntity': operation(
		'Gets a Document Template',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				TEMPLATE_ID: z.int().nullish(),
				TEMPLATE_NAME: z.string().nullish(),
				TEMPLATE_FILE_TYPE: z.string().nullish(),
				RELATED_OBJECT_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'TEMPLATE_ID',
					'TEMPLATE_NAME',
					'TEMPLATE_FILE_TYPE',
					'RELATED_OBJECT_NAME',
					'DATE_CREATED_UTC',
					'ACTIVE',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/DocumentTemplates/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'documentTemplates.getEntitiesBySearch': operation(
		'Gets a filtered list of Document Templates',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TEMPLATE_ID: z.int().nullish(),
				TEMPLATE_NAME: z.string().nullish(),
				TEMPLATE_FILE_TYPE: z.string().nullish(),
				RELATED_OBJECT_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/DocumentTemplates/Search`,
			query: a.query,
		}),
	),
	'emails.getEntities': operation(
		'Gets a list of Emails',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Emails`, query: a.query }),
	),
	'emails.getEntity': operation(
		'Gets an Email',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['OWNER_USER_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'emails.deleteEntity': operation(
		'Deletes an Email',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'emails.getComments': operation(
		"Gets an Email's Comments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Comments`,
			query: a.query,
		}),
	),
	'emails.addComment': operation(
		'Adds a Comment to an Email',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Comments`,
			body: a.body,
		}),
	),
	'emails.getFileAttachments': operation(
		"Gets an Email's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'emails.getFollow': operation(
		'Gets a Follow state for an Email',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'emails.addFollow': operation(
		'Start following an Email',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'emails.deleteFollow': operation(
		'Stop following an Email',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'emails.getLinks': operation(
		"Gets an Email's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'emails.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'emails.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'emails.getTags': operation(
		"Gets an Email's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'emails.updateTags': operation(
		"Updates an Email's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'emails.addTag': operation(
		'Adds a Tag to an Email',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'emails.deleteTag': operation(
		'Deletes a Tag from an Email',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Emails/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'emails.getEntitiesBySearch': operation(
		'Gets a filtered list of Emails',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Emails/Search`, query: a.query }),
	),
	'emails.getEntitiesByTag': operation(
		'Gets a list of Emails filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Emails/SearchByTag`,
			query: a.query,
		}),
	),
	'events.getEntities': operation(
		'Gets a list of Events',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Events`, query: a.query }),
	),
	'events.updateEntity': operation(
		'Updates an Event',
		'write',
		z.strictObject({
			body: z.looseObject({
				TITLE: z.string().min(1).optional(),
				LOCATION: z.string().min(1).optional(),
				START_DATE_UTC: z.string().min(1),
				END_DATE_UTC: z.string().min(1),
				ALL_DAY: z.boolean().optional(),
				DETAILS: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
				REMINDER_DATE_UTC: z.string().min(1).optional(),
				REMINDER_SENT: z.boolean().optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['START_DATE_UTC'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Events`, body: a.body }),
	),
	'events.addEntity': operation(
		'Adds an Event',
		'write',
		z.strictObject({
			body: z.looseObject({
				TITLE: z.string().min(1).optional(),
				LOCATION: z.string().min(1).optional(),
				START_DATE_UTC: z.string().min(1),
				END_DATE_UTC: z.string().min(1),
				ALL_DAY: z.boolean().optional(),
				DETAILS: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
				REMINDER_DATE_UTC: z.string().min(1).optional(),
				REMINDER_SENT: z.boolean().optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['START_DATE_UTC'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Events`, body: a.body }),
	),
	'events.getEntity': operation(
		'Gets an Event',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['START_DATE_UTC'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'events.deleteEntity': operation(
		'Deletes an Event',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'events.getImageField': operation(
		"Gets an Event's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'events.deleteImageField': operation(
		"Deletes an Event's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'events.updateImageField': operation(
		"Updates an Event's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'events.getLinks': operation(
		"Gets an Event's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'events.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'events.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Events/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'events.getEntitiesBySearch': operation(
		'Gets a filtered list of Events',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Events/Search`, query: a.query }),
	),
	'fileAttachments.getFileAttachment': operation(
		'Gets a File Attachment',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/FileAttachments/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			download: true,
		}),
	),
	'fileAttachments.deleteFileAttachment': operation(
		'Deletes a File Attachment',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/FileAttachments/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'fileCategories.getFileCategories': operation(
		'Gets a list of File Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/FileCategories`, query: a.query }),
	),
	'fileCategories.updateFileCategory': operation(
		'Updates a File Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/FileCategories`, body: a.body }),
	),
	'fileCategories.addFileCategory': operation(
		'Adds a File Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/FileCategories`, body: a.body }),
	),
	'fileCategories.getFileCategory': operation(
		'Gets a File Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/FileCategories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'fileCategories.deleteFileCategory': operation(
		'Deactivates a File Category',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/FileCategories/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'follows.getFollows': operation(
		'Gets a list of followed records for the user',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					record_type: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				RECORD_TYPE: z.string().nullish(),
				RECORD_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Follows`, query: a.query }),
	),
	'forumCategories.getEntities': operation(
		'Gets a list of Forum Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FORUM_CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/ForumCategories`, query: a.query }),
	),
	'forumCategories.getEntity': operation(
		'Gets a Forum Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				FORUM_CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) =>
				[
					'FORUM_CATEGORY_ID',
					'CATEGORY_NAME',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/ForumCategories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'forumCategories.getFollow': operation(
		'Gets a Follow state for a Forum Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/ForumCategories/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumCategories.addFollow': operation(
		'Start following a Forum Category',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/ForumCategories/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'forumCategories.deleteFollow': operation(
		'Stop following a Forum Category',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/ForumCategories/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'forumCategories.getEntitiesBySearch': operation(
		'Gets a filtered list of Forum Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FORUM_CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/ForumCategories/Search`,
			query: a.query,
		}),
	),
	'instance.getInstance': operation(
		'Gets the Instance',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				INSTANCE_NAME: z.string().nullish(),
				INSTANCE_SUBDOMAIN: z.string().nullish(),
				PLAN_NAME: z.string().nullish(),
				NEW_USER_EXPERIENCE_ENABLED: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'INSTANCE_NAME',
					'INSTANCE_SUBDOMAIN',
					'PLAN_NAME',
					'NEW_USER_EXPERIENCE_ENABLED',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({ method: 'GET', path: `/v3.1/Instance` }),
	),
	'knowledgeArticles.getEntities': operation(
		'Gets a list of Knowledge Articles',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/KnowledgeArticle`, query: a.query }),
	),
	'knowledgeArticles.updateEntity': operation(
		'Updates a Knowledge Article',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				FOLDER_ID: z.int(),
				Title: z.string().min(1),
				Body: z.string().min(1).optional(),
				URL_SLUG: z.string().min(1),
				PROMOTED: z.boolean().optional(),
				ARCHIVED_DATE_UTC: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['FOLDER_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/KnowledgeArticle`, body: a.body }),
	),
	'knowledgeArticles.addEntity': operation(
		'Adds a Knowledge Article',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				FOLDER_ID: z.int(),
				Title: z.string().min(1),
				Body: z.string().min(1).optional(),
				URL_SLUG: z.string().min(1),
				PROMOTED: z.boolean().optional(),
				ARCHIVED_DATE_UTC: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['FOLDER_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/KnowledgeArticle`, body: a.body }),
	),
	'knowledgeArticles.getEntity': operation(
		'Gets a Knowledge Article',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['FOLDER_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'knowledgeArticles.deleteEntity': operation(
		'Deletes a Knowledge Article',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'knowledgeArticles.getFollow': operation(
		'Gets a Follow state for a Knowledge Article',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'knowledgeArticles.addFollow': operation(
		'Start following a Knowledge Article',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'knowledgeArticles.deleteFollow': operation(
		'Stop following a Knowledge Article',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'knowledgeArticles.getImageField': operation(
		"Gets a Knowledge Article's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'knowledgeArticles.deleteImageField': operation(
		"Deletes a Knowledge Article's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'knowledgeArticles.updateImageField': operation(
		"Updates a Knowledge Article's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'knowledgeArticles.getTags': operation(
		"Gets a Knowledge Article's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'knowledgeArticles.updateTags': operation(
		"Updates a Knowledge Article's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'knowledgeArticles.addTag': operation(
		'Adds a Tag to a Knowledge Article',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'knowledgeArticles.deleteTag': operation(
		'Deletes a Tag from a Knowledge Article',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'knowledgeArticles.getTranslation': operation(
		"Gets a Knowledge Article's translation in a specific language",
		'read',
		z.strictObject({
			id: z.int(),
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
		}),
	),
	'knowledgeArticles.updateTranslation': operation(
		"Updates a Knowledge Article's translation in a specific language",
		'write',
		z.strictObject({
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				FOLDER_ID: z.int(),
				Title: z.string().min(1),
				Body: z.string().min(1).optional(),
				URL_SLUG: z.string().min(1),
				PROMOTED: z.boolean().optional(),
				ARCHIVED_DATE_UTC: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
			body: a.body,
		}),
	),
	'knowledgeArticles.addTranslation': operation(
		'Adds a Translation for a Knowledge Article in a specific language',
		'write',
		z.strictObject({
			language: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				FOLDER_ID: z.int(),
				Title: z.string().min(1),
				Body: z.string().min(1).optional(),
				URL_SLUG: z.string().min(1),
				PROMOTED: z.boolean().optional(),
				ARCHIVED_DATE_UTC: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/KnowledgeArticle/${encodeURIComponent(String(a['id']))}/Translations/${encodeURIComponent(String(a['language']))}`,
			body: a.body,
		}),
	),
	'knowledgeArticles.getEntitiesBySearch': operation(
		'Gets a filtered list of Knowledge Articles',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/Search`,
			query: a.query,
		}),
	),
	'knowledgeArticles.getEntitiesByTag': operation(
		'Gets a list of Knowledge Articles filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				ARTICLE_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				FOLDER_ID: z.int().nullish(),
				ARTICLE_NO: z.int().nullish(),
				ArticleVersion: z.string().nullish(),
				Status: z.string().nullish(),
				Language: z.string().nullish(),
				Title: z.string().nullish(),
				Body: z.string().nullish(),
				URL_SLUG: z.string().nullish(),
				DOWNVOTE_COUNT: z.int().nullish(),
				UPVOTE_COUNT: z.int().nullish(),
				PROMOTED: z.boolean().nullish(),
				FIRST_PUBLISHED_DATE_UTC: z.string().nullish(),
				LAST_PUBLISHED_DATE_UTC: z.string().nullish(),
				ARCHIVED_DATE_UTC: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ExternalLinkCount: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticle/SearchByTag`,
			query: a.query,
		}),
	),
	'knowledgeArticleCategories.getEntities': operation(
		'Gets a list of Knowledge Article Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleCategory`,
			query: a.query,
		}),
	),
	'knowledgeArticleCategories.updateEntity': operation(
		'Updates a Knowledge Article Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/KnowledgeArticleCategory`,
			body: a.body,
		}),
	),
	'knowledgeArticleCategories.addEntity': operation(
		'Adds a Knowledge Article Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/KnowledgeArticleCategory`,
			body: a.body,
		}),
	),
	'knowledgeArticleCategories.getEntity': operation(
		'Gets a Knowledge Article Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleCategory/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'knowledgeArticleCategories.getEntitiesBySearch': operation(
		'Gets a filtered list of Knowledge Article Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleCategory/Search`,
			query: a.query,
		}),
	),
	'knowledgeArticleFolders.getEntities': operation(
		'Gets a list of Knowledge Article Folders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FOLDER_ID: z.int().nullish(),
				FOLDER_NAME: z.string().nullish(),
				CATEGORY_ID: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				ORDER_ARTICLES: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleFolder`,
			query: a.query,
		}),
	),
	'knowledgeArticleFolders.updateEntity': operation(
		'Updates a Knowledge Article Folder',
		'write',
		z.strictObject({
			body: z.looseObject({
				FOLDER_NAME: z.string().min(1),
				CATEGORY_ID: z.string().min(1),
				VISIBILITY: z.string().min(1).optional(),
				ORDER_ARTICLES: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				FOLDER_ID: z.int().nullish(),
				FOLDER_NAME: z.string().nullish(),
				CATEGORY_ID: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				ORDER_ARTICLES: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['FOLDER_NAME'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/KnowledgeArticleFolder`,
			body: a.body,
		}),
	),
	'knowledgeArticleFolders.addEntity': operation(
		'Adds a Knowledge Article Folder',
		'write',
		z.strictObject({
			body: z.looseObject({
				FOLDER_NAME: z.string().min(1),
				CATEGORY_ID: z.string().min(1),
				VISIBILITY: z.string().min(1).optional(),
				ORDER_ARTICLES: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				FOLDER_ID: z.int().nullish(),
				FOLDER_NAME: z.string().nullish(),
				CATEGORY_ID: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				ORDER_ARTICLES: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['FOLDER_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/KnowledgeArticleFolder`,
			body: a.body,
		}),
	),
	'knowledgeArticleFolders.getEntity': operation(
		'Gets a Knowledge Article Folder',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				FOLDER_ID: z.int().nullish(),
				FOLDER_NAME: z.string().nullish(),
				CATEGORY_ID: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				ORDER_ARTICLES: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['FOLDER_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleFolder/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'knowledgeArticleFolders.getEntitiesBySearch': operation(
		'Gets a filtered list of Knowledge Article Folders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FOLDER_ID: z.int().nullish(),
				FOLDER_NAME: z.string().nullish(),
				CATEGORY_ID: z.string().nullish(),
				VISIBILITY: z.string().nullish(),
				ORDER_ARTICLES: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/KnowledgeArticleFolder/Search`,
			query: a.query,
		}),
	),
	'leads.getEntities': operation(
		'Gets a list of Leads',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Leads`, query: a.query }),
	),
	'leads.updateEntity': operation(
		'Updates a Lead',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1).optional(),
				LAST_NAME: z.string().min(1),
				LEAD_SOURCE_ID: z.int(),
				LEAD_STATUS_ID: z.int(),
				TITLE: z.string().min(1).optional(),
				EMAIL: z.string().min(1).optional(),
				EMPLOYEE_COUNT: z.int().optional(),
				FAX: z.string().min(1).optional(),
				INDUSTRY: z.string().min(1).optional(),
				LEAD_DESCRIPTION: z.string().min(1).optional(),
				LEAD_RATING: z.int().optional(),
				MOBILE: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				PHONE: z.string().min(1).optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_STREET: z.string().min(1).optional(),
				ADDRESS_CITY: z.string().min(1).optional(),
				ADDRESS_STATE: z.string().min(1).optional(),
				ADDRESS_POSTCODE: z.string().min(1).optional(),
				ADDRESS_COUNTRY: z.string().min(1).optional(),
				ORGANISATION_NAME: z.string().min(1).optional(),
				EMAIL_OPTED_OUT: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['LAST_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Leads`, body: a.body }),
	),
	'leads.addEntity': operation(
		'Adds a Lead',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1).optional(),
				LAST_NAME: z.string().min(1),
				LEAD_SOURCE_ID: z.int(),
				LEAD_STATUS_ID: z.int(),
				TITLE: z.string().min(1).optional(),
				EMAIL: z.string().min(1).optional(),
				EMPLOYEE_COUNT: z.int().optional(),
				FAX: z.string().min(1).optional(),
				INDUSTRY: z.string().min(1).optional(),
				LEAD_DESCRIPTION: z.string().min(1).optional(),
				LEAD_RATING: z.int().optional(),
				MOBILE: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				PHONE: z.string().min(1).optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_STREET: z.string().min(1).optional(),
				ADDRESS_CITY: z.string().min(1).optional(),
				ADDRESS_STATE: z.string().min(1).optional(),
				ADDRESS_POSTCODE: z.string().min(1).optional(),
				ADDRESS_COUNTRY: z.string().min(1).optional(),
				ORGANISATION_NAME: z.string().min(1).optional(),
				EMAIL_OPTED_OUT: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['LAST_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Leads`, body: a.body }),
	),
	'leads.getEntity': operation(
		'Gets a Lead',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['LAST_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'leads.deleteEntity': operation(
		'Deletes a Lead',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'leads.addActivitySetAssignment': operation(
		'Adds an Activity Set to a Lead',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ACTIVITYSET_ID: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				END_DATE: z.string().min(1).optional(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().optional(),
							RESPONSIBLE_USER_ID: z.int().optional(),
							ASSIGNED_TEAM_ID: z.int().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				START_DATE: z.string().nullish(),
				END_DATE: z.string().nullish(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'START_DATE',
					'END_DATE',
					'ACTIVITY_ASSIGNMENTS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/ActivitySetAssignment`,
			body: a.body,
		}),
	),
	'leads.getEmails': operation(
		"Gets a list of a Lead's Emails",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Emails`,
			query: a.query,
		}),
	),
	'leads.getEvents': operation(
		"Gets a Lead's Events",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Events`,
			query: a.query,
		}),
	),
	'leads.getFileAttachments': operation(
		"Gets a Lead's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'leads.addFileAttachment': operation(
		'Adds a File Attachment to a Lead',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'leads.getFollow': operation(
		'Gets a Follow state for a Lead',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'leads.addFollow': operation(
		'Start following a Lead',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'leads.deleteFollow': operation(
		'Stop following a Lead',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'leads.getImage': operation(
		"Gets a Lead's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'leads.deleteImage': operation(
		"Deletes a Lead's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'leads.updateImage': operation(
		"Updates a Lead's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'leads.getImageField': operation(
		"Gets a Lead's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'leads.deleteImageField': operation(
		"Deletes a Lead's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'leads.updateImageField': operation(
		"Updates a Lead's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'leads.getLinkEmailAddress': operation(
		'Gets the email address to use for linking with the Lead',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ EMAIL: z.string().nullish() })
			.refine((a) => ['EMAIL'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/LinkEmailAddress`,
		}),
	),
	'leads.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'leads.getNotes': operation(
		"Gets a Lead's Notes",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
		}),
	),
	'leads.updateNotes': operation(
		'Updates a note of a Lead',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
			body: a.body,
		}),
	),
	'leads.addNotes': operation(
		'Adds a Note to a Lead',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Notes`,
			body: a.body,
		}),
	),
	'leads.getTags': operation(
		"Gets a Lead's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'leads.updateTags': operation(
		"Updates a Lead's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'leads.addTag': operation(
		'Adds a Tag to a Lead',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'leads.deleteTag': operation(
		'Deletes a Tag from a Lead',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'leads.getTasks': operation(
		"Gets a list of a Lead's Tasks",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Leads/${encodeURIComponent(String(a['id']))}/Tasks`,
			query: a.query,
		}),
	),
	'leads.getEntitiesBySearch': operation(
		'Gets a filtered list of Leads',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Leads/Search`, query: a.query }),
	),
	'leads.getEntitiesByTag': operation(
		'Gets a list of Leads filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				LEAD_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_STATUS_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CONVERTED: z.boolean().nullish(),
				CONVERTED_CONTACT_ID: z.int().nullish(),
				CONVERTED_DATE_UTC: z.string().nullish(),
				CONVERTED_OPPORTUNITY_ID: z.int().nullish(),
				CONVERTED_ORGANISATION_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				FAX: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				LEAD_DESCRIPTION: z.string().nullish(),
				LEAD_RATING: z.int().nullish(),
				MOBILE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				EMAIL_OPTED_OUT: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Leads/SearchByTag`, query: a.query }),
	),
	'leadSources.getLeadSources': operation(
		'Gets a list of Lead Sources',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_SOURCE: z.string().nullish(),
				DEFAULT_VALUE: z.boolean().nullish(),
				FIELD_ORDER: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/LeadSources`, query: a.query }),
	),
	'leadSources.updateLeadSource': operation(
		'Updates a Lead Source',
		'write',
		z.strictObject({
			body: z.looseObject({
				LEAD_SOURCE_ID: z.int().optional(),
				LEAD_SOURCE: z.string().min(1),
				DEFAULT_VALUE: z.boolean().optional(),
				FIELD_ORDER: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_SOURCE: z.string().nullish(),
				DEFAULT_VALUE: z.boolean().nullish(),
				FIELD_ORDER: z.int().nullish(),
			})
			.refine((a) => a['LEAD_SOURCE'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/LeadSources`, body: a.body }),
	),
	'leadSources.addLeadSource': operation(
		'Adds a Lead Source',
		'write',
		z.strictObject({
			body: z.looseObject({
				LEAD_SOURCE_ID: z.int().optional(),
				LEAD_SOURCE: z.string().min(1),
				DEFAULT_VALUE: z.boolean().optional(),
				FIELD_ORDER: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_SOURCE_ID: z.int().nullish(),
				LEAD_SOURCE: z.string().nullish(),
				DEFAULT_VALUE: z.boolean().nullish(),
				FIELD_ORDER: z.int().nullish(),
			})
			.refine((a) => a['LEAD_SOURCE'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/LeadSources`, body: a.body }),
	),
	'leadSources.deleteLeadSource': operation(
		'Deletes a Lead Source',
		'destructive',
		z.strictObject({ query: z.strictObject({ id: z.int() }) }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/LeadSources`,
			query: a.query,
			empty: [202],
		}),
	),
	'leadStatuses.getLeadStatuses': operation(
		'Gets a list of Lead Statuses',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					include_converted: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				LEAD_STATUS_ID: z.int().nullish(),
				LEAD_STATUS: z.string().nullish(),
				DEFAULT_STATUS: z.boolean().nullish(),
				STATUS_TYPE: z.int().nullish(),
				FIELD_ORDER: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/LeadStatuses`, query: a.query }),
	),
	'leadStatuses.updateLeadStatus': operation(
		'Updates a Lead Status',
		'write',
		z.strictObject({
			body: z.looseObject({
				LEAD_STATUS_ID: z.int().optional(),
				LEAD_STATUS: z.string().min(1),
				DEFAULT_STATUS: z.boolean().optional(),
				STATUS_TYPE: z.int().optional(),
				FIELD_ORDER: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_STATUS_ID: z.int().nullish(),
				LEAD_STATUS: z.string().nullish(),
				DEFAULT_STATUS: z.boolean().nullish(),
				STATUS_TYPE: z.int().nullish(),
				FIELD_ORDER: z.int().nullish(),
			})
			.refine((a) => a['LEAD_STATUS'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/LeadStatuses`, body: a.body }),
	),
	'leadStatuses.addLeadStatus': operation(
		'Adds a Lead Status',
		'write',
		z.strictObject({
			body: z.looseObject({
				LEAD_STATUS_ID: z.int().optional(),
				LEAD_STATUS: z.string().min(1),
				DEFAULT_STATUS: z.boolean().optional(),
				STATUS_TYPE: z.int().optional(),
				FIELD_ORDER: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				LEAD_STATUS_ID: z.int().nullish(),
				LEAD_STATUS: z.string().nullish(),
				DEFAULT_STATUS: z.boolean().nullish(),
				STATUS_TYPE: z.int().nullish(),
				FIELD_ORDER: z.int().nullish(),
			})
			.refine((a) => a['LEAD_STATUS'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/LeadStatuses`, body: a.body }),
	),
	'leadStatuses.deleteLeadStatus': operation(
		'Deletes a Lead Status',
		'destructive',
		z.strictObject({ query: z.strictObject({ id: z.int() }) }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/LeadStatuses`,
			query: a.query,
			empty: [202],
		}),
	),
	'marketingCustomEvents.addEvent': operation(
		'Adds a Structured Custom Event',
		'write',
		z.strictObject({
			body: z.looseObject({
				PROSPECT_ID: z.int(),
				CATEGORY: z.string().min(1),
				ACTION: z.string().min(1),
				LABEL: z.string().min(1).optional(),
				PROPERTY: z.string().min(1).optional(),
				VALUE: z.string().min(1).optional(),
				IPADDRESS: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				PROSPECT_ID: z.int().nullish(),
				CATEGORY: z.string().nullish(),
				ACTION: z.string().nullish(),
				LABEL: z.string().nullish(),
				PROPERTY: z.string().nullish(),
				VALUE: z.string().nullish(),
				IPADDRESS: z.string().nullish(),
			})
			.refine((a) => a['PROSPECT_ID'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/MarketingCustomEvent`,
			body: a.body,
		}),
	),
	'marketingVisits.getMarketingVisits': operation(
		'Gets a list of Marketing Visits',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				VISIT_ID: z.int().nullish(),
				PROSPECT_ID: z.int().nullish(),
				MKT_MEDIUM: z.string().nullish(),
				MKT_SOURCE: z.string().nullish(),
				MKT_TERM: z.string().nullish(),
				MKT_CONTENT: z.string().nullish(),
				MKT_NETWORK: z.string().nullish(),
				MKT_CLICKID: z.string().nullish(),
				PAGE_REFERRER: z.string().nullish(),
				REFR_SOURCE: z.string().nullish(),
				REFR_MEDIUM: z.string().nullish(),
				PAGE_VIEW_COUNT: z.int().nullish(),
				FIRST_PAGE_VIEW_DATE_UTC: z.string().nullish(),
				LAST_PAGE_VIEW_DATE_UTC: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/MarketingVisits`, query: a.query }),
	),
	'marketingVisits.getMarketingVisitsByProspect': operation(
		'Gets a list of Marketing Visits by prospect',
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				VISIT_ID: z.int().nullish(),
				PROSPECT_ID: z.int().nullish(),
				MKT_MEDIUM: z.string().nullish(),
				MKT_SOURCE: z.string().nullish(),
				MKT_TERM: z.string().nullish(),
				MKT_CONTENT: z.string().nullish(),
				MKT_NETWORK: z.string().nullish(),
				MKT_CLICKID: z.string().nullish(),
				PAGE_REFERRER: z.string().nullish(),
				REFR_SOURCE: z.string().nullish(),
				REFR_MEDIUM: z.string().nullish(),
				PAGE_VIEW_COUNT: z.int().nullish(),
				FIRST_PAGE_VIEW_DATE_UTC: z.string().nullish(),
				LAST_PAGE_VIEW_DATE_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/MarketingVisits/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'milestones.getEntities': operation(
		'Gets a list of Milestones',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Milestones`, query: a.query }),
	),
	'milestones.getEntity': operation(
		'Gets a Milestone',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			})
			.refine((a) => a['DUE_DATE'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Milestones/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'milestones.getEntitiesBySearch': operation(
		'Gets a filtered list of Milestones',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Milestones/Search`, query: a.query }),
	),
	'notes.getEntities': operation(
		'Gets a list of Notes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Notes`, query: a.query }),
	),
	'notes.updateEntity': operation(
		'Updates a Note',
		'write',
		z.strictObject({
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Notes`, body: a.body }),
	),
	'notes.getEntity': operation(
		'Gets a Note',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'notes.deleteEntity': operation(
		'Deletes a Note',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'notes.getChildEntities': operation(
		'Gets a list of Comments of a Note',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comment`,
		}),
	),
	'notes.updateChildEntity': operation(
		'Updates a Comment of a Note',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comment`,
			body: a.body,
		}),
	),
	'notes.addChildEntity': operation(
		'Adds a Comment to a Note',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comment`,
			body: a.body,
		}),
	),
	'notes.deleteChildEntity': operation(
		'Deletes a Comment of a Note',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comment/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'notes.getComments': operation(
		"Gets a Note's Comments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comments`,
			query: a.query,
		}),
	),
	'notes.addComment': operation(
		'Adds a Comment to a Note',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Comments`,
			body: a.body,
		}),
	),
	'notes.getFileAttachments': operation(
		"Gets a Note's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'notes.addFileAttachment': operation(
		'Adds a File Attachment to a Note',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'notes.getFollow': operation(
		'Gets a Follow state for a Note',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'notes.addFollow': operation(
		'Start following a Note',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'notes.deleteFollow': operation(
		'Stop following a Note',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'notes.getLinks': operation(
		"Gets a Note's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'notes.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'notes.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Notes/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'notes.getEntitiesBySearch': operation(
		'Gets a filtered list of Notes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Notes/Search`, query: a.query }),
	),
	'opportunities.getEntities': operation(
		'Gets a list of Opportunities',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Opportunities`, query: a.query }),
	),
	'opportunities.updateEntity': operation(
		'Updates an Opportunity',
		'write',
		z.strictObject({
			body: z.looseObject({
				OPPORTUNITY_NAME: z.string().min(1),
				OPPORTUNITY_DETAILS: z.string().min(1).optional(),
				OPPORTUNITY_STATE: z.string().min(1).optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				CATEGORY_ID: z.int().optional(),
				IMAGE_URL: z.string().min(1).optional(),
				BID_CURRENCY: z.string().min(1).optional(),
				BID_AMOUNT: z.number().optional(),
				BID_TYPE: z.string().min(1).optional(),
				BID_DURATION: z.int().optional(),
				ACTUAL_CLOSE_DATE: z.string().min(1).optional(),
				PROBABILITY: z.int().optional(),
				FORECAST_CLOSE_DATE: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				ORGANISATION_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['OPPORTUNITY_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Opportunities`, body: a.body }),
	),
	'opportunities.addEntity': operation(
		'Adds an Opportunity',
		'write',
		z.strictObject({
			body: z.looseObject({
				OPPORTUNITY_NAME: z.string().min(1),
				OPPORTUNITY_DETAILS: z.string().min(1).optional(),
				OPPORTUNITY_STATE: z.string().min(1).optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				CATEGORY_ID: z.int().optional(),
				IMAGE_URL: z.string().min(1).optional(),
				BID_CURRENCY: z.string().min(1).optional(),
				BID_AMOUNT: z.number().optional(),
				BID_TYPE: z.string().min(1).optional(),
				BID_DURATION: z.int().optional(),
				ACTUAL_CLOSE_DATE: z.string().min(1).optional(),
				PROBABILITY: z.int().optional(),
				FORECAST_CLOSE_DATE: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				ORGANISATION_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['OPPORTUNITY_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Opportunities`, body: a.body }),
	),
	'opportunities.getEntity': operation(
		'Gets an Opportunity',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['OPPORTUNITY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'opportunities.deleteEntity': operation(
		'Deletes an Opportunity',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'opportunities.addActivitySetAssignment': operation(
		'Adds an Activity Set to an Opportunity',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ACTIVITYSET_ID: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				END_DATE: z.string().min(1).optional(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().optional(),
							RESPONSIBLE_USER_ID: z.int().optional(),
							ASSIGNED_TEAM_ID: z.int().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				START_DATE: z.string().nullish(),
				END_DATE: z.string().nullish(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'START_DATE',
					'END_DATE',
					'ACTIVITY_ASSIGNMENTS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/ActivitySetAssignment`,
			body: a.body,
		}),
	),
	'opportunities.getEmails': operation(
		"Gets a list of an Opportunity's Emails",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Emails`,
			query: a.query,
		}),
	),
	'opportunities.getEvents': operation(
		"Gets an Opportunity's Events",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Events`,
			query: a.query,
		}),
	),
	'opportunities.getFileAttachments': operation(
		"Gets an Opportunity's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'opportunities.addFileAttachment': operation(
		'Adds a File Attachment to an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'opportunities.getFollow': operation(
		'Gets a Follow state for an Opportunity',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'opportunities.addFollow': operation(
		'Start following an Opportunity',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'opportunities.deleteFollow': operation(
		'Stop following an Opportunity',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'opportunities.getImage': operation(
		"Gets an Opportunity's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'opportunities.deleteImage': operation(
		"Deletes an Opportunity's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'opportunities.updateImage': operation(
		"Updates an Opportunity's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'opportunities.getImageField': operation(
		"Gets an Opportunity's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'opportunities.deleteImageField': operation(
		"Deletes an Opportunity's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'opportunities.updateImageField': operation(
		"Updates an Opportunity's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'opportunities.getLinkEmailAddress': operation(
		'Gets the email address to use for linking with the Opportunity',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ EMAIL: z.string().nullish() })
			.refine((a) => ['EMAIL'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/LinkEmailAddress`,
		}),
	),
	'opportunities.getLinks': operation(
		"Gets an Opportunity's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'opportunities.updateLink': operation(
		'Updates a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'opportunities.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'opportunities.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'opportunities.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'opportunities.getNotes': operation(
		"Gets an Opportunity's Notes",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
		}),
	),
	'opportunities.updateNotes': operation(
		'Updates a note of an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
			body: a.body,
		}),
	),
	'opportunities.addNotes': operation(
		'Adds a Note to an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Notes`,
			body: a.body,
		}),
	),
	'opportunities.getChildEntities': operation(
		'Gets a list of Opportunity Products of an Opportunity',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/OpportunityLineItem`,
		}),
	),
	'opportunities.updateChildEntity': operation(
		'Updates an Opportunity Product of an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				CURRENCY_CODE: z.string().min(1).optional(),
				UNIT_PRICE: z.number(),
				DESCRIPTION: z.string().min(1).optional(),
				QUANTITY: z.number(),
				SERVICE_DATE: z.string().min(1).optional(),
				LIST_PRICE: z.number().optional(),
				DISCOUNT: z.number().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/OpportunityLineItem`,
			body: a.body,
		}),
	),
	'opportunities.addChildEntity': operation(
		'Adds an Opportunity Product to an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				CURRENCY_CODE: z.string().min(1).optional(),
				UNIT_PRICE: z.number(),
				DESCRIPTION: z.string().min(1).optional(),
				QUANTITY: z.number(),
				SERVICE_DATE: z.string().min(1).optional(),
				LIST_PRICE: z.number().optional(),
				DISCOUNT: z.number().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/OpportunityLineItem`,
			body: a.body,
		}),
	),
	'opportunities.deleteChildEntity': operation(
		'Deletes an Opportunity Product of an Opportunity',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/OpportunityLineItem/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'opportunities.updatePipeline': operation(
		'Changes current pipeline for the Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PIPELINE_ID: z.int().optional(),
				PIPELINE_STAGE_CHANGE: z
					.looseObject({
						STAGE_ID: z.int().optional(),
						ACTIVITYSET_ASSIGNMENT: z
							.looseObject({
								ACTIVITYSET_ID: z.int().optional(),
								START_DATE: z.string().optional(),
								END_DATE: z.string().optional(),
								ACTIVITY_ASSIGNMENTS: z.array(z.json()).min(1).optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PIPELINE_ID: z.int().nullish(),
				PIPELINE_STAGE_CHANGE: z
					.looseObject({
						STAGE_ID: z.int().nullish(),
						ACTIVITYSET_ASSIGNMENT: z
							.looseObject({
								ACTIVITYSET_ID: z.int().nullish(),
								START_DATE: z.string().nullish(),
								END_DATE: z.string().nullish(),
								ACTIVITY_ASSIGNMENTS: z.array(z.json()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Pipeline`,
			body: a.body,
		}),
	),
	'opportunities.deletePipeline': operation(
		'Clears pipeline for the Opportunity',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Pipeline`,
			empty: [202],
		}),
	),
	'opportunities.updatePipelineStage': operation(
		'Changes current pipeline stage for the Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				STAGE_ID: z.int().optional(),
				ACTIVITYSET_ASSIGNMENT: z
					.looseObject({
						ACTIVITYSET_ID: z.int().optional(),
						START_DATE: z.string().optional(),
						END_DATE: z.string().optional(),
						ACTIVITY_ASSIGNMENTS: z
							.array(
								z.looseObject({
									ACTIVITY_ID: z.int().optional(),
									RESPONSIBLE_USER_ID: z.int().optional(),
									ASSIGNED_TEAM_ID: z.int().optional(),
								}),
							)
							.min(1)
							.optional(),
					})
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				STAGE_ID: z.int().nullish(),
				ACTIVITYSET_ASSIGNMENT: z
					.looseObject({
						ACTIVITYSET_ID: z.int().nullish(),
						START_DATE: z.string().nullish(),
						END_DATE: z.string().nullish(),
						ACTIVITY_ASSIGNMENTS: z.array(z.json()).nullish(),
					})
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/PipelineStage`,
			body: a.body,
		}),
	),
	'opportunities.updatePricebook': operation(
		'Changes current Price Book for the Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				OPPORTUNITY_NAME: z.string().min(1),
				OPPORTUNITY_DETAILS: z.string().min(1).optional(),
				OPPORTUNITY_STATE: z.string().min(1).optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				CATEGORY_ID: z.int().optional(),
				IMAGE_URL: z.string().min(1).optional(),
				BID_CURRENCY: z.string().min(1).optional(),
				BID_AMOUNT: z.number().optional(),
				BID_TYPE: z.string().min(1).optional(),
				BID_DURATION: z.int().optional(),
				ACTUAL_CLOSE_DATE: z.string().min(1).optional(),
				PROBABILITY: z.int().optional(),
				FORECAST_CLOSE_DATE: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				ORGANISATION_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Pricebook`,
			body: a.body,
		}),
	),
	'opportunities.updateOpportunityState': operation(
		'Updates an Opportunity State',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				OPPORTUNITY_ID: z.int().optional(),
				DATE_CHANGED_UTC: z.string().min(1).optional(),
				FOR_OPPORTUNITY_STATE: z.string().min(1).optional(),
				STATE_REASON_ID: z.int().optional(),
				STATE_REASON: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				DATE_CHANGED_UTC: z.string().nullish(),
				FOR_OPPORTUNITY_STATE: z.string().nullish(),
				STATE_REASON_ID: z.int().nullish(),
				STATE_REASON: z.string().nullish(),
			})
			.refine((a) =>
				[
					'OPPORTUNITY_ID',
					'DATE_CHANGED_UTC',
					'FOR_OPPORTUNITY_STATE',
					'STATE_REASON_ID',
					'STATE_REASON',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/StateChange`,
			body: a.body,
		}),
	),
	'opportunities.getStateHistory': operation(
		'Gets the history of States and Reasons for an Opportunity.',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				DATE_CHANGED_UTC: z.string().nullish(),
				FOR_OPPORTUNITY_STATE: z.string().nullish(),
				STATE_REASON_ID: z.int().nullish(),
				STATE_REASON: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/StateHistory`,
		}),
	),
	'opportunities.getTags': operation(
		"Gets an Opportunity's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'opportunities.updateTags': operation(
		"Updates an Opportunity's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'opportunities.addTag': operation(
		'Adds a Tag to an Opportunity',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'opportunities.deleteTag': operation(
		'Deletes a Tag from an Opportunity',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'opportunities.getTasks': operation(
		"Gets a list of an Opportunity's Tasks",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/${encodeURIComponent(String(a['id']))}/Tasks`,
			query: a.query,
		}),
	),
	'opportunities.getEntitiesBySearch': operation(
		'Gets a filtered list of Opportunities',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/Search`,
			query: a.query,
		}),
	),
	'opportunities.getEntitiesByTag': operation(
		'Gets a list of Opportunities filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ID: z.int().nullish(),
				OPPORTUNITY_NAME: z.string().nullish(),
				OPPORTUNITY_DETAILS: z.string().nullish(),
				OPPORTUNITY_STATE: z.string().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				BID_CURRENCY: z.string().nullish(),
				BID_AMOUNT: z.number().nullish(),
				BID_TYPE: z.string().nullish(),
				BID_DURATION: z.int().nullish(),
				ACTUAL_CLOSE_DATE: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				OPPORTUNITY_VALUE: z.number().nullish(),
				PROBABILITY: z.int().nullish(),
				FORECAST_CLOSE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Opportunities/SearchByTag`,
			query: a.query,
		}),
	),
	'opportunityCategories.getOpportunityCategories': operation(
		'Gets a list of Opportunity Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityCategories`,
			query: a.query,
		}),
	),
	'opportunityCategories.updateOpportunityCategory': operation(
		'Updates an Opportunity Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/OpportunityCategories`,
			body: a.body,
		}),
	),
	'opportunityCategories.addOpportunityCategory': operation(
		'Adds an Opportunity Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/OpportunityCategories`,
			body: a.body,
		}),
	),
	'opportunityCategories.getOpportunityCategory': operation(
		'Gets an Opportunity Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityCategories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'opportunityCategories.deleteOpportunityCategory': operation(
		'Deactivates an Opportunity Category',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/OpportunityCategories/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'opportunityProducts.getEntities': operation(
		'Gets a list of Opportunity Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityLineItem`,
			query: a.query,
		}),
	),
	'opportunityProducts.getEntity': operation(
		'Gets an Opportunity Product',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['OPPORTUNITY_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityLineItem/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'opportunityProducts.getImageField': operation(
		"Gets an Opportunity Product's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'opportunityProducts.deleteImageField': operation(
		"Deletes an Opportunity Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/OpportunityLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'opportunityProducts.updateImageField': operation(
		"Updates an Opportunity Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/OpportunityLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'opportunityProducts.getEntitiesBySearch': operation(
		'Gets a filtered list of Opportunity Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				UNIT_PRICE: z.number().nullish(),
				DESCRIPTION: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				SERVICE_DATE: z.string().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LIST_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityLineItem/Search`,
			query: a.query,
		}),
	),
	'opportunityStateReasons.getOpportunityStateReasons': operation(
		'Gets a list of Opportunity State Reasons',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				STATE_REASON_ID: z.int().nullish(),
				STATE_REASON: z.string().nullish(),
				FOR_OPPORTUNITY_STATE: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/OpportunityStateReasons`,
			query: a.query,
		}),
	),
	'organisations.getEntities': operation(
		'Gets a list of Organisations',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Organisations`, query: a.query }),
	),
	'organisations.updateEntity': operation(
		'Updates an Organisation',
		'write',
		z.strictObject({
			body: z.looseObject({
				ORGANISATION_NAME: z.string().min(1),
				BACKGROUND: z.string().min(1).optional(),
				IMAGE_URL: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				PHONE: z.string().min(1).optional(),
				PHONE_FAX: z.string().min(1).optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_BILLING_STREET: z.string().min(1).optional(),
				ADDRESS_BILLING_CITY: z.string().min(1).optional(),
				ADDRESS_BILLING_STATE: z.string().min(1).optional(),
				ADDRESS_BILLING_COUNTRY: z.string().min(1).optional(),
				ADDRESS_BILLING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIP_STREET: z.string().min(1).optional(),
				ADDRESS_SHIP_CITY: z.string().min(1).optional(),
				ADDRESS_SHIP_STATE: z.string().min(1).optional(),
				ADDRESS_SHIP_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIP_COUNTRY: z.string().min(1).optional(),
				SOCIAL_LINKEDIN: z.string().min(1).optional(),
				SOCIAL_FACEBOOK: z.string().min(1).optional(),
				SOCIAL_TWITTER: z.string().min(1).optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['ORGANISATION_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Organisations`, body: a.body }),
	),
	'organisations.addEntity': operation(
		'Adds an Organisation',
		'write',
		z.strictObject({
			body: z.looseObject({
				ORGANISATION_NAME: z.string().min(1),
				BACKGROUND: z.string().min(1).optional(),
				IMAGE_URL: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				PHONE: z.string().min(1).optional(),
				PHONE_FAX: z.string().min(1).optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_BILLING_STREET: z.string().min(1).optional(),
				ADDRESS_BILLING_CITY: z.string().min(1).optional(),
				ADDRESS_BILLING_STATE: z.string().min(1).optional(),
				ADDRESS_BILLING_COUNTRY: z.string().min(1).optional(),
				ADDRESS_BILLING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIP_STREET: z.string().min(1).optional(),
				ADDRESS_SHIP_CITY: z.string().min(1).optional(),
				ADDRESS_SHIP_STATE: z.string().min(1).optional(),
				ADDRESS_SHIP_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIP_COUNTRY: z.string().min(1).optional(),
				SOCIAL_LINKEDIN: z.string().min(1).optional(),
				SOCIAL_FACEBOOK: z.string().min(1).optional(),
				SOCIAL_TWITTER: z.string().min(1).optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['ORGANISATION_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Organisations`, body: a.body }),
	),
	'organisations.getEntity': operation(
		'Gets an Organisation',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['ORGANISATION_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'organisations.deleteEntity': operation(
		'Deletes an Organisation',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'organisations.addActivitySetAssignment': operation(
		'Adds an Activity Set to an Organisation',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ACTIVITYSET_ID: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				END_DATE: z.string().min(1).optional(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().optional(),
							RESPONSIBLE_USER_ID: z.int().optional(),
							ASSIGNED_TEAM_ID: z.int().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				START_DATE: z.string().nullish(),
				END_DATE: z.string().nullish(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'START_DATE',
					'END_DATE',
					'ACTIVITY_ASSIGNMENTS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/ActivitySetAssignment`,
			body: a.body,
		}),
	),
	'organisations.getDates': operation(
		"Gets an Organisation's Dates",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				DATE_ID: z.int().nullish(),
				OCCASION_NAME: z.string().nullish(),
				OCCASION_DATE: z.string().nullish(),
				REPEAT_YEARLY: z.boolean().nullish(),
				CREATE_TASK_YEARLY: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Dates`,
		}),
	),
	'organisations.updateDates': operation(
		"Updates an Organisation's Dates",
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				DATE_ID: z.int().optional(),
				OCCASION_NAME: z.string().min(1).optional(),
				OCCASION_DATE: z.string().min(1).optional(),
				REPEAT_YEARLY: z.boolean().optional(),
				CREATE_TASK_YEARLY: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				DATE_ID: z.int().nullish(),
				OCCASION_NAME: z.string().nullish(),
				OCCASION_DATE: z.string().nullish(),
				REPEAT_YEARLY: z.boolean().nullish(),
				CREATE_TASK_YEARLY: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Dates`,
			body: a.body,
		}),
	),
	'organisations.getEmailDomains': operation(
		"Gets an Organisation's Email Domains",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				EMAIL_DOMAIN_ID: z.int().nullish(),
				EMAIL_DOMAIN: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/EmailDomains`,
		}),
	),
	'organisations.updateEmailDomains': operation(
		"Updates an Organisation's Email Domains",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				EMAIL_DOMAIN_ID: z.int().optional(),
				EMAIL_DOMAIN: z.string().min(1),
			}),
		}),
		z.array(
			z.looseObject({
				EMAIL_DOMAIN_ID: z.int().nullish(),
				EMAIL_DOMAIN: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/EmailDomains`,
			body: a.body,
		}),
	),
	'organisations.getEmails': operation(
		"Gets a list of an Organisation's Emails",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Emails`,
			query: a.query,
		}),
	),
	'organisations.getEvents': operation(
		"Gets an Organisation's Events",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Events`,
			query: a.query,
		}),
	),
	'organisations.getFileAttachments': operation(
		"Gets an Organisation's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'organisations.addFileAttachment': operation(
		'Adds a File Attachment to an Organisation',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'organisations.getFollow': operation(
		'Gets a Follow state for an Organisation',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'organisations.addFollow': operation(
		'Start following an Organisation',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'organisations.deleteFollow': operation(
		'Stop following an Organisation',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'organisations.getImage': operation(
		"Gets an Organisation's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'organisations.deleteImage': operation(
		"Deletes an Organisation's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'organisations.updateImage': operation(
		"Updates an Organisation's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'organisations.getImageField': operation(
		"Gets an Organisation's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'organisations.deleteImageField': operation(
		"Deletes an Organisation's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'organisations.updateImageField': operation(
		"Updates an Organisation's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'organisations.getLinks': operation(
		"Gets an Organisation's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'organisations.updateLink': operation(
		'Updates a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'organisations.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'organisations.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'organisations.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'organisations.getNotes': operation(
		"Gets an Organisation's Notes",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
		}),
	),
	'organisations.updateNotes': operation(
		'Updates a note of an Organisation',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
			body: a.body,
		}),
	),
	'organisations.addNotes': operation(
		'Adds a Note to an Organisation',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Notes`,
			body: a.body,
		}),
	),
	'organisations.getTags': operation(
		"Gets an Organisation's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'organisations.updateTags': operation(
		"Updates an Organisation's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'organisations.addTag': operation(
		'Adds a Tag to an Organisation',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'organisations.deleteTag': operation(
		'Deletes a Tag from an Organisation',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'organisations.getTasks': operation(
		"Gets a list of an Organisation's Tasks",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/${encodeURIComponent(String(a['id']))}/Tasks`,
			query: a.query,
		}),
	),
	'organisations.getEntitiesBySearch': operation(
		'Gets a filtered list of Organisations',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/Search`,
			query: a.query,
		}),
	),
	'organisations.getEntitiesByTag': operation(
		'Gets a list of Organisations filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				ORGANISATION_ID: z.int().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				BACKGROUND: z.string().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				PHONE: z.string().nullish(),
				PHONE_FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_STREET: z.string().nullish(),
				ADDRESS_SHIP_CITY: z.string().nullish(),
				ADDRESS_SHIP_STATE: z.string().nullish(),
				ADDRESS_SHIP_POSTCODE: z.string().nullish(),
				ADDRESS_SHIP_COUNTRY: z.string().nullish(),
				SOCIAL_LINKEDIN: z.string().nullish(),
				SOCIAL_FACEBOOK: z.string().nullish(),
				SOCIAL_TWITTER: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				DATES: z
					.array(
						z.looseObject({
							DATE_ID: z.int().nullish(),
							OCCASION_NAME: z.string().nullish(),
							OCCASION_DATE: z.string().nullish(),
							REPEAT_YEARLY: z.boolean().nullish(),
							CREATE_TASK_YEARLY: z.boolean().nullish(),
						}),
					)
					.nullish(),
				EMAILDOMAINS: z
					.array(
						z.looseObject({
							EMAIL_DOMAIN_ID: z.int().nullish(),
							EMAIL_DOMAIN: z.string().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Organisations/SearchByTag`,
			query: a.query,
		}),
	),
	'permissions.getPermissions': operation(
		'Gets the Permissions for a User',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				PERMISSIONS_STATE: z.string().nullish(),
				OBJECT_PERMISSIONS: z
					.array(
						z.looseObject({
							OBJECT_TYPE: z.string().nullish(),
							PERMISSIONS_STATE: z.string().nullish(),
							CAN_READ: z.boolean().nullish(),
							CAN_CREATE: z.boolean().nullish(),
							CAN_EDIT: z.boolean().nullish(),
							CAN_DELETE: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				['PERMISSIONS_STATE', 'OBJECT_PERMISSIONS'].some(
					(k) => a[k] !== undefined,
				),
			),
		(a) => ({ method: 'GET', path: `/v3.1/Permissions` }),
	),
	'pipelines.getPipelines': operation(
		'Gets a list of Pipelines',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PIPELINE_ID: z.int().nullish(),
				PIPELINE_NAME: z.string().nullish(),
				FOR_OPPORTUNITIES: z.boolean().nullish(),
				FOR_PROJECTS: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Pipelines`, query: a.query }),
	),
	'pipelineStages.getPipelineStages': operation(
		'Gets a list of Pipeline Stages',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				STAGE_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_NAME: z.string().nullish(),
				STAGE_ORDER: z.int().nullish(),
				ACTIVITYSET_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/PipelineStages`, query: a.query }),
	),
	'pipelineStages.getPipelineStage': operation(
		'Gets a Pipeline Stage',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				STAGE_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_NAME: z.string().nullish(),
				STAGE_ORDER: z.int().nullish(),
				ACTIVITYSET_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			})
			.refine((a) =>
				[
					'STAGE_ID',
					'PIPELINE_ID',
					'STAGE_NAME',
					'STAGE_ORDER',
					'ACTIVITYSET_ID',
					'OWNER_USER_ID',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/PipelineStages/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'priceBooks.getEntities': operation(
		'Gets a list of Price Books',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				IS_STANDARD: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Pricebook`, query: a.query }),
	),
	'priceBooks.updateEntity': operation(
		'Updates a Price Book',
		'write',
		z.strictObject({
			body: z.looseObject({
				NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
				CURRENCY_CODE: z.string().min(1).optional(),
				ACTIVE: z.boolean(),
			}),
		}),
		z
			.looseObject({
				PRICEBOOK_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				IS_STANDARD: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Pricebook`, body: a.body }),
	),
	'priceBooks.addEntity': operation(
		'Adds a Price Book',
		'write',
		z.strictObject({
			body: z.looseObject({
				NAME: z.string().min(1),
				DESCRIPTION: z.string().min(1).optional(),
				CURRENCY_CODE: z.string().min(1).optional(),
				ACTIVE: z.boolean(),
			}),
		}),
		z
			.looseObject({
				PRICEBOOK_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				IS_STANDARD: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Pricebook`, body: a.body }),
	),
	'priceBooks.getEntity': operation(
		'Gets a Price Book',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PRICEBOOK_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				IS_STANDARD: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'priceBooks.getFollow': operation(
		'Gets a Follow state for a Price Book',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'priceBooks.addFollow': operation(
		'Start following a Price Book',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'priceBooks.deleteFollow': operation(
		'Stop following a Price Book',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'priceBooks.getChildEntities': operation(
		'Gets a list of Price Book Entries of a Price Book',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
		}),
	),
	'priceBooks.updateChildEntity': operation(
		'Updates a Price Book Entry of a Price Book',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PRICE: z.number(),
				USE_STANDARD_PRICE: z.boolean().optional(),
				ACTIVE: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
			body: a.body,
		}),
	),
	'priceBooks.addChildEntity': operation(
		'Adds a Price Book Entry to a Price Book',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PRICE: z.number(),
				USE_STANDARD_PRICE: z.boolean().optional(),
				ACTIVE: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
			body: a.body,
		}),
	),
	'priceBooks.deleteChildEntity': operation(
		'Deletes a Price Book Entry of a Price Book',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Pricebook/${encodeURIComponent(String(a['id']))}/PricebookEntry/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'priceBooks.getEntitiesBySearch': operation(
		'Gets a filtered list of Price Books',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ID: z.int().nullish(),
				NAME: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				IS_STANDARD: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Pricebook/Search`, query: a.query }),
	),
	'priceBookEntries.getEntities': operation(
		'Gets a list of Price Book Entries',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/PricebookEntry`, query: a.query }),
	),
	'priceBookEntries.getEntity': operation(
		'Gets a Price Book Entry',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['PRICEBOOK_ENTRY_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/PricebookEntry/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'priceBookEntries.getImageField': operation(
		"Gets a Price Book Entry's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/PricebookEntry/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'priceBookEntries.deleteImageField': operation(
		"Deletes a Price Book Entry's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/PricebookEntry/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'priceBookEntries.updateImageField': operation(
		"Updates a Price Book Entry's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/PricebookEntry/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'priceBookEntries.getEntitiesBySearch': operation(
		'Gets a filtered list of Price Book Entries',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/PricebookEntry/Search`,
			query: a.query,
		}),
	),
	'products.getEntities': operation(
		'Gets a list of Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Product`, query: a.query }),
	),
	'products.updateEntity': operation(
		'Updates a Product',
		'write',
		z.strictObject({
			body: z.looseObject({
				PRODUCT_NAME: z.string().min(1),
				PRODUCT_CODE: z.string().min(1).optional(),
				PRODUCT_SKU: z.string().min(1).optional(),
				DESCRIPTION: z.string().min(1).optional(),
				PRODUCT_FAMILY: z.string().min(1).optional(),
				PRODUCT_IMAGE_URL: z.string().min(1).optional(),
				DEFAULT_PRICE: z.number(),
				ACTIVE: z.boolean(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['PRODUCT_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Product`, body: a.body }),
	),
	'products.addEntity': operation(
		'Adds a Product',
		'write',
		z.strictObject({
			body: z.looseObject({
				PRODUCT_NAME: z.string().min(1),
				PRODUCT_CODE: z.string().min(1).optional(),
				PRODUCT_SKU: z.string().min(1).optional(),
				DESCRIPTION: z.string().min(1).optional(),
				PRODUCT_FAMILY: z.string().min(1).optional(),
				PRODUCT_IMAGE_URL: z.string().min(1).optional(),
				DEFAULT_PRICE: z.number(),
				ACTIVE: z.boolean(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['PRODUCT_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Product`, body: a.body }),
	),
	'products.getEntity': operation(
		'Gets a Product',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['PRODUCT_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'products.deleteEntity': operation(
		'Deletes a Product',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'products.getFollow': operation(
		'Gets a Follow state for a Product',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'products.addFollow': operation(
		'Start following a Product',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'products.deleteFollow': operation(
		'Stop following a Product',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'products.getImage': operation(
		"Gets a Product's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'products.deleteImage': operation(
		"Deletes a Product's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'products.updateImage': operation(
		"Updates a Product's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'products.getImageField': operation(
		"Gets a Product's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'products.deleteImageField': operation(
		"Deletes a Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'products.updateImageField': operation(
		"Updates a Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'products.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'products.getChildEntities': operation(
		'Gets a list of Price Book Entries of a Product',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
		}),
	),
	'products.updateChildEntity': operation(
		'Updates a Price Book Entry of a Product',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PRICE: z.number(),
				USE_STANDARD_PRICE: z.boolean().optional(),
				ACTIVE: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
			body: a.body,
		}),
	),
	'products.addChildEntity': operation(
		'Adds a Price Book Entry to a Product',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PRICE: z.number(),
				USE_STANDARD_PRICE: z.boolean().optional(),
				ACTIVE: z.boolean().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				PRODUCT_ID: z.int().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				PRICE: z.number().nullish(),
				USE_STANDARD_PRICE: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/PricebookEntry`,
			body: a.body,
		}),
	),
	'products.deleteChildEntity': operation(
		'Deletes a Price Book Entry of a Product',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Product/${encodeURIComponent(String(a['id']))}/PricebookEntry/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'products.getEntitiesBySearch': operation(
		'Gets a filtered list of Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PRODUCT_ID: z.int().nullish(),
				PRODUCT_NAME: z.string().nullish(),
				PRODUCT_CODE: z.string().nullish(),
				PRODUCT_SKU: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				PRODUCT_FAMILY: z.string().nullish(),
				PRODUCT_IMAGE_URL: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				DEFAULT_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				ACTIVE: z.boolean().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Product/Search`, query: a.query }),
	),
	'projectCategories.getProjectCategories': operation(
		'Gets a list of Project Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/ProjectCategories`, query: a.query }),
	),
	'projectCategories.updateProjectCategory': operation(
		'Updates a Project Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/ProjectCategories`, body: a.body }),
	),
	'projectCategories.addProjectCategory': operation(
		'Adds a Project Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/ProjectCategories`, body: a.body }),
	),
	'projectCategories.getProjectCategory': operation(
		'Gets a Project Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/ProjectCategories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'projectCategories.deleteProjectCategory': operation(
		'Deactivates a Project Category',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/ProjectCategories/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'projects.getEntities': operation(
		'Gets a list of Projects',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Projects`, query: a.query }),
	),
	'projects.updateEntity': operation(
		'Updates a Project',
		'write',
		z.strictObject({
			body: z.looseObject({
				PROJECT_NAME: z.string().min(1),
				STATUS: z.string().min(1),
				PROJECT_DETAILS: z.string().min(1).optional(),
				STARTED_DATE: z.string().min(1).optional(),
				COMPLETED_DATE: z.string().min(1).optional(),
				CATEGORY_ID: z.int().optional(),
				IMAGE_URL: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['PROJECT_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Projects`, body: a.body }),
	),
	'projects.addEntity': operation(
		'Adds a Project',
		'write',
		z.strictObject({
			body: z.looseObject({
				PROJECT_NAME: z.string().min(1),
				STATUS: z.string().min(1),
				PROJECT_DETAILS: z.string().min(1).optional(),
				STARTED_DATE: z.string().min(1).optional(),
				COMPLETED_DATE: z.string().min(1).optional(),
				CATEGORY_ID: z.int().optional(),
				IMAGE_URL: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['PROJECT_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Projects`, body: a.body }),
	),
	'projects.getEntity': operation(
		'Gets a Project',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			})
			.refine((a) => a['PROJECT_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'projects.deleteEntity': operation(
		'Deletes a Project',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'projects.addActivitySetAssignment': operation(
		'Adds an Activity Set to a Project',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				ACTIVITYSET_ID: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				END_DATE: z.string().min(1).optional(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().optional(),
							RESPONSIBLE_USER_ID: z.int().optional(),
							ASSIGNED_TEAM_ID: z.int().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				ACTIVITYSET_ID: z.int().nullish(),
				START_DATE: z.string().nullish(),
				END_DATE: z.string().nullish(),
				ACTIVITY_ASSIGNMENTS: z
					.array(
						z.looseObject({
							ACTIVITY_ID: z.int().nullish(),
							RESPONSIBLE_USER_ID: z.int().nullish(),
							ASSIGNED_TEAM_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'ACTIVITYSET_ID',
					'START_DATE',
					'END_DATE',
					'ACTIVITY_ASSIGNMENTS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/ActivitySetAssignment`,
			body: a.body,
		}),
	),
	'projects.getEmails': operation(
		"Gets a list of a Project's Emails",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EMAIL_ID: z.int().nullish(),
				EMAIL_FROM: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				EMAIL_DATE_UTC: z.string().nullish(),
				FORMAT: z.string().nullish(),
				SIZE: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUEUED_SEND_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Emails`,
			query: a.query,
		}),
	),
	'projects.getEvents': operation(
		"Gets a Project's Events",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				EVENT_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				LOCATION: z.string().nullish(),
				START_DATE_UTC: z.string().nullish(),
				END_DATE_UTC: z.string().nullish(),
				ALL_DAY: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Events`,
			query: a.query,
		}),
	),
	'projects.getFileAttachments': operation(
		"Gets a Project's File Attachments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			query: a.query,
		}),
	),
	'projects.addFileAttachment': operation(
		'Adds a File Attachment to a Project',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				file: z.base64().min(1),
				file_name: z.string().min(1).optional(),
				content_type: z.string().min(1).optional(),
				file_category_id: z.int().optional(),
			}),
		}),
		z
			.looseObject({
				FILE_ID: z.int().nullish(),
				FILE_NAME: z.string().nullish(),
				CONTENT_TYPE: z.string().nullish(),
				FILE_SIZE: z.int().nullish(),
				FILE_CATEGORY_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				URL: z.string().nullish(),
			})
			.refine((a) => a['FILE_NAME'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/FileAttachments`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'projects.getFollow': operation(
		'Gets a Follow state for a Project',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'projects.addFollow': operation(
		'Start following a Project',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'projects.deleteFollow': operation(
		'Stop following a Project',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'projects.getImage': operation(
		"Gets a Project's Image",
		'read',
		z.strictObject({ id: z.int() }),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Image`,
			download: true,
		}),
	),
	'projects.deleteImage': operation(
		"Deletes a Project's Image",
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Image`,
			empty: [202],
		}),
	),
	'projects.updateImage': operation(
		"Updates a Project's Image",
		'destructive',
		z.strictObject({
			id: z.int(),
			filename: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Image/${encodeURIComponent(String(a['filename']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'projects.getImageField': operation(
		"Gets a Project's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'projects.deleteImageField': operation(
		"Deletes a Project's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'projects.updateImageField': operation(
		"Updates a Project's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'projects.getLinkEmailAddress': operation(
		'Gets the email address to use for linking with the Project',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ EMAIL: z.string().nullish() })
			.refine((a) => ['EMAIL'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/LinkEmailAddress`,
		}),
	),
	'projects.getLinks': operation(
		"Gets a Project's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'projects.updateLink': operation(
		'Updates a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'projects.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'projects.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'projects.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'projects.getMilestones': operation(
		"Gets a list of a Project's Milestones",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Milestones`,
		}),
	),
	'projects.updateMilestone': operation(
		'Updates a Milestone',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1).optional(),
				COMPLETED: z.boolean(),
				DUE_DATE: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				RESPONSIBLE_USER: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Milestones`,
			body: a.body,
		}),
	),
	'projects.addMilestone': operation(
		'Adds a Milestone',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1).optional(),
				COMPLETED: z.boolean(),
				DUE_DATE: z.string().min(1),
				OWNER_USER_ID: z.int().optional(),
				RESPONSIBLE_USER: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				MILESTONE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DUE_DATE: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				PROJECT_ID: z.int().nullish(),
				RESPONSIBLE_USER: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Milestones`,
			body: a.body,
		}),
	),
	'projects.deleteMilestone': operation(
		'Deletes a Milestone',
		'destructive',
		z.strictObject({ id: z.int(), milestoneId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Milestones/${encodeURIComponent(String(a['milestoneId']))}`,
			empty: [202],
		}),
	),
	'projects.getNotes': operation(
		"Gets a Project's Notes",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
		}),
	),
	'projects.updateNotes': operation(
		'Updates a note of a Project',
		'write',
		z.strictObject({
			id: z.int(),
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Notes`,
			query: a.query,
			body: a.body,
		}),
	),
	'projects.addNotes': operation(
		'Adds a Note to a Project',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TITLE: z.string().min(1),
				BODY: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				NOTE_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				BODY: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
			})
			.refine((a) => a['TITLE'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Notes`,
			body: a.body,
		}),
	),
	'projects.updatePipeline': operation(
		'Changes current pipeline for the Project',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PIPELINE_ID: z.int().optional(),
				PIPELINE_STAGE_CHANGE: z
					.looseObject({
						STAGE_ID: z.int().optional(),
						ACTIVITYSET_ASSIGNMENT: z
							.looseObject({
								ACTIVITYSET_ID: z.int().optional(),
								START_DATE: z.string().optional(),
								END_DATE: z.string().optional(),
								ACTIVITY_ASSIGNMENTS: z.array(z.json()).min(1).optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PIPELINE_ID: z.int().nullish(),
				PIPELINE_STAGE_CHANGE: z
					.looseObject({
						STAGE_ID: z.int().nullish(),
						ACTIVITYSET_ASSIGNMENT: z
							.looseObject({
								ACTIVITYSET_ID: z.int().nullish(),
								START_DATE: z.string().nullish(),
								END_DATE: z.string().nullish(),
								ACTIVITY_ASSIGNMENTS: z.array(z.json()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Pipeline`,
			body: a.body,
		}),
	),
	'projects.deletePipeline': operation(
		'Clears pipeline for the Project',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Pipeline`,
			empty: [202],
		}),
	),
	'projects.updatePipelineStage': operation(
		'Changes current pipeline stage for the Project',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				STAGE_ID: z.int().optional(),
				ACTIVITYSET_ASSIGNMENT: z
					.looseObject({
						ACTIVITYSET_ID: z.int().optional(),
						START_DATE: z.string().optional(),
						END_DATE: z.string().optional(),
						ACTIVITY_ASSIGNMENTS: z
							.array(
								z.looseObject({
									ACTIVITY_ID: z.int().optional(),
									RESPONSIBLE_USER_ID: z.int().optional(),
									ASSIGNED_TEAM_ID: z.int().optional(),
								}),
							)
							.min(1)
							.optional(),
					})
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				STAGE_ID: z.int().nullish(),
				ACTIVITYSET_ASSIGNMENT: z
					.looseObject({
						ACTIVITYSET_ID: z.int().nullish(),
						START_DATE: z.string().nullish(),
						END_DATE: z.string().nullish(),
						ACTIVITY_ASSIGNMENTS: z.array(z.json()).nullish(),
					})
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/PipelineStage`,
			body: a.body,
		}),
	),
	'projects.getTags': operation(
		"Gets a Project's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'projects.updateTags': operation(
		"Updates a Project's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'projects.addTag': operation(
		'Adds a Tag to a Project',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'projects.deleteTag': operation(
		'Deletes a Tag from a Project',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'projects.getTasks': operation(
		"Gets a list of a Project's Tasks",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					top: z.int().optional(),
					skip: z.int().optional(),
					brief: z.boolean().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/${encodeURIComponent(String(a['id']))}/Tasks`,
			query: a.query,
		}),
	),
	'projects.getEntitiesBySearch': operation(
		'Gets a filtered list of Projects',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Projects/Search`, query: a.query }),
	),
	'projects.getEntitiesByTag': operation(
		'Gets a list of Projects filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PROJECT_ID: z.int().nullish(),
				PROJECT_NAME: z.string().nullish(),
				STATUS: z.string().nullish(),
				PROJECT_DETAILS: z.string().nullish(),
				STARTED_DATE: z.string().nullish(),
				COMPLETED_DATE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CATEGORY_ID: z.int().nullish(),
				PIPELINE_ID: z.int().nullish(),
				STAGE_ID: z.int().nullish(),
				IMAGE_URL: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				NEXT_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
				LINKED_EMAIL_ADDRESS: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Projects/SearchByTag`,
			query: a.query,
		}),
	),
	'prospects.getEntities': operation(
		'Gets a list of Prospects',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Prospect`, query: a.query }),
	),
	'prospects.updateEntity': operation(
		'Updates a Prospect',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1).optional(),
				LAST_NAME: z.string().min(1).optional(),
				ORGANISATION_NAME: z.string().min(1).optional(),
				TITLE: z.string().min(1).optional(),
				EMAIL_ADDRESS: z.string().min(1),
				PHONE: z.string().min(1).optional(),
				MOBILE: z.string().min(1).optional(),
				FAX: z.string().min(1).optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_STREET: z.string().min(1).optional(),
				ADDRESS_CITY: z.string().min(1).optional(),
				ADDRESS_STATE: z.string().min(1).optional(),
				ADDRESS_POSTCODE: z.string().min(1).optional(),
				ADDRESS_COUNTRY: z.string().min(1).optional(),
				INDUSTRY: z.string().min(1).optional(),
				EMPLOYEE_COUNT: z.int().optional(),
				DESCRIPTION: z.string().min(1).optional(),
				DO_NOT_EMAIL: z.boolean().optional(),
				DO_NOT_CALL: z.boolean().optional(),
				OPTED_OUT: z.boolean().optional(),
				OWNER_USER_ID: z.int().optional(),
				DO_NOT_SYNC: z.boolean().optional(),
				GRADE_PROFILE_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['EMAIL_ADDRESS'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Prospect`, body: a.body }),
	),
	'prospects.addEntity': operation(
		'Adds a Prospect',
		'write',
		z.strictObject({
			body: z.looseObject({
				SALUTATION: z.string().min(1).optional(),
				FIRST_NAME: z.string().min(1).optional(),
				LAST_NAME: z.string().min(1).optional(),
				ORGANISATION_NAME: z.string().min(1).optional(),
				TITLE: z.string().min(1).optional(),
				EMAIL_ADDRESS: z.string().min(1),
				PHONE: z.string().min(1).optional(),
				MOBILE: z.string().min(1).optional(),
				FAX: z.string().min(1).optional(),
				WEBSITE: z.string().min(1).optional(),
				ADDRESS_STREET: z.string().min(1).optional(),
				ADDRESS_CITY: z.string().min(1).optional(),
				ADDRESS_STATE: z.string().min(1).optional(),
				ADDRESS_POSTCODE: z.string().min(1).optional(),
				ADDRESS_COUNTRY: z.string().min(1).optional(),
				INDUSTRY: z.string().min(1).optional(),
				EMPLOYEE_COUNT: z.int().optional(),
				DESCRIPTION: z.string().min(1).optional(),
				DO_NOT_EMAIL: z.boolean().optional(),
				DO_NOT_CALL: z.boolean().optional(),
				OPTED_OUT: z.boolean().optional(),
				OWNER_USER_ID: z.int().optional(),
				DO_NOT_SYNC: z.boolean().optional(),
				GRADE_PROFILE_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['EMAIL_ADDRESS'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Prospect`, body: a.body }),
	),
	'prospects.getEntity': operation(
		'Gets a Prospect',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['EMAIL_ADDRESS'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'prospects.deleteEntity': operation(
		'Deletes a Prospect',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'prospects.getFollow': operation(
		'Gets a Follow state for a Prospect',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'prospects.addFollow': operation(
		'Start following a Prospect',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'prospects.deleteFollow': operation(
		'Stop following a Prospect',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'prospects.getImageField': operation(
		"Gets a Prospect's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'prospects.deleteImageField': operation(
		"Deletes a Prospect's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'prospects.updateImageField': operation(
		"Updates a Prospect's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'prospects.getStaticListMembership': operation(
		"Gets a Prospect's static list memberships",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ LIST_ID: z.int().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/StaticListMembership`,
		}),
	),
	'prospects.updateStaticListMembership': operation(
		"Updates a Prospect's static list memberships",
		'write',
		z.strictObject({
			id: z.int(),
			body: z.array(z.looseObject({ LIST_ID: z.int() })).min(1),
		}),
		z.array(z.looseObject({ LIST_ID: z.int().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/StaticListMembership`,
			body: a.body,
		}),
	),
	'prospects.addStaticListMembership': operation(
		'Adds a Prospect to a static list',
		'write',
		z.strictObject({ id: z.int(), body: z.looseObject({ LIST_ID: z.int() }) }),
		z.array(z.looseObject({ LIST_ID: z.int().nullish() })),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/StaticListMembership`,
			body: a.body,
		}),
	),
	'prospects.deleteStaticListMembership': operation(
		'Removes a Prospect from a static list',
		'destructive',
		z.strictObject({ id: z.int(), body: z.looseObject({ LIST_ID: z.int() }) }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/StaticListMembership`,
			body: a.body,
			empty: [202],
		}),
	),
	'prospects.getTags': operation(
		"Gets a Prospect's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'prospects.updateTags': operation(
		"Updates a Prospect's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'prospects.addTag': operation(
		'Adds a Tag to a Prospect',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'prospects.deleteTag': operation(
		'Deletes a Tag from a Prospect',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Prospect/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'prospects.getEntitiesBySearch': operation(
		'Gets a filtered list of Prospects',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Prospect/Search`, query: a.query }),
	),
	'prospects.getEntitiesByTag': operation(
		'Gets a list of Prospects filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				PROSPECT_ID: z.int().nullish(),
				LEAD_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				SALUTATION: z.string().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				ORGANISATION_NAME: z.string().nullish(),
				TITLE: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				PHONE: z.string().nullish(),
				MOBILE: z.string().nullish(),
				FAX: z.string().nullish(),
				WEBSITE: z.string().nullish(),
				ADDRESS_STREET: z.string().nullish(),
				ADDRESS_CITY: z.string().nullish(),
				ADDRESS_STATE: z.string().nullish(),
				ADDRESS_POSTCODE: z.string().nullish(),
				ADDRESS_COUNTRY: z.string().nullish(),
				INDUSTRY: z.string().nullish(),
				EMPLOYEE_COUNT: z.int().nullish(),
				SCORE: z.int().nullish(),
				GRADE: z.string().nullish(),
				DESCRIPTION: z.string().nullish(),
				DO_NOT_EMAIL: z.boolean().nullish(),
				DO_NOT_CALL: z.boolean().nullish(),
				OPTED_OUT: z.boolean().nullish(),
				LAST_ACTIVITY_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				DO_NOT_SYNC: z.boolean().nullish(),
				LEAD_CONVERSION_DATE_UTC: z.string().nullish(),
				GRADE_PROFILE_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Prospect/SearchByTag`,
			query: a.query,
		}),
	),
	'quotes.getEntities': operation(
		'Gets a list of Quotes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Quotation`, query: a.query }),
	),
	'quotes.updateEntity': operation(
		'Updates a Quote',
		'write',
		z.strictObject({
			body: z.looseObject({
				QUOTATION_NAME: z.string().min(1),
				OPPORTUNITY_ID: z.int(),
				CONTACT_ID: z.int().optional(),
				ORGANISATION_ID: z.int().optional(),
				PRICEBOOK_ID: z.int().optional(),
				QUOTATION_DESCRIPTION: z.string().min(1).optional(),
				QUOTATION_PHONE: z.string().min(1).optional(),
				QUOTATION_EMAIL: z.string().min(1).optional(),
				QUOTATION_FAX: z.string().min(1).optional(),
				QUOTE_STATUS: z.string().min(1).optional(),
				QUOTATION_EXPIRATION_DATE: z.string().min(1).optional(),
				IS_SYNCING: z.boolean().optional(),
				SHIPPING_HANDLING: z.number().optional(),
				TAX: z.number().optional(),
				ADDRESS_BILLING_NAME: z.string().min(1).optional(),
				ADDRESS_BILLING_STREET: z.string().min(1).optional(),
				ADDRESS_BILLING_CITY: z.string().min(1).optional(),
				ADDRESS_BILLING_STATE: z.string().min(1).optional(),
				ADDRESS_BILLING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_BILLING_COUNTRY: z.string().min(1).optional(),
				ADDRESS_SHIPPING_NAME: z.string().min(1).optional(),
				ADDRESS_SHIPPING_STREET: z.string().min(1).optional(),
				ADDRESS_SHIPPING_CITY: z.string().min(1).optional(),
				ADDRESS_SHIPPING_STATE: z.string().min(1).optional(),
				ADDRESS_SHIPPING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIPPING_COUNTRY: z.string().min(1).optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['QUOTATION_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Quotation`, body: a.body }),
	),
	'quotes.addEntity': operation(
		'Adds a Quote',
		'write',
		z.strictObject({
			body: z.looseObject({
				QUOTATION_NAME: z.string().min(1),
				OPPORTUNITY_ID: z.int(),
				CONTACT_ID: z.int().optional(),
				ORGANISATION_ID: z.int().optional(),
				PRICEBOOK_ID: z.int().optional(),
				QUOTATION_DESCRIPTION: z.string().min(1).optional(),
				QUOTATION_PHONE: z.string().min(1).optional(),
				QUOTATION_EMAIL: z.string().min(1).optional(),
				QUOTATION_FAX: z.string().min(1).optional(),
				QUOTE_STATUS: z.string().min(1).optional(),
				QUOTATION_EXPIRATION_DATE: z.string().min(1).optional(),
				IS_SYNCING: z.boolean().optional(),
				SHIPPING_HANDLING: z.number().optional(),
				TAX: z.number().optional(),
				ADDRESS_BILLING_NAME: z.string().min(1).optional(),
				ADDRESS_BILLING_STREET: z.string().min(1).optional(),
				ADDRESS_BILLING_CITY: z.string().min(1).optional(),
				ADDRESS_BILLING_STATE: z.string().min(1).optional(),
				ADDRESS_BILLING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_BILLING_COUNTRY: z.string().min(1).optional(),
				ADDRESS_SHIPPING_NAME: z.string().min(1).optional(),
				ADDRESS_SHIPPING_STREET: z.string().min(1).optional(),
				ADDRESS_SHIPPING_CITY: z.string().min(1).optional(),
				ADDRESS_SHIPPING_STATE: z.string().min(1).optional(),
				ADDRESS_SHIPPING_POSTCODE: z.string().min(1).optional(),
				ADDRESS_SHIPPING_COUNTRY: z.string().min(1).optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['QUOTATION_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Quotation`, body: a.body }),
	),
	'quotes.getEntity': operation(
		'Gets a Quote',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['QUOTATION_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'quotes.deleteEntity': operation(
		'Deletes a Quote',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'quotes.getFollow': operation(
		'Gets a Follow state for a Quote',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'quotes.addFollow': operation(
		'Start following a Quote',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'quotes.deleteFollow': operation(
		'Stop following a Quote',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'quotes.getImageField': operation(
		"Gets a Quote's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'quotes.deleteImageField': operation(
		"Deletes a Quote's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'quotes.updateImageField': operation(
		"Updates a Quote's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'quotes.generateMergeDocument': operation(
		'Generates a new Merge Document',
		'destructive',
		z.strictObject({
			id: z.int(),
			documentTemplateId: z.int(),
			query: z
				.strictObject({ format: z.string().min(1).optional() })
				.optional(),
		}),
		z.array(
			z.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/MergeDocument/${encodeURIComponent(String(a['documentTemplateId']))}`,
			query: a.query,
		}),
	),
	'quotes.getChildEntities': operation(
		'Gets a list of Quote Documents of a Quote',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				QUOTE_DOCUMENT_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				FILE_NAME: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				QUOTE_ID: z.string().nullish(),
				FILE_ID: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationDocument`,
		}),
	),
	'quotes.deleteChildEntity': operation(
		'Deletes a Quote Document of a Quote',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationDocument/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'quotes.getChildEntitiesGet': operation(
		'Gets a list of Quote Products of a Quote',
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationLineItem`,
		}),
	),
	'quotes.updateChildEntity': operation(
		'Updates a Quote Product of a Quote',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				DESCRIPTION: z.string().min(1).optional(),
				CURRENCY_CODE: z.string().min(1).optional(),
				QUANTITY: z.number(),
				UNIT_PRICE: z.number(),
				DISCOUNT: z.number().optional(),
				SORT_ORDER: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationLineItem`,
			body: a.body,
		}),
	),
	'quotes.addChildEntity': operation(
		'Adds a Quote Product to a Quote',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				DESCRIPTION: z.string().min(1).optional(),
				CURRENCY_CODE: z.string().min(1).optional(),
				QUANTITY: z.number(),
				UNIT_PRICE: z.number(),
				DISCOUNT: z.number().optional(),
				SORT_ORDER: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationLineItem`,
			body: a.body,
		}),
	),
	'quotes.deleteChildEntityDelete': operation(
		'Deletes a Quote Product of a Quote',
		'destructive',
		z.strictObject({ id: z.int(), childEntityId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/QuotationLineItem/${encodeURIComponent(String(a['childEntityId']))}`,
			empty: [202],
		}),
	),
	'quotes.syncQuotationToOpportunity': operation(
		'Sync Quote to an Opportunity',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Quotation/${encodeURIComponent(String(a['id']))}/Sync`,
		}),
	),
	'quotes.getEntitiesBySearch': operation(
		'Gets a filtered list of Quotes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				QUOTE_ID: z.int().nullish(),
				QUOTATION_NAME: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				PRICEBOOK_ID: z.int().nullish(),
				QUOTATION_NUMBER: z.string().nullish(),
				QUOTATION_DESCRIPTION: z.string().nullish(),
				QUOTATION_PHONE: z.string().nullish(),
				QUOTATION_EMAIL: z.string().nullish(),
				QUOTATION_FAX: z.string().nullish(),
				QUOTE_STATUS: z.string().nullish(),
				QUOTATION_EXPIRATION_DATE: z.string().nullish(),
				LINE_ITEM_COUNT: z.int().nullish(),
				IS_SYNCING: z.boolean().nullish(),
				QUOTATION_CURRENCY_CODE: z.string().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				SHIPPING_HANDLING: z.number().nullish(),
				TAX: z.number().nullish(),
				GRAND_TOTAL: z.number().nullish(),
				ADDRESS_BILLING_NAME: z.string().nullish(),
				ADDRESS_BILLING_STREET: z.string().nullish(),
				ADDRESS_BILLING_CITY: z.string().nullish(),
				ADDRESS_BILLING_STATE: z.string().nullish(),
				ADDRESS_BILLING_POSTCODE: z.string().nullish(),
				ADDRESS_BILLING_COUNTRY: z.string().nullish(),
				ADDRESS_SHIPPING_NAME: z.string().nullish(),
				ADDRESS_SHIPPING_STREET: z.string().nullish(),
				ADDRESS_SHIPPING_CITY: z.string().nullish(),
				ADDRESS_SHIPPING_STATE: z.string().nullish(),
				ADDRESS_SHIPPING_POSTCODE: z.string().nullish(),
				ADDRESS_SHIPPING_COUNTRY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Quotation/Search`, query: a.query }),
	),
	'quoteProducts.getEntities': operation(
		'Gets a list of Quote Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/QuotationLineItem`, query: a.query }),
	),
	'quoteProducts.getEntity': operation(
		'Gets a Quote Product',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['QUOTE_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/QuotationLineItem/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'quoteProducts.getImageField': operation(
		"Gets a Quote Product's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/QuotationLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'quoteProducts.deleteImageField': operation(
		"Deletes a Quote Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/QuotationLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'quoteProducts.updateImageField': operation(
		"Updates a Quote Product's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/QuotationLineItem/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'quoteProducts.getEntitiesBySearch': operation(
		'Gets a filtered list of Quote Products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				QUOTATION_ITEM_ID: z.int().nullish(),
				QUOTE_ID: z.int().nullish(),
				OPPORTUNITY_ITEM_ID: z.int().nullish(),
				PRICEBOOK_ENTRY_ID: z.int().nullish(),
				DESCRIPTION: z.string().nullish(),
				CURRENCY_CODE: z.string().nullish(),
				QUANTITY: z.number().nullish(),
				LIST_PRICE: z.number().nullish(),
				UNIT_PRICE: z.number().nullish(),
				SUBTOTAL: z.number().nullish(),
				DISCOUNT: z.number().nullish(),
				TOTAL_PRICE: z.number().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				SORT_ORDER: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/QuotationLineItem/Search`,
			query: a.query,
		}),
	),
	'relationships.getRelationships': operation(
		'Gets a list of Relationships',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				RELATIONSHIP_ID: z.int().nullish(),
				FORWARD_TITLE: z.string().nullish(),
				FORWARD: z.string().nullish(),
				REVERSE_TITLE: z.string().nullish(),
				REVERSE: z.string().nullish(),
				FOR_CONTACTS: z.boolean().nullish(),
				FOR_ORGANISATIONS: z.boolean().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Relationships`, query: a.query }),
	),
	'tags.getTags': operation(
		'Gets a list of Tags used for a record type',
		'read',
		z.strictObject({
			query: z.strictObject({
				record_type: z.string().min(1),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({ method: 'GET', path: `/v3.1/Tags`, query: a.query }),
	),
	'taskCategories.getTaskCategories': operation(
		'Gets a list of Task Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/TaskCategories`, query: a.query }),
	),
	'taskCategories.updateTaskCategory': operation(
		'Updates a Task Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/TaskCategories`, body: a.body }),
	),
	'taskCategories.addTaskCategory': operation(
		'Adds a Task Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				CATEGORY_ID: z.int().optional(),
				CATEGORY_NAME: z.string().min(1),
				ACTIVE: z.boolean().optional(),
				BACKGROUND_COLOR: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/TaskCategories`, body: a.body }),
	),
	'taskCategories.getTaskCategory': operation(
		'Gets a Task Category',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				CATEGORY_ID: z.int().nullish(),
				CATEGORY_NAME: z.string().nullish(),
				ACTIVE: z.boolean().nullish(),
				BACKGROUND_COLOR: z.string().nullish(),
			})
			.refine((a) => a['CATEGORY_NAME'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/TaskCategories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'taskCategories.deleteTaskCategory': operation(
		'Deactivates a Task Category',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/TaskCategories/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'tasks.getEntities': operation(
		'Gets a list of Tasks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Tasks`, query: a.query }),
	),
	'tasks.updateEntity': operation(
		'Updates a Task',
		'write',
		z.strictObject({
			body: z.looseObject({
				TITLE: z.string().min(1),
				CATEGORY_ID: z.int().optional(),
				DUE_DATE: z.string().min(1).optional(),
				COMPLETED: z.boolean(),
				DETAILS: z.string().min(1).optional(),
				STATUS: z.string().min(1).optional(),
				PRIORITY: z.int().optional(),
				PERCENT_COMPLETE: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				MILESTONE_ID: z.int().optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				OWNER_USER_ID: z.int(),
				EMAIL_ID: z.int().optional(),
				PROJECT_ID: z.int().optional(),
				REMINDER_DATE_UTC: z.string().min(1).optional(),
				OWNER_VISIBLE: z.boolean().optional(),
				PARENT_TASK_ID: z.int().optional(),
				RECURRENCE: z.string().min(1).optional(),
				OPPORTUNITY_ID: z.int().optional(),
				ASSIGNED_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['TASK_ID'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Tasks`, body: a.body }),
	),
	'tasks.addEntity': operation(
		'Adds a Task',
		'write',
		z.strictObject({
			body: z.looseObject({
				TITLE: z.string().min(1),
				CATEGORY_ID: z.int().optional(),
				DUE_DATE: z.string().min(1).optional(),
				COMPLETED: z.boolean(),
				DETAILS: z.string().min(1).optional(),
				STATUS: z.string().min(1).optional(),
				PRIORITY: z.int().optional(),
				PERCENT_COMPLETE: z.int().optional(),
				START_DATE: z.string().min(1).optional(),
				MILESTONE_ID: z.int().optional(),
				RESPONSIBLE_USER_ID: z.int().optional(),
				OWNER_USER_ID: z.int(),
				EMAIL_ID: z.int().optional(),
				PROJECT_ID: z.int().optional(),
				REMINDER_DATE_UTC: z.string().min(1).optional(),
				OWNER_VISIBLE: z.boolean().optional(),
				PARENT_TASK_ID: z.int().optional(),
				RECURRENCE: z.string().min(1).optional(),
				OPPORTUNITY_ID: z.int().optional(),
				ASSIGNED_TEAM_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['TASK_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Tasks`, body: a.body }),
	),
	'tasks.getEntity': operation(
		'Gets a Task',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['TASK_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'tasks.deleteEntity': operation(
		'Deletes a Task',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'tasks.getComments': operation(
		"Gets a Task's Comments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Comments`,
			query: a.query,
		}),
	),
	'tasks.addComment': operation(
		'Adds a Comment to a Task',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				BODY: z.string().min(1).optional(),
				OWNER_USER_ID: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				COMMENT_ID: z.int().nullish(),
				BODY: z.string().nullish(),
				OWNER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Comments`,
			body: a.body,
		}),
	),
	'tasks.getFollow': operation(
		'Gets a Follow state for a Task',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'tasks.addFollow': operation(
		'Start following a Task',
		'write',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'tasks.deleteFollow': operation(
		'Stop following a Task',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'tasks.getImageField': operation(
		"Gets a Task's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'tasks.deleteImageField': operation(
		"Deletes a Task's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'tasks.updateImageField': operation(
		"Updates a Task's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'tasks.getLinks': operation(
		"Gets a Task's Links",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(
			z.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Links`,
		}),
	),
	'tasks.addLink': operation(
		'Adds a Link',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				LINK_ID: z.int().optional(),
				OBJECT_NAME: z.string().min(1).optional(),
				OBJECT_ID: z.int().optional(),
				LINK_OBJECT_NAME: z.string().min(1).optional(),
				LINK_OBJECT_ID: z.int().optional(),
				ROLE: z.string().min(1).optional(),
				DETAILS: z.string().min(1).optional(),
				RELATIONSHIP_ID: z.int().optional(),
				IS_FORWARD: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				LINK_ID: z.int().nullish(),
				OBJECT_NAME: z.string().nullish(),
				OBJECT_ID: z.int().nullish(),
				LINK_OBJECT_NAME: z.string().nullish(),
				LINK_OBJECT_ID: z.int().nullish(),
				ROLE: z.string().nullish(),
				DETAILS: z.string().nullish(),
				RELATIONSHIP_ID: z.int().nullish(),
				IS_FORWARD: z.boolean().nullish(),
			})
			.refine((a) =>
				[
					'LINK_ID',
					'OBJECT_NAME',
					'OBJECT_ID',
					'LINK_OBJECT_NAME',
					'LINK_OBJECT_ID',
					'ROLE',
					'DETAILS',
					'RELATIONSHIP_ID',
					'IS_FORWARD',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Links`,
			body: a.body,
		}),
	),
	'tasks.deleteLink': operation(
		'Deletes a Link',
		'destructive',
		z.strictObject({ id: z.int(), linkId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Tasks/${encodeURIComponent(String(a['id']))}/Links/${encodeURIComponent(String(a['linkId']))}`,
			empty: [202],
		}),
	),
	'tasks.getEntitiesBySearch': operation(
		'Gets a filtered list of Tasks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TASK_ID: z.int().nullish(),
				TITLE: z.string().nullish(),
				CATEGORY_ID: z.int().nullish(),
				DUE_DATE: z.string().nullish(),
				COMPLETED_DATE_UTC: z.string().nullish(),
				COMPLETED: z.boolean().nullish(),
				DETAILS: z.string().nullish(),
				STATUS: z.string().nullish(),
				PRIORITY: z.int().nullish(),
				PERCENT_COMPLETE: z.int().nullish(),
				START_DATE: z.string().nullish(),
				MILESTONE_ID: z.int().nullish(),
				RESPONSIBLE_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				EMAIL_ID: z.int().nullish(),
				PROJECT_ID: z.int().nullish(),
				REMINDER_DATE_UTC: z.string().nullish(),
				REMINDER_SENT: z.boolean().nullish(),
				OWNER_VISIBLE: z.boolean().nullish(),
				STAGE_ID: z.int().nullish(),
				ASSIGNED_BY_USER_ID: z.int().nullish(),
				PARENT_TASK_ID: z.int().nullish(),
				RECURRENCE: z.string().nullish(),
				OPPORTUNITY_ID: z.int().nullish(),
				ASSIGNED_TEAM_ID: z.int().nullish(),
				ASSIGNED_DATE_UTC: z.string().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				LINKS: z
					.array(
						z.looseObject({
							LINK_ID: z.int().nullish(),
							OBJECT_NAME: z.string().nullish(),
							OBJECT_ID: z.int().nullish(),
							LINK_OBJECT_NAME: z.string().nullish(),
							LINK_OBJECT_ID: z.int().nullish(),
							ROLE: z.string().nullish(),
							DETAILS: z.string().nullish(),
							RELATIONSHIP_ID: z.int().nullish(),
							IS_FORWARD: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Tasks/Search`, query: a.query }),
	),
	'teamMembers.getTeamMembers': operation(
		'Gets a list of Team Members',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				PERMISSION_ID: z.int().nullish(),
				TEAM_ID: z.int().nullish(),
				MEMBER_USER_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/TeamMembers`, query: a.query }),
	),
	'teamMembers.addTeamMember': operation(
		'Adds a new Team Member',
		'write',
		z.strictObject({
			body: z.looseObject({
				PERMISSION_ID: z.int().optional(),
				TEAM_ID: z.int().optional(),
				MEMBER_USER_ID: z.int(),
			}),
		}),
		z
			.looseObject({
				PERMISSION_ID: z.int().nullish(),
				TEAM_ID: z.int().nullish(),
				MEMBER_USER_ID: z.int().nullish(),
			})
			.refine((a) => a['MEMBER_USER_ID'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/TeamMembers`, body: a.body }),
	),
	'teamMembers.getTeamMember': operation(
		'Gets a Team Member',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				PERMISSION_ID: z.int().nullish(),
				TEAM_ID: z.int().nullish(),
				MEMBER_USER_ID: z.int().nullish(),
			})
			.refine((a) => a['MEMBER_USER_ID'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/TeamMembers/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'teamMembers.deleteTeamMember': operation(
		'Deletes a Team Member',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/TeamMembers/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'teams.getTeams': operation(
		'Gets a list of Teams.',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TEAM_ID: z.int().nullish(),
				TEAM_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().nullish(),
							TEAM_ID: z.int().nullish(),
							MEMBER_USER_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Teams`, query: a.query }),
	),
	'teams.updateTeam': operation(
		'Updates a Team',
		'write',
		z.strictObject({
			query: z.strictObject({ brief: z.boolean().optional() }).optional(),
			body: z.looseObject({
				TEAM_ID: z.int().optional(),
				TEAM_NAME: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().optional(),
							TEAM_ID: z.int().optional(),
							MEMBER_USER_ID: z.int(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TEAM_ID: z.int().nullish(),
				TEAM_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().nullish(),
							TEAM_ID: z.int().nullish(),
							MEMBER_USER_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'TEAM_ID',
					'TEAM_NAME',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
					'TEAMMEMBERS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Teams`,
			query: a.query,
			body: a.body,
		}),
	),
	'teams.addTeam': operation(
		'Adds a Team',
		'write',
		z.strictObject({
			body: z.looseObject({
				TEAM_ID: z.int().optional(),
				TEAM_NAME: z.string().min(1).optional(),
				DATE_CREATED_UTC: z.string().min(1).optional(),
				DATE_UPDATED_UTC: z.string().min(1).optional(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().optional(),
							TEAM_ID: z.int().optional(),
							MEMBER_USER_ID: z.int(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TEAM_ID: z.int().nullish(),
				TEAM_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().nullish(),
							TEAM_ID: z.int().nullish(),
							MEMBER_USER_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'TEAM_ID',
					'TEAM_NAME',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
					'TEAMMEMBERS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({ method: 'POST', path: `/v3.1/Teams`, body: a.body }),
	),
	'teams.getTeam': operation(
		'Gets a Team',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				TEAM_ID: z.int().nullish(),
				TEAM_NAME: z.string().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TEAMMEMBERS: z
					.array(
						z.looseObject({
							PERMISSION_ID: z.int().nullish(),
							TEAM_ID: z.int().nullish(),
							MEMBER_USER_ID: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				[
					'TEAM_ID',
					'TEAM_NAME',
					'DATE_CREATED_UTC',
					'DATE_UPDATED_UTC',
					'TEAMMEMBERS',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Teams/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'teams.deleteTeam': operation(
		'Deletes a Team',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Teams/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'teams.addTeamMember': operation(
		'Adds a Team Member',
		'write',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				PERMISSION_ID: z.int().optional(),
				TEAM_ID: z.int().optional(),
				MEMBER_USER_ID: z.int(),
			}),
		}),
		z
			.looseObject({
				PERMISSION_ID: z.int().nullish(),
				TEAM_ID: z.int().nullish(),
				MEMBER_USER_ID: z.int().nullish(),
			})
			.refine((a) => a['MEMBER_USER_ID'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Teams/${encodeURIComponent(String(a['id']))}/TeamMembers`,
			body: a.body,
		}),
	),
	'teams.deleteTeamMember': operation(
		'Deletes a Team Member',
		'destructive',
		z.strictObject({ id: z.int(), permissionId: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Teams/${encodeURIComponent(String(a['id']))}/TeamMembers/${encodeURIComponent(String(a['permissionId']))}`,
			empty: [202],
		}),
	),
	'tickets.getEntities': operation(
		'Gets a list of Tickets',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Ticket`, query: a.query }),
	),
	'tickets.updateEntity': operation(
		'Updates a Ticket',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				ORGANISATION_ID: z.int().optional(),
				TICKET_TYPE: z.string().min(1).optional(),
				SUBJECT: z.string().min(1),
				TICKET_STATUS: z.string().min(1),
				PRIORITY: z.string().min(1).optional(),
				TO_EMAIL_ADDRESS: z.string().min(1).optional(),
				CONTACT_ID: z.int(),
				OWNER_USER_ID: z.int().optional(),
				BRAND_ID: z.int().optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['SUBJECT'] != null),
		(a) => ({ method: 'PUT', path: `/v3.1/Ticket`, body: a.body }),
	),
	'tickets.addEntity': operation(
		'Adds a Ticket',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				ORGANISATION_ID: z.int().optional(),
				TICKET_TYPE: z.string().min(1).optional(),
				SUBJECT: z.string().min(1),
				TICKET_STATUS: z.string().min(1),
				PRIORITY: z.string().min(1).optional(),
				TO_EMAIL_ADDRESS: z.string().min(1).optional(),
				CONTACT_ID: z.int(),
				OWNER_USER_ID: z.int().optional(),
				BRAND_ID: z.int().optional(),
				TicketCommentBodyHtml: z.string().min(1).optional(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().optional(),
							FIELD_VALUE: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['SUBJECT'] != null),
		(a) => ({ method: 'POST', path: `/v3.1/Ticket`, body: a.body }),
	),
	'tickets.getEntity': operation(
		'Gets a Ticket',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			})
			.refine((a) => a['SUBJECT'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'tickets.deleteEntity': operation(
		'Deletes a Ticket',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}`,
			empty: [202],
		}),
	),
	'tickets.getComments': operation(
		"Gets a Ticket's Comments",
		'read',
		z.strictObject({
			id: z.int(),
			query: z
				.strictObject({
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TICKET_COMMENT_ID: z.int().nullish(),
				TICKET_ID: z.int().nullish(),
				BODY_HTML: z.string().nullish(),
				PUBLIC_COMMENT: z.boolean().nullish(),
				CHANNEL: z.string().nullish(),
				AUTHOR_CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Comments`,
			query: a.query,
		}),
	),
	'tickets.addComment': operation(
		'Adds a Comment to a Ticket',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({
				TICKET_ID: z.int().optional(),
				BODY_HTML: z.string().min(1).optional(),
				PUBLIC_COMMENT: z.boolean(),
				CHANNEL: z.string().min(1),
				AUTHOR_CONTACT_ID: z.int().optional(),
				CREATED_USER_ID: z.int().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				TICKET_COMMENT_ID: z.int().nullish(),
				TICKET_ID: z.int().nullish(),
				BODY_HTML: z.string().nullish(),
				PUBLIC_COMMENT: z.boolean().nullish(),
				CHANNEL: z.string().nullish(),
				AUTHOR_CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Comments`,
			body: a.body,
		}),
	),
	'tickets.getFollow': operation(
		'Gets a Follow state for a Ticket',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'tickets.addFollow': operation(
		'Start following a Ticket',
		'destructive',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({ FOLLOWING: z.boolean().nullish() })
			.refine((a) => ['FOLLOWING'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Follow`,
		}),
	),
	'tickets.deleteFollow': operation(
		'Stop following a Ticket',
		'destructive',
		z.strictObject({ id: z.int() }),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Follow`,
			empty: [202],
		}),
	),
	'tickets.getImageField': operation(
		"Gets a Ticket's Custom Image Field",
		'read',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ base64: z.base64().min(1) }),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			download: true,
		}),
	),
	'tickets.deleteImageField': operation(
		"Deletes a Ticket's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}`,
			empty: [202],
		}),
	),
	'tickets.updateImageField': operation(
		"Updates a Ticket's Custom Image Field",
		'destructive',
		z.strictObject({
			id: z.int(),
			fieldName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.string().min(1),
		}),
		z.array(
			z.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/ImageField/${encodeURIComponent(String(a['fieldName']))}/${encodeURIComponent(String(a['fileName']))}`,
			body: a.body,
			encoding: 'binary',
		}),
	),
	'tickets.addMerge': operation(
		'Merges the Ticket into another Ticket',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TARGET_TICKET_NUMBER: z.int().optional() }),
		}),
		z.array(
			z.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Merge`,
			body: a.body,
		}),
	),
	'tickets.getTags': operation(
		"Gets a Ticket's Tags",
		'read',
		z.strictObject({ id: z.int() }),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Tags`,
		}),
	),
	'tickets.updateTags': operation(
		"Updates a Ticket's Tags",
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.array(z.looseObject({ TAG_NAME: z.string().nullish() })),
		(a) => ({
			method: 'PUT',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'tickets.addTag': operation(
		'Adds a Tag to a Ticket',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z
			.looseObject({ TAG_NAME: z.string().nullish() })
			.refine((a) => ['TAG_NAME'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
		}),
	),
	'tickets.deleteTag': operation(
		'Deletes a Tag from a Ticket',
		'destructive',
		z.strictObject({
			id: z.int(),
			body: z.looseObject({ TAG_NAME: z.string().min(1).optional() }),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3.1/Ticket/${encodeURIComponent(String(a['id']))}/Tags`,
			body: a.body,
			empty: [202],
		}),
	),
	'tickets.getEntitiesBySearch': operation(
		'Gets a filtered list of Tickets',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					brief: z.boolean().optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Ticket/Search`, query: a.query }),
	),
	'tickets.getEntitiesByTag': operation(
		'Gets a list of Tickets filtered by tags',
		'read',
		z.strictObject({
			query: z.strictObject({
				tagName: z.string().min(1),
				brief: z.boolean().optional(),
				skip: z.int().optional(),
				top: z.int().optional(),
				count_total: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				TICKET_ID: z.int().nullish(),
				ORGANISATION_ID: z.int().nullish(),
				TICKET_TYPE: z.string().nullish(),
				SUBJECT: z.string().nullish(),
				TICKET_STATUS: z.string().nullish(),
				PRIORITY: z.string().nullish(),
				TO_EMAIL_ADDRESS: z.string().nullish(),
				CONTACT_ID: z.int().nullish(),
				CREATED_USER_ID: z.int().nullish(),
				OWNER_USER_ID: z.int().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				TICKET_NUMBER: z.string().nullish(),
				SOURCE: z.string().nullish(),
				DATE_SOLVED_UTC: z.string().nullish(),
				DATE_CLOSED_UTC: z.string().nullish(),
				BRAND_ID: z.int().nullish(),
				TicketCommentBodyHtml: z.string().nullish(),
				CUSTOMFIELDS: z
					.array(
						z.looseObject({
							FIELD_NAME: z.string().nullish(),
							FIELD_VALUE: z.json().nullish(),
						}),
					)
					.nullish(),
				TAGS: z
					.array(z.looseObject({ TAG_NAME: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Ticket/SearchByTag`,
			query: a.query,
		}),
	),
	'users.getUsers': operation(
		'Gets a list of Users',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				USER_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				TIMEZONE_ID: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				EMAIL_DROPBOX_IDENTIFIER: z.string().nullish(),
				EMAIL_DROPBOX_ADDRESS: z.string().nullish(),
				ADMINISTRATOR: z.boolean().nullish(),
				ACCOUNT_OWNER: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				USER_CURRENCY: z.string().nullish(),
				CONTACT_DISPLAY: z.string().nullish(),
				CONTACT_ORDER: z.string().nullish(),
				TASK_WEEK_START: z.int().nullish(),
				INSTANCE_ID: z.int().nullish(),
				PROFILE_ID: z.int().nullish(),
				ROLE_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Users`, query: a.query }),
	),
	'users.getUser': operation(
		'Gets a User',
		'read',
		z.strictObject({ id: z.int() }),
		z
			.looseObject({
				USER_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				TIMEZONE_ID: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				EMAIL_DROPBOX_IDENTIFIER: z.string().nullish(),
				EMAIL_DROPBOX_ADDRESS: z.string().nullish(),
				ADMINISTRATOR: z.boolean().nullish(),
				ACCOUNT_OWNER: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				USER_CURRENCY: z.string().nullish(),
				CONTACT_DISPLAY: z.string().nullish(),
				CONTACT_ORDER: z.string().nullish(),
				TASK_WEEK_START: z.int().nullish(),
				INSTANCE_ID: z.int().nullish(),
				PROFILE_ID: z.int().nullish(),
				ROLE_ID: z.int().nullish(),
			})
			.refine((a) =>
				[
					'USER_ID',
					'CONTACT_ID',
					'FIRST_NAME',
					'LAST_NAME',
					'TIMEZONE_ID',
					'EMAIL_ADDRESS',
					'EMAIL_DROPBOX_IDENTIFIER',
					'EMAIL_DROPBOX_ADDRESS',
					'ADMINISTRATOR',
					'ACCOUNT_OWNER',
					'ACTIVE',
					'DATE_CREATED_UTC',
				].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v3.1/Users/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'users.getUsersBySearch': operation(
		'Gets a filtered list of Users',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					field_name: z.string().min(1).optional(),
					field_value: z.string().min(1).optional(),
					updated_after_utc: z.string().min(1).optional(),
					skip: z.int().optional(),
					top: z.int().optional(),
					count_total: z.boolean().optional(),
				})
				.optional(),
		}),
		z.array(
			z.looseObject({
				USER_ID: z.int().nullish(),
				CONTACT_ID: z.int().nullish(),
				FIRST_NAME: z.string().nullish(),
				LAST_NAME: z.string().nullish(),
				TIMEZONE_ID: z.string().nullish(),
				EMAIL_ADDRESS: z.string().nullish(),
				EMAIL_DROPBOX_IDENTIFIER: z.string().nullish(),
				EMAIL_DROPBOX_ADDRESS: z.string().nullish(),
				ADMINISTRATOR: z.boolean().nullish(),
				ACCOUNT_OWNER: z.boolean().nullish(),
				ACTIVE: z.boolean().nullish(),
				DATE_CREATED_UTC: z.string().nullish(),
				DATE_UPDATED_UTC: z.string().nullish(),
				USER_CURRENCY: z.string().nullish(),
				CONTACT_DISPLAY: z.string().nullish(),
				CONTACT_ORDER: z.string().nullish(),
				TASK_WEEK_START: z.int().nullish(),
				INSTANCE_ID: z.int().nullish(),
				PROFILE_ID: z.int().nullish(),
				ROLE_ID: z.int().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v3.1/Users/Search`, query: a.query }),
	),
};
export const insightlyEndpoints = {
	users: {
		getUserMe: operations['users.getUserMe'].endpoint,
		getUsers: operations['users.getUsers'].endpoint,
		getUser: operations['users.getUser'].endpoint,
		getUsersBySearch: operations['users.getUsersBySearch'].endpoint,
	},
	customObjectsRecords: {
		getEntities: operations['customObjectsRecords.getEntities'].endpoint,
		updateEntity: operations['customObjectsRecords.updateEntity'].endpoint,
		addEntity: operations['customObjectsRecords.addEntity'].endpoint,
		getEntity: operations['customObjectsRecords.getEntity'].endpoint,
		deleteEntity: operations['customObjectsRecords.deleteEntity'].endpoint,
		getFileAttachments:
			operations['customObjectsRecords.getFileAttachments'].endpoint,
		addFileAttachment:
			operations['customObjectsRecords.addFileAttachment'].endpoint,
		generateMergeDocument:
			operations['customObjectsRecords.generateMergeDocument'].endpoint,
		getTranslation: operations['customObjectsRecords.getTranslation'].endpoint,
		updateTranslation:
			operations['customObjectsRecords.updateTranslation'].endpoint,
		addTranslation: operations['customObjectsRecords.addTranslation'].endpoint,
		getEntitiesBySearch:
			operations['customObjectsRecords.getEntitiesBySearch'].endpoint,
	},
	activitySets: {
		getActivitySets: operations['activitySets.getActivitySets'].endpoint,
		getActivitySet: operations['activitySets.getActivitySet'].endpoint,
	},
	comments: {
		updateEntity: operations['comments.updateEntity'].endpoint,
		deleteEntity: operations['comments.deleteEntity'].endpoint,
		getFileAttachments: operations['comments.getFileAttachments'].endpoint,
		addFileAttachment: operations['comments.addFileAttachment'].endpoint,
	},
	forumComments: {
		getEntities: operations['forumComments.getEntities'].endpoint,
		updateEntity: operations['forumComments.updateEntity'].endpoint,
		addEntity: operations['forumComments.addEntity'].endpoint,
		getEntity: operations['forumComments.getEntity'].endpoint,
		getFollow: operations['forumComments.getFollow'].endpoint,
		addFollow: operations['forumComments.addFollow'].endpoint,
		deleteFollow: operations['forumComments.deleteFollow'].endpoint,
		getEntitiesBySearch:
			operations['forumComments.getEntitiesBySearch'].endpoint,
	},
	forums: {
		getEntities: operations['forums.getEntities'].endpoint,
		updateEntity: operations['forums.updateEntity'].endpoint,
		addEntity: operations['forums.addEntity'].endpoint,
		getEntity: operations['forums.getEntity'].endpoint,
		getChildEntities: operations['forums.getChildEntities'].endpoint,
		updateChildEntity: operations['forums.updateChildEntity'].endpoint,
		addChildEntity: operations['forums.addChildEntity'].endpoint,
		deleteChildEntity: operations['forums.deleteChildEntity'].endpoint,
		getFollow: operations['forums.getFollow'].endpoint,
		addFollow: operations['forums.addFollow'].endpoint,
		deleteFollow: operations['forums.deleteFollow'].endpoint,
		getEntitiesBySearch: operations['forums.getEntitiesBySearch'].endpoint,
	},
	forumPosts: {
		getEntities: operations['forumPosts.getEntities'].endpoint,
		updateEntity: operations['forumPosts.updateEntity'].endpoint,
		addEntity: operations['forumPosts.addEntity'].endpoint,
		getEntity: operations['forumPosts.getEntity'].endpoint,
		getChildEntities: operations['forumPosts.getChildEntities'].endpoint,
		updateChildEntity: operations['forumPosts.updateChildEntity'].endpoint,
		addChildEntity: operations['forumPosts.addChildEntity'].endpoint,
		deleteChildEntity: operations['forumPosts.deleteChildEntity'].endpoint,
		getFollow: operations['forumPosts.getFollow'].endpoint,
		addFollow: operations['forumPosts.addFollow'].endpoint,
		deleteFollow: operations['forumPosts.deleteFollow'].endpoint,
		getEntitiesBySearch: operations['forumPosts.getEntitiesBySearch'].endpoint,
	},
	contacts: {
		getEntities: operations['contacts.getEntities'].endpoint,
		updateEntity: operations['contacts.updateEntity'].endpoint,
		addEntity: operations['contacts.addEntity'].endpoint,
		getEntity: operations['contacts.getEntity'].endpoint,
		deleteEntity: operations['contacts.deleteEntity'].endpoint,
		addActivitySetAssignment:
			operations['contacts.addActivitySetAssignment'].endpoint,
		getDates: operations['contacts.getDates'].endpoint,
		updateDates: operations['contacts.updateDates'].endpoint,
		getEmails: operations['contacts.getEmails'].endpoint,
		getEvents: operations['contacts.getEvents'].endpoint,
		getFileAttachments: operations['contacts.getFileAttachments'].endpoint,
		addFileAttachment: operations['contacts.addFileAttachment'].endpoint,
		getFollow: operations['contacts.getFollow'].endpoint,
		addFollow: operations['contacts.addFollow'].endpoint,
		deleteFollow: operations['contacts.deleteFollow'].endpoint,
		getImage: operations['contacts.getImage'].endpoint,
		deleteImage: operations['contacts.deleteImage'].endpoint,
		updateImage: operations['contacts.updateImage'].endpoint,
		getImageField: operations['contacts.getImageField'].endpoint,
		deleteImageField: operations['contacts.deleteImageField'].endpoint,
		updateImageField: operations['contacts.updateImageField'].endpoint,
		getLinks: operations['contacts.getLinks'].endpoint,
		updateLink: operations['contacts.updateLink'].endpoint,
		addLink: operations['contacts.addLink'].endpoint,
		deleteLink: operations['contacts.deleteLink'].endpoint,
		generateMergeDocument:
			operations['contacts.generateMergeDocument'].endpoint,
		getNotes: operations['contacts.getNotes'].endpoint,
		updateNotes: operations['contacts.updateNotes'].endpoint,
		addNotes: operations['contacts.addNotes'].endpoint,
		getTags: operations['contacts.getTags'].endpoint,
		updateTags: operations['contacts.updateTags'].endpoint,
		addTag: operations['contacts.addTag'].endpoint,
		deleteTag: operations['contacts.deleteTag'].endpoint,
		getTasks: operations['contacts.getTasks'].endpoint,
		getEntitiesBySearch: operations['contacts.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['contacts.getEntitiesByTag'].endpoint,
	},
	countries: { getCountries: operations['countries.getCountries'].endpoint },
	currencies: {
		getCurrencies: operations['currencies.getCurrencies'].endpoint,
	},
	customFields: {
		getCustomFields: operations['customFields.getCustomFields'].endpoint,
		getCustomfieldBySearch:
			operations['customFields.getCustomfieldBySearch'].endpoint,
	},
	customObjects: {
		getCustomObjects: operations['customObjects.getCustomObjects'].endpoint,
		getCustomObjectsGet:
			operations['customObjects.getCustomObjectsGet'].endpoint,
	},
	documentTemplates: {
		getEntities: operations['documentTemplates.getEntities'].endpoint,
		getEntity: operations['documentTemplates.getEntity'].endpoint,
		getEntitiesBySearch:
			operations['documentTemplates.getEntitiesBySearch'].endpoint,
	},
	emails: {
		getEntities: operations['emails.getEntities'].endpoint,
		getEntity: operations['emails.getEntity'].endpoint,
		deleteEntity: operations['emails.deleteEntity'].endpoint,
		getComments: operations['emails.getComments'].endpoint,
		addComment: operations['emails.addComment'].endpoint,
		getFileAttachments: operations['emails.getFileAttachments'].endpoint,
		getFollow: operations['emails.getFollow'].endpoint,
		addFollow: operations['emails.addFollow'].endpoint,
		deleteFollow: operations['emails.deleteFollow'].endpoint,
		getLinks: operations['emails.getLinks'].endpoint,
		addLink: operations['emails.addLink'].endpoint,
		deleteLink: operations['emails.deleteLink'].endpoint,
		getTags: operations['emails.getTags'].endpoint,
		updateTags: operations['emails.updateTags'].endpoint,
		addTag: operations['emails.addTag'].endpoint,
		deleteTag: operations['emails.deleteTag'].endpoint,
		getEntitiesBySearch: operations['emails.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['emails.getEntitiesByTag'].endpoint,
	},
	events: {
		getEntities: operations['events.getEntities'].endpoint,
		updateEntity: operations['events.updateEntity'].endpoint,
		addEntity: operations['events.addEntity'].endpoint,
		getEntity: operations['events.getEntity'].endpoint,
		deleteEntity: operations['events.deleteEntity'].endpoint,
		getImageField: operations['events.getImageField'].endpoint,
		deleteImageField: operations['events.deleteImageField'].endpoint,
		updateImageField: operations['events.updateImageField'].endpoint,
		getLinks: operations['events.getLinks'].endpoint,
		addLink: operations['events.addLink'].endpoint,
		deleteLink: operations['events.deleteLink'].endpoint,
		getEntitiesBySearch: operations['events.getEntitiesBySearch'].endpoint,
	},
	fileAttachments: {
		getFileAttachment: operations['fileAttachments.getFileAttachment'].endpoint,
		deleteFileAttachment:
			operations['fileAttachments.deleteFileAttachment'].endpoint,
	},
	fileCategories: {
		getFileCategories: operations['fileCategories.getFileCategories'].endpoint,
		updateFileCategory:
			operations['fileCategories.updateFileCategory'].endpoint,
		addFileCategory: operations['fileCategories.addFileCategory'].endpoint,
		getFileCategory: operations['fileCategories.getFileCategory'].endpoint,
		deleteFileCategory:
			operations['fileCategories.deleteFileCategory'].endpoint,
	},
	follows: { getFollows: operations['follows.getFollows'].endpoint },
	forumCategories: {
		getEntities: operations['forumCategories.getEntities'].endpoint,
		getEntity: operations['forumCategories.getEntity'].endpoint,
		getFollow: operations['forumCategories.getFollow'].endpoint,
		addFollow: operations['forumCategories.addFollow'].endpoint,
		deleteFollow: operations['forumCategories.deleteFollow'].endpoint,
		getEntitiesBySearch:
			operations['forumCategories.getEntitiesBySearch'].endpoint,
	},
	instance: { getInstance: operations['instance.getInstance'].endpoint },
	knowledgeArticles: {
		getEntities: operations['knowledgeArticles.getEntities'].endpoint,
		updateEntity: operations['knowledgeArticles.updateEntity'].endpoint,
		addEntity: operations['knowledgeArticles.addEntity'].endpoint,
		getEntity: operations['knowledgeArticles.getEntity'].endpoint,
		deleteEntity: operations['knowledgeArticles.deleteEntity'].endpoint,
		getFollow: operations['knowledgeArticles.getFollow'].endpoint,
		addFollow: operations['knowledgeArticles.addFollow'].endpoint,
		deleteFollow: operations['knowledgeArticles.deleteFollow'].endpoint,
		getImageField: operations['knowledgeArticles.getImageField'].endpoint,
		deleteImageField: operations['knowledgeArticles.deleteImageField'].endpoint,
		updateImageField: operations['knowledgeArticles.updateImageField'].endpoint,
		getTags: operations['knowledgeArticles.getTags'].endpoint,
		updateTags: operations['knowledgeArticles.updateTags'].endpoint,
		addTag: operations['knowledgeArticles.addTag'].endpoint,
		deleteTag: operations['knowledgeArticles.deleteTag'].endpoint,
		getTranslation: operations['knowledgeArticles.getTranslation'].endpoint,
		updateTranslation:
			operations['knowledgeArticles.updateTranslation'].endpoint,
		addTranslation: operations['knowledgeArticles.addTranslation'].endpoint,
		getEntitiesBySearch:
			operations['knowledgeArticles.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['knowledgeArticles.getEntitiesByTag'].endpoint,
	},
	knowledgeArticleCategories: {
		getEntities: operations['knowledgeArticleCategories.getEntities'].endpoint,
		updateEntity:
			operations['knowledgeArticleCategories.updateEntity'].endpoint,
		addEntity: operations['knowledgeArticleCategories.addEntity'].endpoint,
		getEntity: operations['knowledgeArticleCategories.getEntity'].endpoint,
		getEntitiesBySearch:
			operations['knowledgeArticleCategories.getEntitiesBySearch'].endpoint,
	},
	knowledgeArticleFolders: {
		getEntities: operations['knowledgeArticleFolders.getEntities'].endpoint,
		updateEntity: operations['knowledgeArticleFolders.updateEntity'].endpoint,
		addEntity: operations['knowledgeArticleFolders.addEntity'].endpoint,
		getEntity: operations['knowledgeArticleFolders.getEntity'].endpoint,
		getEntitiesBySearch:
			operations['knowledgeArticleFolders.getEntitiesBySearch'].endpoint,
	},
	leads: {
		getEntities: operations['leads.getEntities'].endpoint,
		updateEntity: operations['leads.updateEntity'].endpoint,
		addEntity: operations['leads.addEntity'].endpoint,
		getEntity: operations['leads.getEntity'].endpoint,
		deleteEntity: operations['leads.deleteEntity'].endpoint,
		addActivitySetAssignment:
			operations['leads.addActivitySetAssignment'].endpoint,
		getEmails: operations['leads.getEmails'].endpoint,
		getEvents: operations['leads.getEvents'].endpoint,
		getFileAttachments: operations['leads.getFileAttachments'].endpoint,
		addFileAttachment: operations['leads.addFileAttachment'].endpoint,
		getFollow: operations['leads.getFollow'].endpoint,
		addFollow: operations['leads.addFollow'].endpoint,
		deleteFollow: operations['leads.deleteFollow'].endpoint,
		getImage: operations['leads.getImage'].endpoint,
		deleteImage: operations['leads.deleteImage'].endpoint,
		updateImage: operations['leads.updateImage'].endpoint,
		getImageField: operations['leads.getImageField'].endpoint,
		deleteImageField: operations['leads.deleteImageField'].endpoint,
		updateImageField: operations['leads.updateImageField'].endpoint,
		getLinkEmailAddress: operations['leads.getLinkEmailAddress'].endpoint,
		generateMergeDocument: operations['leads.generateMergeDocument'].endpoint,
		getNotes: operations['leads.getNotes'].endpoint,
		updateNotes: operations['leads.updateNotes'].endpoint,
		addNotes: operations['leads.addNotes'].endpoint,
		getTags: operations['leads.getTags'].endpoint,
		updateTags: operations['leads.updateTags'].endpoint,
		addTag: operations['leads.addTag'].endpoint,
		deleteTag: operations['leads.deleteTag'].endpoint,
		getTasks: operations['leads.getTasks'].endpoint,
		getEntitiesBySearch: operations['leads.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['leads.getEntitiesByTag'].endpoint,
	},
	leadSources: {
		getLeadSources: operations['leadSources.getLeadSources'].endpoint,
		updateLeadSource: operations['leadSources.updateLeadSource'].endpoint,
		addLeadSource: operations['leadSources.addLeadSource'].endpoint,
		deleteLeadSource: operations['leadSources.deleteLeadSource'].endpoint,
	},
	leadStatuses: {
		getLeadStatuses: operations['leadStatuses.getLeadStatuses'].endpoint,
		updateLeadStatus: operations['leadStatuses.updateLeadStatus'].endpoint,
		addLeadStatus: operations['leadStatuses.addLeadStatus'].endpoint,
		deleteLeadStatus: operations['leadStatuses.deleteLeadStatus'].endpoint,
	},
	marketingCustomEvents: {
		addEvent: operations['marketingCustomEvents.addEvent'].endpoint,
	},
	marketingVisits: {
		getMarketingVisits:
			operations['marketingVisits.getMarketingVisits'].endpoint,
		getMarketingVisitsByProspect:
			operations['marketingVisits.getMarketingVisitsByProspect'].endpoint,
	},
	milestones: {
		getEntities: operations['milestones.getEntities'].endpoint,
		getEntity: operations['milestones.getEntity'].endpoint,
		getEntitiesBySearch: operations['milestones.getEntitiesBySearch'].endpoint,
	},
	notes: {
		getEntities: operations['notes.getEntities'].endpoint,
		updateEntity: operations['notes.updateEntity'].endpoint,
		getEntity: operations['notes.getEntity'].endpoint,
		deleteEntity: operations['notes.deleteEntity'].endpoint,
		getChildEntities: operations['notes.getChildEntities'].endpoint,
		updateChildEntity: operations['notes.updateChildEntity'].endpoint,
		addChildEntity: operations['notes.addChildEntity'].endpoint,
		deleteChildEntity: operations['notes.deleteChildEntity'].endpoint,
		getComments: operations['notes.getComments'].endpoint,
		addComment: operations['notes.addComment'].endpoint,
		getFileAttachments: operations['notes.getFileAttachments'].endpoint,
		addFileAttachment: operations['notes.addFileAttachment'].endpoint,
		getFollow: operations['notes.getFollow'].endpoint,
		addFollow: operations['notes.addFollow'].endpoint,
		deleteFollow: operations['notes.deleteFollow'].endpoint,
		getLinks: operations['notes.getLinks'].endpoint,
		addLink: operations['notes.addLink'].endpoint,
		deleteLink: operations['notes.deleteLink'].endpoint,
		getEntitiesBySearch: operations['notes.getEntitiesBySearch'].endpoint,
	},
	opportunities: {
		getEntities: operations['opportunities.getEntities'].endpoint,
		updateEntity: operations['opportunities.updateEntity'].endpoint,
		addEntity: operations['opportunities.addEntity'].endpoint,
		getEntity: operations['opportunities.getEntity'].endpoint,
		deleteEntity: operations['opportunities.deleteEntity'].endpoint,
		addActivitySetAssignment:
			operations['opportunities.addActivitySetAssignment'].endpoint,
		getEmails: operations['opportunities.getEmails'].endpoint,
		getEvents: operations['opportunities.getEvents'].endpoint,
		getFileAttachments: operations['opportunities.getFileAttachments'].endpoint,
		addFileAttachment: operations['opportunities.addFileAttachment'].endpoint,
		getFollow: operations['opportunities.getFollow'].endpoint,
		addFollow: operations['opportunities.addFollow'].endpoint,
		deleteFollow: operations['opportunities.deleteFollow'].endpoint,
		getImage: operations['opportunities.getImage'].endpoint,
		deleteImage: operations['opportunities.deleteImage'].endpoint,
		updateImage: operations['opportunities.updateImage'].endpoint,
		getImageField: operations['opportunities.getImageField'].endpoint,
		deleteImageField: operations['opportunities.deleteImageField'].endpoint,
		updateImageField: operations['opportunities.updateImageField'].endpoint,
		getLinkEmailAddress:
			operations['opportunities.getLinkEmailAddress'].endpoint,
		getLinks: operations['opportunities.getLinks'].endpoint,
		updateLink: operations['opportunities.updateLink'].endpoint,
		addLink: operations['opportunities.addLink'].endpoint,
		deleteLink: operations['opportunities.deleteLink'].endpoint,
		generateMergeDocument:
			operations['opportunities.generateMergeDocument'].endpoint,
		getNotes: operations['opportunities.getNotes'].endpoint,
		updateNotes: operations['opportunities.updateNotes'].endpoint,
		addNotes: operations['opportunities.addNotes'].endpoint,
		getChildEntities: operations['opportunities.getChildEntities'].endpoint,
		updateChildEntity: operations['opportunities.updateChildEntity'].endpoint,
		addChildEntity: operations['opportunities.addChildEntity'].endpoint,
		deleteChildEntity: operations['opportunities.deleteChildEntity'].endpoint,
		updatePipeline: operations['opportunities.updatePipeline'].endpoint,
		deletePipeline: operations['opportunities.deletePipeline'].endpoint,
		updatePipelineStage:
			operations['opportunities.updatePipelineStage'].endpoint,
		updatePricebook: operations['opportunities.updatePricebook'].endpoint,
		updateOpportunityState:
			operations['opportunities.updateOpportunityState'].endpoint,
		getStateHistory: operations['opportunities.getStateHistory'].endpoint,
		getTags: operations['opportunities.getTags'].endpoint,
		updateTags: operations['opportunities.updateTags'].endpoint,
		addTag: operations['opportunities.addTag'].endpoint,
		deleteTag: operations['opportunities.deleteTag'].endpoint,
		getTasks: operations['opportunities.getTasks'].endpoint,
		getEntitiesBySearch:
			operations['opportunities.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['opportunities.getEntitiesByTag'].endpoint,
	},
	opportunityCategories: {
		getOpportunityCategories:
			operations['opportunityCategories.getOpportunityCategories'].endpoint,
		updateOpportunityCategory:
			operations['opportunityCategories.updateOpportunityCategory'].endpoint,
		addOpportunityCategory:
			operations['opportunityCategories.addOpportunityCategory'].endpoint,
		getOpportunityCategory:
			operations['opportunityCategories.getOpportunityCategory'].endpoint,
		deleteOpportunityCategory:
			operations['opportunityCategories.deleteOpportunityCategory'].endpoint,
	},
	opportunityProducts: {
		getEntities: operations['opportunityProducts.getEntities'].endpoint,
		getEntity: operations['opportunityProducts.getEntity'].endpoint,
		getImageField: operations['opportunityProducts.getImageField'].endpoint,
		deleteImageField:
			operations['opportunityProducts.deleteImageField'].endpoint,
		updateImageField:
			operations['opportunityProducts.updateImageField'].endpoint,
		getEntitiesBySearch:
			operations['opportunityProducts.getEntitiesBySearch'].endpoint,
	},
	opportunityStateReasons: {
		getOpportunityStateReasons:
			operations['opportunityStateReasons.getOpportunityStateReasons'].endpoint,
	},
	organisations: {
		getEntities: operations['organisations.getEntities'].endpoint,
		updateEntity: operations['organisations.updateEntity'].endpoint,
		addEntity: operations['organisations.addEntity'].endpoint,
		getEntity: operations['organisations.getEntity'].endpoint,
		deleteEntity: operations['organisations.deleteEntity'].endpoint,
		addActivitySetAssignment:
			operations['organisations.addActivitySetAssignment'].endpoint,
		getDates: operations['organisations.getDates'].endpoint,
		updateDates: operations['organisations.updateDates'].endpoint,
		getEmailDomains: operations['organisations.getEmailDomains'].endpoint,
		updateEmailDomains: operations['organisations.updateEmailDomains'].endpoint,
		getEmails: operations['organisations.getEmails'].endpoint,
		getEvents: operations['organisations.getEvents'].endpoint,
		getFileAttachments: operations['organisations.getFileAttachments'].endpoint,
		addFileAttachment: operations['organisations.addFileAttachment'].endpoint,
		getFollow: operations['organisations.getFollow'].endpoint,
		addFollow: operations['organisations.addFollow'].endpoint,
		deleteFollow: operations['organisations.deleteFollow'].endpoint,
		getImage: operations['organisations.getImage'].endpoint,
		deleteImage: operations['organisations.deleteImage'].endpoint,
		updateImage: operations['organisations.updateImage'].endpoint,
		getImageField: operations['organisations.getImageField'].endpoint,
		deleteImageField: operations['organisations.deleteImageField'].endpoint,
		updateImageField: operations['organisations.updateImageField'].endpoint,
		getLinks: operations['organisations.getLinks'].endpoint,
		updateLink: operations['organisations.updateLink'].endpoint,
		addLink: operations['organisations.addLink'].endpoint,
		deleteLink: operations['organisations.deleteLink'].endpoint,
		generateMergeDocument:
			operations['organisations.generateMergeDocument'].endpoint,
		getNotes: operations['organisations.getNotes'].endpoint,
		updateNotes: operations['organisations.updateNotes'].endpoint,
		addNotes: operations['organisations.addNotes'].endpoint,
		getTags: operations['organisations.getTags'].endpoint,
		updateTags: operations['organisations.updateTags'].endpoint,
		addTag: operations['organisations.addTag'].endpoint,
		deleteTag: operations['organisations.deleteTag'].endpoint,
		getTasks: operations['organisations.getTasks'].endpoint,
		getEntitiesBySearch:
			operations['organisations.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['organisations.getEntitiesByTag'].endpoint,
	},
	permissions: {
		getPermissions: operations['permissions.getPermissions'].endpoint,
	},
	pipelines: { getPipelines: operations['pipelines.getPipelines'].endpoint },
	pipelineStages: {
		getPipelineStages: operations['pipelineStages.getPipelineStages'].endpoint,
		getPipelineStage: operations['pipelineStages.getPipelineStage'].endpoint,
	},
	priceBooks: {
		getEntities: operations['priceBooks.getEntities'].endpoint,
		updateEntity: operations['priceBooks.updateEntity'].endpoint,
		addEntity: operations['priceBooks.addEntity'].endpoint,
		getEntity: operations['priceBooks.getEntity'].endpoint,
		getFollow: operations['priceBooks.getFollow'].endpoint,
		addFollow: operations['priceBooks.addFollow'].endpoint,
		deleteFollow: operations['priceBooks.deleteFollow'].endpoint,
		getChildEntities: operations['priceBooks.getChildEntities'].endpoint,
		updateChildEntity: operations['priceBooks.updateChildEntity'].endpoint,
		addChildEntity: operations['priceBooks.addChildEntity'].endpoint,
		deleteChildEntity: operations['priceBooks.deleteChildEntity'].endpoint,
		getEntitiesBySearch: operations['priceBooks.getEntitiesBySearch'].endpoint,
	},
	priceBookEntries: {
		getEntities: operations['priceBookEntries.getEntities'].endpoint,
		getEntity: operations['priceBookEntries.getEntity'].endpoint,
		getImageField: operations['priceBookEntries.getImageField'].endpoint,
		deleteImageField: operations['priceBookEntries.deleteImageField'].endpoint,
		updateImageField: operations['priceBookEntries.updateImageField'].endpoint,
		getEntitiesBySearch:
			operations['priceBookEntries.getEntitiesBySearch'].endpoint,
	},
	products: {
		getEntities: operations['products.getEntities'].endpoint,
		updateEntity: operations['products.updateEntity'].endpoint,
		addEntity: operations['products.addEntity'].endpoint,
		getEntity: operations['products.getEntity'].endpoint,
		deleteEntity: operations['products.deleteEntity'].endpoint,
		getFollow: operations['products.getFollow'].endpoint,
		addFollow: operations['products.addFollow'].endpoint,
		deleteFollow: operations['products.deleteFollow'].endpoint,
		getImage: operations['products.getImage'].endpoint,
		deleteImage: operations['products.deleteImage'].endpoint,
		updateImage: operations['products.updateImage'].endpoint,
		getImageField: operations['products.getImageField'].endpoint,
		deleteImageField: operations['products.deleteImageField'].endpoint,
		updateImageField: operations['products.updateImageField'].endpoint,
		generateMergeDocument:
			operations['products.generateMergeDocument'].endpoint,
		getChildEntities: operations['products.getChildEntities'].endpoint,
		updateChildEntity: operations['products.updateChildEntity'].endpoint,
		addChildEntity: operations['products.addChildEntity'].endpoint,
		deleteChildEntity: operations['products.deleteChildEntity'].endpoint,
		getEntitiesBySearch: operations['products.getEntitiesBySearch'].endpoint,
	},
	projectCategories: {
		getProjectCategories:
			operations['projectCategories.getProjectCategories'].endpoint,
		updateProjectCategory:
			operations['projectCategories.updateProjectCategory'].endpoint,
		addProjectCategory:
			operations['projectCategories.addProjectCategory'].endpoint,
		getProjectCategory:
			operations['projectCategories.getProjectCategory'].endpoint,
		deleteProjectCategory:
			operations['projectCategories.deleteProjectCategory'].endpoint,
	},
	projects: {
		getEntities: operations['projects.getEntities'].endpoint,
		updateEntity: operations['projects.updateEntity'].endpoint,
		addEntity: operations['projects.addEntity'].endpoint,
		getEntity: operations['projects.getEntity'].endpoint,
		deleteEntity: operations['projects.deleteEntity'].endpoint,
		addActivitySetAssignment:
			operations['projects.addActivitySetAssignment'].endpoint,
		getEmails: operations['projects.getEmails'].endpoint,
		getEvents: operations['projects.getEvents'].endpoint,
		getFileAttachments: operations['projects.getFileAttachments'].endpoint,
		addFileAttachment: operations['projects.addFileAttachment'].endpoint,
		getFollow: operations['projects.getFollow'].endpoint,
		addFollow: operations['projects.addFollow'].endpoint,
		deleteFollow: operations['projects.deleteFollow'].endpoint,
		getImage: operations['projects.getImage'].endpoint,
		deleteImage: operations['projects.deleteImage'].endpoint,
		updateImage: operations['projects.updateImage'].endpoint,
		getImageField: operations['projects.getImageField'].endpoint,
		deleteImageField: operations['projects.deleteImageField'].endpoint,
		updateImageField: operations['projects.updateImageField'].endpoint,
		getLinkEmailAddress: operations['projects.getLinkEmailAddress'].endpoint,
		getLinks: operations['projects.getLinks'].endpoint,
		updateLink: operations['projects.updateLink'].endpoint,
		addLink: operations['projects.addLink'].endpoint,
		deleteLink: operations['projects.deleteLink'].endpoint,
		generateMergeDocument:
			operations['projects.generateMergeDocument'].endpoint,
		getMilestones: operations['projects.getMilestones'].endpoint,
		updateMilestone: operations['projects.updateMilestone'].endpoint,
		addMilestone: operations['projects.addMilestone'].endpoint,
		deleteMilestone: operations['projects.deleteMilestone'].endpoint,
		getNotes: operations['projects.getNotes'].endpoint,
		updateNotes: operations['projects.updateNotes'].endpoint,
		addNotes: operations['projects.addNotes'].endpoint,
		updatePipeline: operations['projects.updatePipeline'].endpoint,
		deletePipeline: operations['projects.deletePipeline'].endpoint,
		updatePipelineStage: operations['projects.updatePipelineStage'].endpoint,
		getTags: operations['projects.getTags'].endpoint,
		updateTags: operations['projects.updateTags'].endpoint,
		addTag: operations['projects.addTag'].endpoint,
		deleteTag: operations['projects.deleteTag'].endpoint,
		getTasks: operations['projects.getTasks'].endpoint,
		getEntitiesBySearch: operations['projects.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['projects.getEntitiesByTag'].endpoint,
	},
	prospects: {
		getEntities: operations['prospects.getEntities'].endpoint,
		updateEntity: operations['prospects.updateEntity'].endpoint,
		addEntity: operations['prospects.addEntity'].endpoint,
		getEntity: operations['prospects.getEntity'].endpoint,
		deleteEntity: operations['prospects.deleteEntity'].endpoint,
		getFollow: operations['prospects.getFollow'].endpoint,
		addFollow: operations['prospects.addFollow'].endpoint,
		deleteFollow: operations['prospects.deleteFollow'].endpoint,
		getImageField: operations['prospects.getImageField'].endpoint,
		deleteImageField: operations['prospects.deleteImageField'].endpoint,
		updateImageField: operations['prospects.updateImageField'].endpoint,
		getStaticListMembership:
			operations['prospects.getStaticListMembership'].endpoint,
		updateStaticListMembership:
			operations['prospects.updateStaticListMembership'].endpoint,
		addStaticListMembership:
			operations['prospects.addStaticListMembership'].endpoint,
		deleteStaticListMembership:
			operations['prospects.deleteStaticListMembership'].endpoint,
		getTags: operations['prospects.getTags'].endpoint,
		updateTags: operations['prospects.updateTags'].endpoint,
		addTag: operations['prospects.addTag'].endpoint,
		deleteTag: operations['prospects.deleteTag'].endpoint,
		getEntitiesBySearch: operations['prospects.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['prospects.getEntitiesByTag'].endpoint,
	},
	quotes: {
		getEntities: operations['quotes.getEntities'].endpoint,
		updateEntity: operations['quotes.updateEntity'].endpoint,
		addEntity: operations['quotes.addEntity'].endpoint,
		getEntity: operations['quotes.getEntity'].endpoint,
		deleteEntity: operations['quotes.deleteEntity'].endpoint,
		getFollow: operations['quotes.getFollow'].endpoint,
		addFollow: operations['quotes.addFollow'].endpoint,
		deleteFollow: operations['quotes.deleteFollow'].endpoint,
		getImageField: operations['quotes.getImageField'].endpoint,
		deleteImageField: operations['quotes.deleteImageField'].endpoint,
		updateImageField: operations['quotes.updateImageField'].endpoint,
		generateMergeDocument: operations['quotes.generateMergeDocument'].endpoint,
		getChildEntities: operations['quotes.getChildEntities'].endpoint,
		deleteChildEntity: operations['quotes.deleteChildEntity'].endpoint,
		getChildEntitiesGet: operations['quotes.getChildEntitiesGet'].endpoint,
		updateChildEntity: operations['quotes.updateChildEntity'].endpoint,
		addChildEntity: operations['quotes.addChildEntity'].endpoint,
		deleteChildEntityDelete:
			operations['quotes.deleteChildEntityDelete'].endpoint,
		syncQuotationToOpportunity:
			operations['quotes.syncQuotationToOpportunity'].endpoint,
		getEntitiesBySearch: operations['quotes.getEntitiesBySearch'].endpoint,
	},
	quoteProducts: {
		getEntities: operations['quoteProducts.getEntities'].endpoint,
		getEntity: operations['quoteProducts.getEntity'].endpoint,
		getImageField: operations['quoteProducts.getImageField'].endpoint,
		deleteImageField: operations['quoteProducts.deleteImageField'].endpoint,
		updateImageField: operations['quoteProducts.updateImageField'].endpoint,
		getEntitiesBySearch:
			operations['quoteProducts.getEntitiesBySearch'].endpoint,
	},
	relationships: {
		getRelationships: operations['relationships.getRelationships'].endpoint,
	},
	tags: { getTags: operations['tags.getTags'].endpoint },
	taskCategories: {
		getTaskCategories: operations['taskCategories.getTaskCategories'].endpoint,
		updateTaskCategory:
			operations['taskCategories.updateTaskCategory'].endpoint,
		addTaskCategory: operations['taskCategories.addTaskCategory'].endpoint,
		getTaskCategory: operations['taskCategories.getTaskCategory'].endpoint,
		deleteTaskCategory:
			operations['taskCategories.deleteTaskCategory'].endpoint,
	},
	tasks: {
		getEntities: operations['tasks.getEntities'].endpoint,
		updateEntity: operations['tasks.updateEntity'].endpoint,
		addEntity: operations['tasks.addEntity'].endpoint,
		getEntity: operations['tasks.getEntity'].endpoint,
		deleteEntity: operations['tasks.deleteEntity'].endpoint,
		getComments: operations['tasks.getComments'].endpoint,
		addComment: operations['tasks.addComment'].endpoint,
		getFollow: operations['tasks.getFollow'].endpoint,
		addFollow: operations['tasks.addFollow'].endpoint,
		deleteFollow: operations['tasks.deleteFollow'].endpoint,
		getImageField: operations['tasks.getImageField'].endpoint,
		deleteImageField: operations['tasks.deleteImageField'].endpoint,
		updateImageField: operations['tasks.updateImageField'].endpoint,
		getLinks: operations['tasks.getLinks'].endpoint,
		addLink: operations['tasks.addLink'].endpoint,
		deleteLink: operations['tasks.deleteLink'].endpoint,
		getEntitiesBySearch: operations['tasks.getEntitiesBySearch'].endpoint,
	},
	teamMembers: {
		getTeamMembers: operations['teamMembers.getTeamMembers'].endpoint,
		addTeamMember: operations['teamMembers.addTeamMember'].endpoint,
		getTeamMember: operations['teamMembers.getTeamMember'].endpoint,
		deleteTeamMember: operations['teamMembers.deleteTeamMember'].endpoint,
	},
	teams: {
		getTeams: operations['teams.getTeams'].endpoint,
		updateTeam: operations['teams.updateTeam'].endpoint,
		addTeam: operations['teams.addTeam'].endpoint,
		getTeam: operations['teams.getTeam'].endpoint,
		deleteTeam: operations['teams.deleteTeam'].endpoint,
		addTeamMember: operations['teams.addTeamMember'].endpoint,
		deleteTeamMember: operations['teams.deleteTeamMember'].endpoint,
	},
	tickets: {
		getEntities: operations['tickets.getEntities'].endpoint,
		updateEntity: operations['tickets.updateEntity'].endpoint,
		addEntity: operations['tickets.addEntity'].endpoint,
		getEntity: operations['tickets.getEntity'].endpoint,
		deleteEntity: operations['tickets.deleteEntity'].endpoint,
		getComments: operations['tickets.getComments'].endpoint,
		addComment: operations['tickets.addComment'].endpoint,
		getFollow: operations['tickets.getFollow'].endpoint,
		addFollow: operations['tickets.addFollow'].endpoint,
		deleteFollow: operations['tickets.deleteFollow'].endpoint,
		getImageField: operations['tickets.getImageField'].endpoint,
		deleteImageField: operations['tickets.deleteImageField'].endpoint,
		updateImageField: operations['tickets.updateImageField'].endpoint,
		addMerge: operations['tickets.addMerge'].endpoint,
		getTags: operations['tickets.getTags'].endpoint,
		updateTags: operations['tickets.updateTags'].endpoint,
		addTag: operations['tickets.addTag'].endpoint,
		deleteTag: operations['tickets.deleteTag'].endpoint,
		getEntitiesBySearch: operations['tickets.getEntitiesBySearch'].endpoint,
		getEntitiesByTag: operations['tickets.getEntitiesByTag'].endpoint,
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
export const insightlyEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const insightlyEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const insightlyEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const insightlyEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
