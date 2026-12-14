// Generated from VeevaVault's OpenAPI spec (https://general.veevavault.dev/vault-api/api-reference/26.3/run-in-postman/,
// fetched 2026-12-11); veevavault-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type VeevaVaultJsonValue =
	| null
	| boolean
	| number
	| string
	| VeevaVaultJsonValue[]
	| { [key: string]: VeevaVaultJsonValue | undefined };

export const VEEVAVAULT_OPERATION_IDS = [
	'account.getDomain',
	'account.getVault',
	'account.listDomains',
	'account.listVersions',
	'attachments.create',
	'attachments.delete',
	'attachments.download',
	'attachments.get',
	'attachments.list',
	'attachments.listForVersion',
	'attachments.update',
	'binders.create',
	'binders.delete',
	'binders.get',
	'binders.getVersion',
	'binders.listVersions',
	'binders.update',
	'documentTypes.get',
	'documentTypes.getClassification',
	'documentTypes.getCommonFields',
	'documentTypes.getSubtype',
	'documentTypes.list',
	'documentTypes.listFields',
	'documents.create',
	'documents.createVersion',
	'documents.delete',
	'documents.deleteVersion',
	'documents.download',
	'documents.downloadThumbnail',
	'documents.downloadVersion',
	'documents.get',
	'documents.getLock',
	'documents.getVersion',
	'documents.getVersionText',
	'documents.listDeleted',
	'documents.listVersions',
	'documents.lock',
	'documents.unlock',
	'documents.update',
	'documents.updateVersion',
	'jobs.cancel',
	'jobs.get',
	'jobs.listHistories',
	'jobs.listMonitors',
	'jobs.listTasks',
	'jobs.start',
	'objects.get',
	'objects.getField',
	'objects.list',
	'picklists.get',
	'picklists.list',
	'query.getPage',
	'query.run',
	'recordAttachments.create',
	'recordAttachments.delete',
	'recordAttachments.download',
	'recordAttachments.get',
	'recordAttachments.list',
	'recordAttachments.update',
	'records.delete',
	'records.get',
	'records.listDeleted',
	'records.update',
	'records.upsert',
	'renditions.download',
	'renditions.downloadVersion',
	'renditions.list',
	'renditions.listForVersion',
	'users.get',
	'users.getMetadata',
	'users.getMyPermissions',
	'users.list',
	'users.validate',
	'workflows.get',
	'workflows.getDocumentWorkflow',
	'workflows.getTask',
	'workflows.list',
	'workflows.listDocumentWorkflows',
	'workflows.listTasks',
	'workflows.startDocument',
] as const;

export type VeevaVaultOperationId = (typeof VEEVAVAULT_OPERATION_IDS)[number];

