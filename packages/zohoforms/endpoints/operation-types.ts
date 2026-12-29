// Generated from the ZohoForms API reference (https://www.zoho.com/forms/help/restapi/v1/openapi-all.zip,
// fetched 2026-12-08); zohoforms-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoFormsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoFormsJsonValue[]
	| { [key: string]: ZohoFormsJsonValue | undefined };

export const ZOHOFORMS_OPERATION_IDS = [
	'files.download',
	'files.upload',
	'forms.get',
	'forms.list',
	'records.create',
	'records.get',
	'records.list',
	'records.search',
	'reports.list',
	'reports.listRecords',
	'reports.searchRecords',
] as const;

export type ZohoFormsOperationId = (typeof ZOHOFORMS_OPERATION_IDS)[number];

/** A JSON object with the field values to submit. Each key is the API name of a field from Get form details, and each value must use the format of that field type; see Values by field type below. */
export type ZohoFormsRecordsRecordSubmitDataInput = Record<
	string,
	| string
	| number
	| {
			/** Dial code with +, e.g. "+91". */
			country_code: string;
			/** Two lower-case letters, e.g. "in". */
			country_iso_code: string;
	  }
	| {
			/** Group name. */
			group_name: string;
	  }
	| Array<string>
	| boolean
	| Record<string, string>
	| Record<
			string,
			Array<{
				/** Column, from columns[].value. */
				columnname: string;
				/** "true" for radio and checkbox columns; otherwise the choice or text. */
				value: string;
			}>
	  >
	| Array<{
			/** Upload path. */
			path: string;
	  }>
	| Array<Record<string, ZohoFormsJsonValue>>
>;

/** Conditions that records must match. */
export type ZohoFormsRecordsReportSearchInput = {
	/** Conditions to match. */
	conditions?: Array<ZohoFormsRecordsReportSearchConditionInput>;
	/** How the conditions are combined, for example (1 and 2) or 3 . Required for 2 or more conditions. */
	pattern?: string;
};

/** A condition on one field. */
export type ZohoFormsRecordsReportSearchConditionInput = {
	/** API name of the field to search. */
	api_name: string;
	/** API name of the sub-field to search. Required for Name and Address fields. */
	input_api_name?: string;
	/** How the field is compared with value. The operators depend on the field type; see Operators by field type below. */
	operator:
		| 'equals'
		| 'not_equals'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'is_empty'
		| 'is_not_empty'
		| 'less_than'
		| 'greater_than'
		| 'less_equal'
		| 'greater_equal';
	/** Value to compare. */
	value?: string;
};

export type ZohoFormsRecordsReportSortItemInput = {
	/** API name of the field to sort by. */
	api_name: string;
	/** Sort order. */
	sort_order: 'asc' | 'desc';
};

/** Conditions that records must match. */
export type ZohoFormsReportsReportSearchInput = {
	/** Conditions to match. */
	conditions?: Array<ZohoFormsReportsReportSearchConditionInput>;
	/** How the conditions are combined, for example (1 and 2) or 3 . Required for 2 or more conditions. */
	pattern?: string;
};

/** A condition on one field. */
export type ZohoFormsReportsReportSearchConditionInput = {
	/** API name of the field to search. */
	api_name: string;
	/** API name of the sub-field to search. Required for Name and Address fields. */
	input_api_name?: string;
	/** How the field is compared with value. The operators depend on the field type; see Operators by field type below. */
	operator:
		| 'equals'
		| 'not_equals'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'is_empty'
		| 'is_not_empty'
		| 'less_than'
		| 'greater_than'
		| 'less_equal'
		| 'greater_equal';
	/** Value to compare. */
	value?: string;
};

export type ZohoFormsReportsReportSortItemInput = {
	/** API name of the field to sort by. */
	api_name: string;
	/** Sort order. */
	sort_order: 'asc' | 'desc';
};

