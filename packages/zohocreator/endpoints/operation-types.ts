// Generated from the ZohoCreator API reference (https://creator.zoho.com/api/v2.1/downloadOAS,
// fetched 2026-12-08); zohocreator-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoCreatorJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoCreatorJsonValue[]
	| { [key: string]: ZohoCreatorJsonValue | undefined };

export const ZOHOCREATOR_OPERATION_IDS = [
	'applications.list',
	'applications.listByWorkspace',
	'bulkInsert.create',
	'bulkInsert.download',
	'bulkInsert.get',
	'bulkInsert.setAction',
	'bulkInsert.upload',
	'bulkRead.create',
	'bulkRead.download',
	'bulkRead.get',
	'fields.list',
	'files.download',
	'files.downloadFromSubform',
	'files.upload',
	'forms.list',
	'pages.list',
	'publishedRecords.create',
	'publishedRecords.get',
	'publishedRecords.list',
	'records.create',
	'records.delete',
	'records.deleteMany',
	'records.get',
	'records.list',
	'records.update',
	'records.updateMany',
	'reports.list',
	'sections.list',
] as const;

export type ZohoCreatorOperationId = (typeof ZOHOCREATOR_OPERATION_IDS)[number];

export type ZohoCreatorOperationInputs = {
	'applications.list': {
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'applications.listByWorkspace': {
		accountOwnerName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'bulkInsert.create': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'bulkInsert.download': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		jobId: string;
		filter?: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'bulkInsert.get': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		jobId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'bulkInsert.setAction': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		jobId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		action: 'start' | 'abort';
	};
	'bulkInsert.upload': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		jobId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		file: FileInput;
	};
	'bulkRead.create': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		query?: {
			criteria?: string;
			max_records?: number;
			fields?: Array<string>;
			record_cursor?: string;
		};
	};
	'bulkRead.download': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		jobId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'bulkRead.get': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		jobId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'fields.list': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'files.download': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		fieldLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		/** Exact file path from a record when selecting one of multiple attachments. */
		filepath?: string;
	};
	'files.downloadFromSubform': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		subformLinkName: string;
		fieldLinkName: string;
		subformRecordId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
	};
	'files.upload': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		fieldLinkName: string;
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		file: FileInput;
	};
	'forms.list': {
		accountOwnerName: string;
		appLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'pages.list': {
		accountOwnerName: string;
		appLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'publishedRecords.create': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		privateLink: string;
		result?: {
			fields?: Array<string>;
			message?: boolean;
			tasks?: boolean;
		};
		data:
			| Record<string, ZohoCreatorJsonValue>
			| Array<Record<string, ZohoCreatorJsonValue>>;
	};
	'publishedRecords.get': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		privateLink: string;
		field_config?: 'quick_view' | 'detail_view' | 'custom' | 'all';
		fields?: Array<string>;
	};
	'publishedRecords.list': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		privateLink: string;
		criteria?: string;
		field_config?: 'quick_view' | 'detail_view' | 'custom' | 'all';
		fields?: Array<string>;
		max_records?: 200 | 500 | 1000;
		recordCursor?: string;
	};
	'records.create': {
		accountOwnerName: string;
		appLinkName: string;
		formLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		result?: {
			fields?: Array<string>;
			message?: boolean;
			tasks?: boolean;
		};
		data:
			| Record<string, ZohoCreatorJsonValue>
			| Array<Record<string, ZohoCreatorJsonValue>>;
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
	};
	'records.delete': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		result?: {
			message?: boolean;
			tasks?: boolean;
		};
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
	};
	'records.deleteMany': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		process_until_limit?: boolean;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		result?: {
			message?: boolean;
			tasks?: boolean;
		};
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
		criteria: string;
	};
	'records.get': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		field_config?: 'quick_view' | 'detail_view' | 'custom' | 'all';
		fields?: Array<string>;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
	};
	'records.list': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		criteria?: string;
		field_config?: 'quick_view' | 'detail_view' | 'custom' | 'all';
		fields?: Array<string>;
		max_records?: 200 | 500 | 1000;
		recordCursor?: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
	};
	'records.update': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		recordId: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		result?: {
			fields?: Array<string>;
			message?: boolean;
			tasks?: boolean;
		};
		data: Record<string, ZohoCreatorJsonValue>;
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
	};
	'records.updateMany': {
		accountOwnerName: string;
		appLinkName: string;
		reportLinkName: string;
		process_until_limit?: boolean;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
		/** Comma-separated demo users for a development or stage call. */
		demoUserName?: string;
		result?: {
			fields?: Array<string>;
			message?: boolean;
			tasks?: boolean;
		};
		data: Record<string, ZohoCreatorJsonValue>;
		skip_workflow?: Array<'form_workflow' | 'schedules' | 'all'>;
		criteria: string;
	};
	'reports.list': {
		accountOwnerName: string;
		appLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
	'sections.list': {
		accountOwnerName: string;
		appLinkName: string;
		/** Supply a development or stage environment. The default is production. */
		environment?: 'development' | 'stage';
	};
};