export type VeevaVaultOperationInputs = {
	'account.getDomain': {
		/** To include Vault application type information in the response, set include_application to true. If omitted, defaults to false and application information is not included. */
		include_application?: boolean;
	};
	'account.getVault': Record<string, never>;
	'account.listDomains': Record<string, never>;
	'account.listVersions': Record<string, never>;
	'attachments.create': {
		doc_id: number;
		file: FileInput;
		description?: string;
	};
	'attachments.delete': {
		doc_id: number;
		attachment_id: number;
	};
	'attachments.download': {
		doc_id: number;
		attachment_id: number;
	};
	'attachments.get': {
		doc_id: number;
		attachment_id: number;
	};
	'attachments.list': {
		doc_id: number;
	};
	'attachments.listForVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'attachments.update': {
		doc_id: number;
		attachment_id: number;
		description: string;
	};
	'binders.create': {
		/** When creating a binder, the binder metadata is indexed synchronously by default. To process the indexing asynchronously, include a query parameter async set to true (objects/binders?async=true). This helps speed up the response time from Vault when processing large amounts of data. */
		async?: boolean;
		name__v: string;
		type__v: string;
		subtype__v?: string;
		classification__v?: string;
		lifecycle__v: string;
		major_version_number__v?: number;
		minor_version_number__v?: number;
		fields?: Record<string, string | number | boolean>;
	};
	'binders.delete': {
		binder_id: number;
	};
	'binders.get': {
		binder_id: number;
		/** To retrieve all information in all levels of the binder, set this to all. If omitted, defaults to retrieving information for only the first level. */
		depth?: string;
	};
	'binders.getVersion': {
		binder_id: number;
		major_version: number;
		minor_version: number;
	};
	'binders.listVersions': {
		binder_id: number;
	};
	'binders.update': {
		binder_id: number;
		fields: Record<string, string | number | boolean>;
	};
	'documentTypes.get': {
		type: string;
	};
	'documentTypes.getClassification': {
		type: string;
		subtype: string;
		classification: string;
	};
	'documentTypes.getCommonFields': {
		docIds: string;
	};
	'documentTypes.getSubtype': {
		type: string;
		subtype: string;
	};
	'documentTypes.list': Record<string, never>;
	'documentTypes.listFields': Record<string, never>;
	'documents.create': {
		type__v: string;
		subtype__v?: string;
		classification__v?: string;
		lifecycle__v: string;
		major_version_number__v?: number;
		minor_version_number__v?: number;
		fromTemplate?: string;
		source_vault_id__v?: number;
		source_document_id__v?: number;
		source_binding_rule__v?: string;
		bound_source_major_version__v?: number;
		bound_source_minor_version__v?: number;
		global_content_type__v?: string;
		content_creation_currency__v?: string;
		content_creation_cost__v?: number;
		fields?: Record<string, string | number | boolean>;
	} & (
		| { name__v: string; file?: FileInput }
		| {
				name__v?: string;
				type__v: 'undefined__v';
				lifecycle__v: 'unclassified__v';
				file: FileInput;
		  }
	);
	'documents.createVersion': {
		doc_id: number;
		/** Set to true to suppress automatic generation of the viewable rendition. If omitted, defaults to false */
		suppressRendition?: string;
		file?: FileInput;
		createDraft?: 'uploadedContent' | 'latestContent';
		description__v?: string;
	};
	'documents.delete': {
		doc_id: number;
	};
	'documents.deleteVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'documents.download': {
		doc_id: number;
	};
	'documents.downloadThumbnail': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'documents.downloadVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'documents.get': {
		doc_id: number;
	};
	'documents.getLock': {
		doc_id: number;
	};
	'documents.getVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'documents.getVersionText': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'documents.listDeleted': {
		/** Specify a date (no more than 30 days past) after which Vault will look for deleted documents. Dates must be YYYY-MM-DDTHH:MM:SSZ format, for example, 7AM on January 15, 2016 would use 2016-01-15T07:00:00Z */
		start_date?: string;
		/** Specify a date (no more than 30 days past) before which Vault will look for deleted documents. Dates must be YYYY-MM-DDTHH:MM:SSZ format, for example, 7AM on January 15, 2016 would use 2016-01-15T07:00:00Z */
		end_date?: string;
	};
	'documents.listVersions': {
		doc_id: number;
	};
	'documents.lock': {
		doc_id: number;
	};
	'documents.unlock': {
		doc_id: number;
	};
	'documents.update': {
		doc_id: number;
		fields: Record<string, string | number | boolean>;
	};
	'documents.updateVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
		fields: Record<string, string | number | boolean>;
	};
	'jobs.cancel': {
		records: Array<{
			job_id: number;
		}>;
	};
	'jobs.get': {
		job_id: number;
	};
	'jobs.listHistories': {
		/** Sets the date to start retrieving completed jobs, in the format YYYY-MM-DDTHH:MM:SSZ. For example, for 7AM on January 15, 2016, use 2016-01-15T07:00:00Z. If omitted, defaults to the first completed job. */
		start_date?: string;
		/** Sets the date to end retrieving completed jobs, in the format YYYY-MM-DDTHH:MM:SSZ. For example, for 7AM on January 15, 2016, use 2016-01-15T07:00:00Z. If omitted, defaults to the current date and time. */
		end_date?: string;
		/** Filter to only retrieve jobs in a certain status. Allowed values are success, errors_encountered, failed_to_run, missed_schedule, cancelled. If omitted, retrieves all statuses. */
		status?: string;
		/** Paginate the results by specifying the maximum number of histories per page in the response. This can be any value between 1 and 200. If omitted, defaults to 50. */
		limit?: number;
		/** Paginate the results displayed per page by specifying the amount of offset from the first job history returned. If omitted, defaults to 0. If you are viewing the first 50 results (page 1) and want to see the next page, set this to offset=50. */
		offset?: number;
	};
	'jobs.listMonitors': {
		/** Sets the date to start retrieving uncompleted jobs, based on the date and time the job instance was created. Value must be in the format YYYY-MM-DDTHH:MM:SSZ. For example, for 7AM on January 15, 2016, use 2016-01-15T07:00:00Z. If omitted, defaults to the first completed job. */
		start_date?: string;
		/** Sets the date to end retrieving uncompleted jobs, based on the date and time the job instance was created. Value must be in the format YYYY-MM-DDTHH:MM:SSZ. For example, for 7AM on January 15, 2016, use 2016-01-15T07:00:00Z. If omitted, defaults to the current date and time. */
		end_date?: string;
		/** Filter to only retrieve jobs in a certain status. Allowed values are scheduled, queued, running. If omitted, retrieves all statuses. */
		status?: string;
		/** Paginate the results by specifying the maximum number of jobs per page in the response. This can be any value between 1 and 200. If omitted, defaults to 50. */
		limit?: number;
		/** Paginate the results displayed per page by specifying the amount of offset from the first job instance returned. If omitted, defaults to 0. If you are viewing the first 50 results (page 1) and want to see the next page, set this to offset=50. */
		offset?: number;
	};
	'jobs.listTasks': {
		job_id: number;
	};
	'jobs.start': {
		job_id: number;
	};
	'objects.get': {
		object_name: string;
		/** Set to true to retrieve the localized_data array, which contains the localized (translated) and Label Set strings for the label and label_plural object fields. If omitted, defaults to false and localized Strings are not included. */
		loc?: string;
	};
	'objects.getField': {
		object_name: string;
		object_field_name: string;
		/** Set to true to retrieve the localized_data array, which contains the localized (translated) and Label Set strings for the label and label_plural object fields. If omitted, defaults to false and localized Strings are not included. */
		loc?: string;
	};
	'objects.list': {
		/** Set to true to retrieve localized (translated) and Label Set strings for the label and label_plural object fields. If omitted, defaults to false and localized Strings are not included. */
		loc?: string;
	};
	'picklists.get': {
		picklist_name: string;
		/** When localized (translated) strings or Label Sets are available, retrieve them by setting loc to true */
		loc?: string;
	};
	'picklists.list': {
		/** When localized (translated) strings or Label Sets are available, retrieve them by setting loc to true. */
		loc?: string;
	};
	'query.getPage': {
		page: string;
	};
	'query.run': {
		q: string;
	};
	'recordAttachments.create': {
		object_name: string;
		object_record_id: string;
		file: FileInput;
		description?: string;
	};
	'recordAttachments.delete': {
		object_name: string;
		object_record_id: string;
		attachment_id: number;
	};
	'recordAttachments.download': {
		object_name: string;
		object_record_id: string;
		attachment_id: number;
	};
	'recordAttachments.get': {
		object_name: string;
		object_record_id: string;
		attachment_id: number;
	};
	'recordAttachments.list': {
		object_name: string;
		object_record_id: string;
	};
	'recordAttachments.update': {
		object_name: string;
		object_record_id: string;
		attachment_id: number;
		description__v: string;
	};
	'records.delete': {
		object_name: string;
		/** If you're identifying objects in your input by a unique field, add `idParam={fieldname}` to the request endpoint. You can use any object field which has `unique` set to `true` in the object metadata. For example, `idParam=external_id__v`. */
		idParam?: string;
		records: Array<Record<string, VeevaVaultJsonValue>>;
	};
	'records.get': {
		object_name: string;
		object_record_id: string;
	};
	'records.listDeleted': {
		object_name: string;
		/** Specify a date (no more than 30 days past) after which Vault will look for deleted object records. Dates must be `YYYY-MM-DDTHH:MM:SSZ` format, for example, 7AM on January 15, 2016 would use `2016-01-15T07:00:00Z` */
		start_date?: string;
		/** Specify a date (no more than 30 days past) before which Vault will look for deleted object records. Dates must be `YYYY-MM-DDTHH:MM:SSZ` format, for example, 7AM on January 15, 2016 would use `2016-01-15T07:00:00Z` */
		end_date?: string;
		/** Paginate the results by specifying the maximum number of records per page in the response. This can be any value between `0` and `5000`. If omitted, defaults to `1000`. */
		limit?: number;
		/** Paginate the results displayed per page by specifying the amount of offset from the entry returned. For example, if you are viewing the first 50 results (page 1) and want to see the next page, set this to `offset=50`. If omitted, defaults to `0`. */
		offset?: number;
	};
	'records.update': {
		object_name: string;
		/** Optional: To identify objects in your input by a unique field, add `idParam={field_name}` to the request endpoint. You can use any object field that has `unique` set to `true` in the object metadata. For example, `idParam=external_id__v`. */
		idParam?: string;
		records: Array<Record<string, VeevaVaultJsonValue>>;
	};
	'records.upsert': {
		object_name: string;
		/** To upsert object records, add `idParam={field_name}` to the request endpoint. You can use any object field which has `unique` set to `true` in the object metadata. For example, `idParam=external_id__v`. */
		idParam?: string;
		records: Array<Record<string, VeevaVaultJsonValue>>;
	};
	'renditions.download': {
		doc_id: number;
		rendition_type: string;
		/** Set to true to download a rendition (file) from the latest steady state version (1.0, 2.0, etc.) of a document. */
		steadyState?: string;
		/** If your Vault is configured to use protected renditions, set to `false` to download the non-protected rendition. If omitted, defaults to `true`. You must have the *Download Non-Protected Rendition* permission to download non-protected renditions. */
		protectedRendition?: string;
	};
	'renditions.downloadVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
		rendition_type: string;
		/** If your Vault is configured to use protected renditions, set to `false` to download the non-protected rendition. If omitted, defaults to `true`. You must have the *Download Non-Protected Rendition* permission to download non-protected renditions. */
		protectedRendition?: string;
	};
	'renditions.list': {
		doc_id: number;
	};
	'renditions.listForVersion': {
		doc_id: number;
		major_version: number;
		minor_version: number;
	};
	'users.get': {
		id: string;
		/** Optional: Set to true to omit vault_membership fields. If you don’t need these fields, this may increase performance. If omitted, vault_membership fields are included in the response. */
		exclude_vault_membership?: boolean;
		/** Optional: Set to true to omit app_licensing fields. If you don’t need these fields, this may increase performance. If omitted, app_licensing fields are included in the response. */
		exclude_app_licensing?: boolean;
	};
	'users.getMetadata': Record<string, never>;
	'users.getMyPermissions': {
		/** Filter the results to show only one specific name__v, which is in the format object.{object name}.{object or field}_actions. Wildcards are not supported. See example below. */
		filter?: string;
	};
	'users.list': {
		/** Retrieve all users assigned to all Vaults in your domain. */
		vaults?: string;
		/** Optional: Set to false to include vault_membership fields. If true or omitted, vault_membership fields are not included in the response. */
		exclude_vault_membership?: boolean;
		/** Optional: Set to false to include app_licensing fields. If true or omitted, app_licensing fields are not included in the response. */
		exclude_app_licensing?: boolean;
		/** [optional, default is 200] the size of the result set in the page */
		limit?: number;
		/** [optional, default is 0] the starting record number */
		start?: number;
		/** [optional, default is "id asc"] the sort order for the result set (`asc` - ascending, `desc` - descending) (e.g. `user_name__v asc`) */
		sort?: string;
	};
	'users.validate': {
		/** Optional: Set to true to omit vault_membership fields. If you don’t need these fields, this may increase performance. If omitted, vault_membership fields are included in the response. */
		exclude_vault_membership?: boolean;
		/** Optional: Set to true to omit app_licensing fields. If you don’t need these fields, this may increase performance. If omitted, app_licensing fields are included in the response. */
		exclude_app_licensing?: boolean;
	};
	'workflows.get': {
		workflow_id: number;
		/** When localized (translated) strings are available, retrieve them by including loc=true. */
		loc?: string;
	};
	'workflows.getDocumentWorkflow': {
		workflow_name: string;
		/** When localized (translated) strings are available, retrieve them by setting loc to true. */
		loc?: string;
	};
	'workflows.getTask': {
		task_id: number;
		/** When localized (translated) strings are available, retrieve them by including loc=true. */
		loc?: string;
	};
	'workflows.list': {
		/** To retrieve all workflows configured on an object, include the Vault object name__v and object record id field values as ?object__v={name__v}&record_id__v={id}. These two parameters are required when the participant parameter is not used. */
		object__v?: string;
		/** To retrieve all workflows configured on an object, include the Vault object name__v and object record id field values as ?object__v={name__v}&record_id__v={id}. These two parameters are required when the participant parameter is not used. */
		record_id__v?: string;
		/** To retrieve all workflows available to a particular user, include the user id field value as ?participant={id}. To retrieve your own workflows, set this value to ?participant=me(). This parameter is required when the object__v and record_id__v parameters are not used. */
		participant?: string;
		/** To retrieve all workflows with specific statuses, include one or more status name__v field values. For example: status__v=active__v, status__v=active__v,completed__v. Workflows with `status__v=active__v` are in progress for the indicated object record. Valid statuses include: active__v… */
		status__v?: string;
		/** This parameter is used to paginate the results. It specifies the amount of offset from the first record returned. Vault returns 200 records per page by default. If you are viewing the first 200 results (page 1) and want to see the next page, set this to ?offset=201. */
		offset?: number;
		/** This parameter is used to paginate the results. It specifies the size number of records to display per page. Vault returns 200 records per page by default. You can set this value lower or as high as 1000 records per page. For example: ?page_size=1000. */
		page_size?: number;
		/** When localized (translated) strings are available, retrieve them by including ?loc=true. */
		loc?: string;
	};
	'workflows.listDocumentWorkflows': {
		/** When localized (translated) strings are available, retrieve them by setting loc to true. */
		loc?: string;
	};
	'workflows.listTasks': {
		/** To retrieve all workflow tasks configured on an object, include the Vault object name__v and object record id field values as ?object__v={name__v}&record_id__v={id}. These two parameters are required when the assignee__v parameter is not used. */
		object__v?: string;
		/** To retrieve all workflow tasks configured on an object, include the Vault object name__v and object record id field values as ?object__v={name__v}&record_id__v={id}. These two parameters are required when the assignee__v parameter is not used. */
		record_id__v?: string;
		/** To retrieve all workflow tasks available to a particular user, include the user id field value as ?assignee__v={id}. To retrieve your own workflow tasks, set this value to ?assignee__v=me(). This parameter is required when the object__v and record_id__v parameters are not used. */
		assignee__v?: string;
		/** To retrieve all workflow tasks with specific statuses, include one or more status name__v field values. For example: ?status__v=available__v or ?status__v=available__v,completed__v. */
		status__v?: string;
		/** This parameter is used to paginate the results. It specifies the amount of offset from the first record returned. Vault returns 200 records per page by default. If you are viewing the first 200 results (page 1) and want to see the next page, set this to ?offset=201. */
		offset?: number;
		/** This parameter is used to paginate the results. It specifies the size number of records to display per page. Vault returns 200 records per page by default. You can set this value lower or as high as 1000 records per page. For example: ?page_size=1000. */
		page_size?: number;
		/** When localized (translated) strings are available, retrieve them by including ?loc=true. */
		loc?: string;
	};
	'workflows.startDocument': {
		workflow_name: string;
		/** Set to `true` to receive a structured evaluation of entry criteria violations in the response. If omitted, defaults to `false`. Learn more about the [entry criteria evaluation response](https://general.veevavault.dev/vault-api/references/entry-criteria-evaluation-response/). */
		entrycriteria?: boolean;
		contents__sys: string;
		description__sys: string;
		fields?: Record<string, string | number | boolean>;
	};
};