/** Response of Upload a file. */
export type ZohoFormsFilesFileUploadResponse = {
	status?: string | null;
	code?: string | null;
	data?: {
		/** Path of the uploaded file. Send it in Add a record. */
		path?: string | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** Container of the field. Page: {type: page, id: {page ID}}. Grid: {type: grid, id: {grid field ID}, column: 1 to 3}. Subform: {type: subform, id: {subform field ID}}. */
export type ZohoFormsFormsFieldParent = ZohoFormsJsonValue & {
	/** page, grid or subform. */
	type?: string | null;
	/** Page ID (type page), grid field ID (type grid) or subform field ID (type subform). */
	id?: string | null;
	/** Grid column, starting at 1. Required when type is grid. Ignored otherwise. */
	column?: number | null;
};

/** Pagination and sorting used for this page of results. */
export type ZohoFormsFormsFormListInfo = {
	/** Page number returned. Whole number. */
	page?: number | null;
	/** Number of forms per page. */
	limit?: number | null;
	/** More forms exist after this page. Request page + 1 to get them. */
	has_more?: boolean | null;
	/** Sort key used. */
	sort_by?: string | null;
	/** Sort direction used. */
	sort_order?: string | null;
};

/** One form in the List forms response. */
export type ZohoFormsFormsFormListItem = {
	/** ID of the form. Use it as formId. */
	id?: string | null;
	/** API name of the form, generated from the form name when the form is created. */
	api_name?: string | null;
	/** Form name. */
	display_name?: string | null;
	/** Form description. Returned only when it is not empty. */
	description?: string | null;
	/** Creation time in UTC, in ISO 8601 format. */
	creation_time?: string | null;
	/** Last modification time in UTC, in ISO 8601 format. */
	modified_time?: string | null;
	/** Form status. */
	status?: string | null;
	/** Form layout. Not returned for layouts the API does not support. */
	form_type?: string | null;
};

export type ZohoFormsFormsFormListSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		/** Forms. */
		forms?: Array<ZohoFormsFormsFormListItem> | null;
		info?: ZohoFormsFormsFormListInfo | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** A field or layout element of a page in the Get form details response. It has the same structure as the field in the Get field details response. Only the keys common to every field type and the grid and subform keys are listed here. Each field type has its own additional keys; see the Get field… */
export type ZohoFormsFormsFormMetaField = {
	/** ID of the field. Use it as fieldId. */
	id?: string | null;
	/** API name of the field. Use it as the key in record data in the Add a record API. For Name and Address fields it is the key of the object (for example Name or Address1); the API names in inputs go inside that object. */
	api_name?: string | null;
	/** Position of the field in its container (page, grid column or subform), starting at 1. */
	sequence_number?: number | null;
	/** Creation time of the field in UTC, in ISO 8601 format. */
	creation_time?: string | null;
	/** Last modification time of the field in UTC, in ISO 8601 format. */
	modified_time?: string | null;
	parent?: ZohoFormsFormsFieldParent | null;
	/** Field type, for example single_line, email, grid, subform or section. */
	type?: string | null;
	/** Field label. */
	display_name?: string | null;
	/** Grid only. Grid settings. */
	grid_info?: {
		/** Number of columns, from 1 to 3. */
		column_count?: number | null;
		/** The grid can be expanded and collapsed. */
		expand_collapse_enabled?: boolean | null;
		/** The grid header is shown. */
		show_header?: boolean | null;
	} | null;
	/** Grid only. Columns of the grid with their fields. */
	columns?: Array<ZohoFormsFormsFormMetaGridColumn> | null;
	/** Subform only. Fields inside the subform. */
	fields?: Array<Record<string, ZohoFormsJsonValue>> | null;
	/** Subform only. Subform settings, such as view_type, entries_range and label_placement. See the Get field details API. */
	subform_info?: Record<string, ZohoFormsJsonValue> | null;
	/** Matrix Choice only. Answer type of the cells: radio, checkbox, dropdown, textbox, number, currency or multi_type_matrix. It changes the format of the cell values in a record, not the structure. */
	choice_type?: string | null;
	/** Matrix Choice only. Rows (questions) of the matrix. In the Add a record API, use the api_name of a row as its key, not value. If the field and the row are both mandatory, send that row with at least one cell. */
	rows?: Array<{
		/** Key of the row inside the matrix field value in record data. */
		api_name?: string | null;
		/** Row label (question text). Do not use it as the key in record data. */
		value?: string | null;
		/** This row must be answered when the field is mandatory. */
		mandatory?: boolean | null;
	}> | null;
	/** Name, Address and Geolocation only. Parts of the field. In the Add a record API, the api_name of each part is a key inside the field's object, not a top-level key in data. */
	inputs?: Array<{
		/** API name of the part. Use it as the key inside the field's object in record data. Do not use display_name. */
		api_name?: string | null;
		/** Position of the part, starting at 1. */
		sequence_number?: number | null;
		/** Label of the part. Do not use it as the key in record data. */
		display_name?: string | null;
		/** The part is hidden. Values for hidden parts are ignored. */
		is_hidden?: boolean | null;
		/** The respondent must fill this part. */
		mandatory?: boolean | null;
	}> | null;
};

/** One column of a grid. */
export type ZohoFormsFormsFormMetaGridColumn = {
	/** Column width in percent, for example 33.3. */
	width_percent?: number | null;
	/** Fields in this column, with the same structure as fields on a page. */
	fields?: Array<Record<string, ZohoFormsJsonValue>> | null;
};

/** Form settings with system fields and pages, as returned by the Get form details API. */
export type ZohoFormsFormsFormMetadata = {
	/** ID of the form. */
	id?: string | null;
	/** API name of the form. */
	api_name?: string | null;
	/** Form name. */
	display_name?: string | null;
	/** Form description. Empty when not set. */
	description?: string | null;
	/** Creation time in UTC, in ISO 8601 format. */
	creation_time?: string | null;
	/** Last modification time in UTC, in ISO 8601 format. */
	modified_time?: string | null;
	/** Form layout. Not returned for layouts the API does not support. */
	form_type?: string | null;
	/** Where field labels are placed. */
	field_label_position?: string | null;
	/** Where field instructions are placed. Not returned when not set. */
	field_instruction_position?: string | null;
	/** Page navigation style. Not returned when the style is not supported by the API for this layout. */
	navigation_bar?: string | null;
	/** Page numbers are shown. */
	show_page_number?: boolean | null;
	/** Page titles are shown. */
	show_page_title?: boolean | null;
	/** Fields are validated only when the form is submitted. */
	skip_validation?: boolean | null;
	/** A Save button is shown on every page. */
	show_save_per_page?: boolean | null;
	/** System fields of the form's records, such as ADDED_TIME, MODIFIED_TIME, IP_ADDRESS, ADDED_EMAILID, REFERRER_NAME and ADDED_LANGUAGE. The status of the form is not included; use the List forms API for it. */
	system_fields?: Array<ZohoFormsFormsFormSystemField> | null;
	/** Pages of the form in page order, each with its top-level fields. */
	pages?: Array<ZohoFormsFormsFormPageMeta> | null;
};

export type ZohoFormsFormsFormMetadataSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		form?: ZohoFormsFormsFormMetadata | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** A page of the form with its top-level fields. */
export type ZohoFormsFormsFormPageMeta = {
	/** ID of the page. Use it as pageId, and as parent.id in the Create a field API. */
	id?: string | null;
	/** Page title. */
	page_title?: string | null;
	/** API name of the page. */
	api_name?: string | null;
	/** Position of the page, starting at 1. */
	page_number?: number | null;
	/** welcome for a welcome page, otherwise normal. */
	type?: string | null;
	/** Label of the Back button. */
	back_label?: string | null;
	/** Label of the Next button. */
	next_label?: string | null;
	/** Top-level fields of the page, in order. Fields inside a grid or subform are listed only inside that grid or subform. */
	fields?: Array<ZohoFormsFormsFormMetaField> | null;
};

/** A system field of the form's records. */
export type ZohoFormsFormsFormSystemField = {
	/** ID of the field. */
	id?: string | null;
	/** API name of the system field. Use it in the record and report APIs. */
	api_name?: string | null;
	/** Field label, in the account's language. */
	display_name?: string | null;
};

/** One submitted record, keyed by field API name, plus system keys. Every input field of the form has a key. A field with no value is empty: "" for text, [] for lists, {} for a matrix, and an object of "" values for Name and Address. */
export type ZohoFormsRecordsRecordData = {
	/** ID of the record. Use it as recordId in Get a record. */
	id?: string | null;
	/** Submission time in UTC, in ISO 8601 format. Milliseconds are included when they are not zero. */
	ADDED_TIME?: string | null;
	/** Time of the last edit in UTC. The key is absent for records that were never edited. */
	MODIFIED_TIME?: string | null;
	/** IP address of the respondent. "" when the form does not collect IP addresses. */
	IP_ADDRESS?: string | null;
	/** Email address of the signed-in respondent, or your email address for records added with Add a record. "Public" for an anonymous submission. */
	ADDED_EMAILID?: string | null;
	/** Page the record was submitted from. "" when there is none. */
	REFERRER_NAME?: string | null;
	/** Language of the submission, as "{Language} ({code})", for example "French (fr)". Present only on forms with translations. "" when the record has no language. */
	ADDED_LANGUAGE?: string | null;
	/** Payment currency. Present only on forms with payment settings. */
	PaymentCurrency?: string | null;
	[field: string]: ZohoFormsJsonValue | undefined;
};

export type ZohoFormsRecordsRecordListData = {
	/** Records of the page in the requested order. May be empty. */
	records?: Array<ZohoFormsRecordsRecordData> | null;
	info?: ZohoFormsRecordsRecordPaginationInfo | null;
};

export type ZohoFormsRecordsRecordListSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	data?: ZohoFormsRecordsRecordListData | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** Paging details. The total count is not returned. */
export type ZohoFormsRecordsRecordPaginationInfo = {
	/** Page returned. Default: 1. */
	page?: number | null;
	/** Number of records per page. Default: 50. */
	limit?: number | null;
	/** Field the records are sorted by. Default: ADDED_TIME. */
	sort_by?: string | null;
	/** Sort order you sent. Default: desc. Without sort_by, records are always sorted by ADDED_TIME, newest first. */
	sort_order?: string | null;
	/** More records exist after this page. Request page + 1. */
	has_more?: boolean | null;
};

export type ZohoFormsRecordsRecordSingleData = {
	record?: ZohoFormsRecordsRecordData | null;
};

export type ZohoFormsRecordsRecordSubmitResult = {
	/** ID of the new record. Use it as recordId in Get a record. */
	id?: string | null;
};

export type ZohoFormsRecordsRecordSubmitSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	data?: ZohoFormsRecordsRecordSubmitResult | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

export type ZohoFormsRecordsRecordSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	data?: ZohoFormsRecordsRecordSingleData | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** One record as shown in the report. */
export type ZohoFormsRecordsReportRecord = {
	/** ID of the record. Use it with Get a record. */
	id?: string | null;
	[field: string]: ZohoFormsJsonValue | undefined;
};

/** Paging and sort of this response. sort_by repeats the sort you sent. The total count is not returned. */
export type ZohoFormsRecordsReportRecordsSearchInfo = {
	/** Page number of the records returned, starting at 1. */
	page?: number | null;
	/** Number of records per request. */
	limit?: number | null;
	/** Fields the records are sorted by. Default: ADDED_TIME, descending. */
	sort_by?: Array<ZohoFormsRecordsReportSortItem> | null;
	/** More records exist. In the next request, set page to page + 1. */
	has_more?: boolean | null;
};

export type ZohoFormsRecordsReportRecordsSearchSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		/** Records. */
		records?: Array<ZohoFormsRecordsReportRecord> | null;
		info?: ZohoFormsRecordsReportRecordsSearchInfo | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

export type ZohoFormsRecordsReportSortItem = {
	/** API name of the field to sort by. */
	api_name?: string | null;
	/** Sort order. */
	sort_order?: string | null;
};

/** Paging and sort of this page. The total number of reports is not returned. */
export type ZohoFormsReportsReportListInfo = {
	/** Page number. */
	page?: number | null;
	/** Number of reports per page. */
	limit?: number | null;
	/** More reports exist after this page. */
	has_more?: boolean | null;
	/** Field the reports are sorted by. */
	sort_by?: string | null;
	/** Sort order. */
	sort_order?: string | null;
};

export type ZohoFormsReportsReportListSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		/** Reports on this page. */
		reports?: Array<ZohoFormsReportsReportSummary> | null;
		info?: ZohoFormsReportsReportListInfo | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** One record as shown in the report. */
export type ZohoFormsReportsReportRecord = {
	/** ID of the record. Use it with Get a record. */
	id?: string | null;
	[field: string]: ZohoFormsJsonValue | undefined;
};

/** Paging and sort of this page. Without sort_by, records are always sorted by ADDED_TIME, newest first. The total number of records is not returned. */
export type ZohoFormsReportsReportRecordsListInfo = {
	/** Page number. */
	page?: number | null;
	/** Number of records per page. */
	limit?: number | null;
	/** Field the records are sorted by. Default: ADDED_TIME. */
	sort_by?: string | null;
	/** Sort order. Default: desc. */
	sort_order?: string | null;
	/** More records exist after this page. */
	has_more?: boolean | null;
};

export type ZohoFormsReportsReportRecordsListSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		/** Records. */
		records?: Array<ZohoFormsReportsReportRecord> | null;
		info?: ZohoFormsReportsReportRecordsListInfo | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

/** Paging and sort of this response. sort_by repeats the sort you sent. The total count is not returned. */
export type ZohoFormsReportsReportRecordsSearchInfo = {
	/** Page number of the records returned, starting at 1. */
	page?: number | null;
	/** Number of records per request. */
	limit?: number | null;
	/** Fields the records are sorted by. Default: ADDED_TIME, descending. */
	sort_by?: Array<ZohoFormsReportsReportSortItem> | null;
	/** More records exist. In the next request, set page to page + 1. */
	has_more?: boolean | null;
};

export type ZohoFormsReportsReportRecordsSearchSuccessResponse = {
	/** Status. */
	status?: string | null;
	/** Code. */
	code?: string | null;
	/** Data. */
	data?: {
		/** Records. */
		records?: Array<ZohoFormsReportsReportRecord> | null;
		info?: ZohoFormsReportsReportRecordsSearchInfo | null;
	} | null;
	/** Server time of the response, in UTC. */
	timestamp?: string | null;
};

export type ZohoFormsReportsReportSortItem = {
	/** API name of the field to sort by. */
	api_name?: string | null;
	/** Sort order. */
	sort_order?: string | null;
};

/** One report of the form. */
export type ZohoFormsReportsReportSummary = {
	/** ID of the report. Use it as reportId. */
	id?: string | null;
	/** Link name of the report. */
	api_name?: string | null;
	/** Name of the report shown in Zoho Forms. */
	display_name?: string | null;
	/** Report description. Returned only when it is not empty. */
	description?: string | null;
	/** Time the report was created, in UTC, in ISO 8601 format. */
	creation_time?: string | null;
	/** Time the report was last changed, in UTC, in ISO 8601 format. */
	modified_time?: string | null;
	/** Built from the server's REST domain setting without a scheme, for example zohoapis.com/forms/v1/forms/{formId}/reports/{reportId}. The URL it names is not available in this API version (404 INVALID_URL); do not call it. */
	self_url?: string | null;
};

export type ZohoFormsOperationInputs = {
	'files.download': {
		/** The unique ID of the form you own whose files you want to download. */
		formId: string;
		/** File path, field ID and record ID. Include the report ID for a report record. */
		fileReference: {
			path: string;
			'x-field_id': string;
			'x-record_id': string;
			'x-report_id'?: string;
		};
	};
	'files.upload': {
		/** Reference identifier used to uniquely identify the request. Provide a 5-10 character alphanumeric value. */
		uploadId: string;
		/** The unique ID of the form to which you want to upload the file. */
		formId: string;
		/** The unique ID of the form field to which you want to upload the file. */
		fieldId: string;
		/** The name of the file you want to upload. */
		filename: string;
		/** The file content. */
		file: FileInput;
	};
	'forms.get': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
	};
	'forms.list': {
		/** To get the list of forms from the respective pages. The default value is 1. */
		page?: number;
		/** The number of forms to return per page. The maximum value is 100. The default value is 50. */
		limit?: number;
		/** To search forms by name. Partial matches are supported. */
		search?: string;
		/** Returns only the forms with this status: active (accepting responses) or disable (not accepting responses). */
		status?: 'active' | 'disable' | 'deactive' | 'deleted_user_form';
		/** The value to sort the forms by. display_name sorts by the form name. The default value is created_time. */
		sort_by?: 'created_time' | 'modified_time' | 'display_name';
		/** The order in which forms are sorted, based on the value of sort_by. The default value is desc. */
		sort_order?: 'asc' | 'desc';
	};
	'records.create': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		data: ZohoFormsRecordsRecordSubmitDataInput;
	};
	'records.get': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		/** The unique ID of the record you want to retrieve. Get it from Add a record, List records, List report records or Search report records. */
		recordId: string;
	};
	'records.list': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		/** To get the records from the respective pages. The default value is 1. */
		page?: number;
		/** To limit the number of records returned per page. The maximum value is 100. */
		limit?: number;
		/** To sort the records by a specific field. Pass the API name of the field to sort by. */
		sort_by?: string;
		/** To specify the order in which records are sorted, based on the field provided in sort_by. Allowed values: asc, desc. */
		sort_order?: 'asc' | 'desc';
	};
	'records.search': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		search?: ZohoFormsRecordsReportSearchInput;
		/** Fields to return. */
		fields?: Array<string>;
		/** Fields to sort by. */
		sort_by?: Array<ZohoFormsRecordsReportSortItemInput>;
		/** Page to return. */
		page?: number;
		/** Records per page. */
		limit?: number;
	};
	'reports.list': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		/** The page of reports to return, starting at 1. The default value is 1. */
		page?: number;
		/** The number of reports to return per page. The maximum value is 100. The default value is 50. */
		limit?: number;
		/** Text to search for in report names. The search is not case-sensitive, and a report matches if its display_name contains the text. */
		search?: string;
		/** The field to sort the reports by. The default value is created_time. */
		sort_by?: 'created_time' | 'modified_time' | 'display_name';
		/** The order in which reports are sorted, based on the field in sort_by. The default value is desc. */
		sort_order?: 'asc' | 'desc';
	};
	'reports.listRecords': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		/** The unique ID of the report whose records you want to retrieve. Get it from List reports. */
		reportId: string;
		/** The page of records to return, starting at 1. page multiplied by limit cannot exceed 100,000. The default value is 1. */
		page?: number;
		/** To limit the number of records returned per page. The maximum value is 100. The default value is 50. */
		limit?: number;
		/** API name of the field to sort the records by, from Get form details. Fields inside a grid and system fields such as ADDED_TIME are allowed; subform fields are not. The default value is ADDED_TIME. */
		sort_by?: string;
		/** The order in which records are sorted, based on the field in sort_by. The default value is desc. */
		sort_order?: 'asc' | 'desc';
	};
	'reports.searchRecords': {
		/** The unique ID of a form you own. Get it from List forms. */
		formId: string;
		/** The unique ID of the report whose records you want to retrieve. Get it from List reports. */
		reportId: string;
		search?: ZohoFormsReportsReportSearchInput;
		/** Fields to return. */
		fields?: Array<string>;
		/** Fields to sort by. */
		sort_by?: Array<ZohoFormsReportsReportSortItemInput>;
		/** Page to return. */
		page?: number;
		/** Records per page. */
		limit?: number;
	};
};

export type ZohoFormsOperationOutputs = {
	'files.download': FileOutput;
	'files.upload': ZohoFormsFilesFileUploadResponse;
	'forms.get': ZohoFormsFormsFormMetadataSuccessResponse;
	'forms.list': ZohoFormsFormsFormListSuccessResponse;
	'records.create': ZohoFormsRecordsRecordSubmitSuccessResponse;
	'records.get': ZohoFormsRecordsRecordSuccessResponse;
	'records.list': ZohoFormsRecordsRecordListSuccessResponse;
	'records.search': ZohoFormsRecordsReportRecordsSearchSuccessResponse;
	'reports.list': ZohoFormsReportsReportListSuccessResponse;
	'reports.listRecords': ZohoFormsReportsReportRecordsListSuccessResponse;
	'reports.searchRecords': ZohoFormsReportsReportRecordsSearchSuccessResponse;
};