export type ZohoCreatorOperationOutputs = {
	'applications.list': {
		code?: number | null;
		applications?: Array<{
			application_name?: string | null;
			date_format?: string | null;
			creation_date?: string | null;
			link_name?: string | null;
			category?: number | null;
			time_zone?: string | null;
			created_by?: string | null;
			workspace_name?: string | null;
		}> | null;
	};
	'applications.listByWorkspace': {
		code?: number | null;
		applications?: Array<{
			application_name?: string | null;
			date_format?: string | null;
			creation_date?: string | null;
			link_name?: string | null;
			category?: number | null;
			time_zone?: string | null;
			created_by?: string | null;
			workspace_name?: string | null;
		}> | null;
	};
	'bulkInsert.create': {
		code?: number | null;
		details?: {
			created_time?: string | null;
			job_id?: string | null;
			operation?: string | null;
			created_by?: string | null;
			status?: string | null;
		} | null;
	};
	'bulkInsert.download': FileOutput;
	'bulkInsert.get': {
		code?: number | null;
		data?: {
			api_status?: string | null;
		} | null;
		record_details?: {
			total_records?: number | null;
			failed_records?: number | null;
			unprocessed_records?: number | null;
			success_records?: number | null;
		} | null;
	};
	'bulkInsert.setAction': {
		code?: number | null;
		message?: string | null;
	};
	'bulkInsert.upload': {
		code?: number | null;
		message?: string | null;
	};
	'bulkRead.create': {
		code?: number | null;
		details?: {
			created_time?: string | null;
			id?: string | null;
			operation?: string | null;
			created_by?: string | null;
			status?: string | null;
		} | null;
	};
	'bulkRead.download': FileOutput;
	'bulkRead.get': {
		code?: number | null;
		details?: {
			result?: {
				count?: number | null;
				download_url?: string | null;
				record_cursor?: string | null;
			} | null;
			created_time?: string | null;
			id?: string | null;
			operation?: string | null;
			created_by?: string | null;
			status?: string | null;
		} | null;
	};
	'fields.list': {
		code?: number | null;
		fields?: Array<{
			unique?: boolean | null;
			max_char?: number | null;
			display_name?: string | null;
			link_name?: string | null;
			type?: number | null;
			mandatory?: boolean | null;
		}> | null;
	};
	'files.download': FileOutput;
	'files.downloadFromSubform': FileOutput;
	'files.upload': {
		code?: number | null;
		data?: {
			filename?: string | null;
			filepath?: string | null;
			message?: string | null;
		} | null;
		filename?: string | null;
		filepath?: string | null;
		message?: string | null;
	};
	'forms.list': {
		code?: number | null;
		forms?: Array<{
			display_name?: string | null;
			link_name?: string | null;
			type?: number | null;
		}> | null;
	};
	'pages.list': {
		code?: number | null;
		pages?: Array<{
			display_name?: string | null;
			link_name?: string | null;
		}> | null;
	};
	'publishedRecords.create': {
		result?: Array<{
			code?: number | null;
			data?: {
				ID?: string | null;
			} | null;
			message?: string | null;
			tasks?: {
				openurl?: {
					type?: string | null;
					url?: string | null;
				} | null;
			} | null;
		}> | null;
		code?: number | null;
	};
	'publishedRecords.get': {
		code?: number | null;
		data?: Record<string, ZohoCreatorJsonValue> | null;
	};
	'publishedRecords.list': {
		/** This page of results. */
		page: {
			code?: number | null;
			data?: Array<Record<string, ZohoCreatorJsonValue>> | null;
		};
		/** Pass as recordCursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'records.create': {
		result?: Array<{
			code?: number | null;
			data?: {
				ID?: string | null;
			} | null;
			message?: string | null;
			tasks?: {
				openurl?: {
					type?: string | null;
					url?: string | null;
				} | null;
			} | null;
		}> | null;
		code?: number | null;
	};
	'records.delete': {
		code?: number | null;
		data?: {
			ID?: (string | number) | null;
		} | null;
		message?: string | null;
	};
	'records.deleteMany': {
		result?: Array<{
			code?: number | null;
			data?: {
				ID?: (string | number) | null;
			} | null;
			message?: string | null;
		}> | null;
		code?: number | null;
		more_records?: boolean | null;
	};
	'records.get': {
		code?: number | null;
		data?: Record<string, ZohoCreatorJsonValue> | null;
	};
	'records.list': {
		/** This page of results. */
		page: {
			code?: number | null;
			data?: Array<Record<string, ZohoCreatorJsonValue>> | null;
		};
		/** Pass as recordCursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'records.update': {
		code?: number | null;
		data?: {
			ID?: string | null;
		} | null;
		message?: string | null;
		tasks?: {
			openurl?: {
				type?: string | null;
				url?: string | null;
			} | null;
		} | null;
	};
	'records.updateMany': {
		result?: Array<{
			code?: number | null;
			data?: {
				ID?: (string | number) | null;
			} | null;
			message?: string | null;
			tasks?: {
				openurl?: {
					type?: string | null;
					url?: string | null;
				} | null;
			} | null;
		}> | null;
		code?: number | null;
		more_records?: boolean | null;
	};
	'reports.list': {
		reports?: Array<{
			display_name?: string | null;
			link_name?: string | null;
			type?: number | null;
		}> | null;
		code?: number | null;
	};
	'sections.list': {
		code?: number | null;
		sections?: Array<{
			components?: Array<{
				page_type?: number | null;
				type?: number | null;
				link_name?: string | null;
				display_name?: string | null;
			}> | null;
			display_name?: string | null;
			link_name?: string | null;
		}> | null;
	};
};