export type VeevaVaultOperationOutputs = {
	'account.getDomain': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'account.getVault': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'account.listDomains': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'account.listVersions': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'attachments.create': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'attachments.delete': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'attachments.download': FileOutput;
	'attachments.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'attachments.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'attachments.listForVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'attachments.update': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'binders.create': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'binders.delete': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'binders.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'binders.getVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'binders.listVersions': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'binders.update': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documentTypes.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documentTypes.getClassification': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documentTypes.getCommonFields': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documentTypes.getSubtype': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documentTypes.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documentTypes.listFields': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.create': {
		id?: number | null;
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.createVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.delete': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.deleteVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.download': FileOutput;
	'documents.downloadThumbnail': FileOutput;
	'documents.downloadVersion': FileOutput;
	'documents.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.getLock': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.getVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.getVersionText': FileOutput;
	'documents.listDeleted': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.listVersions': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'documents.lock': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.unlock': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.update': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'documents.updateVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'jobs.cancel': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'jobs.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'jobs.listHistories': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'jobs.listMonitors': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'jobs.listTasks': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'jobs.start': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'objects.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'objects.getField': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'objects.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'picklists.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'picklists.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'query.getPage': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?:
			| (Record<string, VeevaVaultJsonValue | undefined> & {
					next_page?: string | null;
					previous_page?: string | null;
			  })
			| null;
		success?: boolean | null;
		status?: number | null;
	};
	'query.run': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?:
			| (Record<string, VeevaVaultJsonValue | undefined> & {
					next_page?: string | null;
					previous_page?: string | null;
			  })
			| null;
		success?: boolean | null;
		status?: number | null;
	};
	'recordAttachments.create': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'recordAttachments.delete': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'recordAttachments.download': FileOutput;
	'recordAttachments.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'recordAttachments.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'recordAttachments.update': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'records.delete': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'records.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'records.listDeleted': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'records.update': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'records.upsert': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
	'renditions.download': FileOutput;
	'renditions.downloadVersion': FileOutput;
	'renditions.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'renditions.listForVersion': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'users.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'users.getMetadata': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'users.getMyPermissions': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'users.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'users.validate': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.get': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.getDocumentWorkflow': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.getTask': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.list': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.listDocumentWorkflows': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.listTasks': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
	};
	'workflows.startDocument': {
		responseStatus?: string | null;
		data?: VeevaVaultJsonValue | null;
		responseDetails?: Record<string, VeevaVaultJsonValue> | null;
		success?: boolean | null;
		status?: number | null;
		responseUnrecognized?: true;
	};
};
